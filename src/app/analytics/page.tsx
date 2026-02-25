"use client";

import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
import { GlassCard } from "@/components/GlassCard";
import { useTransactions, convertAmount } from "@/lib/store";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from "recharts";

export default function AnalyticsPage() {
    const { transactions, isLoaded, displayCurrency, currencySymbol } = useTransactions();

    if (!isLoaded) return <div className="h-screen bg-brand-bg text-white flex items-center justify-center">Loading...</div>;

    // Calculate expenses by category
    const expensesByCategory = transactions
        .filter(t => t.type === 'expense')
        .reduce((acc, curr) => {
            const convertedAmount = convertAmount(curr.amount, curr.currency, displayCurrency);
            acc[curr.category] = (acc[curr.category] || 0) + convertedAmount;
            return acc;
        }, {} as Record<string, number>);

    const pieData = Object.entries(expensesByCategory)
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => b.value - a.value);

    const COLORS = ['#8B5CF6', '#F472B6', '#10B981', '#FCD34D', '#EF4444', '#3B82F6', '#8B5CF6'];

    return (
        <div className="flex h-screen overflow-hidden bg-brand-bg relative">
            <Sidebar />
            <div className="flex-1 flex flex-col h-screen overflow-hidden relative z-0">
                <Header />
                <main className="flex-1 overflow-y-auto p-8 z-10 relative">
                    <div className="max-w-5xl mx-auto space-y-8">
                        <h1 className="text-2xl font-bold text-white tracking-tight">Analytics</h1>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <GlassCard className="h-[400px] flex flex-col">
                                <h2 className="text-lg font-bold text-white mb-6">Expense Breakdown</h2>
                                {pieData.length === 0 ? (
                                    <div className="flex-1 flex items-center justify-center text-brand-text">
                                        No expense data available to analyze.
                                    </div>
                                ) : (
                                    <div className="flex-1 relative">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <PieChart>
                                                <Pie
                                                    data={pieData}
                                                    cx="50%"
                                                    cy="50%"
                                                    innerRadius={80}
                                                    outerRadius={120}
                                                    paddingAngle={5}
                                                    dataKey="value"
                                                    stroke="none"
                                                >
                                                    {pieData.map((entry, index) => (
                                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                                    ))}
                                                </Pie>
                                                <RechartsTooltip
                                                    formatter={(value: any) => value !== undefined ? `${currencySymbol}${Number(value).toFixed(2)}` : ''}
                                                    contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px', color: 'white' }}
                                                    itemStyle={{ color: 'white' }}
                                                />
                                                <Legend verticalAlign="bottom" height={36} formatter={(value) => <span className="text-brand-text text-sm">{value}</span>} />
                                            </PieChart>
                                        </ResponsiveContainer>
                                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none mb-8">
                                            <div className="text-center">
                                                <span className="block text-2xl font-bold text-white">
                                                    {currencySymbol}{pieData.reduce((sum, item) => sum + item.value, 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                </span>
                                                <span className="text-xs text-brand-text">Total Expenses</span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </GlassCard>

                            <GlassCard className="flex flex-col">
                                <h2 className="text-lg font-bold text-white mb-6">Top Spending Categories</h2>
                                {pieData.length === 0 ? (
                                    <div className="flex-1 flex items-center justify-center text-brand-text">
                                        No expense data available.
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {pieData.slice(0, 5).map((category, idx) => {
                                            const total = pieData.reduce((sum, item) => sum + item.value, 0);
                                            const percentage = ((category.value / total) * 100).toFixed(1);
                                            return (
                                                <div key={category.name} className="space-y-2">
                                                    <div className="flex justify-between items-end text-sm">
                                                        <span className="font-medium text-white">{category.name}</span>
                                                        <span className="text-brand-text">{currencySymbol}{category.value.toFixed(2)} ({percentage}%)</span>
                                                    </div>
                                                    <div className="h-2 w-full bg-black/40 rounded-full overflow-hidden">
                                                        <div
                                                            className="h-full rounded-full"
                                                            style={{
                                                                width: `${percentage}%`,
                                                                backgroundColor: COLORS[idx % COLORS.length]
                                                            }}
                                                        />
                                                    </div>
                                                </div>
                                            )
                                        })}
                                    </div>
                                )}
                            </GlassCard>
                        </div>

                    </div>
                </main>
            </div>
        </div>
    );
}
