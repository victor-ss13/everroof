"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef, useState } from "react";
import styles from "./Gallery.module.scss";

type Photo = { src: StaticImageData; alt: string };

export default function GalleryGrid({ photos }: { photos: Photo[] }) {
  const [current, setCurrent] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  function open(index: number) {
    setCurrent(index);
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
  }

  const photo = current === null ? null : photos[current];

  return (
    <>
      <ul className={styles.grid} role="list">
        {photos.map((item, index) => (
          <li key={item.alt} className={styles.cell}>
            <button
              type="button"
              className={styles.thumb}
              aria-label={`View larger: ${item.alt}`}
              aria-haspopup="dialog"
              onClick={() => open(index)}
            >
              {/* alt vazio: o botão já tem nome (aria-label); evita leitura duplicada */}
              <Image src={item.src} alt="" className={styles.photo} />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-label="Photo viewer"
        onClose={() => setCurrent(null)} // vale para Esc, botão Close e clique fora
        onClick={(event) => {
          // clique no fundo escuro: o alvo é o próprio <dialog>, não o conteúdo
          if (event.target === event.currentTarget) close();
        }}
      >
        {photo && (
          <figure className={styles.panel}>
            <button
              type="button"
              className={styles.close}
              onClick={close}
              autoFocus
            >
              Close
            </button>
            <Image
              src={photo.src}
              alt={photo.alt}
              loading="eager"
              className={styles.large}
            />
            <figcaption className={styles.caption}>
              Illustrative photo · {photo.alt}
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
