"use client";

import { use } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
import { GlassCard } from "@/components/GlassCard";
import { useTransactions, convertAmount } from "@/lib/store";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function MonthReport({ params }: { params: Promise<{ month: string }> }) {
    const { month } = use(params);
    const { transactions, isLoaded, displayCurrency, currencySymbol } = useTransactions();

    if (!isLoaded) return <div className="h-screen bg-brand-bg text-white flex items-center justify-center">Loading...</div>;

    const monthTransactions = transactions.filter(t => t.date.startsWith(month));

    const totalIncome = monthTransactions.filter(t => t.type === 'income').reduce((acc, curr) => acc + convertAmount(curr.amount, curr.currency, displayCurrency), 0);
    const totalExpense = monthTransactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + convertAmount(curr.amount, curr.currency, displayCurrency), 0);
    const netSavings = totalIncome - totalExpense;

    const displayMonth = new Date(month + '-01').toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

    return (
        <div className="flex h-screen overflow-hidden bg-brand-bg relative">
            <Sidebar />
            <div className="flex-1 flex flex-col h-screen overflow-hidden relative z-0">
                <Header />
                <main className="flex-1 overflow-y-auto p-8 z-10 relative">
                    <div className="max-w-5xl mx-auto space-y-8">
                        <div className="flex items-center gap-4">
                            <Link href="/reports" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-text hover:text-white hover:bg-white/10 transition-colors">
                                <ArrowLeft className="w-5 h-5" />
                            </Link>
                            <h1 className="text-2xl font-bold text-white tracking-tight">{displayMonth} Overview</h1>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <GlassCard>
                                <h3 className="text-sm font-medium text-brand-text mb-2">Total Income</h3>
                                <p className="text-2xl font-bold text-brand-success">+{currencySymbol}{totalIncome.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
                            </GlassCard>
                            <GlassCard>
                                <h3 className="text-sm font-medium text-brand-text mb-2">Total Expenses</h3>
                                <p className="text-2xl font-bold text-red-400">-{currencySymbol}{totalExpense.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
                            </GlassCard>
                            <GlassCard className={netSavings >= 0 ? 'bg-brand-success/5 border-brand-success/20' : 'bg-red-500/5 border-red-500/20'}>
                                <h3 className="text-sm font-medium text-brand-text mb-2">Net Savings</h3>
                                <p className={`text-2xl font-bold ${netSavings >= 0 ? 'text-brand-success' : 'text-red-400'}`}>
                                    {netSavings >= 0 ? '+' : '-'}{currencySymbol}{Math.abs(netSavings).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                </p>
                            </GlassCard>
                        </div>

                        <h2 className="text-xl font-bold text-white mt-8 mb-4">Transactions for {displayMonth}</h2>
                        <GlassCard className="overflow-hidden p-0">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="border-b border-white/10 text-brand-text text-sm">
                                            <th className="p-4 font-medium">Date</th>
                                            <th className="p-4 font-medium">Category</th>
                                            <th className="p-4 font-medium">Description</th>
                                            <th className="p-4 font-medium text-right">Amount</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5">
                                        {monthTransactions.length === 0 ? (
                                            <tr>
                                                <td colSpan={4} className="p-8 text-center text-brand-text">
                                                    No transactions found for this month.
                                                </td>
                                            </tr>
                                        ) : (
                                            monthTransactions.map(t => {
                                                const convertedAmount = convertAmount(t.amount, t.currency, displayCurrency);
                                                return (
                                                    <tr key={t.id} className="hover:bg-white/5 transition-colors">
                                                        <td className="p-4 text-sm text-brand-text">
                                                            {new Date(t.date).toLocaleDateString()}
                                                        </td>
                                                        <td className="p-4 text-sm font-medium text-white">
                                                            {t.category}
                                                        </td>
                                                        <td className="p-4 text-sm text-brand-text max-w-[200px] truncate">
                                                            {t.description || '-'}
                                                        </td>
                                                        <td className={`p-4 text-sm font-semibold text-right ${t.type === 'income' ? 'text-brand-success' : 'text-white'}`}>
                                                            {t.type === 'income' ? '+' : '-'}{currencySymbol}{convertedAmount.toFixed(2)}
                                                        </td>
                                                    </tr>
                                                );
                                            })
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </GlassCard>

                    </div>
                </main>
            </div>
        </div>
    );
}
