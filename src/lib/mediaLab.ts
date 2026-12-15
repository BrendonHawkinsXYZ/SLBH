import { projectFiles } from "./projectFiles";
import { getWorks, type Work, type WorkFormat } from "./works";

export const mediaLabGroups = [
  {
    slug: "social-algorithms",
    name: "Social Algorithms",
    introduction: "Begin with how people are invited to take part, then follow how the questions change.",
    projects: ["tell-me-how-you-feel-pit-lab", "color-mapping-pain", "american-emotions", "new-york-emotions"],
    image: projectFiles["tell-me-how-you-feel-pit-lab"].images.find(image => image.src.endsWith("/cover.webp"))!,
  },
  {
    slug: "cyborg-psychology",
    name: "Cyborg Psychology",
    introduction: "Begin with a person naming their own feeling, then follow how that feeling enters a system.",
    projects: ["chroma", "color-mapping-pain", "emotion-as-system", "diagrams"],
    image: {
      src: "/chroma/collection.png",
      alt: "Chroma interfaces for recording a feeling, reading the day back, noticing patterns, and keeping a private journal.",
      width: 6686,
      height: 5376,
    },
  },
  {
    slug: "critical-matter",
    name: "Critical Matter",
    introduction: "Begin with light in a real space, then follow how a setting shapes who takes part.",
    projects: ["acg", "tell-me-how-you-feel-pit-lab", "affective-sculptural-sketches", "wall-of-truth"],
    image: projectFiles.acg.images.find(image => image.src.endsWith("/installation-storefront.webp"))!,
  },
] as const;

export type MediaLabGroup = (typeof mediaLabGroups)[number];
export type MediaLabGroupSlug = MediaLabGroup["slug"];

export function getMediaLabWorks(group: MediaLabGroup): Work[] {
  const works = getWorks();
  return group.projects.map(id => {
    const work = works.find(candidate => candidate.id === id);
    if (!work) throw new Error(`Missing Media Lab project: ${id}`);
    return work;
  });
}

const indexSections: { title: string; formats: WorkFormat[] }[] = [
  { title: "Research & publications", formats: ["Paper"] },
  { title: "Products", formats: ["Product"] },
  { title: "Programs & workshops", formats: ["Program / Workshop"] },
  { title: "Installations & instruments", formats: ["Installation", "Instrument", "Sculpture"] },
  { title: "Studies", formats: ["Research Study", "Visual Study"] },
  { title: "Visual work", formats: ["Visual Work"] },
];

export function getMediaLabIndex() {
  const works = getWorks();
  return indexSections.map(section => ({
    title: section.title,
    works: works.filter(work => work.formats.some(format => section.formats.includes(format))),
  })).filter(section => section.works.length > 0);
}
