import { projectFiles } from "./projectFiles";
import { getWorks, type Work } from "./works";

// Guide copy draws on each group's current MIT overview and applicant pages.
export const mediaLabGroups = [
  {
    slug: "social-algorithms",
    name: "Social Algorithms",
    introduction: "Begin with how people are invited to take part, then follow how the questions change.",
    projects: [
      { id: "tell-me-how-you-feel-pit-lab", description: "A public drawing study examining how invitations, hospitality, and space shape whose feelings enter the record." },
      { id: "color-mapping-pain", description: "A 32-person study of what changes when pain is described through color, a number, and a person’s own words." },
      { id: "american-emotions", description: "An election-period instrument examining the choices involved in interpreting public search activity as emotion." },
      { id: "new-york-emotions", description: "A public study placing visitors’ own descriptions of feeling beside a computational interpretation of public attention." },
    ],
    image: projectFiles["tell-me-how-you-feel-pit-lab"].images.find(image => image.src.endsWith("/cover.webp"))!,
  },
  {
    slug: "cyborg-psychology",
    name: "Cyborg Psychology",
    introduction: "Begin with a person naming their own feeling, then follow how that feeling enters a system.",
    projects: [
      { id: "chroma", description: "A private journal that turns a person’s own account of a feeling into color and form for reflection over time." },
      { id: "color-mapping-pain", description: "A 32-person study exploring how color can express pain beyond a numerical rating." },
      { id: "emotion-as-system", description: "A proposed architecture connecting affect, meaning, perception, and action in computational models of experience." },
      { id: "diagrams", description: "Working diagrams tracing emotion, meaning, perception, and agency across personal and collective experience." },
    ],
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
    projects: [
      { id: "acg", description: "An installation translating public signals and visitors’ feelings into light across two storefront windows." },
      { id: "tell-me-how-you-feel-pit-lab", description: "A shared table where drawing, food, and conversation shape the conditions for public expression." },
      { id: "affective-sculptural-sketches", description: "Spatial experiments using light, proportion, and material to give a feeling physical form." },
      { id: "wall-of-truth", description: "An anonymous confessional connecting stickers in public space to a shared digital wall." },
    ],
    image: projectFiles.acg.images.find(image => image.src.endsWith("/installation-storefront.webp"))!,
  },
] as const;

export type MediaLabGroup = (typeof mediaLabGroups)[number];
export type MediaLabGroupSlug = MediaLabGroup["slug"];

export function getMediaLabWorks(group: MediaLabGroup): (Work & { guideDescription: string })[] {
  const works = getWorks();
  return group.projects.map(({ id, description }) => {
    const work = works.find(candidate => candidate.id === id);
    if (!work) throw new Error(`Missing Media Lab project: ${id}`);
    return { ...work, guideDescription: description };
  });
}

