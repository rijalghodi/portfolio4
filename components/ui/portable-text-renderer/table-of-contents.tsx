"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

import { cn } from "@/lib/utils";

import { parseOutline } from "./outline";

// Type for the outline structure
type Heading = {
  _key: string;
  children: (string | { text: string })[];
  subheadings: Heading[];
};

// Utility function to get text from children nodes
const getChildrenText = (props: (string | { text: string })[]): string =>
  props.map((node) => (typeof node === "string" ? node : node.text || "")).join("");

// Flatten outline to get all heading IDs in order
const flattenHeadings = (headings: Heading[]): string[] => {
  return headings.reduce((acc: string[], heading) => {
    acc.push(heading._key);
    if (heading.subheadings.length > 0) {
      acc.push(...flattenHeadings(heading.subheadings));
    }
    return acc;
  }, []);
};

const HeadingsList = ({ outline, activeId }: { outline: Heading[]; activeId: string | null }) => {
  return (
    <ol className="flex flex-col gap-0">
      {outline.map(({ _key, children, subheadings }) => (
        <li key={_key} className="flex flex-col gap-0 line-clamp-1 text-ellipsis">
          <Link
            className={cn(
              "rounded-md hover:bg-muted p-2 text-sm transition-colors",
              activeId === _key ? "bg-muted text-primary font-medium" : "text-muted-foreground",
            )}
            href={`#${_key}`}
            aria-current={activeId === _key ? "location" : undefined}
          >
            {getChildrenText(children)}
          </Link>
          {subheadings.length > 0 && (
            <div className="pl-4">
              <HeadingsList outline={subheadings} activeId={activeId} />
            </div>
          )}
        </li>
      ))}
    </ol>
  );
};

/** A heading counts as current once it is this close to the top of the screen. */
const ACTIVE_LINE_PX = 140;

export const TableOfContents = ({ content }: { content: any }) => {
  const outline = useMemo<Heading[]>(() => parseOutline(content), [content]);
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const headings = flattenHeadings(outline)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const update = () => {
      const passed = headings.filter((el) => el.getBoundingClientRect().top <= ACTIVE_LINE_PX);
      // The last sections can be too short to ever reach the line, so the page end counts too.
      const { scrollHeight, clientHeight, scrollTop } = document.documentElement;
      const atEnd = scrollTop > 0 && scrollHeight - clientHeight - scrollTop < 2;
      const current = atEnd ? headings.at(-1) : (passed.at(-1) ?? headings[0]);
      setActiveId(current?.id ?? null);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [outline]);

  return <HeadingsList outline={outline} activeId={activeId} />;
};
