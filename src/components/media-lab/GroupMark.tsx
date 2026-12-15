import type { MediaLabGroupSlug } from "@/lib/mediaLab";

/** Geometric markers for the three reading paths. */
export function GroupMark({ group, className }: { group: MediaLabGroupSlug; className?: string }) {
  return <svg className={className} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true" focusable="false">
    {group === "social-algorithms" ? <>
      <path d="M56 8H8v16h16v32H8M8 40h16M40 56V24h16v32M40 40h16" />
    </> : group === "cyborg-psychology" ? <>
      <path d="M16 8H8v48h48M32 8h24v24H32V8ZM32 48V32" />
    </> : <>
      <path d="M56 8H8v16h48M8 56V40h48v16M32 40v16" />
    </>}
  </svg>;
}
