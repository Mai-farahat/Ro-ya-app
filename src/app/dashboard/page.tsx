"use client";

import React from "react";
import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import { Table, AlertTriangle, TrendingUp, BarChart2, Eye } from "lucide-react";
import styles from "./dashboard.module.css";
import organizationData from "@/data/mockData";
import ParticlesBackground from "@/components/effects/ParticlesBackground";
import AnimatedCounter from "@/components/effects/AnimatedCounter";
import NarrativeHeader from "@/components/dashboard/NarrativeHeader";
import AICommandCenter from "@/components/dashboard/AICommandCenter";
import ScenarioSimulator from "@/components/dashboard/ScenarioSimulator";

export default function DashboardPage() {
    const { metrics, monthlySales, salesByRegion } = organizationData;

    return (
        <div className={styles.container}>
            <ParticlesBackground count={15} color="rgba(0, 229, 255, 0.2)" />

            {/* Floating Eye Icon */}
            <motion.div
                className={styles.floatingEye}
                animate={{
                    y: [-10, 10, -10],
                    rotateY: [0, 10, 0]
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
            >
                <img src="/roya-logo.jpg" alt="Ro'ya Logo" style={{ width: '40px', height: '40px', objectFit: 'contain', mixBlendMode: 'screen' }} />
                <div className={styles.scanLine} />
            </motion.div>

            {/* 1. Narrative Header */}
            <NarrativeHeader userName="Mai" alerts={3} />

            {/* 2. AI Command Center */}
            <AICommandCenter />

            {/* 3. Metrics Grid (Retained but pushed down) */}
            <div className={styles.metricsGrid}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    whileHover={{ scale: 1.02, rotateX: 2, rotateY: 2 }}
                >
                    <GlassCard className={styles.metricCard}>
                        <div className={styles.metricIcon} style={{ background: "rgba(0, 229, 255, 0.1)" }}>
                            <Table size={24} />
                        </div>
                        <div className={styles.metricContent}>
                            <h3><AnimatedCounter value={metrics.totalRows} duration={1.5} /></h3>
                            <p>Total Rows</p>
                            <span className={styles.metricLabel}>{metrics.timeRange}</span>
                        </div>
                    </GlassCard>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    whileHover={{ scale: 1.02, rotateX: 2, rotateY: -2 }}
                >
                    <GlassCard className={styles.metricCard}>
                        <div className={styles.metricIcon} style={{ background: "rgba(127, 91, 255, 0.1)" }}>
                            <BarChart2 size={24} />
                        </div>
                        <div className={styles.metricContent}>
                            <h3><AnimatedCounter value={metrics.totalColumns} duration={1} /></h3>
                            <p>Total Columns</p>
                            <span className={styles.metricLabel}>Data fields</span>
                        </div>
                    </GlassCard>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    whileHover={{ scale: 1.02, rotateX: -2, rotateY: 2 }}
                >
                    <GlassCard className={styles.metricCard}>
                        <div className={styles.metricIcon} style={{ background: "rgba(255, 188, 5, 0.1)" }}>
                            <AlertTriangle size={24} />
                        </div>
                        <div className={styles.metricContent}>
                            <h3><AnimatedCounter value={metrics.missingValues} duration={1.2} /></h3>
                            <p>Missing Values</p>
                            <span className={styles.metricLabel}>Auto-fixed</span>
                        </div>
                    </GlassCard>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    whileHover={{ scale: 1.02, rotateX: -2, rotateY: -2 }}
                >
                    <GlassCard className={styles.metricCard}>
                        <div className={styles.metricIcon} style={{ background: "rgba(0, 200, 150, 0.1)" }}>
                            <TrendingUp size={24} />
                        </div>
                        <div className={styles.metricContent}>
                            <h3><AnimatedCounter value={metrics.cleanPercentage} decimals={1} suffix="%" duration={2} /></h3>
                            <p>Data Quality</p>
                            <span className={styles.metricLabel} style={{ color: "var(--success-color)" }}>Excellent</span>
                        </div>
                    </GlassCard>
                </motion.div>
            </div>

            {/* 4. Scenario Simulator & Charts */}
            <div className={styles.chartsGrid}>
                {/* Simulator takes full width or half width depending on design, here half */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    <ScenarioSimulator />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 }}
                >
                    <GlassCard className={styles.chartCard}>
                        <h3>Monthly Revenue Trend</h3>
                        <div className={styles.chart}>
                            <svg width="100%" height="200" viewBox="0 0 600 200">
                                <defs>
                                    <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                        <stop offset="0%" stopColor="var(--secondary-color)" stopOpacity="0.3" />
                                        <stop offset="100%" stopColor="var(--secondary-color)" stopOpacity="0" />
                                    </linearGradient>
                                </defs>
                                {/* Line path */}
                                <motion.path
                                    d={`M 0,${200 - (monthlySales[0].revenue / 10000)} ${monthlySales.map((d, i) => `L ${i * 55},${200 - (d.revenue / 10000)}`).join(' ')}`}
                                    fill="url(#lineGradient)"
                                    stroke="var(--secondary-color)"
                                    strokeWidth="2"
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ duration: 2, ease: "easeInOut" }}
                                />
                                {/* Data points */}
                                {monthlySales.map((d, i) => (
                                    <motion.circle
                                        key={i}
                                        cx={i * 55}
                                        cy={200 - (d.revenue / 10000)}
                                        r="4"
                                        fill="var(--secondary-color)"
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ delay: 1 + i * 0.1 }}
                                    />
                                ))}
                            </svg>
                        </div>
                    </GlassCard>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7 }}
                    style={{ gridColumn: "1 / -1" }} // Make this full width
                >
                    <GlassCard className={styles.chartCard}>
                        <h3>Sales by Region</h3>
                        <div className={styles.regionChart}>
                            {salesByRegion.map((region, i) => (
                                <div key={i} className={styles.regionItem}>
                                    <div className={styles.regionBar}>
                                        <motion.div
                                            className={styles.regionFill}
                                            initial={{ width: 0 }}
                                            animate={{ width: `${region.percentage}%` }}
                                            transition={{ duration: 1.5, delay: 0.5 + i * 0.1 }}
                                        />
                                    </div>
                                    <div className={styles.regionInfo}>
                                        <span className={styles.regionName}>{region.region}</span>
                                        <span className={styles.regionValue}>${(region.sales / 1000).toFixed(0)}K</span>
                                        <span className={styles.regionGrowth} style={{ color: "var(--success-color)" }}>
                                            {region.growth}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </GlassCard>
                </motion.div>
            </div>
        </div>
    );
}
