"use client"; // tem estado (resultado do envio) e eventos

import { useState, type ComponentProps } from "react";
import styles from "./Contact.module.scss";

// União discriminada: o campo "kind" diz qual formato o objeto tem.
// Parecido com um switch por tipo no C#: o TypeScript sabe que "url" só existe em "blocked".
type Status =
  { kind: "idle" } | { kind: "opened" } | { kind: "blocked"; url: string };

export default function ContactForm({ phone }: { phone: string }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const handleSubmit: ComponentProps<"form">["onSubmit"] = (event) => {
    event.preventDefault(); // impede o recarregamento da página
    const data = new FormData(event.currentTarget);

    // cada item vira uma linha, sem espaços de indentação
    const message = [
      `Hi, my name is ${data.get("name")}.`,
      `Service: ${data.get("service")}`,
      data.get("message"),
    ].join("\n");

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    // Sem "noopener" aqui de propósito: com ele, o window.open SEMPRE retorna null,
    // e não daria para saber se a aba abriu. A proteção é feita na linha seguinte.
    const tab = window.open(url, "_blank");
    if (tab) tab.opener = null; // a nova aba não consegue controlar esta página

    setStatus(tab ? { kind: "opened" } : { kind: "blocked", url });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" autoComplete="name" required />
      </div>

      <div className={styles.field}>
        <label htmlFor="service">Service</label>
        <select id="service" name="service">
          <option>Roof Repair</option>
          <option>Roof Replacement</option>
          <option>Roof Inspection</option>
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={4} required />
      </div>

      <button type="submit" disabled={!phone}>
        Continue on WhatsApp
      </button>

      <p className={styles.hint}>
        {phone
          ? "WhatsApp will open with your message ready. Press send there to deliver it."
          : "WhatsApp is not set up in this demo build. Please use email instead."}
      </p>

      {/* role="status": região "ao vivo"; o leitor de tela anuncia quando o texto muda.
          Ela precisa existir desde o início, mesmo vazia, para o anúncio funcionar. */}
      <p className={styles.status} role="status">
        {status.kind === "opened" &&
          "WhatsApp opened in a new tab. Press send there to deliver your message."}
        {status.kind === "blocked" && (
          <>
            Your browser blocked the new tab.{" "}
            <a href={status.url} target="_blank" rel="noopener noreferrer">
              Open WhatsApp
            </a>
          </>
        )}
      </p>
    </form>
  );
}
