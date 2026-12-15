import type { ProjectFileData } from "@/components/projects/ProjectFile.types";
import { malaikaMahmood } from "./projectCollaborators";

export const colorMappingPainDescription = "Malaika Mahmood, a University of Pittsburgh PhD candidate, initiated the partnership to explore whether Studio Lab BH’s studies of color as a language could help people describe pain alongside a numerical rating. Studio Lab BH’s contribution was a proposed visual language for pain, expressed through the pain color maps.";

export const colorMappingPain: ProjectFileData = {
  title: "Color Mapping Pain",
  statement: "A proposed language\nfor pain through color.",
  facts: [
    { label: "Year", value: "2025" },
    { label: "With", value: "Malaika Mahmood" },
    { label: "Contribution", value: "Color language and pain color map proposal" },
    { label: "Participants", value: "32" },
    { label: "Form", value: "Research study" },
  ],
  collaborators: [malaikaMahmood],
  summary: "A research collaboration with Malaika Mahmood proposing a visual language for pain through color.",
  abstract: [
    colorMappingPainDescription,
    "Thirty-two people responded to imagined scenarios and a remembered experience of pain by choosing a color, giving a rating from 0 to 10, and describing it in their own words.",
    "Some people used color to describe the sensation itself. Others used it to describe a memory, a feeling, or something about the scene around it. These differences raised a question about what the prompt was asking people to describe.",
  ],
  method: {
    title: "The study",
    columns: [
      { title: "Color", text: "Choose a color in response to the prompt." },
      { title: "Rating", text: "Give a numerical pain rating from 0 to 10." },
      { title: "Description", text: "Describe the response in your own words." },
    ],
    paragraphs: ["Thirty-two people responded to imagined scenarios and a remembered experience of pain."],
    details: [
      { title: "Reading the maps", paragraphs: ["The key places pain color at the center, followed by age, gender, ethnicity, education, profession, and chronic pain."] },
      { title: "Reading the figures", paragraphs: ["For sitting in a chair, 22 participants gave a pain rating of 0/10 and chose eight distinct colors. The figure uses the original survey swatches; color frequencies are not shown.", "For touching a hot pan, 14 participants chose red. Their pain ratings ranged from 1 to 10. The line shows the observed range, not the distribution."] },
    ],
  },
  images: [
    { file: "cover.webp", title: "Color maps", caption: "Pain color maps. A proposed visual language for pain.", alt: "A grid of circular pain color maps, each combining a central color with concentric colored rings on a charcoal background.", width: 3000, height: 3000 },
    { file: "sitting-in-a-chair.png", title: "Sitting in a chair", caption: "22 participants rated pain 0/10 and chose eight distinct colors. Original survey swatches; frequencies are not shown.", alt: "Sitting in a chair: 22 participants gave a pain rating of 0 out of 10, choosing blue, green, yellow, grey, white, black, orange, or brown. Color frequencies are not shown.", width: 1280, height: 808 },
    { file: "touching-a-hot-pan.png", title: "Touching a hot pan", caption: "14 participants chose red. Their ratings ranged from 1 to 10; the line shows the observed range, not the distribution.", alt: "Touching a hot pan: 14 participants chose red. Their pain ratings span 1 to 10 on a numerical scale. The line represents the observed range, not the distribution.", width: 1280, height: 808 },
    { file: "map-key.webp", title: "How to read a map", caption: "From the center outward: pain color, age, gender, ethnicity, education, profession, and chronic pain.", alt: "The map key shows seven concentric regions: pain color at the center, then age, gender, ethnicity, education, profession, and chronic pain.", width: 3200, height: 1755 },
    { file: "map-january-28.webp", title: "January 28 map", caption: "Pain Color Map. January 28, 2025.", alt: "A Pain Color Map dated January 28, 2025, with a dark center and concentric teal, yellow, blue, and orange fields.", width: 1800, height: 1800 },
    { file: "map-february-04.webp", title: "February 4 map", caption: "Pain Color Map. February 4, 2025.", alt: "A Pain Color Map dated February 4, 2025, with a blue-violet center and concentric pink, yellow, green, and pale blue fields.", width: 1800, height: 1800 },
  ].map(({ file, ...image }, index) => ({ ...image, id: String(index + 1).padStart(2, "0"), src: `/projects/color-mapping-pain/${file}` })),
  record: {
    title: "Study record",
    facts: [
      { label: "Year", value: "2025" },
      { label: "Made by", value: "Brendon Hawkins and Malaika Mahmood" },
      { label: "Studio contribution", value: "Propose a visual language for pain through color; develop the pain color maps" },
      { label: "Participants", value: "32 people" },
      { label: "Prompts", value: "Imagined scenarios and a remembered experience of pain" },
      { label: "Responses", value: "A color, a rating from 0 to 10, and a description in the participant’s own words" },
    ],
  },
  references: [
    { title: "Affective Geometry", role: "A related study of color and form", href: "/projects/affective-geometry" },
    { title: "Tell Me How You Feel: PIT Lab", role: "Drawing and participant interpretation", href: "/projects/tell-me-how-you-feel-pit-lab" },
  ],
};
