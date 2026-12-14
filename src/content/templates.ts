import type { Metadata } from "next";

/** Every template from the pack that has been applied, oldest first. */
export const templates = [
  {
    slug: "typographic-manifesto",
    name: "Typographic Manifesto",
    category: "Wireframes",
    section: "Between hero and features",
    anchor: "manifesto",
    effect: "A pinned scene. Lines of copy build up, then the view pulls back to a wall of nine windows.",
    component: "src/components/variants/TypographicManifesto.tsx",
    source: "infusion-wireframe-perillo-11-typographic-manifesto",
  },
  {
    slug: "project-gallery",
    name: "Expandable Project Gallery",
    category: "Wireframes",
    section: "People",
    anchor: "people",
    effect: "A row of narrow cards around a wide one. Click a card, or use the arrow keys, and it opens up.",
    component: "src/components/variants/ProjectGallery.tsx",
    source: "infusion-wireframe-perillo-09-project-gallery",
  },
] as const;

export function templateMetadata(slug: (typeof templates)[number]["slug"]): Metadata {
  const template = templates.find((item) => item.slug === slug);
  return { title: `${template?.name} | Nightbank templates`, robots: { index: false } };
}
