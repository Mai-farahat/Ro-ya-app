"use client";

import React from "react";
import { motion } from "framer-motion";
import styles from "./Button.module.css";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "outline" | "ghost";
    size?: "sm" | "md" | "lg";
    children: React.ReactNode;
    icon?: React.ReactNode;
    as?: React.ElementType;
    href?: string;
}

const Button: React.FC<ButtonProps> = ({
    variant = "primary",
    size = "md",
    children,
    icon,
    className = "",
    as,
    href,
    ...props
}) => {
    const Element = as || (href ? "a" : "button");
    const MotionComponent = motion(Element as any);

    return (
        <MotionComponent
            className={`${styles.button} ${styles[variant]} ${styles[size]} ${className}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={href}
            {...props}
        >
            {children}
            {icon && <span className={styles.icon}>{icon}</span>}
        </MotionComponent>
    );
};

export default Button;
