"use client";

import React, { useEffect, useState } from "react";
import { motion, useSpring, useTransform } from "framer-motion";

interface AnimatedCounterProps {
    value: number;
    duration?: number;
    prefix?: string;
    suffix?: string;
    decimals?: number;
    className?: string;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
    value,
    duration = 2,
    prefix = "",
    suffix = "",
    decimals = 0,
    className = "",
}) => {
    const spring = useSpring(0, { duration: duration * 1000, bounce: 0 });
    const displayValue = useTransform(spring, (current) =>
        prefix + current.toFixed(decimals) + suffix
    );
    const [display, setDisplay] = useState(prefix + "0" + suffix);

    useEffect(() => {
        spring.set(value);
    }, [spring, value]);

    useEffect(() => {
        const unsubscribe = displayValue.on("change", (latest) => {
            setDisplay(latest);
        });
        return () => unsubscribe();
    }, [displayValue]);

    return <span className={className}>{display}</span>;
};

export default AnimatedCounter;
