import Image from "next/image";
import Link from "next/link";
import { getMediaLabWorks, type MediaLabGroup } from "@/lib/mediaLab";
import { GroupMark } from "./GroupMark";
import styles from "./MediaLab.module.css";

export function MediaLabGuide({ group }: { group: MediaLabGroup }) {
  const [featured, ...remaining] = getMediaLabWorks(group);
  return <article className={styles.guide}>
    <Link className={styles.back} href="/media-lab">All group guides <span aria-hidden="true">→︎</span></Link>
    <header className={styles.guideHeading}>
      <div><h1>{group.name}</h1><p>{group.introduction}</p></div>
      <GroupMark group={group.slug} className={styles.mark} />
    </header>
    <Link className={styles.feature} href={featured.href}>
      <div className={styles.featureCopy}>
        <p>Start here</p>
        <h2>{featured.title}</h2>
        <p className={styles.featureDescription}>{featured.guideDescription}</p>
        <span className={styles.viewProject}>View project <span aria-hidden="true">↗︎</span></span>
      </div>
      <div className={styles.featureImage}>
        <Image src={group.image.src} alt={group.image.alt} width={group.image.width} height={group.image.height} sizes="(max-width: 680px) calc(100vw - 48px), (max-width: 1440px) 48vw, 640px" priority />
      </div>
    </Link>
    <ol className={styles.projectLinks} start={2} aria-label="Continue through the work">
      {remaining.map((work, index) => <li key={work.id}>
        <Link href={work.href}>
          <span className={styles.number}>{String(index + 2).padStart(2, "0")}</span>
          <span><span className={styles.projectTitle}>{work.title}</span><span className={styles.projectDescription}>{work.guideDescription}</span></span><span aria-hidden="true">↗︎</span>
        </Link>
      </li>)}
    </ol>
  </article>;
}
