"use client";

import { useState, useRef, useEffect } from "react";
import { Search, Bell } from "lucide-react";
import { useTransactions } from "@/lib/store";
import { logout } from "@/app/auth/actions";
import { useRouter } from "next/navigation";

export function Header() {
    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
    const notificationsRef = useRef<HTMLDivElement>(null);
    const { user } = useTransactions();
    const router = useRouter();

    // Close notifications when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
                setIsNotificationsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Mock notifications state
    const [notifications, setNotifications] = useState([
        { id: 1, text: "Welcome back!", time: "Just now", unread: true },
        { id: 2, text: "Your monthly report is ready to view.", time: "2h ago", unread: false },
        { id: 3, text: "You've added 5 new transactions today.", time: "5h ago", unread: false },
    ]);

    const unreadCount = notifications.filter(n => n.unread).length;

    const markAllAsRead = () => {
        setNotifications(notifications.map(n => ({ ...n, unread: false })));
    };

    const handleSignOut = async () => {
        await logout();
        router.refresh();
    };

    const userInitial = user?.email ? user.email.charAt(0).toUpperCase() : "G";
    const userDisplayName = user?.email ? user.email.split('@')[0] : "Guest";

    return (
        <header className="flex items-center justify-between h-20 px-8 border-b border-white/10 bg-brand-bg/50 backdrop-blur-xl sticky top-0 z-40">
            <div className="relative w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-text/50" />
                <input
                    type="text"
                    placeholder="Search transactions, categories..."
                    className="w-full bg-brand-glass border border-white/10 rounded-full py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-brand-text/50 focus:outline-none focus:border-brand-accent/50 focus:ring-1 focus:ring-brand-accent/50 transition-all"
                />
            </div>

            <div className="flex items-center gap-6">
                <div className="relative" ref={notificationsRef}>
                    <button
                        onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                        className="relative text-brand-text hover:text-white transition-colors p-2 rounded-full hover:bg-white/5"
                    >
                        <Bell className="w-5 h-5" />
                        {unreadCount > 0 && <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-brand-accent rounded-full border-2 border-brand-bg"></span>}
                    </button>

                    {isNotificationsOpen && (
                        <div className="absolute right-0 mt-2 w-80 bg-[#1A1A24] border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in slide-in-from-top-2 fade-in duration-200">
                            <div className="p-4 border-b border-white/10 font-semibold text-white flex justify-between items-center">
                                <span>Notifications</span>
                                {unreadCount > 0 && (
                                    <span className="text-xs bg-brand-accent/20 text-brand-accent px-2 py-0.5 rounded-full">{unreadCount}</span>
                                )}
                            </div>
                            <div className="max-h-80 overflow-y-auto">
                                {notifications.map(n => (
                                    <div key={n.id} className={`p-4 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer ${n.unread ? 'bg-white/[0.02]' : ''}`}>
                                        <div className="flex items-start gap-3">
                                            {n.unread && <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-accent shrink-0"></div>}
                                            <div>
                                                <p className={`text-sm ${n.unread ? 'text-white' : 'text-white/70'}`}>{n.text}</p>
                                                <p className="text-xs text-brand-text mt-1">{n.time}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            {unreadCount > 0 && (
                                <div className="p-3 text-center border-t border-white/10">
                                    <button
                                        onClick={markAllAsRead}
                                        className="text-xs font-medium text-brand-accent hover:text-brand-accent/80 transition-colors"
                                    >
                                        Mark all as read
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 flex items-center justify-center rounded-full bg-gradient-to-tr from-brand-accent to-pink-500 overflow-hidden shadow-[0_0_15px_rgba(139,92,246,0.3)] border border-white/20 text-white font-bold text-sm">
                        {userInitial}
                    </div>
                    <div className="hidden sm:block">
                        <div className="text-sm font-semibold text-white flex items-center gap-2">
                            {userDisplayName}
                            {user && (
                                <button onClick={handleSignOut} className="text-[10px] text-red-400 hover:text-red-300 transition-colors bg-red-500/10 px-1.5 py-0.5 rounded">
                                    Logout
                                </button>
                            )}
                        </div>
                        {user ? (
                            <span className="text-xs text-brand-text block">{user.email}</span>
                        ) : (
                            <a href="/login" className="text-xs text-brand-accent hover:text-brand-accent/80 transition-colors block">
                                Sign In
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}
