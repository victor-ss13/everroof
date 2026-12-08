import styles from "./About.module.scss";
import Image from "next/image";
import photo from "@/assets/gallery/gallery-2.webp";
import { Reveal } from "@/components/motion/Reveal";
import { StepsLine } from "./StepsLine";

const steps = [
  {
    title: "Get in touch",
    text: "Send a message on WhatsApp, call or email. Tell us what you are seeing on your roof.",
  },
  {
    title: "Inspection",
    text: "We visit, check the roof and take photos of anything that needs attention.",
  },
  {
    title: "Written estimate",
    text: "You get a plain explanation of the work and a written estimate before anything starts.",
  },
  {
    title: "Work and cleanup",
    text: "We do the agreed work, clean up the site and walk you through what was done.",
  },
];

export default function About() {
  return (
    <section id="about" className={styles.about} aria-labelledby="about-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <h2 id="about-title">How we work</h2>
          <p className={styles.lead}>
            EverRoof is a roof company concept for homeowners in Boca Raton,
            Florida, focused on clear communication and careful work.
          </p>

          <Reveal delay={0.06}>
            <StepsLine>
              <ol className={styles.steps} role="list">
                {steps.map((step, index) => (
                  <li key={step.title} className={styles.step}>
                    <span className={styles.number} aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </StepsLine>
          </Reveal>

          <p className={styles.note}>
            This is a demonstration website: the company, its services and its
            content are fictional.
          </p>
        </div>

        <Reveal className={styles.media}>
          <figure>
            <Image
              src={photo}
              alt="Close-up of a clay tile roof ridge"
              className={styles.image}
            />
            <figcaption className={styles.caption}>
              Illustrative photo
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
