"use client";

import React from "react";
import { motion } from "framer-motion";
import { Upload, Sparkles, Brain, BarChart, MessageSquare, Check, Eye } from "lucide-react";
import styles from "./AIFlowchart.module.css";

const steps = [
    { icon: <Upload size={28} />, title: "Upload Data", number: "01" },
    { icon: <Sparkles size={28} />, title: "AI Cleaning", number: "02" },
    { icon: <Brain size={28} />, title: "AI Understanding", number: "03" },
    { icon: <BarChart size={28} />, title: "Smart Charts", number: "04" },
    { icon: <MessageSquare size={28} />, title: "Chat With Your Data", number: "05" },
    { icon: <Check size={28} />, title: "Decision Ready", number: "06" }
];

const AIFlowchart = () => {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className={styles.title}>How Ro'ya Thinks About Your Data</h2>
                    <p className={styles.subtitle}>
                        Not just analysis… <span className={styles.highlight}>intelligence in motion</span>.
                    </p>
                </motion.div>

                <div className={styles.flowchart}>
                    {/* Connecting Lines */}
                    <svg className={styles.connectionLines} viewBox="0 0 200 1000">
                        <defs>
                            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor="var(--secondary-color)" />
                                <stop offset="100%" stopColor="var(--accent-color)" />
                            </linearGradient>
                        </defs>
                        <path
                            d="M100 0 L100 1000"
                            stroke="url(#lineGradient)"
                            strokeWidth="2"
                            fill="none"
                            strokeDasharray="10,5"
                        />
                    </svg>

                    {/* Animated Eye traveling along path */}
                    <motion.div
                        className={styles.travelingEye}
                        initial={{ top: "0%" }}
                        animate={{ top: "100%" }}
                        transition={{
                            duration: 10,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                    >
                        <Eye size={24} className={styles.eyeIcon} />
                    </motion.div>

                    {/* Steps */}
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            className={styles.stepWrapper}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15 }}
                        >
                            <div className={styles.step}>
                                <div className={styles.stepNumber}>{step.number}</div>
                                <div className={styles.stepIcon}>
                                    {step.icon}
                                </div>
                                <h3 className={styles.stepTitle}>{step.title}</h3>
                                <div className={styles.pulse} />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AIFlowchart;
