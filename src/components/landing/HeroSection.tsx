"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { ArrowRight, PlayCircle } from "lucide-react";
import styles from "./HeroSection.module.css";

const HeroSection = () => {
    return (
        <section className={styles.hero}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className={styles.title}>
                            Turn your data into <br />
                            <span className="text-gradient">decisions</span> — without code
                        </h1>
                    </motion.div>

                    <motion.p
                        className={styles.subtitle}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        Upload your Excel. Ask in Arabic or English. <br />
                        Let AI explain your data.
                    </motion.p>

                    <motion.div
                        className={styles.actions}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        <Link href="/dashboard">
                            <Button size="lg" icon={<ArrowRight size={20} />}>
                                Try Live Demo
                            </Button>
                        </Link>
                        <a href="#how-it-works">
                            <Button variant="outline" size="lg" icon={<PlayCircle size={20} />}>
                                How it works
                            </Button>
                        </a>
                    </motion.div>
                </div>

                <div className={styles.visual}>
                    <motion.div
                        className={styles.floatingCard}
                        animate={{ y: [0, -20, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    >
                        {/* Placeholder for 3D/Floating Elements */}
                        <div className={styles.chartPlaceholder}>
                            <div className={styles.bar1}></div>
                            <div className={styles.bar2}></div>
                            <div className={styles.bar3}></div>
                        </div>
                        <div className={styles.glow}></div>
                    </motion.div>
                </div>
            </div>

            {/* Background Particles/Glow */}
            <div className={styles.bgGlow}></div>
        </section>
    );
};

export default HeroSection;
