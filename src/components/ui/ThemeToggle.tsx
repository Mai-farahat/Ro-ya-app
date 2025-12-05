"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import styles from "./ThemeToggle.module.css";

const ThemeToggle = () => {
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === "dark";

    return (
        <motion.button
            className={styles.toggle}
            onClick={toggleTheme}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Toggle theme"
        >
            <motion.div
                className={styles.iconWrapper}
                initial={false}
                animate={{
                    rotate: isDark ? 0 : 180,
                }}
                transition={{ duration: 0.3 }}
            >
                {isDark ? (
                    <Moon size={20} className={styles.icon} />
                ) : (
                    <Sun size={20} className={styles.icon} />
                )}
            </motion.div>
            <span className={styles.label}>{isDark ? "Dark" : "Light"}</span>
        </motion.button>
    );
};

export default ThemeToggle;
