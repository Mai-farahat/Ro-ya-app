"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import ProgressBar from "@/components/ui/ProgressBar";
import {
    UploadCloud,
    FileSpreadsheet,
    Database,
    Cloud,
    Link2,
    CheckCircle,
    ArrowRight
} from "lucide-react";
import styles from "./upload.module.css";

type ConnectionType = "file" | "database" | "cloud" | "api" | null;

export default function UploadPage() {
    const [connectionType, setConnectionType] = useState<ConnectionType>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);

    const connectionOptions = [
        {
            type: "file" as ConnectionType,
            icon: <UploadCloud size={32} />,
            title: "Upload File",
            description: "Excel, CSV, or JSON files",
            color: "secondary"
        },
        {
            type: "database" as ConnectionType,
            icon: <Database size={32} />,
            title: "Database Connection",
            description: "MySQL, PostgreSQL, MongoDB",
            color: "accent"
        },
        {
            type: "cloud" as ConnectionType,
            icon: <Cloud size={32} />,
            title: "Cloud Storage",
            description: "Google Drive, Dropbox, OneDrive",
            color: "success"
        },
        {
            type: "api" as ConnectionType,
            icon: <Link2 size={32} />,
            title: "API Connection",
            description: "REST API, GraphQL endpoints",
            color: "warning"
        }
    ];

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const droppedFile = e.dataTransfer.files[0];
        if (droppedFile) {
            setFile(droppedFile);
        }
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            setFile(selectedFile);
        }
    };

    const handleUpload = () => {
        if (!file) return;
        setUploading(true);
        let p = 0;
        const interval = setInterval(() => {
            p += 5;
            setProgress(p);
            if (p >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    alert("Upload Complete! Redirecting to cleaning...");
                }, 500);
            }
        }, 100);
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>Choose Data Connection</h1>
                <p className={styles.subtitle}>Select how you want to connect your data source</p>
            </div>

            {!connectionType ? (
                <div className={styles.optionsGrid}>
                    {connectionOptions.map((option, idx) => (
                        <motion.div
                            key={option.type}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            onClick={() => setConnectionType(option.type)}
                        >
                            <GlassCard className={`${styles.optionCard} ${styles[option.color]}`}>
                                <div className={styles.optionIcon}>
                                    {option.icon}
                                </div>
                                <h3 className={styles.optionTitle}>{option.title}</h3>
                                <p className={styles.optionDesc}>{option.description}</p>
                                <div className={styles.selectArrow}>
                                    <ArrowRight size={20} />
                                </div>
                            </GlassCard>
                        </motion.div>
                    ))}
                </div>
            ) : (
                <div className={styles.connectionContent}>
                    <button
                        className={styles.backBtn}
                        onClick={() => {
                            setConnectionType(null);
                            setFile(null);
                            setUploading(false);
                            setProgress(0);
                        }}
                    >
                        ← Back to options
                    </button>

                    {/* File Upload */}
                    {connectionType === "file" && (
                        <GlassCard className={styles.uploadCard}>
                            {!file ? (
                                <div
                                    className={`${styles.dropZone} ${isDragging ? styles.dragging : ""}`}
                                    onDragOver={handleDragOver}
                                    onDragLeave={handleDragLeave}
                                    onDrop={handleDrop}
                                >
                                    <div className={styles.iconWrapper}>
                                        <UploadCloud size={48} />
                                    </div>
                                    <h3>Drop your Excel / CSV here</h3>
                                    <p>or</p>
                                    <label htmlFor="file-input">
                                        <Button variant="outline" size="sm" as="span">
                                            Browse Files
                                        </Button>
                                    </label>
                                    <input
                                        id="file-input"
                                        type="file"
                                        accept=".xlsx,.csv,.json"
                                        onChange={handleFileSelect}
                                        style={{ display: "none" }}
                                    />
                                    <p className={styles.hint}>Supports .xlsx, .csv, .json</p>
                                </div>
                            ) : (
                                <div className={styles.filePreview}>
                                    <div className={styles.fileInfo}>
                                        <FileSpreadsheet size={32} className={styles.fileIcon} />
                                        <div>
                                            <h4>{file.name}</h4>
                                            <p>{(file.size / 1024).toFixed(2)} KB</p>
                                        </div>
                                        <button onClick={() => setFile(null)} className={styles.removeBtn}>
                                            Remove
                                        </button>
                                    </div>

                                    {uploading && (
                                        <div className={styles.progressWrapper}>
                                            <ProgressBar progress={progress} label={progress < 100 ? "Uploading..." : "Completed"} />
                                        </div>
                                    )}

                                    {!uploading && (
                                        <Button onClick={handleUpload} className={styles.uploadBtn} size="lg">
                                            Start Analyzing
                                        </Button>
                                    )}
                                </div>
                            )}
                        </GlassCard>
                    )}

                    {/* Database Connection */}
                    {connectionType === "database" && (
                        <GlassCard className={styles.formCard}>
                            <h3>Database Connection</h3>
                            <div className={styles.form}>
                                <div className={styles.formGroup}>
                                    <label>Database Type</label>
                                    <select className={styles.select}>
                                        <option>MySQL</option>
                                        <option>PostgreSQL</option>
                                        <option>MongoDB</option>
                                        <option>SQL Server</option>
                                    </select>
                                </div>
                                <div className={styles.formGroup}>
                                    <label>Host</label>
                                    <input type="text" placeholder="localhost:3306" className={styles.input} />
                                </div>
                                <div className={styles.formGroup}>
                                    <label>Database Name</label>
                                    <input type="text" placeholder="my_database" className={styles.input} />
                                </div>
                                <div className={styles.formRow}>
                                    <div className={styles.formGroup}>
                                        <label>Username</label>
                                        <input type="text" placeholder="admin" className={styles.input} />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label>Password</label>
                                        <input type="password" placeholder="••••••••" className={styles.input} />
                                    </div>
                                </div>
                                <Button size="lg" className={styles.connectBtn}>
                                    <Database size={20} />
                                    Test & Connect
                                </Button>
                            </div>
                        </GlassCard>
                    )}

                    {/* Cloud Storage */}
                    {connectionType === "cloud" && (
                        <GlassCard className={styles.formCard}>
                            <h3>Cloud Storage Connection</h3>
                            <div className={styles.cloudOptions}>
                                <button className={styles.cloudBtn}>
                                    <Cloud size={24} />
                                    Connect Google Drive
                                </button>
                                <button className={styles.cloudBtn}>
                                    <Cloud size={24} />
                                    Connect Dropbox
                                </button>
                                <button className={styles.cloudBtn}>
                                    <Cloud size={24} />
                                    Connect OneDrive
                                </button>
                            </div>
                        </GlassCard>
                    )}

                    {/* API Connection */}
                    {connectionType === "api" && (
                        <GlassCard className={styles.formCard}>
                            <h3>API Connection</h3>
                            <div className={styles.form}>
                                <div className={styles.formGroup}>
                                    <label>API Type</label>
                                    <select className={styles.select}>
                                        <option>REST API</option>
                                        <option>GraphQL</option>
                                    </select>
                                </div>
                                <div className={styles.formGroup}>
                                    <label>Endpoint URL</label>
                                    <input type="url" placeholder="https://api.example.com/data" className={styles.input} />
                                </div>
                                <div className={styles.formGroup}>
                                    <label>API Key (Optional)</label>
                                    <input type="text" placeholder="Enter API key" className={styles.input} />
                                </div>
                                <Button size="lg" className={styles.connectBtn}>
                                    <Link2 size={20} />
                                    Test & Connect
                                </Button>
                            </div>
                        </GlassCard>
                    )}
                </div>
            )}
        </div>
    );
}
