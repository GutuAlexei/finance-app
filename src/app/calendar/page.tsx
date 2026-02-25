"use client";

import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
import { GlassCard } from "@/components/GlassCard";
import { useTransactions, convertAmount } from "@/lib/store";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function CalendarPage() {
    const { transactions, isLoaded, displayCurrency, currencySymbol } = useTransactions();
    const [currentDate, setCurrentDate] = useState(new Date());

    if (!isLoaded) return <div className="h-screen bg-brand-bg text-white flex items-center justify-center">Loading...</div>;

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    // Adjust to make Monday the first day of the week (optional but common in EU/RU apps)
    const startingDay = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;

    const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
    const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

    // Find transactions for a specific day
    const getDayTransactions = (day: number) => {
        const targetDateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        return transactions.filter(t => t.date.startsWith(targetDateStr));
    };

    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    const blanks = Array.from({ length: startingDay }, (_, i) => i);

    return (
        <div className="flex h-screen overflow-hidden bg-brand-bg relative">
            <Sidebar />
            <div className="flex-1 flex flex-col h-screen overflow-hidden relative z-0">
                <Header />
                <main className="flex-1 overflow-y-auto p-8 z-10 relative">
                    <div className="max-w-5xl mx-auto space-y-8">
                        <h1 className="text-2xl font-bold text-white tracking-tight">Calendar</h1>

                        <GlassCard className="p-0 overflow-hidden">
                            <div className="flex items-center justify-between p-6 border-b border-white/5 bg-white/[0.02]">
                                <h2 className="text-xl font-bold text-white">
                                    {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                                </h2>
                                <div className="flex items-center gap-2">
                                    <button onClick={prevMonth} className="p-2 hover:bg-white/10 rounded-lg transition-colors text-brand-text hover:text-white">
                                        <ChevronLeft className="w-5 h-5" />
                                    </button>
                                    <button onClick={nextMonth} className="p-2 hover:bg-white/10 rounded-lg transition-colors text-brand-text hover:text-white">
                                        <ChevronRight className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-7 border-b border-white/5 bg-white/[0.01]">
                                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
                                    <div key={d} className="p-4 text-center text-sm font-medium text-brand-text">
                                        {d}
                                    </div>
                                ))}
                            </div>

                            <div className="grid grid-cols-7 auto-rows-[120px]">
                                {blanks.map(b => (
                                    <div key={`blank-${b}`} className="border-b border-r border-white/5 bg-black/20 p-2" />
                                ))}

                                {days.map(day => {
                                    const dayTxs = getDayTransactions(day);
                                    const income = dayTxs.filter(t => t.type === 'income').reduce((s, t) => s + convertAmount(t.amount, t.currency, displayCurrency), 0);
                                    const expense = dayTxs.filter(t => t.type === 'expense').reduce((s, t) => s + convertAmount(t.amount, t.currency, displayCurrency), 0);
                                    const isToday = day === new Date().getDate() && month === new Date().getMonth() && year === new Date().getFullYear();

                                    return (
                                        <div key={day} className={`border-b border-r border-white/5 p-2 transition-colors hover:bg-white/5 relative ${isToday ? 'bg-brand-accent/5' : ''}`}>
                                            <div className={`w-7 h-7 flex items-center justify-center rounded-full text-sm font-medium ${isToday ? 'bg-brand-accent text-white' : 'text-brand-text'}`}>
                                                {day}
                                            </div>

                                            <div className="mt-2 text-xs space-y-1">
                                                {income > 0 && <div className="text-brand-success font-medium truncate px-1">+{currencySymbol}{income.toFixed(0)}</div>}
                                                {expense > 0 && <div className="text-red-400 font-medium truncate px-1">-{currencySymbol}{expense.toFixed(0)}</div>}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </GlassCard>

                    </div>
                </main>
            </div>
        </div>
    );
}
