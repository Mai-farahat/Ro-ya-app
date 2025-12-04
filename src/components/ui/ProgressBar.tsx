"use client";

import React from "react";
import { motion } from "framer-motion";
import styles from "./ProgressBar.module.css";

interface ProgressBarProps {
    progress: number;
    label?: string;
    color?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
    progress,
    label,
    color = "var(--secondary-color)"
}) => {
    return (
        <div className={styles.wrapper}>
            {label && (
                <div className={styles.header}>
                    <span className={styles.label}>{label}</span>
                    <span className={styles.percentage}>{Math.round(progress)}%</span>
                </div>
            )}
            <div className={styles.track}>
                <motion.div
                    className={styles.fill}
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5 }}
                    style={{ backgroundColor: color }}
                />
            </div>
        </div>
    );
};

export default ProgressBar;
