"use client";

import React from "react";
import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import { AlertTriangle, TrendingUp, Users, ArrowRight, Zap } from "lucide-react";
import styles from "./AICommandCenter.module.css";

const insights = [
    {
        id: 1,
        type: "critical",
        title: "Churn Risk Detected",
        description: "Customer retention in 'Middle East' region dropped by 5% this week.",
        action: "Launch Retention Campaign",
        icon: <AlertTriangle size={20} />,
        color: "var(--warning-color)"
    },
    {
        id: 2,
        type: "opportunity",
        title: "Revenue Opportunity",
        description: "'Smart Watch Pro' is trending. Increasing stock could boost sales by 15%.",
        action: "Optimize Inventory",
        icon: <TrendingUp size={20} />,
        color: "var(--success-color)"
    },
    {
        id: 3,
        type: "info",
        title: "New User Segment",
        description: "AI identified a new high-value persona: 'Tech-Savvy Professionals'.",
        action: "View Persona",
        icon: <Users size={20} />,
        color: "var(--secondary-color)"
    }
];

const AICommandCenter: React.FC = () => {
    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div className={styles.titleWrapper}>
                    <div className={styles.pulseIcon}>
                        <Zap size={20} fill="currentColor" />
                    </div>
                    <h2>AI Command Center</h2>
                </div>
                <span className={styles.subtitle}>3 Actionable Insights Available</span>
            </div>

            <div className={styles.grid}>
                {insights.map((insight, idx) => (
                    <motion.div
                        key={insight.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.15 }}
                        whileHover={{ scale: 1.02 }}
                    >
                        <GlassCard className={styles.card} style={{ borderLeft: `4px solid ${insight.color}` }}>
                            <div className={styles.cardHeader}>
                                <div className={styles.iconWrapper} style={{ color: insight.color, background: `${insight.color}20` }}>
                                    {insight.icon}
                                </div>
                                <span className={styles.type}>{insight.type.toUpperCase()}</span>
                            </div>

                            <h3 className={styles.cardTitle}>{insight.title}</h3>
                            <p className={styles.cardDesc}>{insight.description}</p>

                            <Button size="sm" className={styles.actionBtn} style={{ marginTop: 'auto' }}>
                                {insight.action} <ArrowRight size={14} />
                            </Button>
                        </GlassCard>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default AICommandCenter;
