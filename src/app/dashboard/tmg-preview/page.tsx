"use client";

import React from "react";
import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import { Database, CheckCircle, Clock } from "lucide-react";
import styles from "./preview.module.css";
import { TMG_FINANCIALS, CUSTOMER_ORDERS_CSV } from "@/data/tmgFinancials";
import ParticlesBackground from "@/components/effects/ParticlesBackground";

export default function TMGPreviewPage() {
    return (
        <div className={styles.container}>
            <ParticlesBackground count={15} color="rgba(0, 229, 255, 0.2)" />

            <div className={styles.mainContent}>
                <div className={styles.header}>
                    <h1 className={styles.title}>Data Preview</h1>
                    <p className={styles.subtitle}>TMG Financial Analysis - Connected Data Sources</p>
                </div>

                {/* TMG Financials Grid */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    <GlassCard className={styles.dataCard}>
                        <div className={styles.cardHeader}>
                            <h3>TMG Financials (Billion LE)</h3>
                            <span className={styles.badge}>9M 2025 Data</span>
                        </div>
                        <div className={styles.tableWrapper}>
                            <table className={styles.table}>
                                <thead>
                                    <tr>
                                        <th>Period</th>
                                        <th>Revenue</th>
                                        <th>Net Profit</th>
                                        <th>Total Assets</th>
                                        <th>Operating CF</th>
                                        <th>Equity</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {TMG_FINANCIALS.slice(0, 3).map((row, idx) => (
                                        <motion.tr
                                            key={idx}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.2 + idx * 0.1 }}
                                            whileHover={{ backgroundColor: "rgba(255, 255, 255, 0.05)" }}
                                        >
                                            <td>{row.period}</td>
                                            <td>{row.revenue.toFixed(2)}</td>
                                            <td>{row.net_profit.toFixed(2)}</td>
                                            <td>{row.total_assets.toFixed(2)}</td>
                                            <td>{row.operating_cf.toFixed(2)}</td>
                                            <td>{row.equity.toFixed(2)}</td>
                                        </motion.tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </GlassCard>
                </motion.div>

                {/* Customer Orders Grid */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <GlassCard className={styles.dataCard}>
                        <div className={styles.cardHeader}>
                            <h3>Customer Orders CSV</h3>
                            <span className={styles.badge}>5 Records</span>
                        </div>
                        <div className={styles.tableWrapper}>
                            <table className={styles.table}>
                                <thead>
                                    <tr>
                                        <th>Customer Name</th>
                                        <th>Order Date</th>
                                        <th>Amount (LE)</th>
                                        <th>Active</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {CUSTOMER_ORDERS_CSV.map((row, idx) => (
                                        <motion.tr
                                            key={idx}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.3 + idx * 0.1 }}
                                            whileHover={{ backgroundColor: "rgba(255, 255, 255, 0.05)" }}
                                        >
                                            <td>{row.customer_name}</td>
                                            <td>{row.order_date}</td>
                                            <td>{row.amount.toLocaleString()}</td>
                                            <td>
                                                <span className={`${styles.status} ${row.active ? styles.active : styles.inactive}`}>
                                                    {row.active ? "Active" : "Inactive"}
                                                </span>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </GlassCard>
                </motion.div>
            </div>

            {/* Connection Details Sidebar */}
            <div className={styles.sidebar}>
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <GlassCard className={styles.connectionCard}>
                        <div className={styles.connectionHeader}>
                            <motion.div
                                animate={{ y: [0, -5, 0] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                            >
                                <Database size={32} className={styles.dbIcon} />
                            </motion.div>
                            <h3>Connection Details</h3>
                        </div>

                        <div className={styles.detailsGrid}>
                            <div className={styles.detail}>
                                <span className={styles.label}>Connection Name</span>
                                <span className={styles.value}>TMG Financial Report</span>
                            </div>

                            <div className={styles.detail}>
                                <span className={styles.label}>Type</span>
                                <span className={styles.value}>Excel/CSV</span>
                            </div>

                            <div className={styles.detail}>
                                <span className={styles.label}>Status</span>
                                <div className={styles.statusBadge}>
                                    <motion.div
                                        animate={{ scale: [1, 1.2, 1] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    >
                                        <CheckCircle size={16} />
                                    </motion.div>
                                    <span>Active</span>
                                </div>
                            </div>

                            <div className={styles.detail}>
                                <span className={styles.label}>Last Sync</span>
                                <div className={styles.syncTime}>
                                    <Clock size={16} />
                                    <span>Just now</span>
                                </div>
                            </div>
                        </div>
                    </GlassCard>
                </motion.div>
            </div>
        </div>
    );
}
