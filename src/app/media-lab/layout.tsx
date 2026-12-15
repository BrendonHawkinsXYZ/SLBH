import type { Metadata } from "next";
import Link from "next/link";
import styles from "@/components/media-lab/MediaLab.module.css";
import { MediaLabOpening } from "@/components/media-lab/MediaLabOpening";
import { mediaLabOpeningInit } from "@/lib/mediaLabOpening";

export const metadata: Metadata = {
  title: "Media Lab — Studio Lab BH",
  description: "Three guides to the work of Studio Lab BH for the MIT Media Lab.",
  robots: { index: false, follow: false, noarchive: true },
};

export default function MediaLabLayout({ children }: { children: React.ReactNode }) {
  return <>
    <script id="media-lab-opening-init" dangerouslySetInnerHTML={{ __html: mediaLabOpeningInit }} />
    <MediaLabOpening><div className={styles.shell}>
    <header className={styles.header}>
      <Link className={styles.wordmark} href="/">STUDIO LAB BH</Link>
      <Link href="/projects">All projects <span aria-hidden="true">↗︎</span></Link>
    </header>
    {children}
    </div></MediaLabOpening>
  </>;
}
