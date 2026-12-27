import { SchemaTypeDefinition } from "sanity";

/**
 * Setting `languageAlternatives` replaces the plugin's own list, so its defaults are repeated here.
 * The site draws `mermaid` blocks as diagrams (see `lib/mermaid.ts` in the app).
 */
const codeLanguages = [
  { title: "Mermaid diagram", value: "mermaid", mode: "text" },
  { title: "Batch file", value: "batchfile" },
  { title: "C#", value: "csharp" },
  { title: "CSS", value: "css" },
  { title: "Go", value: "golang" },
  { title: "GROQ", value: "groq" },
  { title: "HTML", value: "html" },
  { title: "Java", value: "java" },
  { title: "JavaScript", value: "javascript" },
  { title: "JSON", value: "json" },
  { title: "JSX", value: "jsx" },
  { title: "Markdown", value: "markdown" },
  { title: "MySQL", value: "mysql" },
  { title: "PHP", value: "php" },
  { title: "Plain text", value: "text" },
  { title: "Python", value: "python" },
  { title: "Ruby", value: "ruby" },
  { title: "SASS", value: "sass" },
  { title: "SCSS", value: "scss" },
  { title: "sh", value: "sh" },
  { title: "SQL", value: "sql" },
  { title: "TSX", value: "tsx" },
  { title: "TypeScript", value: "typescript" },
  { title: "XML", value: "xml" },
  { title: "YAML", value: "yaml" },
];

export const project: SchemaTypeDefinition = {
  name: "project",
  title: "Projects",
  type: "document",
  fields: [
    {
      name: "name",
      title: "Name",
      type: "string",
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "name" },
    },
    {
      name: "pinned",
      title: "Pinned",
      type: "boolean",
      description: "Pin this project above unpinned ones. Sort order takes priority over this.",
    },
    {
      name: "sort_order",
      title: "Sort order",
      type: "number",
      description:
        "Lowest number first. The home page features the first three projects. Projects without a number come after numbered ones.",
      validation: (rule) => rule.integer().min(1),
    },
    {
      name: "description",
      title: "Description",
      type: "text",
      validation(rule) {
        return rule.max(80);
      },
    },
    {
      name: "icon",
      title: "Icon",
      type: "image",
      options: {
        hotspot: true,
      },
    },
    {
      name: "cover_image",
      title: "Cover Image",
      type: "image",
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: "alt",
          title: "Alternative Text",
          type: "string",
        },
      ],
    },

    {
      name: "previews",
      title: "Previews",
      type: "array",
      of: [
        {
          name: "image",
          title: "Preview Image",
          type: "image",
          options: {
            hotspot: true,
          },
          fields: [
            {
              name: "alt",
              title: "Alternative Text",
              type: "string",
            },
          ],
        },
      ],
    },
    {
      name: "technologies",
      title: "Technologies",
      type: "array",
      of: [
        {
          type: "reference",
          name: "Technology",
          to: [
            {
              type: "tech",
            },
          ],
        },
      ],
    },
    {
      name: "date",
      title: "Date",
      type: "date",
    },
    {
      name: "demo_link",
      title: "Demo Link",
      type: "url",
    },
    {
      name: "source_link",
      title: "Source Link",
      type: "url",
    },
    {
      name: "role",
      title: "Role",
      type: "string",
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
          description:
            "Choose Mermaid to show an architecture diagram. The filename becomes its caption.",
          options: {
            withFilename: true, // optional
            highlightedLines: true, // optional
            languageAlternatives: codeLanguages,
          },
        },
      ],
    },
  ],
};
