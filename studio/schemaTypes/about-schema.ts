import { SchemaTypeDefinition } from "sanity";

export const about: SchemaTypeDefinition = {
  name: "about",
  title: "About",
  type: "document",
  fields: [
    {
      name: "pinned",
      title: "Pinned",
      type: "boolean",
      description: "The latest pinned about will be shown",
    },
    {
      name: "title",
      title: "Title",
      type: "string",
    },
    {
      name: "date",
      title: "Date",
      type: "date",
      description: "Date you write this about",
    },
    {
      name: "heroTitle",
      title: "Hero title",
      type: "string",
      description:
        "Headline on the home page. The last word is laid out on its own right-aligned line at large screen sizes, so two words works best.",
    },
    {
      name: "heroDescription",
      title: "Hero description",
      type: "text",
      rows: 3,
      description: "The line under the hero headline.",
    },
    {
      name: "aboutShort",
      title: "About (short)",
      type: "text",
      rows: 6,
      description:
        "Plain text shown in the About section of the home page. Leave a blank line between paragraphs. This is not the long rich-text 'Content' below.",
    },
    {
      name: "stats",
      title: "Stats",
      type: "array",
      of: [{ type: "string" }],
      description:
        'One entry per stat, written as "<number> -- <label>". For example "4+ -- Years of experience". The site splits on the first "--", so a label may contain dashes.',
      validation: (Rule) =>
        Rule.custom((entries?: string[]) => {
          const invalid = (entries ?? []).filter((entry) => {
            const separator = entry.indexOf("--");
            return (
              separator === -1 ||
              !entry.slice(0, separator).trim() ||
              !entry.slice(separator + 2).trim()
            );
          });
          return invalid.length
            ? `Each stat must be "<number> -- <label>". Invalid: ${invalid.join(" / ")}`
            : true;
        }),
    },
    {
      name: "capabilities",
      title: "What I do best",
      type: "array",
      description:
        "Shown on the home page in this order; drag to reorder. The section is hidden when empty.",
      validation: (Rule) => Rule.max(5),
      of: [
        {
          name: "capability",
          title: "Capability",
          type: "object",
          fields: [
            {
              name: "title",
              title: "Title",
              type: "string",
              description: 'The kind of problem you solve, e.g. "Event-driven backends".',
              validation: (Rule) => Rule.required(),
            },
            {
              name: "proof",
              title: "Proof",
              type: "text",
              rows: 3,
              description: "One or two sentences: what you did and the result.",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "tools",
              title: "Tools",
              type: "array",
              of: [{ type: "string" }],
              options: { layout: "tags" },
            },
            {
              name: "context",
              title: "Where",
              type: "string",
              description: "Company name. Not shown when a project is linked.",
            },
            {
              name: "project",
              title: "Project",
              type: "reference",
              to: [{ type: "project" }],
              description: "Optional. Links to its case study.",
            },
          ],
          preview: { select: { title: "title", subtitle: "proof" } },
        },
      ],
    },
    {
      name: "cv",
      title: "CV",
      type: "file",
      description: "Your latest CV",
    },
    {
      name: "content",
      title: "Content",
      type: "array",
      of: [
        { type: "block" },
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            {
              name: "alt",
              type: "string",
              title: "Alternative text",
              description: "Important for accessibility and SEO.",
            },
          ],
        },
        {
          name: "code",
          title: "Code Block",
          type: "code",
          options: {
            withFilename: true, // optional
            highlightedLines: true, // optional
          },
        },
      ],
    },
  ],
};
