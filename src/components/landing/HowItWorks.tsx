"use client";

import React from "react";
import { motion } from "framer-motion";
import styles from "./HowItWorks.module.css";
import { UploadCloud, Eraser, MessageSquare, FileText } from "lucide-react";

const steps = [
    {
        id: 1,
        icon: <UploadCloud size={32} />,
        title: "Upload Data",
        description: "Drag & drop your Excel or CSV files. We handle large datasets securely.",
    },
    {
        id: 2,
        icon: <Eraser size={32} />,
        title: "Auto-Clean",
        description: "AI automatically detects and fixes errors, duplicates, and missing values.",
    },
    {
        id: 3,
        icon: <MessageSquare size={32} />,
        title: "Ask AI",
        description: "Chat with your data. Ask questions like 'Show me sales trends' in English or Arabic.",
    },
    {
        id: 4,
        icon: <FileText size={32} />,
        title: "Get Reports",
        description: "Export professional PDF reports and dashboards instantly.",
    },
];

const HowItWorks = () => {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <motion.h2
                    className={styles.heading}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    How it works
                </motion.h2>

                <div className={styles.steps}>
                    {steps.map((step, index) => (
                        <div key={step.id} className={styles.stepWrapper}>
                            <motion.div
                                className={styles.stepCard}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                            >
                                <div className={styles.number}>{step.id}</div>
                                <div className={styles.icon}>{step.icon}</div>
                                <h3 className={styles.title}>{step.title}</h3>
                                <p className={styles.description}>{step.description}</p>
                            </motion.div>
                            {index < steps.length - 1 && (
                                <div className={styles.connector}></div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
