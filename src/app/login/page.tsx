"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { Mail, Lock, Eye } from "lucide-react";
import styles from "./login.module.css";

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (data.success) {
                router.push('/dashboard');
            } else {
                setError(data.message || "Login failed");
            }
        } catch (err) {
            setError("An error occurred. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.bgGlow} />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className={styles.cardWrapper}
            >
                <div className={styles.logoWrapper}>
                    <Eye size={48} className={styles.logoIcon} />
                    <h1 className={styles.logoText}>Ro’ya</h1>
                </div>

                <GlassCard className={styles.card}>
                    <div className={styles.header}>
                        <h2 className={styles.title}>Welcome Back</h2>
                        <p className={styles.subtitle}>Enter your credentials to access your workspace</p>
                    </div>

                    <form className={styles.form} onSubmit={handleLogin}>
                        {error && <div className={styles.error}>{error}</div>}

                        <Input
                            label="Email Address"
                            placeholder="name@company.com"
                            type="email"
                            icon={<Mail size={18} />}
                            value={email}
                            onChange={(e: any) => setEmail(e.target.value)}
                            required
                        />

                        <Input
                            label="Password"
                            placeholder="Enter your password"
                            type="password"
                            icon={<Lock size={18} />}
                            value={password}
                            onChange={(e: any) => setPassword(e.target.value)}
                            required
                        />

                        <div className={styles.forgotPassword}>
                            <Link href="/forgot-password">Forgot password?</Link>
                        </div>

                        <Button
                            className={styles.submitBtn}
                            size="lg"
                            disabled={loading}
                        >
                            {loading ? "Signing in..." : "Sign In"}
                        </Button>
                    </form>

                    <div className={styles.divider}>
                        <span>Or continue with</span>
                    </div>

                    <Button variant="outline" className={styles.googleBtn}>
                        <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" width={20} height={20} />
                        Sign in with Google
                    </Button>

                    <div className={styles.footer}>
                        <p>Don't have an account? <Link href="/register" className={styles.link}>Create account</Link></p>
                    </div>
                </GlassCard>
            </motion.div>
        </div>
    );
}
