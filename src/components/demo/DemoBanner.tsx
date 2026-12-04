import styles from "./DemoBanner.module.scss";

export default function DemoBanner() {
    return (
        <aside className={styles.banner} aria-label="Demo notice">
            <strong>Demo project:</strong> EverRoof is a fictional company created for portfolio purposes.
        </aside>
    );
}