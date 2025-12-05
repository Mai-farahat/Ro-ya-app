"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Store, LineChart, Globe } from "lucide-react";
import styles from "./Personas.module.css";

const personas = [
    {
        icon: <GraduationCap size={40} />,
        emoji: "🎓",
        title: "Student",
        description: "Understand research data easily",
        color: "#00E5FF"
    },
    {
        icon: <Store size={40} />,
        emoji: "🏪",
        title: "Business Owner",
        description: "Know what to sell more",
        color: "#7F5BFF"
    },
    {
        icon: <LineChart size={40} />,
        emoji: "📊",
        title: "Analyst",
        description: "Get work done 10x faster",
        color: "#00C896"
    },
    {
        icon: <Globe size={40} />,
        emoji: "🌍",
        title: "NGO",
        description: "Turn numbers into impact",
        color: "#FF5F6D"
    }
];

const Personas = () => {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className={styles.title}>Who Is Ro'ya For?</h2>
                    <p className={styles.subtitle}>
                        Anyone with data. Everyone with questions.
                    </p>
                </motion.div>

                <div className={styles.personasGrid}>
                    {personas.map((persona, index) => (
                        <motion.div
                            key={index}
                            className={styles.personaCard}
                            initial={{ opacity: 0, y: 50, rotateX: -20 }}
                            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15 }}
                            whileHover={{
                                y: -10,
                                scale: 1.05
                            }}
                        >
                            <div className={styles.cardBg} style={{ background: `radial-gradient(circle at top, ${persona.color}20, transparent)` }} />
                            <div className={styles.emojiWrapper}>
                                <span className={styles.emoji}>{persona.emoji}</span>
                            </div>
                            <h3 className={styles.personaTitle}>{persona.title}</h3>
                            <p className={styles.personaDescription}>{persona.description}</p>
                            <div className={styles.personaGlow} style={{ boxShadow: `0 0 60px ${persona.color}40` }} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Personas;
