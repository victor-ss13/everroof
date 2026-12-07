import { phone } from "@/lib/contact";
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
      {/* "container" é a classe global; styles.inner é a do módulo. Dá para combinar as duas. */}
      <div className={`container ${styles.inner}`}>
        <a href="#" className={styles.brand}>EverRoof</a>

        <nav aria-label="Main" className={styles.nav}>
          <ul className={styles.list}>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={styles.link}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Sem número configurado, o botão não aparece (mesma regra do Contact). */}
        {phone && (
          <a href={`tel:+${phone}`} className={styles.call}>Call us</a>
        )}
      </div>
    </header>
  );
}