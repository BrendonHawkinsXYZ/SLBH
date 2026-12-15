import type { Metadata } from "next";
import Link from "next/link";
import styles from "@/components/media-lab/MediaLab.module.css";

export const metadata: Metadata = {
  title: "Media Lab — Studio Lab BH",
  description: "Three guides to the work of Studio Lab BH for the MIT Media Lab.",
  robots: { index: false, follow: false, noarchive: true },
};

export default function MediaLabLayout({ children }: { children: React.ReactNode }) {
  return <div className={styles.shell}>
    <header className={styles.header}>
      <Link className={styles.wordmark} href="/media-lab">STUDIO LAB BH</Link>
      <Link href="/media-lab/projects">All projects <span aria-hidden="true">↗︎</span></Link>
    </header>
    {children}
  </div>;
}
