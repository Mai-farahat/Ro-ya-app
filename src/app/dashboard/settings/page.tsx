"use client";

import React from "react";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import { User, Bell, Globe, Lock, Palette } from "lucide-react";
import styles from "./settings.module.css";

export default function SettingsPage() {
    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Settings</h1>
            <p className={styles.subtitle}>Manage your account and preferences</p>

            <div className={styles.sections}>
                <GlassCard className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <User size={24} />
                        <h2>Profile Settings</h2>
                    </div>
                    <p className={styles.sectionDesc}>Update your account information</p>
                    <Button variant="outline" size="sm">Edit Profile</Button>
                </GlassCard>

                <GlassCard className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <Bell size={24} />
                        <h2>Notifications</h2>
                    </div>
                    <p className={styles.sectionDesc}>Manage notification preferences</p>
                    <Button variant="outline" size="sm">Configure</Button>
                </GlassCard>

                <GlassCard className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <Globe size={24} />
                        <h2>Language</h2>
                    </div>
                    <p className={styles.sectionDesc}>Choose your preferred language</p>
                    <Button variant="outline" size="sm">Change Language</Button>
                </GlassCard>

                <GlassCard className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <Lock size={24} />
                        <h2>Security</h2>
                    </div>
                    <p className={styles.sectionDesc}>Password and authentication settings</p>
                    <Button variant="outline" size="sm">Security Settings</Button>
                </GlassCard>

                <GlassCard className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <Palette size={24} />
                        <h2>Appearance</h2>
                    </div>
                    <p className={styles.sectionDesc}>Customize your theme and display</p>
                    <Button variant="outline" size="sm">Customize</Button>
                </GlassCard>
            </div>
        </div>
    );
}
