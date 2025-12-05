"use client";

import React from "react";
import Button from "@/components/ui/Button";
import { Upload, Bell, Globe, User } from "lucide-react";
import styles from "./TopBar.module.css";

export default function TopBar() {
    return (
        <div className={styles.topBar}>
            <div className={styles.left}>
                <div className={styles.pageInfo}>
                    <h1 className={styles.pageTitle}>Q4 2024 Sales Data</h1>
                    <span className={styles.status}>
                        <span className={styles.statusDot} />
                        Live - Last updated 2 min ago
                    </span>
                </div>
            </div>

            <div className={styles.right}>
                <Button variant="outline" size="sm" icon={<Upload size={18} />}>
                    New Upload
                </Button>

                <button className={styles.iconBtn}>
                    <Bell size={20} />
                    <span className={styles.badge}>3</span>
                </button>

                <button className={styles.iconBtn}>
                    <Globe size={20} />
                </button>

                <div className={styles.userProfile}>
                    <div className={styles.avatar}>
                        <User size={18} />
                    </div>
                    <div className={styles.userInfo}>
                        <span className={styles.userName}>Demo User</span>
                        <span className={styles.userRole}>Admin</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
