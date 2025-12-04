"use client";

import React, { useState } from "react";
import GlassCard from "@/components/ui/GlassCard";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { Send, Bot, User, BarChart2 } from "lucide-react";
import styles from "./chat.module.css";

export default function ChatPage() {
    const [messages, setMessages] = useState([
        { role: "ai", content: "Hello! I've analyzed your sales data. Ask me anything, like 'Show top 5 best selling products'." }
    ]);
    const [input, setInput] = useState("");

    const handleSend = () => {
        if (!input.trim()) return;

        setMessages(prev => [...prev, { role: "user", content: input }]);
        setInput("");

        // Simulate AI response
        setTimeout(() => {
            setMessages(prev => [...prev, {
                role: "ai",
                content: "Here are the top 5 best selling products based on Q1 data:",
                hasChart: true
            }]);
        }, 1000);
    };

    return (
        <div className={styles.container}>
            <div className={styles.previewColumn}>
                <GlassCard className={styles.previewCard}>
                    <h3>Live Data Preview</h3>
                    <div className={styles.tableWrapper}>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>Product</th>
                                    <th>Category</th>
                                    <th>Sales</th>
                                    <th>Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                                    <tr key={i}>
                                        <td>Product {String.fromCharCode(64 + i)}</td>
                                        <td>Electronics</td>
                                        <td>${(Math.random() * 1000).toFixed(2)}</td>
                                        <td>2025-01-{10 + i}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </GlassCard>
            </div>

            <div className={styles.chatColumn}>
                <GlassCard className={styles.chatCard}>
                    <div className={styles.messages}>
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`${styles.message} ${styles[msg.role]}`}>
                                <div className={styles.avatar}>
                                    {msg.role === "ai" ? <Bot size={20} /> : <User size={20} />}
                                </div>
                                <div className={styles.bubble}>
                                    <p>{msg.content}</p>
                                    {msg.hasChart && (
                                        <div className={styles.chartPreview}>
                                            <BarChart2 size={40} className={styles.chartIcon} />
                                            <span>Chart generated</span>
                                            <Button size="sm" variant="outline">Add to Dashboard</Button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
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
            </div>
        </div>
    );
}
