import Link from "next/link";
import { LayoutDashboard, LineChart, Wallet2, Bot, Settings, Calendar, FileText, MessageSquare, Activity } from "lucide-react";

export function Sidebar() {
    const navItems = [
        { name: "Dashboard", href: "/", icon: LayoutDashboard },
        { name: "Analytics", href: "/analytics", icon: LineChart },
        { name: "Transaction", href: "/transaction", icon: Wallet2 },
        { name: "Reports", href: "/reports", icon: FileText },
        { name: "Calendar", href: "/calendar", icon: Calendar },
        { name: "Chat", href: "/chat", icon: MessageSquare },
        { name: "Settings", href: "/settings", icon: Settings },
    ];

    return (
        <div className="w-64 min-h-screen border-r border-white/10 bg-brand-bg/50 backdrop-blur-xl p-6 flex flex-col hidden md:flex">
            <div className="flex items-center gap-3 mb-10">
                <div className="w-8 h-8 rounded-lg bg-brand-accent flex items-center justify-center text-white shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                    <Activity className="w-5 h-5" />
                </div>
                <span className="text-xl font-bold text-white tracking-tight">Finance</span>
            </div>

            <nav className="flex-1 flex flex-col gap-2">
                {navItems.map((item) => {
                    const isActive = item.name === "Dashboard"; // simplified active state
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${isActive
                                ? "bg-brand-accent/20 text-brand-accent border border-brand-accent/30 shadow-[0_0_10px_rgba(139,92,246,0.2)]"
                                : "text-brand-text hover:bg-white/5 hover:text-white"
                                }`}
                        >
                            <item.icon className="w-5 h-5" />
                            <span className="font-medium">{item.name}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="mt-auto text-xs text-brand-text/50">
                © 2026 Personal Finance
            </div>
        </div>
    );
}
