"use client";

import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
import { GlassCard } from "@/components/GlassCard";
import { useTransactions } from "@/lib/store";

export default function SettingsPage() {
    const {
        transactions, isLoaded, deleteTransaction,
        displayCurrency, setDisplayCurrency,
        savingsGoal, setSavingsGoal,
        debtLimit, setDebtLimit,
        debtCategories, toggleDebtCategory
    } = useTransactions();

    if (!isLoaded) return <div className="h-screen bg-brand-bg text-white flex items-center justify-center">Loading...</div>;

    const handleClearData = () => {
        if (confirm("Are you sure you want to permanently delete all your financial data? This action cannot be undone.")) {
            // Clear local storage and state by removing all transactions one by one
            transactions.forEach(t => deleteTransaction(t.id));
            alert("All data cleared successfully.");
        }
    };

    return (
        <div className="flex h-screen overflow-hidden bg-brand-bg relative">
            <Sidebar />
            <div className="flex-1 flex flex-col h-screen overflow-hidden relative z-0">
                <Header />
                <main className="flex-1 overflow-y-auto p-8 z-10 relative">
                    <div className="max-w-3xl mx-auto space-y-8">
                        <h1 className="text-2xl font-bold text-white tracking-tight">Settings</h1>

                        <GlassCard className="space-y-6">
                            <div>
                                <h2 className="text-lg font-bold text-white mb-2">Data Management</h2>
                                <p className="text-sm text-brand-text mb-4">
                                    Your financial data is stored locally in your browser's LocalStorage. It is not sent to any external server.
                                </p>
                                <div className="flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-xl">
                                    <div>
                                        <h3 className="font-medium text-white">Current Storage Size</h3>
                                        <p className="text-xs text-brand-text mt-1">{transactions.length} transactions recorded.</p>
                                    </div>
                                    <button
                                        onClick={handleClearData}
                                        className="px-4 py-2 bg-red-500/10 text-red-500 hover:bg-red-500/20 rounded-lg text-sm font-medium transition-colors border border-red-500/20"
                                    >
                                        Clear All Data
                                    </button>
                                </div>
                            </div>

                            <div className="pt-6 border-t border-white/5">
                                <h2 className="text-lg font-bold text-white mb-4">Financial Goals & Settings</h2>
                                <div className="space-y-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h3 className="text-sm font-medium text-white">Savings Goal (%)</h3>
                                            <p className="text-xs text-brand-text mt-1">Target proportion of income you aim to save.</p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <input
                                                type="number"
                                                value={savingsGoal}
                                                onChange={(e) => setSavingsGoal(Number(e.target.value))}
                                                min="0" max="100"
                                                className="w-20 bg-black/50 border border-white/10 text-white text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:border-brand-accent/50 text-right"
                                            />
                                            <span className="text-brand-text text-sm">%</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h3 className="text-sm font-medium text-white">Healthy Debt Limit (%)</h3>
                                            <p className="text-xs text-brand-text mt-1">Maximum recommended ratio of debt payments to income.</p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <input
                                                type="number"
                                                value={debtLimit}
                                                onChange={(e) => setDebtLimit(Number(e.target.value))}
                                                min="0" max="100"
                                                className="w-20 bg-black/50 border border-white/10 text-white text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:border-brand-accent/50 text-right"
                                            />
                                            <span className="text-brand-text text-sm">%</span>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <div>
                                            <h3 className="text-sm font-medium text-white">Debt Categories</h3>
                                            <p className="text-xs text-brand-text mt-1">Select which common transaction categories should be counted as Debt.</p>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {['loan', 'mortgage', 'credit card', 'car payment', 'student loan'].map(cat => (
                                                <button
                                                    key={cat}
                                                    onClick={() => toggleDebtCategory(cat)}
                                                    className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all border ${debtCategories.includes(cat)
                                                        ? 'bg-red-500/20 text-red-400 border-red-500/30'
                                                        : 'bg-white/5 text-brand-text border-white/10 hover:text-white'
                                                        }`}
                                                >
                                                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-6 border-t border-white/5">
                                <h2 className="text-lg font-bold text-white mb-4">Preferences</h2>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h3 className="text-sm font-medium text-white">Theme</h3>
                                            <p className="text-xs text-brand-text mt-1">Dark mode is enforced by strictly following brand guidelines.</p>
                                        </div>
                                        <div className="px-3 py-1 bg-white/10 rounded-md text-sm text-white border border-white/20">Dark Only</div>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h3 className="text-sm font-medium text-white">Currency</h3>
                                            <p className="text-xs text-brand-text mt-1">Default display currency used for charts and history.</p>
                                        </div>
                                        <select
                                            value={displayCurrency}
                                            onChange={(e) => setDisplayCurrency(e.target.value as any)}
                                            className="bg-black/50 border border-white/10 text-white text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:border-brand-accent/50 group"
                                        >
                                            <option value="USD">USD ($)</option>
                                            <option value="EUR">EUR (€)</option>
                                            <option value="RON">RON (L)</option>
                                            <option value="MDL">MDL (L)</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </GlassCard>

                    </div>
                </main>
            </div>
        </div>
    );
}
