import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

import { env } from "@/lib/env";

/**
 * On-demand cache invalidation.
 *
 * Wired to a Sanity webhook (API → Webhooks) so published content goes live
 * without a redeploy, and callable by hand with curl:
 *
 *   curl -X POST "https://rijalghodi.com/api/revalidate?secret=$REVALIDATE_SECRET"
 *
 * The secret may be sent as `?secret=` or as an `x-revalidate-secret` header.
 * Prefer the header for the webhook — a query string lands in access logs.
 *
 * With no `path`, the whole site is invalidated: a single Sanity document can
 * surface on the home page, a listing and a detail route at once, so targeting
 * one path would leave the others stale.
 *
 * `type` is required when `path` holds a dynamic segment, and must then be the
 * route file path including the route group, e.g.
 *   ?path=/(with-layout)/projects/[slug]&type=layout
 */
export async function POST(req: NextRequest) {
  const secret = env.REVALIDATE_SECRET;

  if (!secret) {
    return NextResponse.json({ message: "REVALIDATE_SECRET is not configured" }, { status: 500 });
  }

  const { searchParams } = new URL(req.url);
  const provided = req.headers.get("x-revalidate-secret") ?? searchParams.get("secret");

  if (provided !== secret) {
    return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
  }

  const path = searchParams.get("path") ?? "/";
  const type = searchParams.get("type") === "page" ? "page" : "layout";

  revalidatePath(path, type);

  return NextResponse.json({ revalidated: true, path, type, now: Date.now() });
}
