"use client";

import React from "react";
import Button from "@/components/ui/Button";
import { Bell, Plus, ChevronDown } from "lucide-react";
import styles from "./TopBar.module.css";

const TopBar = () => {
    return (
        <header className={styles.topbar}>
            <div className={styles.left}>
                <h2 className={styles.pageTitle}>Sales Data Q1 2025</h2>
                <span className={styles.status}>Last updated: Just now</span>
            </div>

            <div className={styles.right}>
                <Button size="sm" icon={<Plus size={16} />}>
                    New Upload
                </Button>

                <div className={styles.divider} />

                <button className={styles.iconBtn}>
                    <Bell size={20} />
                    <span className={styles.badge} />
                </button>

                <div className={styles.languageToggle}>
                    <span>EN</span>
                </div>

                <div className={styles.profile}>
                    <div className={styles.avatar}>MA</div>
                    <span className={styles.name}>Mai Al-Ahmed</span>
                    <ChevronDown size={16} className={styles.chevron} />
                </div>
            </div>
        </header>
    );
};

export default TopBar;
