import styles from "./page.module.scss";
import Hero from "@/components/hero/Hero";
import Services from "@/components/services/Services";

const sections = [
  { id: "about", title: "About Us" },
  { id: "gallery", title: "Gallery" },
  { id: "testimonials", title: "Sample Testimonials" },
  { id: "contact", title: "Contact Us" },
];

export default function Home() {
  return (
    <main>
      <Hero />

      <Services />

      {sections.map((section) => (
        <section key={section.id} id={section.id} className={styles.section}>
          <h2>{section.title}</h2>
          <p>Content coming soon.</p>
        </section>
      ))}
    </main>
  );
}