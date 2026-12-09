"use client"; // tem estado (aberto/fechado) e eventos: precisa rodar no navegador

import { useEffect, useRef, useState } from "react";
import styles from "./NavMenu.module.scss";

type NavLink = { href: string; label: string };

export default function NavMenu({ links }: { links: NavLink[] }) {
  const [open, setOpen] = useState(false); // o menu está aberto?
  const buttonRef = useRef<HTMLButtonElement>(null); // referência ao botão (como @ViewChild)
  const rootRef = useRef<HTMLDivElement>(null);

  // Enquanto o menu estiver aberto, Esc fecha e devolve o foco ao botão.
  useEffect(() => {
    if (!open) return; // fechado: não instala nada

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    function isOutside(target: EventTarget | null) {
      return !rootRef.current?.contains(target as Node);
    }

    function onPointerDown(event: PointerEvent) {
      if (isOutside(event.target)) setOpen(false);
    }

    function onFocusIn(event: FocusEvent) {
      if (isOutside(event.target)) setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [open]); // roda de novo sempre que `open` muda

  return (
    <div ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls="primary-nav"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Close" : "Menu"}
      </button>

      <nav
        id="primary-nav"
        className={styles.nav}
        data-open={open}
        aria-label="Primary"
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
