"use client";

import React from "react";
import { motion } from "framer-motion";
import styles from "./GlassCard.module.css";

interface GlassCardProps {
    children: React.ReactNode;
    className?: string;
    hoverEffect?: boolean;
}

const GlassCard: React.FC<GlassCardProps> = ({
    children,
    className = "",
    hoverEffect = false
}) => {
    return (
        <motion.div
            className={`${styles.card} ${className}`}
            whileHover={hoverEffect ? { scale: 1.02, boxShadow: "0 0 25px rgba(0, 229, 255, 0.3)" } : {}}
            transition={{ type: "spring", stiffness: 300 }}
        >
            {children}
        </motion.div>
    );
};

export default GlassCard;
