import { ClientConfig } from "next-sanity";

import { env } from "@/lib/env";

export const clientConfig: ClientConfig = {
  projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: env.NEXT_PUBLIC_SANITY_DATASET,
  /**
   * Sanity's HTTP API is versioned by date, independently of the `next-sanity` package version.
   * Omitting this silently pins every request to `/v1` — the oldest frozen API, from before the
   * 2021 GROQ overhaul — and logs a deprecation warning. GROQ functions such as `pt::text()` and
   * `string::split()`, and the `perspective` option below, all require `2021-03-25` or later.
   * Bump this deliberately and re-check the pages; don't track "latest".
   */
  apiVersion: env.NEXT_PUBLIC_SANITY_API_VERSION,
  /**
   * The dataset is public and no query filters drafts, so without this an unpublished draft is
   * served on the live site alongside its published version.
   */
  perspective: "published",
  useCdn: false,
};
