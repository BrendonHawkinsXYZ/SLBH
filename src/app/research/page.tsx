import Link from "next/link";
import { redirect } from "next/navigation";
import { getAllResearchPapers } from "@/lib/research";
import { getAllProjects } from "@/lib/projects";
import styles from "./research.module.css";

export const metadata = {
  title: "Research — SLBH",
  description: "Research projects and publications from Studio Lab BH.",
};

export default function ResearchPage() {
  const papers = getAllResearchPapers();
  const studies = getAllProjects().filter(project => project.type === "Research Study");
  if (papers.length === 1 && studies.length === 0) redirect(`/research/${papers[0].slug}`);
  const entries = [
    ...papers.map(paper => ({ title: paper.title, href: `/research/${paper.slug}`, year: paper.date.slice(0, 4), detail: `${paper.status}${paper.venue ? ` · ${paper.venue}` : ""}` })),
    ...studies.map(study => ({ title: study.title, href: study.href ?? `/projects/${study.slug}`, year: study.year, detail: "Research study" })),
  ].sort((a, b) => b.year.localeCompare(a.year));

  return (
    <section className={`container-page ${styles.page}`}>
      <div className={styles.document}>
        <header className={styles.header}><h1>Research</h1></header>
        {entries.length === 0 ? (
          <p className={styles.muted}>No research projects or publications yet.</p>
        ) : (
          <ul className={styles.paperList}>
            {entries.map(entry => (
              <li key={entry.href}>
                <Link href={entry.href}>
                  <span>{entry.title} →</span>
                  <span className={styles.paperMeta}>
                    {entry.year} · {entry.detail}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
