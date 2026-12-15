import Link from "next/link";
import { getWorkIndexSections } from "@/lib/works";
import styles from "./projects.module.css";

export const metadata = {
  title: "All projects — Studio Lab BH",
  description: "Browse projects, studies, products, and research from Studio Lab BH.",
};

export default function ProjectsPage() {
  return <div className={`container-page ${styles.page}`}>
    <header className={styles.heading}>
      <h1>All projects</h1>
      <p>Browse the studio’s work.</p>
    </header>
    {getWorkIndexSections().map(section => <section className={styles.section} key={section.title}>
      <h2>{section.title}</h2>
      <ul>{section.works.map(work => <li key={work.id}>
        <Link href={work.href}><span>{work.title}</span><span className={styles.year}>{work.year}</span><span aria-hidden="true">↗︎</span></Link>
      </li>)}</ul>
    </section>)}
  </div>;
}
