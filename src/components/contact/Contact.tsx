import ContactForm from "./ContactForm";
import styles from "./Contact.module.scss";
import { phone, email } from "@/lib/contact";

export default function Contact() {
  return (
    <section id="contact" className={styles.contact}>
      <h2>Contact Us</h2>
      <ContactForm phone={phone} />
      <p className={styles.other}>
        Prefer another way? {phone && <><a href={`tel:+${phone}`}>Call us</a> or </>}
        <a href={`mailto:${email}`}>{email}</a>
      </p>
    </section>
  );
}