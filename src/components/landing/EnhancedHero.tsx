"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { ArrowRight, Eye, Sparkles } from "lucide-react";
import styles from "./EnhancedHero.module.css";

const EnhancedHero = () => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <section className={styles.hero}>
            {/* Animated Background */}
            <div className={styles.bgWrapper}>
                <div className={styles.bgGradient} />
                <div className={styles.gridPattern} />
                {mounted && (
                    <div className={styles.particlesContainer}>
                        {[...Array(30)].map((_, i) => (
                            <motion.div
                                key={i}
                                className={styles.particle}
                                initial={{
                                    x: Math.random() * 1200,
                                    y: Math.random() * 800,
                                    opacity: 0
                                }}
                                animate={{
                                    y: [null, Math.random() * -500],
                                    opacity: [0, 1, 0]
                                }}
                                transition={{
                                    duration: 3 + Math.random() * 2,
                                    repeat: Infinity,
                                    delay: Math.random() * 2
                                }}
                            />
                        ))}
                    </div>
                )}
            </div>

            <div className={styles.container}>
                {/* Floating Eye Logo */}
                <motion.div
                    className={styles.floatingEye}
                    animate={{
                        y: [-20, 20, -20],
                        rotateY: [0, 360]
                    }}
                    transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                >
                    <div className={styles.eyeGlow}>
                        <img src="/roya-logo.jpg" alt="Ro'ya Logo" style={{ width: '80px', height: '80px', objectFit: 'contain', mixBlendMode: 'screen' }} />
                    </div>
                    <div className={styles.scanLine} />
                </motion.div>

                {/* Main Content */}
                <div className={styles.content}>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className={styles.title}>
                            Turn Data Into <span className={styles.glowText}>Decisions</span>
                            <br />
                            <span className={styles.subtitle}>No Code. No Limits.</span>
                        </h1>
                    </motion.div>

                    <motion.p
                        className={styles.description}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <span className={styles.highlight}>Data should be for everyone, not just programmers.</span>
                        <br />
                        Upload your file. Ask in your language. Understand everything.
                    </motion.p>

                    <motion.div
                        className={styles.ctaButtons}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <Link href="/dashboard">
                            <Button size="lg" className={styles.primaryCta}>
                                <Sparkles size={20} />
                                Try Live Demo
                            </Button>
                        </Link>
                        <Button size="lg" variant="outline" className={styles.secondaryCta}>
                            Watch How It Works
                            <motion.div
                                animate={{ x: [0, 5, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                <ArrowRight size={20} />
                            </motion.div>
                        </Button>
                    </motion.div>
                </div>

                {/* Animated Data Visualization */}
                <motion.div
                    className={styles.visualization}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.6 }}
                >
                    <div className={styles.excelSheet}>
                        {[...Array(6)].map((_, i) => (
                            <motion.div
                                key={i}
                                className={styles.excelRow}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.8 + i * 0.1 }}
                            >
                                <div className={styles.cell} />
                                <div className={styles.cell} />
                                <div className={styles.cell} />
                            </motion.div>
                        ))}
                    </div>

                    <motion.div
                        className={styles.transformArrow}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.5 }}
                    >
                        →
                    </motion.div>

                    <motion.div
                        className={styles.chartPreview}
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1.7 }}
                    >
                        <div className={styles.miniChart}>
                            {[60, 80, 45, 90, 70].map((height, i) => (
                                <motion.div
                                    key={i}
                                    className={styles.chartBar}
                                    initial={{ height: 0 }}
                                    animate={{ height: `${height}%` }}
                                    transition={{ delay: 2 + i * 0.1, duration: 0.5 }}
                                />
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default EnhancedHero;
