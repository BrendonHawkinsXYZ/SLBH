import Link from "next/link";
import { getMediaLabIndex } from "@/lib/mediaLab";
import styles from "@/components/media-lab/MediaLab.module.css";

export const metadata = { title: "All projects — Studio Lab BH" };

export default function MediaLabProjectsPage() {
  return <>
    <Link className={styles.back} href="/media-lab">All group guides <span aria-hidden="true">→︎</span></Link>
    <header className={styles.indexHeading}>
      <h1>All projects</h1>
      <p>Browse the studio’s work without a guide.</p>
    </header>
    {getMediaLabIndex().map(section => <section className={styles.indexSection} key={section.title}>
      <h2>{section.title}</h2>
      <ul>{section.works.map(work => <li key={work.id}>
        <Link href={work.href}><span>{work.title}</span><span className={styles.year}>{work.year}</span><span aria-hidden="true">↗︎</span></Link>
      </li>)}</ul>
    </section>)}
  </>;
}
