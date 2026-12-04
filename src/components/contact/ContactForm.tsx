"use client";

import type { ComponentProps } from "react";
import styles from "./Contact.module.scss";

export default function ContactForm({ phone }: { phone: string }) {
    const handleSubmit: ComponentProps<"form">["onSubmit"] = (event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const message = `Hi, my name is ${data.get("name")}.
        Service: ${data.get("service")}
        ${data.get("message")}`;
        const url =  `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
        window.open(url, "_blank", "noopener,noreferrer");
    };

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <label htmlFor="name">Name</label>
            <input id="name" name="name" autoComplete="name" required />

            <label htmlFor="service">Service</label>
            <select name="service" id="service">
                <option>Roof Repair</option>
                <option>Roof Replacement</option>
                <option>Roof Inspection</option>
            </select>

            <label htmlFor="message">Message</label>
            <textarea name="message" id="message" rows={4} required />

            <button type="submit" disabled={!phone}>Continue on WhatsApp</button>
            <p className={styles.hint}>
                WhatsApp will open with your message ready. Press send there to deliver it.
            </p>
        </form>
    );
}