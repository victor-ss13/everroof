import styles from "./page.module.scss";
import Hero from "@/components/hero/Hero";
import Services from "@/components/services/Services";
import About from "@/components/about/About";
import Gallery from "@/components/gallery/Gallery";
import Testimonials from "@/components/testimonials/Testimonials";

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
      <Testimonials />

      <section id="contact" className={styles.section}>
        <h2>Contact Us</h2>
        <p>Content coming soon.</p>
      </section>
    </main>
  );
}