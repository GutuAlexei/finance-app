"use client";

import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
import { GlassCard } from "@/components/GlassCard";
import { useTransactions, convertAmount } from "@/lib/store";
import { Trash2 } from "lucide-react";

export default function TransactionsPage() {
    const { transactions, deleteTransaction, isLoaded, displayCurrency, currencySymbol } = useTransactions();

    if (!isLoaded) return <div className="h-screen bg-brand-bg text-white flex items-center justify-center">Loading...</div>;

    return (
        <div className="flex h-screen overflow-hidden bg-brand-bg relative">
            <Sidebar />
            <div className="flex-1 flex flex-col h-screen overflow-hidden relative z-0">
                <Header />
                <main className="flex-1 overflow-y-auto p-8 z-10 relative">
                    <div className="max-w-5xl mx-auto space-y-8">
                        <h1 className="text-2xl font-bold text-white tracking-tight">Transaction History</h1>

                        <GlassCard className="overflow-hidden p-0">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="border-b border-white/10 text-brand-text text-sm">
                                            <th className="p-4 font-medium">Date</th>
                                            <th className="p-4 font-medium">Category</th>
                                            <th className="p-4 font-medium">Description</th>
                                            <th className="p-4 font-medium text-right">Amount</th>
                                            <th className="p-4 font-medium text-center">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5">
                                        {transactions.length === 0 ? (
                                            <tr>
                                                <td colSpan={5} className="p-8 text-center text-brand-text hidden sm:table-cell">
                                                    No transactions found. Add some from the Dashboard!
                                                </td>
                                            </tr>
                                        ) : (
                                            transactions.map(t => {
                                                const convertedAmount = convertAmount(t.amount, t.currency, displayCurrency);
                                                return (
                                                    <tr key={t.id} className="hover:bg-white/5 transition-colors group">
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
                                                        <td className="p-4 text-center">
                                                            <button
                                                                onClick={() => deleteTransaction(t.id)}
                                                                className="text-brand-text/50 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                                                                title="Delete transaction"
                                                            >
                                                                <Trash2 className="w-4 h-4 mx-auto" />
                                                            </button>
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
