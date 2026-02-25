"use client";

import { GlassCard } from "./GlassCard";
import { useTransactions, convertAmount } from "@/lib/store";
import { ArrowUpRight, ArrowDownRight, Coffee, ShoppingBag, Wallet, Receipt, Home as HomeIcon, Zap, Car } from "lucide-react";

export function RecentTransactions() {
    const { transactions, displayCurrency, currencySymbol } = useTransactions();

    // Get the top 5 most recent transactions
    const recentTx = [...transactions]
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 5);

    const getCategoryIcon = (category: string) => {
        const cat = category.toLowerCase();
        if (cat.includes('coffee') || cat.includes('cafe')) return <Coffee className="w-4 h-4" />;
        if (cat.includes('shop') || cat.includes('grocery')) return <ShoppingBag className="w-4 h-4" />;
        if (cat.includes('salary') || cat.includes('income')) return <Wallet className="w-4 h-4" />;
        if (cat.includes('home') || cat.includes('rent')) return <HomeIcon className="w-4 h-4" />;
        if (cat.includes('power') || cat.includes('electric') || cat.includes('utilit')) return <Zap className="w-4 h-4" />;
        if (cat.includes('car') || cat.includes('gas') || cat.includes('fuel')) return <Car className="w-4 h-4" />;
        return <Receipt className="w-4 h-4" />;
    };

    return (
        <GlassCard className="h-[400px] flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-white">Recent Transactions</h2>
            </div>

            {recentTx.length === 0 ? (
                <div className="flex-1 flex items-center justify-center text-brand-text">
                    No transactions recorded yet.
                </div>
            ) : (
                <div className="space-y-4 overflow-y-auto pr-2">
                    {recentTx.map((tx) => {
                        const isIncome = tx.type === 'income';
                        const convertedAmount = convertAmount(tx.amount, tx.currency, displayCurrency);

                        return (
                            <div key={tx.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isIncome ? 'bg-brand-success/20 text-brand-success' : 'bg-brand-text/20 text-brand-text'
                                        }`}>
                                        {getCategoryIcon(tx.category)}
                                    </div>
                                    <div>
                                        <div className="text-white font-medium text-sm">{tx.category}</div>
                                        <div className="text-brand-text text-xs mt-0.5">
                                            {tx.description || new Date(tx.date).toLocaleDateString()}
                                            {tx.currency !== displayCurrency && ` • (${tx.amount} ${tx.currency})`}
                                        </div>
                                    </div>
                                </div>
                                <div className={`flex items-center gap-1 font-semibold ${isIncome ? 'text-brand-success' : 'text-white'}`}>
                                    {isIncome ? '+' : '-'}
                                    {currencySymbol}{convertedAmount.toFixed(2)}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </GlassCard>
    );
}
