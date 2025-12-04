"use client";

import React from "react";
import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import { Database, AlertCircle, CheckCircle, BarChart2, TrendingUp, PieChart, Activity } from "lucide-react";
import styles from "./dashboard.module.css";

const metrics = [
    { label: "Total Rows", value: "12,450", icon: <Database size={20} color="#00E5FF" />, change: "+12%" },
    { label: "Total Columns", value: "24", icon: <BarChart2 size={20} color="#7F5BFF" />, change: "0%" },
    { label: "Missing Values", value: "142", icon: <AlertCircle size={20} color="#FF5F6D" />, change: "-5%" },
    { label: "Clean Score", value: "94%", icon: <CheckCircle size={20} color="#00C896" />, change: "+2%" },
];

export default function DashboardPage() {
    return (
        <div className={styles.container}>
            {/* Metrics Grid */}
            <div className={styles.metricsGrid}>
                {metrics.map((metric, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <GlassCard className={styles.metricCard}>
                            <div className={styles.metricHeader}>
                                <span className={styles.metricLabel}>{metric.label}</span>
                                <div className={styles.metricIcon}>{metric.icon}</div>
                            </div>
                            <div className={styles.metricValue}>{metric.value}</div>
                            <div className={styles.metricChange}>
                                <span className={metric.change.startsWith("+") ? styles.positive : styles.negative}>
                                    {metric.change}
                                </span>
                                <span className={styles.changeLabel}>vs last upload</span>
                            </div>
                        </GlassCard>
                    </motion.div>
                ))}
            </div>

            {/* AI Insight */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
            >
                <GlassCard className={styles.insightCard}>
                    <div className={styles.insightHeader}>
                        <div className={styles.aiIcon}>
                            <div className={styles.pulse}></div>
                            <Activity size={24} />
                        </div>
                        <h3>AI Insight</h3>
                    </div>
                    <p className={styles.insightText}>
                        "Sales peaked in <span className={styles.highlight}>February</span>, but dropped by 15% in April.
                        Recommend focusing marketing efforts in <span className={styles.highlight}>Q1</span> to sustain momentum."
                    </p>
                </GlassCard>
            </motion.div>

            {/* Charts Grid */}
            <div className={styles.chartsGrid}>
                <GlassCard className={styles.chartCard}>
                    <div className={styles.chartHeader}>
                        <h3>Monthly Trend</h3>
                        <TrendingUp size={20} className={styles.chartIcon} />
                    </div>
                    <div className={styles.chartPlaceholder}>
                        {/* Placeholder for Line Chart */}
                        <div className={styles.lineChart}>
                            <svg viewBox="0 0 100 40" className={styles.chartSvg}>
                                <path d="M0 30 Q 20 10, 40 25 T 80 15 T 100 20" fill="none" stroke="#00E5FF" strokeWidth="2" />
                                <path d="M0 30 Q 20 10, 40 25 T 80 15 T 100 20 L 100 40 L 0 40 Z" fill="url(#gradient)" opacity="0.2" />
                                <defs>
                                    <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#00E5FF" />
                                        <stop offset="100%" stopColor="transparent" />
                                    </linearGradient>
                                </defs>
                            </svg>
                        </div>
                    </div>
                </GlassCard>

                <GlassCard className={styles.chartCard}>
                    <div className={styles.chartHeader}>
                        <h3>Category Distribution</h3>
                        <PieChart size={20} className={styles.chartIcon} />
                    </div>
                    <div className={styles.chartPlaceholder}>
                        {/* Placeholder for Pie Chart */}
                        <div className={styles.pieChart}>
                            <div className={styles.pieSegment1}></div>
                            <div className={styles.pieSegment2}></div>
                            <div className={styles.pieSegment3}></div>
                        </div>
                    </div>
                </GlassCard>
            </div>
        </div>
    );
}
