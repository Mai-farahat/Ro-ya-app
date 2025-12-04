"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import { CheckCircle, AlertTriangle, RefreshCw, ArrowRight, Eraser } from "lucide-react";
import styles from "./cleaning.module.css";
import Link from "next/link";

export default function CleaningPage() {
    const [step, setStep] = useState(0);
    const [stats, setStats] = useState({ duplicates: 0, nulls: 0, standardized: 0 });

    useEffect(() => {
        const timer = setInterval(() => {
            setStep((prev) => {
                if (prev >= 3) {
                    clearInterval(timer);
                    return 3;
                }
                return prev + 1;
            });

            setStats(prev => ({
                duplicates: prev.duplicates + Math.floor(Math.random() * 5),
                nulls: prev.nulls + Math.floor(Math.random() * 3),
                standardized: prev.standardized + Math.floor(Math.random() * 10)
            }));
        }, 1500);

        return () => clearInterval(timer);
    }, []);

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>AI Auto-Cleaning</h1>
            <p className={styles.subtitle}>Optimizing your dataset for analysis</p>

            <div className={styles.grid}>
                <GlassCard className={styles.statusCard}>
                    <div className={styles.animationWrapper}>
                        <motion.div
                            className={styles.scanner}
                            animate={{ top: ["0%", "100%", "0%"] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        />
                        <div className={styles.rows}>
                            {[1, 2, 3, 4, 5, 6].map((row) => (
                                <div key={row} className={styles.row}>
                                    <div className={styles.cell}></div>
                                    <div className={styles.cell}></div>
                                    <div className={styles.cell}></div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className={styles.statusText}>
                        {step < 3 ? (
                            <>
                                <RefreshCw className={styles.spin} size={20} />
                                <span>Scanning and fixing data errors...</span>
                            </>
                        ) : (
                            <>
                                <CheckCircle className={styles.success} size={20} />
                                <span>Cleaning Complete!</span>
                            </>
                        )}
                    </div>
                </GlassCard>

                <div className={styles.statsColumn}>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <GlassCard className={styles.statCard}>
                            <div className={styles.statIcon} style={{ background: "rgba(255, 95, 109, 0.1)", color: "#FF5F6D" }}>
                                <Eraser size={24} />
                            </div>
                            <div className={styles.statContent}>
                                <h3>{step >= 1 ? 23 : stats.duplicates}</h3>
                                <p>Duplicates Removed</p>
                            </div>
                            {step >= 1 && <CheckCircle size={16} className={styles.check} />}
                        </GlassCard>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <GlassCard className={styles.statCard}>
                            <div className={styles.statIcon} style={{ background: "rgba(255, 188, 5, 0.1)", color: "#FFBC05" }}>
                                <AlertTriangle size={24} />
                            </div>
                            <div className={styles.statContent}>
                                <h3>{step >= 2 ? 14 : stats.nulls}</h3>
                                <p>Null Values Fixed</p>
                            </div>
                            {step >= 2 && <CheckCircle size={16} className={styles.check} />}
                        </GlassCard>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 }}
                    >
                        <GlassCard className={styles.statCard}>
                            <div className={styles.statIcon} style={{ background: "rgba(0, 229, 255, 0.1)", color: "#00E5FF" }}>
                                <RefreshCw size={24} />
                            </div>
                            <div className={styles.statContent}>
                                <h3>{step >= 3 ? "100%" : `${stats.standardized}%`}</h3>
                                <p>Dates Standardized</p>
                            </div>
                            {step >= 3 && <CheckCircle size={16} className={styles.check} />}
                        </GlassCard>
                    </motion.div>
                </div>
            </div>

            <div className={styles.actions}>
                <Link href="/dashboard">
                    <Button size="lg" disabled={step < 3} icon={<ArrowRight size={20} />}>
                        Proceed to Analysis
                    </Button>
                </Link>
            </div>
        </div>
    );
}
