import styles from "./Services.module.scss";
import { Reveal } from "@/components/motion/Reveal";

const services = [
  {
    title: "Roof Repair",
    description: "Fixing leaks, broken tiles and damaged flashing.",
  },
  {
    title: "Roof Replacement",
    description: "Removing an old roof and installing a new one.",
  },
  {
    title: "Roof Inspection",
    description:
      "Checking the condition of your roof and spotting problems early.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className={styles.services}
      aria-labelledby="services-title"
    >
      <div className={`container ${styles.inner}`}>
        <Reveal className={styles.intro}>
          <h2 id="services-title">Our Services</h2>
          <p className={styles.lead}>
            Three services for homes in Boca Raton and nearby. Not sure which
            one you need?
          </p>
          <a href="#contact" className={styles.link}>
            Ask us about your roof
          </a>
        </Reveal>

        <Reveal delay={0.06}>
          <ul className={styles.list} role="list">
            {services.map((service) => (
              <li key={service.title} className={styles.item}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
