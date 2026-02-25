"use client";

import { GlassCard } from "./GlassCard";
import { Sparkles, TrendingUp, AlertCircle, Info } from "lucide-react";

export function AiAdvisor() {
    const insights = [
        {
            id: 1,
            type: 'warning',
            text: "You've spent 40% more on Dining Out this week compared to your average.",
            icon: <AlertCircle className="w-5 h-5 text-red-400" />
        },
        {
            id: 2,
            type: 'success',
            text: "Great job! Your utility bills are down 15% this month.",
            icon: <TrendingUp className="w-5 h-5 text-brand-success" />
        },
        {
            id: 3,
            type: 'info',
            text: "Based on your spending, we project you'll save $450 by month end.",
            icon: <Info className="w-5 h-5 text-brand-accent" />
        }
    ];

    return (
        <GlassCard className="col-span-full xl:col-span-1 h-96 flex flex-col relative overflow-hidden group">
            {/* Decorative gradient orb */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/20 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none group-hover:bg-brand-accent/30 transition-colors duration-700" />

            <div className="flex items-center gap-2 mb-6 relative">
                <Sparkles className="w-5 h-5 text-brand-accent" />
                <h2 className="text-lg font-semibold text-white">AI Advisor</h2>
            </div>

            <div className="flex-1 overflow-y-auto pr-2 space-y-4 relative scrollbar-hide">
                {insights.map((insight) => (
                    <div
                        key={insight.id}
                        className="p-4 rounded-xl border border-white/5 bg-white/5 backdrop-blur-sm flex gap-3 items-start transition-all hover:bg-white/10 hover:border-white/10"
                    >
                        <div className="mt-0.5 shrink-0">{insight.icon}</div>
                        <p className="text-sm text-brand-text leading-relaxed">
                            {insight.text}
                        </p>
                    </div>
                ))}
            </div>

            <button className="w-full mt-4 py-3 rounded-xl bg-brand-accent/10 border border-brand-accent/30 text-brand-accent font-medium text-sm hover:bg-brand-accent hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(139,92,246,0.15)] hover:shadow-[0_0_20px_rgba(139,92,246,0.4)]">
                Get Full Analysis
            </button>
        </GlassCard>
    );
}
