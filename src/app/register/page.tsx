"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { Mail, Lock, User, Eye } from "lucide-react";
import styles from "./register.module.css";

export default function RegisterPage() {
    return (
        <main className={styles.main}>
            <div className={styles.bgGlow}></div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className={styles.container}
            >
                <div className={styles.logoWrapper}>
                    <Eye size={48} className={styles.logoIcon} />
                    <h1 className={styles.logoText}>Ro’ya</h1>
                </div>

                <GlassCard className={styles.card}>
                    <h2 className={styles.title}>Create Account</h2>
                    <p className={styles.subtitle}>Join thousands of data analysts today</p>

                    <form className={styles.form}>
                        <Input
                            label="Full Name"
                            type="text"
                            placeholder="John Doe"
                            icon={<User size={20} />}
                        />
                        <Input
                            label="Email Address"
                            type="email"
                            placeholder="you@example.com"
                            icon={<Mail size={20} />}
                        />
                        <Input
                            label="Password"
                            type="password"
                            placeholder="••••••••"
                            icon={<Lock size={20} />}
                        />
                        <Input
                            label="Confirm Password"
                            type="password"
                            placeholder="••••••••"
                            icon={<Lock size={20} />}
                        />

                        <Button className={styles.submitBtn} size="lg">
                            Sign Up
                        </Button>
                    </form>

                    <div className={styles.divider}>
                        <span>Or sign up with</span>
                    </div>

                    <Button variant="outline" className={styles.googleBtn}>
                        <svg className={styles.googleIcon} viewBox="0 0 24 24" width="24" height="24">
                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                            <path fill="#EA4335" d="M12 4.66c1.61 0 3.06.55 4.21 1.64l3.16-3.16C17.45 1.19 14.97 0 12 0 7.7 0 3.99 2.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                        </svg>
                        Google
                    </Button>

                    <p className={styles.footer}>
                        Already have an account? <Link href="/login" className={styles.link}>Sign in</Link>
                    </p>
                </GlassCard>
            </motion.div>
        </main>
    );
}
