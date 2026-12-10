import Image from "next/image";
import portrait1 from "@/assets/testimonials/portrait-1.webp";
import portrait2 from "@/assets/testimonials/portrait-2.webp";
import portrait3 from "@/assets/testimonials/portrait-3.webp";
import styles from "./Testimonials.module.scss";

// Relatos escritos para a demo; nomes fictícios; retratos gerados por IA
const testimonials = [
  {
    quote: "They explained the problem clearly before starting any work.",
    name: "Laura M.",
    place: "Delray Beach",
    photo: portrait1,
  },
  {
    quote: "The crew kept the yard clean and finished the repair neatly.",
    name: "Daniel R.",
    place: "Boca Raton",
    photo: portrait2,
  },
  {
    quote:
      "Communication was easy from the first message to the final walkthrough.",
    name: "Grace T.",
    place: "Deerfield Beach",
    photo: portrait3,
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className={styles.testimonials}
      aria-labelledby="testimonials-title"
    >
      <div className={`container ${styles.inner}`}>
        <div className={styles.intro}>
          <h2 id="testimonials-title">Testimonials</h2>
          {/* aviso único, antes dos relatos: é lido primeiro */}
          <p className={styles.notice}>
            These quotes were written for this demo and the portraits are
            AI-generated. They are not real customers.
          </p>
        </div>

        <ul className={styles.list} role="list">
          {testimonials.map((item) => (
            <li key={item.name} className={styles.item}>
              {/* alt vazio: o retrato é decorativo; a procedência está no texto ao lado */}
              <Image src={item.photo} alt="" className={styles.avatar} />

              <figure>
                <blockquote className={styles.quote}>
                  <p>“{item.quote}”</p>
                </blockquote>
                <figcaption className={styles.author}>
                  <span className={styles.name}>{item.name}</span>
                  <span className={styles.meta}>
                    {item.place} · Example customer · AI-generated portrait
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
