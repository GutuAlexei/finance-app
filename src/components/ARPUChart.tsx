"use client";

import { GlassCard } from "./GlassCard";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
    { name: 'Jan', arpu: 44, revenue: 198 },
    { name: 'Feb', arpu: 45, revenue: 205 },
    { name: 'Mar', arpu: 46, revenue: 215 },
    { name: 'Apr', arpu: 48, revenue: 228 },
    { name: 'May', arpu: 50, revenue: 240 },
    { name: 'Jun', arpu: 51, revenue: 242 },
    { name: 'Jul', arpu: 53, revenue: 250 },
    { name: 'Aug', arpu: 54, revenue: 260 },
    { name: 'Sep', arpu: 56, revenue: 275 },
    { name: 'Oct', arpu: 55, revenue: 280 },
    { name: 'Nov', arpu: 58, revenue: 295 },
    { name: 'Dec', arpu: 60, revenue: 310 },
];

export function ARPUChart() {
    return (
        <GlassCard className="col-span-full xl:col-span-1 h-96 flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-lg font-semibold text-white">Average Revenue Per User</h2>
                    <div className="flex gap-4 mt-1">
                        <div className="flex flex-col">
                            <span className="text-xs text-brand-text">Revenue Earned per User</span>
                            <span className="text-sm font-semibold text-[#10B981]">$198</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xs text-brand-text">ARPU Trends</span>
                            <span className="text-sm font-semibold text-[#8B5CF6]">$44</span>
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
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} tickFormatter={(val) => `$${val}`} />
                        <Tooltip
                            contentStyle={{ backgroundColor: "rgba(15, 23, 42, 0.9)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", backdropFilter: "blur(8px)" }}
                            itemStyle={{ color: "#fff", fontWeight: 500 }}
                        />
                        <Line type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={2} dot={false} />
                        <Line type="monotone" dataKey="arpu" stroke="#8B5CF6" strokeWidth={2} dot={false} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </GlassCard>
    );
}
