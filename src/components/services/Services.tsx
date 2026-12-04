import styles from "./Services.module.scss";

const services = [
    {
        title: "Roof Repair",
        description: "Fixing leaks, broken titles and damaged flashing.",
    },
    {
        title: "Roof Replacement",
        description: "Removing an old roof and installing a new one.",
    },
    {
        title: "Roof Inspections",
        descriptions: "Checking the condition of your roof and spotting problems early.",
    },
];

export default function Services() {
    return (
        <section id="services" className={styles.services}>
            <h2>Our Services</h2>
            <ul className={styles.grid}>
                {services.map((service) => (
                    <li key={service.title} className={styles.card}>
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>
                    </li>
                ))}
            </ul>
        </section>
    );
}