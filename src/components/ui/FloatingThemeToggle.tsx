"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import styles from "./FloatingThemeToggle.module.css";

const FloatingThemeToggle = () => {
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === "dark";

    return (
        <motion.button
            className={styles.floatingToggle}
            onClick={toggleTheme}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1 }}
            aria-label="Toggle theme"
        >
            <motion.div
                animate={{
                    rotate: isDark ? 0 : 180,
                }}
                transition={{ duration: 0.3 }}
            >
                {isDark ? (
                    <Moon size={24} className={styles.icon} />
                ) : (
                    <Sun size={24} className={styles.icon} />
                )}
            </motion.div>
        </motion.button>
    );
};

export default FloatingThemeToggle;
