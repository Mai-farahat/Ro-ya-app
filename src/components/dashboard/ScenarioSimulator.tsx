"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import { Sliders, RefreshCw, TrendingUp } from "lucide-react";
import styles from "./ScenarioSimulator.module.css";

const ScenarioSimulator: React.FC = () => {
    const [marketingSpend, setMarketingSpend] = useState(50);
    const [price, setPrice] = useState(100);

    // Simple simulation logic
    const projectedRevenue = (marketingSpend * 200) + (price * 50);
    const currentRevenue = 15000;
    const growth = ((projectedRevenue - currentRevenue) / currentRevenue) * 100;

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div className={styles.titleWrapper}>
                    <div className={styles.iconBox}>
                        <Sliders size={20} />
                    </div>
                    <h2>"What-If" Simulator</h2>
                </div>
                <button className={styles.resetBtn} onClick={() => { setMarketingSpend(50); setPrice(100); }}>
                    <RefreshCw size={14} /> Reset
                </button>
            </div>

            <div className={styles.content}>
                <div className={styles.controls}>
                    <div className={styles.controlGroup}>
                        <label>Marketing Budget Increase</label>
                        <div className={styles.sliderWrapper}>
                            <input
                                type="range"
                                min="0"
                                max="100"
                                value={marketingSpend}
                                onChange={(e) => setMarketingSpend(Number(e.target.value))}
                                className={styles.slider}
                            />
                            <span className={styles.value}>+{marketingSpend}%</span>
                        </div>
                    </div>

                    <div className={styles.controlGroup}>
                        <label>Product Price Adjustment</label>
                        <div className={styles.sliderWrapper}>
                            <input
                                type="range"
                                min="80"
                                max="150"
                                value={price}
                                onChange={(e) => setPrice(Number(e.target.value))}
                                className={styles.slider}
                            />
                            <span className={styles.value}>${price}</span>
                        </div>
                    </div>
                </div>

                <div className={styles.result}>
                    <div className={styles.resultHeader}>Projected Monthly Revenue</div>
                    <div className={styles.resultValue}>
                        ${projectedRevenue.toLocaleString()}
                    </div>
                    <div className={`${styles.growth} ${growth >= 0 ? styles.positive : styles.negative}`}>
                        <TrendingUp size={16} />
                        {growth > 0 ? "+" : ""}{growth.toFixed(1)}% vs Current
                    </div>

                    {/* Simple Bar Visualization */}
                    <div className={styles.viz}>
                        <div className={styles.barGroup}>
                            <div className={styles.barLabel}>Current</div>
                            <div className={styles.barTrack}>
                                <motion.div
                                    className={styles.barFill}
                                    style={{ width: '60%', background: 'var(--text-secondary)' }}
                                />
                            </div>
                        </div>
                        <div className={styles.barGroup}>
                            <div className={styles.barLabel}>Projected</div>
                            <div className={styles.barTrack}>
                                <motion.div
                                    className={styles.barFill}
                                    animate={{ width: `${Math.min((projectedRevenue / 25000) * 100, 100)}%` }}
                                    transition={{ type: "spring", stiffness: 100 }}
                                    style={{ background: growth >= 0 ? 'var(--success-color)' : 'var(--warning-color)' }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ScenarioSimulator;
