"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** These focused experiences supply their own navigation. */
export function DefaultSiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return pathname === "/preview" || pathname.startsWith("/private/wellthy") || pathname === "/media-lab" || pathname.startsWith("/media-lab/") ? null : children;
}
