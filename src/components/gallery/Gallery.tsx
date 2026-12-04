import Image from "next/image";
import photo1 from "@/assets/gallery/gallery-1.webp";
import photo2 from "@/assets/gallery/gallery-2.webp";
import photo3 from "@/assets/gallery/gallery-3.webp";
import photo4 from "@/assets/gallery/gallery-4.webp";
import photo5 from "@/assets/gallery/gallery-5.webp";
import photo6 from "@/assets/gallery/gallery-6.webp";
import styles from "./Gallery.module.scss";

const photos = [
    { src: photo1, alt: "House with an orange tile roof, a chimney and palm trees" },
    { src: photo2, alt: "Close-up of a clay tile roof ridge" },
    { src: photo3, alt: "Brick house with a dark shingle roof" },
    { src: photo4, alt: "Side profile of curved clay roof tiles" },
    { src: photo5, alt: "Suburban houses with tile roofs and solar panels" },
    { src: photo6, alt: "Red tile roof against a clear blue sky" },
];

export default function Gallery() {
    return (
        <section id="gallery" className={styles.gallery}>
            <h2>Gallery</h2>
            <p className={styles.notice}>
                Illustrative images from stock libraries. They are not EverRoof projects.
            </p>
            <ul className={styles.grid}>
                {photos.map((photo) => (
                    <li key={photo.alt}>
                        <Image src={photo.src} alt={photo.alt} className={styles.photo} />
                    </li>
                ))}
            </ul>
        </section>
    )
}