import styles from "./Testimonials.module.scss";

const testimonials = [
    "They explained the problem clearly before starting any work.",
    "The crew kept the yard clean and finished the repair neatly.",
    "Communication was easy from the first message tot he final walkthrough.",
];

export default function Testimonials() {
    return (
        <section id="testimonials" className={styles.testimonials}>
            <h2>Sample Testimonials</h2>
            <p className={styles.notice}>
                These are examples written for this demo, not real customer reviews.
            </p>
            <ul className={styles.grid}>
                {testimonials.map((text) => (
                    <li key={text} className={styles.card}>
                        <blockquote>“{text}”</blockquote>
                        <p className={styles.tag}>Example testimonial</p>
                    </li>
                ))}
            </ul>
        </section>
    )
}