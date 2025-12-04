"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import ProgressBar from "@/components/ui/ProgressBar";
import { UploadCloud, FileSpreadsheet, CheckCircle, AlertCircle } from "lucide-react";
import styles from "./upload.module.css";

export default function UploadPage() {
    const [isDragging, setIsDragging] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);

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

    const handleUpload = () => {
        if (!file) return;
        setUploading(true);
        // Simulate upload
        let p = 0;
        const interval = setInterval(() => {
            p += 5;
            setProgress(p);
            if (p >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    // Redirect or show success
                    alert("Upload Complete! Redirecting to cleaning...");
                }, 500);
            }
        }, 100);
    };

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Upload Data</h1>
            <p className={styles.subtitle}>Import your dataset to start analyzing</p>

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
                        <Button variant="outline" size="sm">Browse Files</Button>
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
                            <button onClick={() => setFile(null)} className={styles.removeBtn}>Remove</button>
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
        </div>
    );
}
