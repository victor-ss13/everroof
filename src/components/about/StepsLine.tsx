"use client";

import { motion, useScroll } from "motion/react";
import { useRef, type ReactNode } from "react";
import styles from "./StepsLine.module.scss";

export function StepsLine({ children }: { children: ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start 0.75", "end 0.5"],
    });

    return (
        <div ref={ref} className={styles.wrapper}>
            {children}
            <motion.span 
                aria-hidden="true"
                className={styles.line}
                style={{ scaleY: scrollYProgress }}
            />
        </div>
    );
}