import hero640 from "@/assets/hero-640.webp";
import hero828 from "@/assets/hero-828.webp";
import hero1200 from "@/assets/hero-1200.webp";
import styles from "./Hero.module.scss";

const srcSet = [hero640, hero828, hero1200]
  .map((image) => `${image.src} ${image.width}w`)
  .join(", ");

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <h1>Roofing in Boca Raton, FL</h1>
          <p className={styles.lead}>
            Roof repair, replacement and inspections for homes in South Florida.
          </p>
          <div className={styles.actions}>
            <a href="#contact" className={styles.primary}>
              Get in touch
            </a>
            <a href="#services" className={styles.secondary}>
              See our services
            </a>
          </div>
        </div>

        <figure className={styles.media}>
            {/* eslint-disable-next-line @next/next/no-img-element -- static export has no image optimizer, so the srcset is built by hand */}
          <img 
            src={hero828.src} 
            srcSet={srcSet}
            sizes="(min-width: 1024px) 544px, calc(100vw - 48px)"
            width={hero1200.width}
            height={hero1200.height}
            alt="Rows of brown tile roofs under a clear sky"
            loading="eager"
            fetchPriority="high"
            className={styles.image} 
          />
          <figcaption className={styles.caption}>Illustrative photo</figcaption>
        </figure>
      </div>
    </section>
  );
}
