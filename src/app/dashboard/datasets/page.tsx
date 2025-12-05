"use client";

import React from "react";
import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import { Database, Calendar, FileSpreadsheet, MoreVertical, Trash2, Download } from "lucide-react";
import styles from "./datasets.module.css";
import ParticlesBackground from "@/components/effects/ParticlesBackground";

const datasets = [
    {
        id: 1,
        name: "Q4 2024 Sales Data",
        type: "Excel",
        rows: 15847,
        size: "2.4 MB",
        lastModified: "2 hours ago",
        status: "active"
    },
    {
        id: 2,
        name: "Customer Analytics 2024",
        type: "CSV",
        rows: 8234,
        size: "1.1 MB",
        lastModified: "1 day ago",
        status: "active"
    },
    {
        id: 3,
        name: "Inventory Report",
        type: "Excel",
        rows: 3421,
        size: "850 KB",
        lastModified: "3 days ago",
        status: "archived"
    },
    {
        id: 4,
        name: "Marketing Campaign Results",
        type: "CSV",
        rows: 12456,
        size: "1.8 MB",
        lastModified: "1 week ago",
        status: "active"
    }
];

export default function DatasetsPage() {
    return (
        <div className={styles.container}>
            <ParticlesBackground count={15} color="rgba(0, 229, 255, 0.2)" />

            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}>My Datasets</h1>
                    <p className={styles.subtitle}>Manage all your uploaded data files</p>
                </div>
                <Button size="lg">
                    <FileSpreadsheet size={20} />
                    Upload New Dataset
                </Button>
            </div>

            <div className={styles.grid}>
                {datasets.map((dataset, index) => (
                    <motion.div
                        key={dataset.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.02, rotateX: 2, rotateY: 2 }}
                    >
                        <GlassCard className={styles.datasetCard}>
                            <div className={styles.cardHeader}>
                                <div className={styles.iconWrapper}>
                                    <Database size={24} />
                                </div>
                                <button className={styles.menuBtn}>
                                    <MoreVertical size={18} />
                                </button>
                            </div>

                            <h3 className={styles.datasetName}>{dataset.name}</h3>

                            <div className={styles.stats}>
                                <div className={styles.stat}>
                                    <span className={styles.statLabel}>Rows</span>
                                    <span className={styles.statValue}>{dataset.rows.toLocaleString()}</span>
                                </div>
                                <div className={styles.stat}>
                                    <span className={styles.statLabel}>Size</span>
                                    <span className={styles.statValue}>{dataset.size}</span>
                                </div>
                                <div className={styles.stat}>
                                    <span className={styles.statLabel}>Type</span>
                                    <span className={styles.statValue}>{dataset.type}</span>
                                </div>
                            </div>

                            <div className={styles.footer}>
                                <div className={styles.lastModified}>
                                    <Calendar size={14} />
                                    {dataset.lastModified}
                                </div>
                                <div className={styles.actions}>
                                    <button className={styles.actionBtn}>
                                        <Download size={16} />
                                    </button>
                                    <button className={styles.actionBtn}>
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>

                            <div className={`${styles.status} ${styles[dataset.status]}`}>
                                {dataset.status}
                            </div>
                        </GlassCard>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
