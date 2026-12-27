"use client";

import { defaultComponents, PortableText, PortableTextReactComponents } from "@portabletext/react";
import { motion } from "motion/react";
import React, { useMemo } from "react";
import SyntaxHighlighter from "react-syntax-highlighter";
import { atomOneLight } from "react-syntax-highlighter/dist/esm/styles/hljs";
import { SanityImage } from "sanity-image";

import { useTheme } from "@/contexts/theme-context";
import { env } from "@/lib/env";
import rijalDark from "@/public/hljs/rijal-dark";

import { CopyButton } from "../copy-button";
import { reveal } from "../reveal";
import { TableOfContents } from "./table-of-contents";

interface PortableTextRendererProps {
  value: any;
  withTableOfContents?: boolean;
  tags?: string[];
  /** Reveal each block as it scrolls into view. */
  animated?: boolean;
}

/** Reads the theme itself, so switching theme doesn't rebuild (and re-reveal) the whole text. */
function HighlightedCode({ language, code }: { language: string; code: string }) {
  const { theme } = useTheme();

  return (
    <SyntaxHighlighter
      language={language}
      style={theme === "dark" ? rijalDark : atomOneLight}
      wrapLines
      useInlineStyles
      customStyle={{
        padding: "1rem",
        fontSize: "0.9rem",
        maxHeight: 600,
        overflow: "auto",
      }}
    >
      {code}
    </SyntaxHighlighter>
  );
}

