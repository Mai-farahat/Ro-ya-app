"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    UploadCloud,
    Database,
    MessageSquare,
    FileText,
    Settings,
    LogOut,
    Eye,
    TrendingUp,
    BarChart3
} from "lucide-react";
import styles from "./Sidebar.module.css";

const navItems = [
    { icon: <UploadCloud size={20} />, label: "Data Connection", href: "/dashboard/upload" },
    { icon: <TrendingUp size={20} />, label: "Data Preview", href: "/dashboard/tmg-preview" },
    { icon: <LayoutDashboard size={20} />, label: "Data Overview", href: "/dashboard" },
    { icon: <BarChart3 size={20} />, label: "Dashboard", href: "/dashboard/tmg-studio" },
    { icon: <FileText size={20} />, label: "Reports", href: "/dashboard/reports" },
    { icon: <Database size={20} />, label: "My Datasets", href: "/dashboard/datasets" },
    { icon: <MessageSquare size={20} />, label: "AI Chat", href: "/dashboard/chat" },
];

const Sidebar = () => {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <>
            <button
                className={styles.mobileToggle}
                onClick={() => setIsOpen(!isOpen)}
            >
                <LayoutDashboard size={24} />
            </button>

            <aside className={`${styles.sidebar} ${isOpen ? styles.open : ""}`}>
                <div className={styles.logoWrapper}>
                    <img src="/roya-logo.jpg" alt="Ro'ya Logo" className={styles.logoIcon} style={{ width: '40px', height: '40px', objectFit: 'contain', mixBlendMode: 'screen' }} />
                    <h1 className={styles.logoText}>Ro’ya</h1>
                    <button
                        className={styles.closeBtn}
                        onClick={() => setIsOpen(false)}
                    >
                        ×
                    </button>
                </div>

                <nav className={styles.nav}>
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`${styles.navItem} ${pathname === item.href ? styles.active : ""}`}
                            onClick={() => setIsOpen(false)}
                        >
                            <span className={styles.icon}>{item.icon}</span>
                            <span className={styles.label}>{item.label}</span>
                            {pathname === item.href && <div className={styles.activeIndicator} />}
                        </Link>
                    ))}
                </nav>

                <div className={styles.footer}>
                    <Link href="/dashboard/settings" className={styles.navItem}>
                        <span className={styles.icon}><Settings size={20} /></span>
                        <span className={styles.label}>Settings</span>
                    </Link>
                    <button className={`${styles.navItem} ${styles.logout}`}>
                        <span className={styles.icon}><LogOut size={20} /></span>
                        <span className={styles.label}>Logout</span>
                    </button>
                </div>
            </aside>

            {isOpen && (
                <div
                    className={styles.overlay}
                    onClick={() => setIsOpen(false)}
                />
            )}
        </>
    );
};

export default Sidebar;
