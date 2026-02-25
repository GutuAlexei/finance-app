"use client";

import { useState, useRef, useEffect } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
import { GlassCard } from "@/components/GlassCard";
import { useTransactions, convertAmount } from "@/lib/store";
import { Bot, Send, User } from "lucide-react";

export default function ChatAdvisorPage() {
    const { transactions, isLoaded, displayCurrency, currencySymbol } = useTransactions();
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([
        {
            role: 'assistant',
            content: "Hello! I'm your AI Financial Advisor. I have access to your transaction history. How can I help you analyze your spending today?"
        }
    ]);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    if (!isLoaded) return <div className="h-screen bg-brand-bg text-white flex items-center justify-center">Loading...</div>;

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = input.trim();
        setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
        setInput("");

        // Simulate AI response based on simple keyword matching for demo purposes
        setTimeout(() => {
            let response = "I can help you look into that.";
            const lower = userMsg.toLowerCase();

            const totalExpense = transactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + convertAmount(curr.amount, curr.currency, displayCurrency), 0);

            if (lower.includes("expense") || lower.includes("spent")) {
                response = `Based on your records, you have spent a total of ${currencySymbol}${totalExpense.toFixed(2)}. Your largest category might need some attention if you wish to cut down overheads.`;
            } else if (lower.includes("income") || lower.includes("earned")) {
                const totalIncome = transactions.filter(t => t.type === 'income').reduce((acc, curr) => acc + convertAmount(curr.amount, curr.currency, displayCurrency), 0);
                response = `You have earned a total of ${currencySymbol}${totalIncome.toFixed(2)}. This gives you a good buffer, keep it up!`;
            } else if (lower.includes("balance")) {
                const bal = transactions.reduce((acc, curr) => curr.type === 'income' ? acc + convertAmount(curr.amount, curr.currency, displayCurrency) : acc - convertAmount(curr.amount, curr.currency, displayCurrency), 0);
                response = `Your current total balance across all recorded transactions is ${currencySymbol}${bal.toFixed(2)}.`;
            } else if (lower.includes("coffee") || lower.includes("food")) {
                const foodCost = transactions.filter(t => t.category.toLowerCase().includes('food') || t.category.toLowerCase().includes('coffee') || t.category.toLowerCase().includes('dining')).reduce((s, t) => s + convertAmount(t.amount, t.currency, displayCurrency), 0);
                response = `I noticed you've spent around ${currencySymbol}${foodCost.toFixed(2)} on dining and coffee categories. Reducing eating out could quickly increase your net savings!`;
            }

            setMessages(prev => [...prev, { role: 'assistant', content: response }]);
        }, 1000);
    };

    return (
        <div className="flex h-screen overflow-hidden bg-brand-bg relative">
            <Sidebar />
            <div className="flex-1 flex flex-col h-screen overflow-hidden relative z-0">
                <Header />
                <main className="flex-1 overflow-y-auto p-8 z-10 relative">
                    <div className="max-w-4xl mx-auto h-full flex flex-col space-y-6">
                        <h1 className="text-2xl font-bold text-white tracking-tight">AI Advisor</h1>

                        <GlassCard className="flex-1 flex flex-col overflow-hidden p-0 min-h-[500px]">
                            {/* Messages Area */}
                            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                                {messages.map((msg, i) => (
                                    <div key={i} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-lg ${msg.role === 'user' ? 'bg-white/10 border border-white/20' : 'bg-brand-accent/20 border border-brand-accent/50 text-brand-accent'}`}>
                                            {msg.role === 'user' ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4" />}
                                        </div>
                                        <div className={`max-w-[75%] rounded-2xl p-4 text-sm leading-relaxed ${msg.role === 'user'
                                            ? 'bg-brand-accent text-white rounded-tr-none shadow-[0_0_15px_rgba(139,92,246,0.3)]'
                                            : 'bg-white/5 text-brand-text border border-white/5 rounded-tl-none'
                                            }`}>
                                            {msg.content}
                                        </div>
                                    </div>
                                ))}
                                <div ref={messagesEndRef} />
                            </div>

                            {/* Input Area */}
                            <form onSubmit={handleSend} className="p-4 border-t border-white/10 bg-black/20">
                                <div className="relative flex items-center">
                                    <input
                                        type="text"
                                        value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        placeholder="Ask about your spending, balance, or advice..."
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-4 pr-14 text-white placeholder:text-brand-text focus:outline-none focus:border-brand-accent/50 focus:ring-1 focus:ring-brand-accent/50 transition-all"
                                    />
                                    <button
                                        type="submit"
                                        disabled={!input.trim()}
                                        className="absolute right-2 p-2 bg-brand-accent hover:bg-brand-accent/80 disabled:bg-brand-accent/50 disabled:cursor-not-allowed text-white rounded-lg transition-colors shadow-lg"
                                    >
                                        <Send className="w-5 h-5" />
                                    </button>
                                </div>
                            </form>
                        </GlassCard>

                    </div>
                </main>
            </div>
        </div>
    );
}
