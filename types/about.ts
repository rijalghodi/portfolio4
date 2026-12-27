import { PortableTextBlock } from "next-sanity";

/** Optional fields come back from GROQ as null when unset. */
export interface ICapability {
  title: string;
  proof: string;
  tools?: string[] | null;
  context?: string | null;
  project?: { name: string; slug: string } | null; // null while the project is unpublished
}

export interface IAbout {
  _id: string;
  _createdAt: string; // ISO string format for date
  date?: string; // ISO string format for date
  pinned?: boolean; //
  hero_title?: string; // Plain text; the last word is laid out separately in the hero
  hero_description?: string; // Plain text
  about_short?: string; // Plain text, not Portable Text; blank lines separate paragraphs
  stats?: string[]; // Each entry is "<number> -- <label>", e.g. "4+ -- Years of experience"
  capabilities?: ICapability[] | null; // Shown as "What I Do Best" on the home page
  cv: {
    url: string;
    size: string;
    mimeType: string;
  };
  content?: Array<
    | PortableTextBlock
    | {
        _type: "code"; // Code block
        language?: string; // Optional, language of the code block
        code?: string; // Optional, the code content
        filename?: string; // Optional, filename of the code block
        highlightedLines?: number[]; // Optional, array of highlighted line numbers
      }
  >;
}
