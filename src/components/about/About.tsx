import styles from "./About.module.scss";

export default function About() {
    return (
        <section id="about" className={styles.about}>
            <div className={styles.content}>
                <h2>About Us</h2>
                <p>
                    EverRoof is a roofing company concept for homeowners in Boca Raton, Florida, focused on clear communication and careful work.
                </p>
                <p>
                    This is a demonstration website: the company, its services and its content are fictional.
                </p>
            </div>
        </section>
    );
}