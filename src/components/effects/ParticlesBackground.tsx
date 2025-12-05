"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import styles from "./ParticlesBackground.module.css";

interface ParticlesBackgroundProps {
    count?: number;
    color?: string;
    className?: string;
}

const ParticlesBackground: React.FC<ParticlesBackgroundProps> = ({
    count = 20,
    color = "rgba(0, 229, 255, 0.3)",
    className = ""
}) => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <div className={`${styles.container} ${className}`}>
            {[...Array(count)].map((_, i) => (
                <motion.div
                    key={i}
                    className={styles.particle}
                    style={{
                        background: color,
                        width: Math.random() * 3 + 1 + "px",
                        height: Math.random() * 3 + 1 + "px",
                    }}
                    initial={{
                        x: Math.random() * 100 + "vw",
                        y: Math.random() * 100 + "vh",
                        opacity: 0,
                    }}
                    animate={{
                        y: [null, Math.random() * -100 + "vh"],
                        opacity: [0, 0.8, 0],
                    }}
                    transition={{
                        duration: Math.random() * 10 + 10,
                        repeat: Infinity,
                        ease: "linear",
                        delay: Math.random() * 5,
                    }}
                />
            ))}
        </div>
    );
};

export default ParticlesBackground;
