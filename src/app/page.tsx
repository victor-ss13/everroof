import styles from "./page.module.scss";
import Hero from "@/components/hero/Hero";
import Services from "@/components/services/Services";
import About from "@/components/about/About";
import Gallery from "@/components/gallery/Gallery";

const sections = [
  { id: "testimonials", title: "Sample Testimonials" },
  { id: "contact", title: "Contact Us" },
];

export default function Home() {
  return (
    <main>
      <Hero />

      <Services />

      <About />

      <Gallery />

      {sections.map((section) => (
        <section key={section.id} id={section.id} className={styles.section}>
          <h2>{section.title}</h2>
          <p>Content coming soon.</p>
        </section>
      ))}
    </main>
  );
}