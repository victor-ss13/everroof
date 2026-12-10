import ContactForm from "./ContactForm";
import styles from "./Contact.module.scss";
import { phone, email } from "@/lib/contact";
import { PhoneIcon, MailIcon } from "./ContactIcons";
import { Reveal } from "@/components/motion/Reveal";

export default function Contact() {
  return (
    <section
      id="contact"
      className={styles.contact}
      aria-labelledby="contact-title"
    >
      <div className={`container ${styles.inner}`}>
        <div className={styles.intro}>
          <h2 id="contact-title">Contact us</h2>
          <p className={styles.lead}>
            Tell us about your roof. The form opens WhatsApp with your message
            ready, or you can reach us directly.
          </p>

          <ul className={styles.channels} role="list">
            {phone && (
              <li className={styles.channel}>
                <span className={styles.channelLabel}>Phone</span>
                <a href={`tel:+${phone}`}>
                  <PhoneIcon className={styles.icon} />
                  <span>Call us</span>
                </a>
              </li>
            )}
            <li className={styles.channel}>
              <span className={styles.channelLabel}>Email</span>
              <a href={`mailto:${email}`}>
                <MailIcon className={styles.icon} />
                <span>{email}</span>
              </a>
            </li>
          </ul>
        </div>

        <Reveal>
          <ContactForm phone={phone} />
        </Reveal>
      </div>
    </section>
  );
}
