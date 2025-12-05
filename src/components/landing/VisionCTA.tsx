"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { Sparkles, ArrowRight } from "lucide-react";
import styles from "./VisionCTA.module.css";

const VisionCTA = () => {
    return (
        <>
            {/* Vision Section */}
            <section className={styles.visionSection}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.visionContent}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className={styles.globeWrapper}>
                            <motion.div
                                className={styles.globe}
                                animate={{ rotateY: 360 }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            >
                                🌍
                            </motion.div>
                            <div className={styles.dataBeams}>
                                {[...Array(8)].map((_, i) => (
                                    <div
                                        key={i}
                                        className={styles.beam}
                                        style={{ transform: `rotate(${i * 45}deg)` }}
                                    />
                                ))}
                            </div>
                        </div>

                        <div className={styles.visionText}>
                            <h2 className={styles.visionTitle}>Our Vision</h2>
                            <p className={styles.visionDescription}>
                                Ro'ya aims to <strong>eliminate data illiteracy globally</strong>.
                                <br />
                                <br />
                                Our mission is to let every human understand their data —
                                no matter their background, language, or technical level.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Final CTA Section */}
            <section className={styles.ctaSection}>
                <div className={styles.container}>
                    <motion.div
                        className={styles.ctaContent}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <div className={styles.ctaGlow} />
                        <h2 className={styles.ctaTitle}>
                            Your data already has <span className={styles.glowText}>answers</span>.
                            <br />
                            Ro'ya helps you see them.
                        </h2>
                        <Link href="/dashboard">
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button size="lg" className={styles.ctaButton}>
                                    <Sparkles size={24} />
                                    Start Now – See Your Data
                                    <ArrowRight size={24} />
                                </Button>
                            </motion.div>
                        </Link>
                    </motion.div>
                </div>
            </section>
        </>
    );
};

export default VisionCTA;
