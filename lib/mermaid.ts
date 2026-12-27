import "server-only";

import { architecture } from "@mermaid-js/diagram-architecture";
import { createMermaid } from "@mermaid-js/mermaid-base";
import { icons } from "@mermaid-js/plugin-icons";

import diagramIcons from "@/data/diagram-icons.json";

/**
 * Draws Mermaid `architecture` diagrams to SVG on the server, so visitors download no Mermaid code.
 * Only this one diagram type is registered. Logos come from `data/diagram-icons.json` and are
 * written as `logo:<name>`, for example `service db(logo:postgresql)[PostgreSQL]`.
 */
// Its own instance: the shared default one refuses to register a diagram again on hot reload.
const mermaid = createMermaid();

const ready = (async () => {
  await mermaid.registerPlugins([architecture, icons]);
  mermaid.registerIconPacks([{ name: "logo", icons: diagramIcons }]);
  mermaid.initialize({
    theme: "base",
    // Service titles wrap at 1.5 times `iconSize`, so a small value breaks "PostgreSQL" in two.
    // To resize the logos alone, change the margin around them (the `left`, `top`, `width` and
    // `height` in `diagram-icons.json`; the logos themselves are 24 by 24).
    architecture: { iconSize: 72, padding: 50 },
    themeVariables: { fontSize: "16px", archEdgeWidth: "2", archGroupBorderWidth: "1.5px" },
  });
})();

/** `id` must be unique on the page, because the SVG uses it for its internal references. */
export async function renderDiagram(id: string, code: string) {
  await ready;
  const { svg } = await mermaid.render(id, code);
  return svg;
}

type Block = { _type: string; language?: string; code?: string };

/** Turns `code` blocks whose language is `mermaid` into `diagram` blocks with finished SVG. */
export async function renderDiagramBlocks<T extends Block>(blocks: T[] = []) {
  return Promise.all(
    blocks.map(async (block, i) => {
      if (block._type !== "code" || block.language !== "mermaid" || !block.code) return block;
      try {
        const svg = await renderDiagram(`diagram-${i}`, block.code);
        return { ...block, _type: "diagram", svg };
      } catch (error) {
        // A typo in Sanity shows the diagram's source instead of breaking the page.
        console.error(`Could not draw the diagram in content block ${i}`, error);
        return block;
      }
    }),
  );
}
