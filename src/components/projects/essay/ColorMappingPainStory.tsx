import { colorMappingPain } from "@/lib/colorMappingPain";
import { malaikaMahmood } from "@/lib/projectCollaborators";
import { EssayImage } from "./EssayImage";
import styles from "./ProjectEssay.module.css";
import pain from "./ColorMappingPainStory.module.css";

export function ColorMappingPainStory() {
  const project = colorMappingPain;
  return <>
    <header className={styles.essayHeader}>
      <h1>Color Mapping<br />Pain</h1>
      <p>With {malaikaMahmood.name}<br /><span className={pain.affiliation}>{malaikaMahmood.affiliation}</span><br />2025</p>
    </header>
    <EssayImage project={project} file="cover.webp" className={styles.bleed} priority caption="Pain color maps. A proposed visual language for pain." sizes="100vw" />
    <section className={styles.storyOpening}>
      <h2>Color as<br />a language.</h2>
      <p>Malaika Mahmood, a University of Pittsburgh PhD candidate, initiated the partnership to explore whether Studio Lab BH’s studies of color as a language could help people describe pain.</p>
    </section>
    <EssayImage project={project} file="map-key.webp" className={styles.bleed} caption="From the center outward: pain color, age, gender, ethnicity, education, profession, and chronic pain." sizes="100vw" />
    <section className={styles.storyClosing} aria-label="The pain color map proposal">
      <div>
        <h2>A language<br />for pain.</h2>
        <p>Studio Lab BH’s contribution was a proposed visual language for pain. The pain color maps give that proposal form.</p>
      </div>
      <section className={`${styles.photoPair} ${styles.offsetPair}`} aria-label="Maps from January and February 2025">
        <EssayImage project={project} file="map-january-28.webp" caption="January 28, 2025." sizes="(max-width: 760px) 100vw, 48vw" />
        <EssayImage project={project} file="map-february-04.webp" caption="February 4, 2025." sizes="(max-width: 760px) 100vw, 48vw" />
      </section>
    </section>
    <section className={styles.storyClosing}>
      <div>
        <h2>What does the<br />color describe?</h2>
        <p>Some people used color to describe the sensation itself. Others used it to describe a memory, a feeling, or something about the scene around it.</p>
      </div>
      <section className={pain.findings} aria-label="Findings from the 32-person study">
        <EssayImage project={project} file="sitting-in-a-chair.png" caption="Sitting in a chair: 22 people rated pain 0/10 and chose eight colors. Swatch frequencies are not shown." sizes="(max-width: 760px) 100vw, 40vw" />
        <EssayImage project={project} file="touching-a-hot-pan.png" caption="Touching a hot pan: 14 people chose red, with ratings from 1 to 10. The line shows range, not distribution." sizes="(max-width: 760px) 100vw, 40vw" />
      </section>
    </section>
  </>;
}
