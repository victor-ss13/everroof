import Image from "next/image";
import heroImage from "@/assets/hero.webp";
import styles from "./Hero.module.scss";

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
                        <a href="#contact" className={styles.primary}>Get in touch</a>
                        <a href="#services" className={styles.secondary}>See our services</a>
                    </div>
                </div>

                <figure className={styles.media}>
                    <Image 
                        src={heroImage}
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