import { phone } from "@/lib/contact";
import styles from "./Header.module.scss";
import NavMenu from "./NavMenu";
import { navLinks } from "@/lib/navigation";

export default function Header() {
  return (
    <header className={styles.header}>
      {/* "container" é a classe global; styles.inner é a do módulo. Dá para combinar as duas. */}
      <div className={`container ${styles.inner}`}>
        <a href="#" className={styles.brand}>
          EverRoof
        </a>

        <NavMenu links={navLinks} />

        {/* Sem número configurado, o botão não aparece (mesma regra do Contact). */}
        {phone && (
          <a href={`tel:+${phone}`} className={styles.call}>
            Call us
          </a>
        )}
      </div>
    </header>
  );
}
