"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import { Send, Bot, User, BarChart2, Sparkles } from "lucide-react";
import styles from "./chat.module.css";
import organizationData from "@/data/mockData";
import ParticlesBackground from "@/components/effects/ParticlesBackground";

interface Message {
    role: string;
    content: string;
    hasChart?: boolean;
}

export default function ChatPage() {
    const { sampleData } = organizationData;
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const [isTyping, setIsTyping] = useState(false);

    const [messages, setMessages] = useState<Message[]>([
        { role: "ai", content: "Hello! I've analyzed your Q4 2024 sales data. Ask me anything, like 'Show top 5 best selling products' or 'Which region has the highest growth?'" }
    ]);
    const [input, setInput] = useState("");

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSend = () => {
        if (!input.trim()) return;

        setMessages(prev => [...prev, { role: "user", content: input }]);
        setInput("");
        setIsTyping(true);

        // Simulate AI response
        setTimeout(() => {
            let response = "Here's what I found in your data:";
            let hasChart = false;

            if (input.toLowerCase().includes("top") || input.toLowerCase().includes("best")) {
                response = "Based on Q4 data, your top 5 products by revenue are: 1) Enterprise Suite Pro ($2.49M), 2) Cloud Analytics Platform ($1.91M), 3) Security Shield Advanced ($1.67M), 4) Data Integration Hub ($1.45M), 5) AI Assistant Plus ($1.22M). AI Assistant Plus shows the highest growth at +31%!";
                hasChart = true;
            } else if (input.toLowerCase().includes("region") || input.toLowerCase().includes("growth")) {
                response = "Middle East shows the strongest growth at +22%, followed by Asia Pacific at +15%. North America leads in absolute revenue with $2.85M (42% of total), but Middle East is your fastest growing market - consider increasing investment there!";
                hasChart = true;
            } else if (input.toLowerCase().includes("revenue") || input.toLowerCase().includes("sales")) {
                response = "Total Q4 2024 revenue across all regions: $6.84M. This represents an 18% increase compared to Q3. Monthly average is $571K with December slightly below target due to seasonal factors.";
            }

            setIsTyping(false);
            setMessages(prev => [...prev, {
                role: "ai",
                content: response,
                hasChart: hasChart
            }]);
        }, 1500);
    };

    return (
        <div className={styles.container}>
            <ParticlesBackground count={15} color="rgba(0, 229, 255, 0.2)" />

            <div className={styles.previewColumn}>
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    style={{ height: '100%' }}
                >
                    <GlassCard className={styles.previewCard}>
                        <h3>Live Data Preview - {organizationData.datasetName}</h3>
                        <div className={styles.tableWrapper}>
                            <table className={styles.table}>
                                <thead>
                                    <tr>
                                        <th>Date</th>
                                        <th>Product</th>
                                        <th>Region</th>
                                        <th>Sales</th>
                                        <th>Revenue</th>
                                        <th>Customer</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {sampleData.map((row, idx) => (
                                        <motion.tr
                                            key={row.id}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.3 + idx * 0.05 }}
                                            whileHover={{ backgroundColor: "rgba(255, 255, 255, 0.05)" }}
                                        >
                                            <td>{row.date}</td>
                                            <td>{row.product}</td>
                                            <td>{row.region}</td>
                                            <td>{row.sales}</td>
                                            <td>${row.revenue.toLocaleString()}</td>
                                            <td>{row.customer}</td>
                                        </motion.tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </GlassCard>
                </motion.div>
            </div>

            <div className={styles.chatColumn}>
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    style={{ height: '100%' }}
                >
                    <GlassCard className={styles.chatCard}>
                        <div className={styles.messages}>
                            <AnimatePresence>
                                {messages.map((msg, idx) => (
                                    <motion.div
                                        key={idx}
                                        className={`${styles.message} ${styles[msg.role]}`}
                                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className={styles.avatar}>
                                            {msg.role === "ai" ? (
                                                <motion.div
                                                    animate={{ y: [0, -5, 0] }}
                                                    transition={{ duration: 2, repeat: Infinity }}
                                                >
                                                    <Bot size={20} />
                                                </motion.div>
                                            ) : <User size={20} />}
                                        </div>
                                        <div className={styles.bubble}>
                                            <p>{msg.content}</p>
                                            {msg.hasChart && (
                                                <motion.div
                                                    className={styles.chartPreview}
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    transition={{ delay: 0.2 }}
                                                >
                                                    <div className={styles.chartIconWrapper}>
                                                        <BarChart2 size={32} className={styles.chartIcon} />
                                                        <Sparkles size={16} className={styles.sparkle} />
                                                    </div>
                                                    <span>Chart generated</span>
                                                    <Button size="sm" variant="outline">Add to Dashboard</Button>
                                                </motion.div>
                                            )}
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>

                            {isTyping && (
                                <motion.div
                                    className={`${styles.message} ${styles.ai}`}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                >
                                    <div className={styles.avatar}>
                                        <Bot size={20} />
                                    </div>
                                    <div className={`${styles.bubble} ${styles.typing}`}>
                                        <span className={styles.dot}></span>
                                        <span className={styles.dot}></span>
                                        <span className={styles.dot}></span>
                                    </div>
                                </motion.div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        <div className={styles.inputArea}>
                            <input
                                type="text"
                                placeholder="Ask about your data..."
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                                className={styles.chatInput}
                            />
                            <Button onClick={handleSend} icon={<Send size={18} />}>
                                Send
                            </Button>
                        </div>
                    </GlassCard>
                </motion.div>
            </div>
        </div>
    );
}
