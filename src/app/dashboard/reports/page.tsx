"use client";

import React from "react";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import { FileText, Download, Share2, FileSpreadsheet, Image as ImageIcon } from "lucide-react";
import styles from "./reports.module.css";

export default function ReportsPage() {
    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}>Generated Reports</h1>
                    <p className={styles.subtitle}>Export your insights and share with your team</p>
                </div>
                <Button icon={<Share2 size={18} />} variant="outline">Share Report</Button>
            </div>

            <div className={styles.grid}>
                <div className={styles.previewColumn}>
                    <GlassCard className={styles.reportPreview}>
                        <div className={styles.reportHeader}>
                            <h2>Q1 Sales Analysis Report</h2>
                            <span className={styles.date}>Generated on Dec 04, 2025</span>
                        </div>

                        <div className={styles.reportContent}>
                            <div className={styles.section}>
                                <h3>Executive Summary</h3>
                                <p>
                                    Overall sales performance for Q1 has shown a positive trend with a 12% increase compared to the previous quarter.
                                    Key drivers include the launch of new electronics category and improved marketing efficiency in February.
                                </p>
                            </div>

                            <div className={styles.section}>
                                <h3>Key Findings</h3>
                                <ul className={styles.findingsList}>
                                    <li>Top performing region: <strong>Middle East</strong> (45% of total revenue)</li>
                                    <li>Highest selling product: <strong>Smart Watch Pro</strong></li>
                                    <li>Customer retention rate improved by <strong>5%</strong></li>
                                </ul>
                            </div>

                            <div className={styles.chartPlaceholder}>
                                <div className={styles.barChart}>
                                    <div className={styles.bar} style={{ height: "60%" }}></div>
                                    <div className={styles.bar} style={{ height: "80%" }}></div>
                                    <div className={styles.bar} style={{ height: "45%" }}></div>
                                    <div className={styles.bar} style={{ height: "90%" }}></div>
                                </div>
                            </div>
                        </div>
                    </GlassCard>
                </div>

                <div className={styles.actionsColumn}>
                    <GlassCard className={styles.downloadCard}>
                        <h3>Export Options</h3>
                        <div className={styles.downloadList}>
                            <div className={styles.downloadItem}>
                                <div className={styles.fileIcon} style={{ color: "#FF5F6D" }}>
                                    <FileText size={24} />
                                </div>
                                <div className={styles.fileInfo}>
                                    <h4>PDF Report</h4>
                                    <p>Full analysis + charts</p>
                                </div>
                                <Button size="sm" variant="ghost" icon={<Download size={16} />}>Download</Button>
                            </div>

                            <div className={styles.downloadItem}>
                                <div className={styles.fileIcon} style={{ color: "#00C896" }}>
                                    <FileSpreadsheet size={24} />
                                </div>
                                <div className={styles.fileInfo}>
                                    <h4>Clean Data (CSV)</h4>
                                    <p>Processed dataset</p>
                                </div>
                                <Button size="sm" variant="ghost" icon={<Download size={16} />}>Download</Button>
                            </div>

                            <div className={styles.downloadItem}>
                                <div className={styles.fileIcon} style={{ color: "#7F5BFF" }}>
                                    <ImageIcon size={24} />
                                </div>
                                <div className={styles.fileInfo}>
                                    <h4>Charts (PNG)</h4>
                                    <p>High-res visualizations</p>
                                </div>
                                <Button size="sm" variant="ghost" icon={<Download size={16} />}>Download</Button>
                            </div>
                        </div>
                    </GlassCard>
                </div>
            </div>
        </div>
    );
}
