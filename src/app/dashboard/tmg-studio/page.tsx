"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import { TrendingUp, DollarSign, Building2, Wallet, MoreVertical } from "lucide-react";
import styles from "./studio.module.css";
import { TMG_FINANCIALS, calculateMetrics } from "@/data/tmgFinancials";
import ParticlesBackground from "@/components/effects/ParticlesBackground";
import AnimatedCounter from "@/components/effects/AnimatedCounter";

export default function TMGStudioPage() {
    const metrics = calculateMetrics();
    const [selectedChart, setSelectedChart] = useState<number | null>(null);

    const kpis = [
        {
            title: "Revenue Y-o-Y Growth",
            value: Number(metrics.revenueGrowth),
            suffix: "%",
            trend: "up",
            icon: <TrendingUp size={24} />,
            color: "success"
        },
        {
            title: "Net Profit Margin",
            value: Number(metrics.netProfitMargin),
            suffix: "%",
            trend: "up",
            icon: <DollarSign size={24} />,
            color: "secondary"
        },
        {
            title: "Total Assets",
            value: 418.53,
            suffix: "B LE",
            subtitle: "As of 30/09/2025",
            icon: <Building2 size={24} />,
            color: "accent"
        },
        {
            title: "Operating Cash Flow",
            value: 1.05,
            suffix: "B LE",
            subtitle: "9M 2025",
            note: "Down from 16.69B (9M 2024) due to high investment in properties",
            icon: <Wallet size={24} />,
            color: "warning"
        }
    ];

    return (
        <div className={styles.container}>
            <ParticlesBackground count={20} color="rgba(127, 91, 255, 0.2)" />

            <div className={styles.header}>
                <h1 className={styles.title}>Visualization Studio</h1>
                <p className={styles.subtitle}>TMG Financial Performance Analysis</p>
            </div>

            {/* KPI Cards */}
            <div className={styles.kpiGrid}>
                {kpis.map((kpi, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        whileHover={{ scale: 1.02, rotateX: 2, rotateY: 2 }}
                    >
                        <GlassCard className={styles.kpiCard}>
                            <div className={`${styles.kpiIcon} ${styles[kpi.color]}`}>
                                {kpi.icon}
                            </div>
                            <div className={styles.kpiContent}>
                                <h3 className={styles.kpiTitle}>{kpi.title}</h3>
                                <p className={styles.kpiValue}>
                                    <AnimatedCounter
                                        value={kpi.value}
                                        suffix={kpi.suffix}
                                        decimals={2}
                                        duration={1.5 + idx * 0.2}
                                    />
                                </p>
                                {kpi.subtitle && <span className={styles.kpiSubtitle}>{kpi.subtitle}</span>}
                                {kpi.note && <p className={styles.kpiNote}>{kpi.note}</p>}
                            </div>
                            {kpi.trend && (
                                <div className={`${styles.trend} ${styles[kpi.trend]}`}>
                                    <TrendingUp size={20} />
                                </div>
                            )}
                        </GlassCard>
                    </motion.div>
                ))}
            </div>

            {/* Charts Grid */}
            <div className={styles.chartsGrid}>
                {/* Chart 1: Revenue & Profit Trend */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    whileHover={{ scale: 1.01 }}
                >
                    <GlassCard className={styles.chartCard}>
                        <div className={styles.chartHeader}>
                            <h3>Revenue and Net Profit Comparison</h3>
                            <button
                                className={styles.menuBtn}
                                onClick={() => setSelectedChart(selectedChart === 1 ? null : 1)}
                            >
                                <MoreVertical size={18} />
                            </button>
                        </div>
                        <div className={styles.chartPlaceholder}>
                            <div className={styles.lineChart}>
                                {[60, 40].map((height, i) => (
                                    <motion.div
                                        key={i}
                                        className={styles.line}
                                        initial={{ height: "0%" }}
                                        animate={{ height: `${height}%` }}
                                        transition={{ duration: 1.5, delay: 0.5 + i * 0.2 }}
                                    >
                                        <span>{i === 0 ? '9M 2024' : '9M 2025'}</span>
                                    </motion.div>
                                ))}
                            </div>
                            <p className={styles.chartLabel}>Y-o-Y Trend (Line Chart)</p>
                        </div>
                        {selectedChart === 1 && (
                            <motion.div
                                className={styles.customPanel}
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                            >
                                <p>🎨 Color Palette | 📊 Chart Type | 🔤 Toggle Axes</p>
                            </motion.div>
                        )}
                    </GlassCard>
                </motion.div>

                {/* Chart 2: Cash Flow Activities */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    whileHover={{ scale: 1.01 }}
                >
                    <GlassCard className={styles.chartCard}>
                        <div className={styles.chartHeader}>
                            <h3>Cash Flow Breakdown (9M 2025)</h3>
                            <button
                                className={styles.menuBtn}
                                onClick={() => setSelectedChart(selectedChart === 2 ? null : 2)}
                            >
                                <MoreVertical size={18} />
                            </button>
                        </div>
                        <div className={styles.chartPlaceholder}>
                            <div className={styles.barChart}>
                                {[{ h: 20, l: 'Operating' }, { h: 70, l: 'Investing' }, { h: 45, l: 'Financing' }].map((bar, i) => (
                                    <div key={i} className={styles.barWrapper}>
                                        <motion.div
                                            className={styles.bar}
                                            initial={{ height: "0%" }}
                                            animate={{ height: `${bar.h}%` }}
                                            transition={{ duration: 1.2, delay: 0.8 + i * 0.2 }}
                                        />
                                        <span>{bar.l}</span>
                                    </div>
                                ))}
                            </div>
                            <p className={styles.chartLabel}>Cash Flow Types (Bar Chart)</p>
                        </div>
                        {selectedChart === 2 && (
                            <motion.div
                                className={styles.customPanel}
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                            >
                                <p>🎨 Color Palette | 📊 Chart Type | 🔤 Toggle Axes</p>
                            </motion.div>
                        )}
                    </GlassCard>
                </motion.div>

                {/* Chart 3: Balance Sheet Structure */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    whileHover={{ scale: 1.01 }}
                >
                    <GlassCard className={styles.chartCard}>
                        <div className={styles.chartHeader}>
                            <h3>Funding Mix (Liabilities vs Equity)</h3>
                            <button
                                className={styles.menuBtn}
                                onClick={() => setSelectedChart(selectedChart === 3 ? null : 3)}
                            >
                                <MoreVertical size={18} />
                            </button>
                        </div>
                        <div className={styles.chartPlaceholder}>
                            <div className={styles.donutChart}>
                                <motion.div
                                    className={styles.donut}
                                    initial={{ rotate: -180, opacity: 0 }}
                                    animate={{ rotate: 0, opacity: 1 }}
                                    transition={{ duration: 1.5, ease: "circOut" }}
                                >
                                    <motion.span
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 1 }}
                                    >
                                        64%
                                    </motion.span>
                                    <motion.p
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 1.2 }}
                                    >
                                        Liabilities
                                    </motion.p>
                                </motion.div>
                            </div>
                            <p className={styles.chartLabel}>Assets Allocation (Donut Chart)</p>
                        </div>
                        {selectedChart === 3 && (
                            <motion.div
                                className={styles.customPanel}
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                            >
                                <p>🎨 Color Palette | 📊 Chart Type | 🔤 Toggle Axes</p>
                            </motion.div>
                        )}
                    </GlassCard>
                </motion.div>

                {/* Chart 4: Debt-to-Equity Ratio */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    whileHover={{ scale: 1.01 }}
                >
                    <GlassCard className={styles.chartCard}>
                        <div className={styles.chartHeader}>
                            <h3>Debt-to-Equity Ratio Trend</h3>
                            <button
                                className={styles.menuBtn}
                                onClick={() => setSelectedChart(selectedChart === 4 ? null : 4)}
                            >
                                <MoreVertical size={18} />
                            </button>
                        </div>
                        <div className={styles.chartPlaceholder}>
                            <div className={styles.lineChart}>
                                {[55, 65].map((height, i) => (
                                    <motion.div
                                        key={i}
                                        className={styles.line}
                                        initial={{ height: "0%" }}
                                        animate={{ height: `${height}%` }}
                                        transition={{ duration: 1.5, delay: 0.5 + i * 0.2 }}
                                    >
                                        <span>{i === 0 ? '12/2024' : '09/2025'}</span>
                                    </motion.div>
                                ))}
                            </div>
                            <p className={styles.chartLabel}>D/E Ratio: {metrics.debtToEquity} (Line Chart)</p>
                        </div>
                        {selectedChart === 4 && (
                            <motion.div
                                className={styles.customPanel}
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                            >
                                <p>🎨 Color Palette | 📊 Chart Type | 🔤 Toggle Axes</p>
                            </motion.div>
                        )}
                    </GlassCard>
                </motion.div>
            </div>
        </div>
    );
}
