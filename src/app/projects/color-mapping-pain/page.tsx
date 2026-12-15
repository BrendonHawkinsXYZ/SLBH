import { ProjectEssay } from "@/components/projects/essay/ProjectEssay";
import { colorMappingPain } from "@/lib/colorMappingPain";

export const metadata = {
  title: `${colorMappingPain.title} — Studio Lab BH`,
  description: colorMappingPain.summary,
};

export default function ProjectPage() {
  return <ProjectEssay slug="color-mapping-pain" />;
}
