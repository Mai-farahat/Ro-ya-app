"use client";

import React from "react";
import { motion } from "framer-motion";
import { Database, Sparkles, Brain, BarChart, MessageSquare, Check, Eye } from "lucide-react";
import styles from "./CircularFlowchart.module.css";

const steps = [
    {
        icon: <Database size={28} />,
        title: "Choose Data Connection",
        subtitle: "Excel • CSV • Database • API",
        number: "01",
        angle: 0
    },
    {
        icon: <Sparkles size={28} />,
        title: "AI Cleaning",
        subtitle: "Auto-fix errors",
        number: "02",
        angle: 60
    },
    {
        icon: <Brain size={28} />,
        title: "AI Understanding",
        subtitle: "Deep analysis",
        number: "03",
        angle: 120
    },
    {
        icon: <BarChart size={28} />,
        title: "Smart Charts",
        subtitle: "Visual insights",
        number: "04",
        angle: 180
    },
    {
        icon: <MessageSquare size={28} />,
        title: "Chat With Data",
        subtitle: "Ask questions",
        number: "05",
        angle: 240
    },
    {
        icon: <Check size={28} />,
        title: "Decision Ready",
        subtitle: "Actionable results",
        number: "06",
        angle: 300
    }
];

const CircularFlowchart = () => {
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

                <div className={styles.circleWrapper}>
                    {/* Center Eye */}
                    <motion.div
                        className={styles.centerEye}
                        animate={{ rotateY: 360 }}
                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    >
                        <Eye size={64} className={styles.eyeIcon} />
                        <div className={styles.eyeGlow} />
                    </motion.div>

                    {/* Circular Path */}
                    <svg className={styles.circlePath} viewBox="0 0 400 400">
                        <defs>
                            <linearGradient id="circleGradient">
                                <stop offset="0%" stopColor="var(--secondary-color)" />
                                <stop offset="50%" stopColor="var(--accent-color)" />
                                <stop offset="100%" stopColor="var(--secondary-color)" />
                            </linearGradient>
                        </defs>
                        <circle
                            cx="200"
                            cy="200"
                            r="150"
                            fill="none"
                            stroke="url(#circleGradient)"
                            strokeWidth="2"
                            strokeDasharray="10,5"
                            opacity="0.5"
                        />
                    </svg>

                    {/* Steps positioned in circle */}
                    {steps.map((step, index) => {
                        const radius = 180;
                        const centerX = 200;
                        const centerY = 200;
                        const angleRad = (step.angle * Math.PI) / 180;
                        const x = centerX + radius * Math.cos(angleRad - Math.PI / 2);
                        const y = centerY + radius * Math.sin(angleRad - Math.PI / 2);

                        return (
                            <motion.div
                                key={index}
                                className={styles.stepNode}
                                style={{
                                    left: `${(x / 400) * 100}%`,
                                    top: `${(y / 400) * 100}%`
                                }}
                                initial={{ opacity: 0, scale: 0 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.15 }}
                                whileHover={{ scale: 1.1 }}
                            >
                                <div className={styles.step}>
                                    <div className={styles.stepNumber}>{step.number}</div>
                                    <div className={styles.stepIcon}>{step.icon}</div>
                                    <h3 className={styles.stepTitle}>{step.title}</h3>
                                    <p className={styles.stepSubtitle}>{step.subtitle}</p>
                                    <div className={styles.pulse} />
                                </div>
                            </motion.div>
                        );
                    })}

                    {/* Animated particles rotating */}
                    {[...Array(12)].map((_, i) => (
                        <motion.div
                            key={i}
                            className={styles.particle}
                            animate={{
                                rotate: 360
                            }}
                            transition={{
                                duration: 20,
                                repeat: Infinity,
                                ease: "linear",
                                delay: i * 0.5
                            }}
                            style={{
                                transformOrigin: "200px 200px"
                            }}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CircularFlowchart;
