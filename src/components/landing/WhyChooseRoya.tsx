"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, Languages, Sparkles, BarChart3, Users, Download, BookOpen, Lightbulb } from "lucide-react";
import styles from "./WhyChooseRoya.module.css";

const features = [
    {
        icon: <Code2 size={32} />,
        title: "No Coding Needed",
        description: "Analyze your data without writing a single line of code"
    },
    {
        icon: <Languages size={32} />,
        title: "Bilingual AI (Arabic + English)",
        description: "Ask your data questions in your own language"
    },
    {
        icon: <Sparkles size={32} />,
        title: "Auto Cleaning & Smart Insights",
        description: "We clean, fix, and understand your data automatically"
    },
    {
        icon: <BarChart3 size={32} />,
        title: "Instant Visual Dashboards",
        description: "Beautiful charts generated in seconds"
    },
    {
        icon: <Users size={32} />,
        title: "Built for Everyone",
        description: "Students. Startups. SMEs. Researchers. No barriers."
    },
    {
        icon: <Download size={32} />,
        title: "Export & Share",
        description: "One click to download reports and dashboards"
    },
    {
        icon: <BookOpen size={32} />,
        title: "Storytelling with Data",
        description: "Transform numbers into compelling narratives that drive action"
    },
    {
        icon: <Lightbulb size={32} />,
        title: "AI-Powered Recommendations",
        description: "Get actionable insights and smart suggestions based on your data"
    }
];

const WhyChooseRoya = () => {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className={styles.title}>Why Choose Ro'ya?</h2>
                    <p className={styles.subtitle}>
                        Not just another analytics tool. A complete AI-powered data companion.
                    </p>
                </motion.div>

                <div className={styles.cardsGrid}>
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            className={styles.cardWrapper}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{
                                scale: 1.05,
                                rotateY: 5,
                                rotateX: -5
                            }}
                        >
                            <div className={styles.card}>
                                <div className={styles.cardGlow} />
                                <div className={styles.iconWrapper}>
                                    {feature.icon}
                                </div>
                                <h3 className={styles.cardTitle}>{feature.title}</h3>
                                <p className={styles.cardDescription}>{feature.description}</p>
                                <div className={styles.checkmark}>✓</div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseRoya;
