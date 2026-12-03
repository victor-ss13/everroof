import Image from "next/image";
import heroImage from "@/assets/hero.webp";
import styles from "./Hero.module.scss";

export default function Hero() {
    return (
        <section className={styles.hero}>
            <Image 
                src={heroImage}
                alt=""
                fill
                loading="eager"
                fetchPriority="high"
                className={styles.image}
            />
            <div className={styles.content}>
                <h1>Roofing in Boca Raton, FL</h1>
                <p>Roof repair, replacement and inspections for homes in South Florida.</p>
                <div className={styles.actions}>
                    <a href="#contact" className={styles.primary}>Get in Touch</a>
                    <a href="#services" className={styles.secondary}>Our Services</a>
                </div>
            </div>
        </section>
    )
}