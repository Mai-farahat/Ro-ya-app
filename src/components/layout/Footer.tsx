"use client";

import React from "react";
import styles from "./Footer.module.css";
import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.brand}>
                    <h3 className={styles.logo}>Ro’ya</h3>
                    <p className={styles.tagline}>Turn data into decisions.</p>
                </div>

                <div className={styles.links}>
                    <div className={styles.column}>
                        <h4>Product</h4>
                        <a href="#">Features</a>
                        <a href="#">Pricing</a>
                        <a href="#">Demo</a>
                    </div>
                    <div className={styles.column}>
                        <h4>Company</h4>
                        <a href="#">About</a>
                        <a href="#">Contact</a>
                        <a href="#">Privacy</a>
                    </div>
                    <div className={styles.column}>
                        <h4>Connect</h4>
                        <div className={styles.socials}>
                            <a href="#"><Linkedin size={20} /></a>
                            <a href="#"><Github size={20} /></a>
                            <a href="#"><Mail size={20} /></a>
                        </div>
                    </div>
                </div>
            </div>
            <div className={styles.bottom}>
                <p>© 2025 Ro’ya AI. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
