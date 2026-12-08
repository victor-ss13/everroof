import { phone, email } from "@/lib/contact";
import { PhoneIcon, MailIcon } from "../contact/ContactIcons";
import styles from "./Footer.module.scss";

export default function Footer() {
  // Export estático: o ano é calculado no BUILD, não na visita.
  // Um novo deploy (ou build) atualiza o valor.
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div>
          <a href="#" className={styles.brand}>
            EverRoof
          </a>
          <p className={styles.tagline}>
            Roof repair, replacement and inspections in Boca Raton, FL.
          </p>
        </div>

        <div>
          <h2 className={styles.heading}>Contact</h2>
          <ul className={styles.list} role="list">
            {phone && (
              <li>
                <a href={`tel:+${phone}`} className={styles.iconLink}>
                  <PhoneIcon className={styles.icon} />
                  <span>Call us</span>
                </a>
              </li>
            )}
            <li>
              <a href={`mailto:${email}`} className={styles.iconLink}>
                <MailIcon className={styles.icon} />
                <span>{email}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container">
        {/* aviso de demo: sempre visível */}
        <p className={styles.bottom}>
          © {year} EverRoof. Fictional company, demo website built for a
          portfolio.
        </p>
      </div>
    </footer>
  );
}
