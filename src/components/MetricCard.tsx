"use client";

import { GlassCard } from "./GlassCard";
import { BarChart, Bar, ResponsiveContainer, Cell, Tooltip } from "recharts";
import { ArrowUpRight, ArrowDownRight, Wallet } from "lucide-react";

interface MetricCardProps {
    title: string;
    amount: string;
    trend: string;
    trendUp: boolean;
    data: { name: string; value: number }[];
    icon?: React.ReactNode;
    highlightColor?: string;
    className?: string;
}

export function MetricCard({
    title,
    amount,
    trend,
    trendUp,
    data,
    icon,
    highlightColor = "#8B5CF6",
    className
}: MetricCardProps) {
    return (
        <GlassCard className={`flex flex-col h-48 relative overflow-hidden group ${className || ""}`}>
            <div className="flex justify-between items-start mb-2">
                <div className="text-brand-text font-medium text-sm flex items-center gap-2">
                    {icon || <Wallet className="w-4 h-4" />}
                    {title}
                </div>
                <div
                    className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${trendUp ? "bg-brand-success/20 text-brand-success" : "bg-red-500/20 text-red-400"
                        }`}
                >
                    {trendUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {trend}
                </div>
            </div>

            <div className="text-3xl font-bold text-white tracking-tight mt-1 mb-6">
                {amount}
            </div>

            <div className="h-16 w-full mt-auto">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                        <Tooltip
                            cursor={{ fill: "rgba(255,255,255,0.05)" }}
                            contentStyle={{ backgroundColor: "#0F172A", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px" }}
                            itemStyle={{ color: "#fff" }}
                            labelStyle={{ display: "none" }}
                        />
                        <Bar dataKey="value" radius={[4, 4, 4, 4]}>
                            {data.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={index === data.length - 1 ? highlightColor : `${highlightColor}40`}
                                    className="transition-all duration-300 group-hover:opacity-80"
                                />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </GlassCard>
    );
}
