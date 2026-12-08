"use client"; // tem estado (aberto/fechado) e eventos: precisa rodar no navegador

import { useEffect, useRef, useState } from "react";
import styles from "./NavMenu.module.scss";

type NavLink = { href: string; label: string };

export default function NavMenu({ links }: { links: NavLink[] }) {
  const [open, setOpen] = useState(false); // o menu está aberto?
  const buttonRef = useRef<HTMLButtonElement>(null); // referência ao botão (como @ViewChild)

  // Enquanto o menu estiver aberto, Esc fecha e devolve o foco ao botão.
  useEffect(() => {
    if (!open) return; // fechado: não instala nada

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown); // limpeza (como ngOnDestroy)
  }, [open]); // roda de novo sempre que `open` muda

  return (
    <div>
      <button
        ref={buttonRef}
        type="button"
        className={styles.toggle}
        aria-expanded={open} // leitor de tela anuncia "expandido/recolhido"
        aria-controls="main-menu" // aponta para o painel que o botão controla
        onClick={() => setOpen((prev) => !prev)} // usa o valor anterior: forma segura de alternar
      >
        {open ? "Close" : "Menu"}
      </button>

      <nav
        id="main-menu"
        aria-label="Main"
        className={styles.nav}
        data-open={open}
      >
        <ul className={styles.list}>
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={styles.link}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
