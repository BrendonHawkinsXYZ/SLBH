import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MediaLabGuide } from "@/components/media-lab/MediaLabGuide";
import { mediaLabGroups } from "@/lib/mediaLab";

type Props = { params: Promise<{ group: string }> };

export function generateStaticParams() {
  return mediaLabGroups.map(group => ({ group: group.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { group: slug } = await params;
  const group = mediaLabGroups.find(candidate => candidate.slug === slug);
  return group ? { title: `${group.name} — Studio Lab BH`, description: group.introduction } : {};
}

export default async function MediaLabGroupPage({ params }: Props) {
  const { group: slug } = await params;
  const group = mediaLabGroups.find(candidate => candidate.slug === slug);
  if (!group) notFound();
  return <MediaLabGuide group={group} />;
}
