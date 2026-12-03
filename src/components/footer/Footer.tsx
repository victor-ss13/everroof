import styles from "./Footer.module.scss";

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <p>© {year} EverRoof. Fictional company, demo website.</p>
        </footer>
    );
}