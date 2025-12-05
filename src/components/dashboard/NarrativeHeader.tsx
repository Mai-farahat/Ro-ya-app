"use client";

import React from "react";
import { motion } from "framer-motion";
import styles from "./NarrativeHeader.module.css";
import { Sparkles, TrendingUp, AlertTriangle } from "lucide-react";

interface NarrativeHeaderProps {
    userName?: string;
    companyHealth?: number; // 0-100
    alerts?: number;
}

const NarrativeHeader: React.FC<NarrativeHeaderProps> = ({
    userName = "Mai",
    companyHealth = 94,
    alerts = 2
}) => {
    const hour = new Date().getHours();
    const timeOfDay = hour < 12 ? "Morning" : hour < 18 ? "Afternoon" : "Evening";

    return (
        <div className={styles.container}>
            <motion.div
                className={styles.greeting}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <h1>
                    Good {timeOfDay}, <span className={styles.name}>{userName}</span>.
                </h1>
                <motion.div
                    className={styles.badge}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5, type: "spring" }}
                >
                    <Sparkles size={14} />
                    <span>AI Analysis Complete</span>
                </motion.div>
            </motion.div>

            <motion.p
                className={styles.summary}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
            >
                Your business is performing <span className={styles.highlight}>exceptionally well</span> today.
                Revenue is trending <span className={styles.trend}><TrendingUp size={14} /> up 12%</span>,
                but there are <span className={styles.alert}>{alerts} critical insights</span> requiring your attention below.
            </motion.p>
        </div>
    );
};

export default NarrativeHeader;
