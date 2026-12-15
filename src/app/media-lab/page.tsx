import Link from "next/link";
import { mediaLabGroups } from "@/lib/mediaLab";
import { GroupMark } from "@/components/media-lab/GroupMark";
import styles from "@/components/media-lab/MediaLab.module.css";

export default function MediaLabPage() {
  return <>
    <header className={styles.welcome}>
      <h1>Welcome, Media Lab.</h1>
      <p>Choose your group for a guide to the work,<br />or explore the studio on your own.</p>
    </header>
    <nav className={styles.groups} aria-label="Media Lab group guides">
      {mediaLabGroups.map(group => <Link className={styles.groupLink} href={`/media-lab/${group.slug}`} key={group.slug}>
        <GroupMark group={group.slug} className={styles.mark} />
        <span>{group.name}<span aria-hidden="true">→︎</span></span>
      </Link>)}
    </nav>
    <Link className={styles.explore} href="/media-lab/projects">Explore all projects <span aria-hidden="true">↗︎</span></Link>
  </>;
}
