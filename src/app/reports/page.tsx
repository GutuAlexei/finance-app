"use client";

import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
import { GlassCard } from "@/components/GlassCard";
import { useTransactions, convertAmount } from "@/lib/store";
import Link from "next/link";

export default function Reports() {
    const { transactions, isLoaded, displayCurrency, currencySymbol } = useTransactions();

    if (!isLoaded) return <div className="h-screen bg-brand-bg text-white flex items-center justify-center">Loading...</div>;

    // Group transactions by YYYY-MM
    const monthlyData = transactions.reduce((acc, curr) => {
        const month = curr.date.substring(0, 7); // YYYY-MM
        if (!acc[month]) {
            acc[month] = { income: 0, expense: 0, net: 0 };
        }
        const convertedAmount = convertAmount(curr.amount, curr.currency, displayCurrency);
        if (curr.type === 'income') {
            acc[month].income += convertedAmount;
            acc[month].net += convertedAmount;
        } else {
            acc[month].expense += convertedAmount;
            acc[month].net -= convertedAmount;
        }
        return acc;
    }, {} as Record<string, { income: number; expense: number; net: number }>);

    const sortedMonths = Object.keys(monthlyData).sort((a, b) => b.localeCompare(a));

    return (
        <div className="flex h-screen overflow-hidden bg-brand-bg relative">
            <Sidebar />
            <div className="flex-1 flex flex-col h-screen overflow-hidden relative z-0">
                <Header />
                <main className="flex-1 overflow-y-auto p-8 z-10 relative">
                    <div className="max-w-4xl mx-auto space-y-8">
                        <h1 className="text-2xl font-bold text-white tracking-tight">Monthly Reports</h1>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {sortedMonths.length === 0 ? (
                                <div className="text-brand-text">No data available for reports yet.</div>
                            ) : (
                                sortedMonths.map(month => (
                                    <Link key={month} href={`/reports/${month}`} className="block transition-transform hover:-translate-y-1">
                                        <GlassCard className="flex flex-col h-auto hover:border-brand-accent/50 hover:shadow-[0_0_20px_rgba(139,92,246,0.15)] transition-all cursor-pointer">
                                            <h2 className="text-xl font-bold text-white mb-4">
                                                {new Date(month + '-01').toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                                            </h2>

                                            <div className="space-y-3">
                                                <div className="flex justify-between items-center text-sm">
                                                    <span className="text-brand-text">Total Income</span>
                                                    <span className="font-semibold text-brand-success">
                                                        +{currencySymbol}{monthlyData[month].income.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                                    </span>
                                                </div>
                                                <div className="flex justify-between items-center text-sm">
                                                    <span className="text-brand-text">Total Expenses</span>
                                                    <span className="font-semibold text-red-400">
                                                        -{currencySymbol}{monthlyData[month].expense.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                                    </span>
                                                </div>
                                                <div className="pt-3 mt-3 border-t border-white/10 flex justify-between items-center">
                                                    <span className="text-sm font-medium text-white">Net Savings</span>
                                                    <span className={`font-bold ${monthlyData[month].net >= 0 ? 'text-brand-success' : 'text-red-400'}`}>
                                                        {monthlyData[month].net >= 0 ? '+' : '-'}{currencySymbol}{Math.abs(monthlyData[month].net).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                                    </span>
                                                </div>
                                            </div>
                                        </GlassCard>
                                    </Link>
                                ))
                            )}
                        </div>

                    </div>
                </main>
            </div>
        </div>
    );
}
