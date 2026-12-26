import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID,
    dataset: process.env.SANITY_STUDIO_DATASET,
  },
  // Where `pnpm studio:deploy` publishes to: <studioHost>.sanity.studio
  studioHost: process.env.SANITY_STUDIO_HOST,
});
