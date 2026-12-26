import { NextResponse } from "next/server";

import { getLatestPinnedAbout } from "@/lib/sanity/sanity-utils";

/** A stable link to the current résumé, whose Sanity file URL changes with every upload. */
export async function GET() {
  const about = await getLatestPinnedAbout();
  if (!about?.cv?.url) return new NextResponse("Résumé not found", { status: 404 });

  return NextResponse.redirect(about.cv.url, 307);
}
