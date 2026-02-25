"use client";

import { useTransactions, convertAmount } from "@/lib/store";
import { DollarSign, AlertTriangle, TrendingUp, Clock } from "lucide-react";

export function FinancialHealthCards() {
    const { transactions, displayCurrency, currencySymbol, savingsGoal, debtLimit, debtCategories } = useTransactions();

    // Get current month and year
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();

    // Filter transactions for current month only to calculate current health
    const currentMonthTx = transactions.filter(t => {
        const d = new Date(t.date);
        return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    });

    let monthlyIncome = 0;
    let monthlyExpense = 0;
    let debtPayments = 0;

    currentMonthTx.forEach(t => {
        const converted = convertAmount(t.amount, t.currency, displayCurrency);
        if (t.type === 'income') {
            monthlyIncome += converted;
        } else {
            monthlyExpense += converted;
            if (debtCategories.includes(t.category.toLowerCase())) {
                debtPayments += converted;
            }
        }
    });

    // Calculate metrics
    const savingsRate = monthlyIncome > 0 ? ((monthlyIncome - monthlyExpense) / monthlyIncome) * 100 : 0;
    const debtLoad = monthlyIncome > 0 ? (debtPayments / monthlyIncome) * 100 : 0;
    const freeMoney = monthlyIncome - monthlyExpense;

    // Safety clamps and formatting
    const displaySavingsRate = isNaN(savingsRate) ? 0 : Math.max(0, savingsRate);
    const displayDebtLoad = isNaN(debtLoad) ? 0 : debtLoad;

    // Progress bar for savings
    const savingsProgress = Math.min(100, (displaySavingsRate / savingsGoal) * 100);
    const isUnderDebtLimit = displayDebtLoad <= debtLimit;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
            {/* Savings Rate Card */}
            <div className="bg-brand-bg/80 backdrop-blur-md border border-white/5 rounded-2xl p-5 shadow-lg relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-[#3B82F6]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex justify-between items-start mb-4 relative z-10">
                    <div className="w-10 h-10 rounded-xl bg-[#3B82F6]/20 flex items-center justify-center">
                        <DollarSign className="w-5 h-5 text-[#3B82F6]" />
                    </div>
                    <div className="text-xs font-semibold text-[#3B82F6] bg-[#3B82F6]/10 px-2 py-1 rounded-full">
                        Goal: {savingsGoal}%
                    </div>
                </div>
                <div className="space-y-1 relative z-10">
                    <p className="text-sm font-medium text-brand-text">Savings Rate</p>
                    <h3 className="text-2xl font-bold text-white">{displaySavingsRate.toFixed(1)}%</h3>
                </div>
                <div className="mt-4 h-1.5 w-full bg-white/10 rounded-full overflow-hidden relative z-10">
                    <div
                        className="h-full bg-[#3B82F6] rounded-full transition-all duration-1000"
                        style={{ width: `${savingsProgress}%` }}
                    />
                </div>
            </div>

            {/* Debt Load Card */}
            <div className="bg-brand-bg/80 backdrop-blur-md border border-white/5 rounded-2xl p-5 shadow-lg relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-[#F59E0B]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex justify-between items-start mb-4 relative z-10">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isUnderDebtLimit ? 'bg-[#F59E0B]/20' : 'bg-red-500/20'
                        }`}>
                        <AlertTriangle className={`w-5 h-5 ${isUnderDebtLimit ? 'text-[#F59E0B]' : 'text-red-500'}`} />
                    </div>
                    <div className={`text-xs font-semibold px-2 py-1 rounded-full ${isUnderDebtLimit ? 'text-[#F59E0B] bg-[#F59E0B]/10' : 'text-red-500 bg-red-500/10'
                        }`}>
                        {isUnderDebtLimit ? '<' : '>'} {debtLimit}%
                    </div>
                </div>
                <div className="space-y-1 relative z-10">
                    <p className="text-sm font-medium text-brand-text">Debt Load</p>
                    <h3 className="text-2xl font-bold text-white">{displayDebtLoad.toFixed(1)}%</h3>
                </div>
                <div className="mt-4 flex items-center gap-2 relative z-10">
                    <div className="text-xs text-brand-text">Debt Payments:</div>
                    <div className="text-xs font-medium text-white">{currencySymbol}{debtPayments.toFixed(0)}</div>
                </div>
            </div>

            {/* Total Expenses Card (Simplified from Net Worth Trend for clarity like screenshot) */}
            <div className="bg-brand-bg/80 backdrop-blur-md border border-white/5 rounded-2xl p-5 shadow-lg relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-[#EC4899]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex justify-between items-start mb-4 relative z-10">
                    <div className="w-10 h-10 rounded-xl bg-[#EC4899]/20 flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-[#EC4899]" />
                    </div>
                </div>
                <div className="space-y-1 relative z-10">
                    <p className="text-sm font-medium text-brand-text">Total Monthly Expenses</p>
                    <h3 className="text-2xl font-bold text-white">{currencySymbol}{monthlyExpense.toFixed(0)}</h3>
                </div>
            </div>

            {/* Free Money Card */}
            <div className="bg-brand-bg/80 backdrop-blur-md border border-white/5 rounded-2xl p-5 shadow-lg relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-[#8B5CF6]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex justify-between items-start mb-4 relative z-10">
                    <div className="w-10 h-10 rounded-xl bg-[#8B5CF6]/20 flex items-center justify-center">
                        <Clock className="w-5 h-5 text-[#8B5CF6]" />
                    </div>
                </div>
                <div className="space-y-1 relative z-10">
                    <p className="text-sm font-medium text-brand-text">Free Money</p>
                    <h3 className={`text-2xl font-bold ${freeMoney >= 0 ? 'text-white' : 'text-red-400'}`}>
                        {currencySymbol}{freeMoney.toFixed(0)}
                    </h3>
                </div>
            </div>
        </div>
    );
}
