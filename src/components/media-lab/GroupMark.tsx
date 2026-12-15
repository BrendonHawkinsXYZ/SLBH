import Image from "next/image";
import type { MediaLabGroupSlug } from "@/lib/mediaLab";

/** Unmodified official SVGs from https://www.media.mit.edu/group-glyphs/{group}/ */
export function GroupMark({ group, className }: { group: MediaLabGroupSlug; className?: string }) {
  return <Image className={className} src={`/media-lab/glyphs/${group}.svg`} width={50} height={50} alt="" aria-hidden="true" />;
}
