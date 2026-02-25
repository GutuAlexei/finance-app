"use client";

import { GlassCard } from "./GlassCard";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
    { name: 'Jan', churn: 38, retention: 30 },
    { name: 'Feb', churn: 35, retention: 35 },
    { name: 'Mar', churn: 30, retention: 40 },
    { name: 'Apr', churn: 28, retention: 48 },
    { name: 'May', churn: 25, retention: 55 },
    { name: 'Jun', churn: 22, retention: 65 },
    { name: 'Jul', churn: 20, retention: 70 },
    { name: 'Aug', churn: 18, retention: 78 },
    { name: 'Sep', churn: 15, retention: 85 },
    { name: 'Oct', churn: 12, retention: 90 },
    { name: 'Nov', churn: 15, retention: 94 },
    { name: 'Dec', churn: 10, retention: 96 },
];

export function UserRetentionChart() {
    return (
        <GlassCard className="col-span-full xl:col-span-1 h-96 flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-lg font-semibold text-white">User retention</h2>
                    <div className="flex gap-4 mt-1">
                        <div className="flex flex-col">
                            <span className="text-xs text-brand-text">Churn Rate</span>
                            <span className="text-sm font-semibold text-red-400">38%</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xs text-brand-text">Customer Retention Rate</span>
                            <span className="text-sm font-semibold text-[#10B981]">96%</span>
                        </div>
                    </div>
                </div>
                <select className="bg-brand-bg/50 border border-white/10 text-brand-text text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:border-brand-accent/50 outline-none">
                    <option>Monthly</option>
                    <option>Yearly</option>
                </select>
            </div>

            <div className="flex-1 w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} tickFormatter={(val) => `${val}%`} />
                        <Tooltip
                            contentStyle={{ backgroundColor: "rgba(15, 23, 42, 0.9)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", backdropFilter: "blur(8px)" }}
                            itemStyle={{ color: "#fff", fontWeight: 500 }}
                        />
                        <Line type="monotone" dataKey="retention" stroke="#10B981" strokeWidth={2} dot={false} />
                        <Line type="monotone" dataKey="churn" stroke="#F87171" strokeWidth={2} dot={false} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </GlassCard>
    );
}
