"use client";

import { GlassCard } from "./GlassCard";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { useTransactions, convertAmount } from "@/lib/store";

export function CashflowChart() {
    const { transactions, displayCurrency, currencySymbol } = useTransactions();

    // Group transactions by month for the last 6 months
    const monthlyData: Record<string, { name: string; income: number; expense: number }> = {};
    const today = new Date();

    // Initialize last 6 months
    for (let i = 5; i >= 0; i--) {
        const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
        const monthYear = d.toLocaleDateString('en-US', { month: 'short' });
        monthlyData[monthYear] = { name: monthYear, income: 0, expense: 0 };
    }

    // Populate data
    transactions.forEach(t => {
        const tDate = new Date(t.date);
        const monthYear = tDate.toLocaleDateString('en-US', { month: 'short' });

        if (monthlyData[monthYear]) {
            const converted = convertAmount(t.amount, t.currency, displayCurrency);
            if (t.type === 'income') {
                monthlyData[monthYear].income += converted;
            } else {
                monthlyData[monthYear].expense += converted;
            }
        }
    });

    const data = Object.values(monthlyData);

    return (
        <GlassCard className="h-[400px] flex flex-col">
            <div className="mb-6">
                <h2 className="text-xl font-bold text-white">Cashflow</h2>
                <p className="text-sm text-brand-text">Income vs Expenses over the last 6 months</p>
            </div>

            <div className="flex-1 w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <XAxis
                            dataKey="name"
                            stroke="rgba(255,255,255,0.2)"
                            tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }}
                            tickLine={false}
                            axisLine={false}
                            dy={10}
                        />
                        <YAxis
                            stroke="rgba(255,255,255,0.2)"
                            tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => `${currencySymbol}${value >= 1000 ? (value / 1000).toFixed(0) + 'k' : value}`}
                        />
                        <Tooltip
                            contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }}
                            itemStyle={{ color: 'white' }}
                            formatter={(value: any) => [`${currencySymbol}${Number(value).toFixed(2)}`, '']}
                            labelStyle={{ color: 'rgba(255,255,255,0.5)', marginBottom: '4px' }}
                        />
                        <Area
                            type="monotone"
                            dataKey="income"
                            name="Income"
                            stroke="#10B981"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorIncome)"
                        />
                        <Area
                            type="monotone"
                            dataKey="expense"
                            name="Expenses"
                            stroke="#EF4444"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorExpense)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </GlassCard>
    );
}
