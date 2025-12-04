"use client";

import React from "react";
import GlassCard from "@/components/ui/GlassCard";
import { Sparkles, BarChart3, Languages, Zap } from "lucide-react";
import styles from "./FeaturesGrid.module.css";
import { motion } from "framer-motion";

const features = [
    {
        icon: <Zap size={32} color="#00E5FF" />,
        title: "Auto-Cleaning",
        description: "Fix duplicates, missing values, and formatting errors instantly with AI.",
    },
    {
        icon: <Sparkles size={32} color="#7F5BFF" />,
        title: "AI Insights",
        description: "Ask questions in plain English or Arabic and get deep analysis.",
    },
    {
        icon: <BarChart3 size={32} color="#00C896" />,
        title: "Smart Charts",
        description: "Visualize trends automatically with beautiful, interactive charts.",
    },
    {
        icon: <Languages size={32} color="#FF5F6D" />,
        title: "Bilingual Support",
        description: "Full support for Arabic and English data processing and UI.",
    },
];

const FeaturesGrid = () => {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <motion.h2
                    className={styles.heading}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Why choose <span className="text-gradient">Ro’ya</span>?
                </motion.h2>

                <div className={styles.grid}>
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <GlassCard className={styles.card} hoverEffect={true}>
                                <div className={styles.iconWrapper}>{feature.icon}</div>
                                <h3 className={styles.title}>{feature.title}</h3>
                                <p className={styles.description}>{feature.description}</p>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturesGrid;
