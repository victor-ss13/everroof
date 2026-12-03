import styles from "./page.module.scss";

const sections = [
  { id: "services", title: "Our Services" },
  { id: "about", title: "About Us" },
  { id: "gallery", title: "Gallery" },
  { id: "testimonials", title: "Sample Testimonials" },
  { id: "contact", title: "Contact Us" },
];

export default function Home() {
  return(
    <main>
      <section className={styles.section}>
        <h1>Roofing in Boca Raton, FL</h1>
      </section>

      {sections.map((section) => (
        <section key={section.id} id={section.id} className={styles.section}>
          <h2>{section.title}</h2>
          <p>Content coming soon</p>
        </section>
      ))}
    </main>
  );
}