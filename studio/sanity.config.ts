import { codeInput } from "@sanity/code-input";
import { defineConfig } from "sanity";
import { latexInput } from "sanity-plugin-latex-input";
import { structureTool } from "sanity/structure";

import { schemas } from "./schemaTypes";

// Only `SANITY_STUDIO_*` variables reach the Studio bundle. These mirror the
// NEXT_PUBLIC_SANITY_* values the site uses -- same project, same dataset.
const projectId = process.env.SANITY_STUDIO_PROJECT_ID;
const dataset = process.env.SANITY_STUDIO_DATASET;

if (!projectId || !dataset) {
  throw new Error(
    "Missing SANITY_STUDIO_PROJECT_ID / SANITY_STUDIO_DATASET. Copy studio/.env.example to studio/.env.",
  );
}

export default defineConfig({
  name: "default",
  title: "Portfolio",

  projectId,
  dataset,

  // `codeInput` backs the `code` blocks in about/article/project content, and
  // `latexInput` the `latex` blocks in article. Without them the Studio cannot
  // render those existing fields.
  plugins: [structureTool(), codeInput(), latexInput()],

  schema: {
    types: schemas,
  },
});
