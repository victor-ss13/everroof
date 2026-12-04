import ContactForm from "./ContactForm";
import styles from "./Contact.module.scss";

const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
const email = "info@everroof.example";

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