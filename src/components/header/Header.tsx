import styles from "./Header.module.scss";

const links = [
    { href: "#services", label: "Services" },
    { href: "#about", label: "About" },
    { href: "#gallery", label: "Gallery" },
    { href: "#testimonials", label: "Testimonials" },
    { href: "#contact", label: "Contact" },
];

export default function Header() {
    return (
        <header className={styles.header}>
            <a href="#" className={styles.brand}>EverRoof</a>
            <nav aria-label="Main">
                <ul className={styles.list}>
                    {links.map((link) => (
                        <li key={link.href}>
                            <a href={link.href} className={styles.link}>{link.label}</a>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}