function createComponents(animated: boolean): PortableTextReactComponents {
  const anim = animated ? reveal() : {};

  return {
    ...defaultComponents,
    types: {
      image: ({ value }: { value: any }) => {
        return (
          <motion.figure {...anim} className="mb-6 flex items-center flex-col">
            <SanityImage
              id={value.asset._ref}
              projectId={env.NEXT_PUBLIC_SANITY_PROJECT_ID}
              dataset={env.NEXT_PUBLIC_SANITY_DATASET}
              width={800}
              height={500}
              crop={value.crop}
              hotspot={value.hotspot}
              alt={value.alt}
              about={value.alt}
              className="rounded-xl mb-2"
            />
            {value.alt && <figcaption className="text-sm sm:text-base">{value.alt}</figcaption>}
          </motion.figure>
        );
      },
      // Made from Mermaid `code` blocks by `renderDiagramBlocks`. `filename` holds the caption.
      diagram: ({ value }: any) => (
        <motion.figure {...anim} className="mb-6 flex flex-col items-center">
          <div
            role="img"
            aria-label={value.filename ?? "Architecture diagram"}
            className="mb-2 flex w-full justify-center py-4 text-foreground [--mermaid-archEdgeArrowColor:var(--muted-foreground)] [--mermaid-archEdgeColor:var(--muted-foreground)] [--mermaid-fontFamily:var(--font-sans)] [--mermaid-archGroupBorderColor:var(--border)] [--mermaid-textColor:var(--foreground)]"
            dangerouslySetInnerHTML={{ __html: value.svg }}
          />
          {value.filename && (
            <figcaption className="text-sm sm:text-base">{value.filename}</figcaption>
          )}
        </motion.figure>
      ),
      code: ({ value }: any) => {
        return (
          <motion.div {...anim} className="relative border rounded-md overflow-clip mb-6">
            <div className="text-muted-foreground border-b text-xs font-semibold flex items-center justify-between px-5 py-1 bg-muted h-10 ">
              <div className="">{value.filename ?? value.language}</div>
              <div className="flex items-center gap-4">
                <CopyButton
                  value={value.code}
                  size="icon-sm"
                  variant="secondary"
                  aria-label="Copy code"
                />
              </div>
            </div>
            <HighlightedCode language={value.language} code={value.code} />
          </motion.div>
        );
      },
    },

    marks: {
      strong: ({ children }: any) => (
        <strong className="text-foreground font-medium">{children}</strong>
      ),
      link: ({ value, children }: any) => (
        <a
          href={value?.href}
          target="_blank"
          rel="noopener noreferrer"
          className="underline text-accent"
        >
          {children}
        </a>
      ),
      code: ({ children }) => (
        <code className="font-mono text-[0.9rem] text-orange-500 dark:text-yellow-500 bg-muted/70 px-1">
          {children}
        </code>
      ),
    },
    block: {
      normal: ({ children }) => (
        <motion.p {...anim} className="mb-3 text-muted-foreground">
          {children}
        </motion.p>
      ),
      // The heading itself stays still, so links to its id land in the right place.
      h1: ({ children, value }) => (
        <h1 className="scroll-mt-16 text-4xl font-medium leading-snug mb-4 pt-8" id={value._key}>
          <motion.span {...anim} className="block">
            {children}
          </motion.span>
        </h1>
      ),
      h2: ({ children, value }) => (
        <h2 className="scroll-mt-16 text-3xl font-medium leading-snug mb-4 pt-6" id={value._key}>
          <motion.span {...anim} className="block">
            {children}
          </motion.span>
        </h2>
      ),
      h3: ({ children, value }) => (
        <h3 className="scroll-mt-16 text-2xl font-medium leading-snug mb-4 pt-4" id={value._key}>
          <motion.span {...anim} className="block">
            {children}
          </motion.span>
        </h3>
      ),
      h4: ({ children, value }) => (
        <h4 className="scroll-mt-16 text-xl font-medium mb-4 pt-4" id={value._key}>
          <motion.span {...anim} className="block">
            {children}
          </motion.span>
        </h4>
      ),
      h5: ({ children, value }) => (
        <h5
          className="scroll-mt-16 text-lg font-medium tracking-tight uppercase mb-4 pt-2"
          id={value._key}
        >
          <motion.span {...anim} className="block">
            {children}
          </motion.span>
        </h5>
      ),
      h6: ({ children, value }) => (
        <h6
          className="scroll-mt-16 text-base font-medium uppercase tracking-tight mb-4 pt-2"
          id={value._key}
        >
          <motion.span {...anim} className="block">
            {children}
          </motion.span>
        </h6>
      ),

      hr: ({ value }) => <hr className="mb-6 pt-6" id={value._key} />,
    },
    list: {
      bullet: ({ children, value }) => (
        <ul className="list-disc pl-6 mb-6 text-muted-foreground" id={value._key}>
          {children}
        </ul>
      ),
      number: ({ children, value }) => (
        <ol className="list-decimal pl-6 mb-6 text-muted-foreground" id={value._key}>
          {children}
        </ol>
      ),
    },
    listItem: {
      bullet: ({ children, value }) => (
        <motion.li {...anim} id={value._key} className="mb-1 md:text-lg text-muted-foreground">
          {children}
        </motion.li>
      ),
      number: ({ children, value }) => (
        <motion.li {...anim} id={value._key} className="mb-1 md:text-lg text-muted-foreground">
          {children}
        </motion.li>
      ),
    },
  };
}

const PortableTextRenderer: React.FC<PortableTextRendererProps> = ({
  value,
  withTableOfContents = false,
  tags,
  animated = false,
}) => {
  // Stable between renders: new component types would remount the text and replay its reveal.
  const components = useMemo(() => createComponents(animated), [animated]);

  return (
    <div className="space-y-8">
      {/* Table of Contents */}
      {withTableOfContents && (
        <div className="rounded-xl border bg-muted/30 xl:fixed xl:left-4 xl:top-[80px] xl:w-[300px]">
          <div className="px-4 pb-2 pt-4">
            <h2 className="text-base font-semibold leading-snug mb-2">In This Article</h2>
          </div>
          <div className="flex-1 overflow-y-auto h-auto xl:h-full xl:max-h-[calc(100vh-160px)] px-4">
            <TableOfContents content={value} />
          </div>
          <div className="px-4 pb-4" />
        </div>
      )}

      {/* Main content */}
      <div className="prose-custom">
        <PortableText value={value} components={components} />
      </div>

      {/* Tags */}
      {tags && tags.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-2">
          {tags.map((tag: string) => (
            <span
              key={tag}
              className="inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export { PortableTextRenderer };
