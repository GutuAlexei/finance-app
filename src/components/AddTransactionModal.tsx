"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { Currency } from "@/lib/store";

interface AddTransactionModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (transaction: { type: 'income' | 'expense', amount: number, currency: Currency, category: string, date: string, description: string }) => void;
}

export function AddTransactionModal({ isOpen, onClose, onAdd }: AddTransactionModalProps) {
    const [type, setType] = useState<'income' | 'expense'>('expense');
    const [amount, setAmount] = useState('');
    const [currency, setCurrency] = useState<Currency>('USD');
    const [category, setCategory] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [description, setDescription] = useState('');

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!amount || !category) return;

        onAdd({
            type,
            amount: parseFloat(amount),
            currency,
            category,
            date: new Date(date).toISOString(),
            description
        });

        // Reset and close
        setAmount('');
        setCategory('');
        setDescription('');
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-brand-bg border border-white/10 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                <div className="flex justify-between items-center p-6 border-b border-white/5">
                    <h2 className="text-xl font-semibold text-white">Add Transaction</h2>
                    <button onClick={onClose} className="text-brand-text hover:text-white transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div className="flex gap-2 p-1 bg-white/5 rounded-xl border border-white/5">
                        <button
                            type="button"
                            onClick={() => setType('expense')}
                            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${type === 'expense' ? 'bg-red-500/20 text-red-400 shadow-sm' : 'text-brand-text hover:text-white'
                                }`}
                        >
                            Expense
                        </button>
                        <button
                            type="button"
                            onClick={() => setType('income')}
                            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${type === 'income' ? 'bg-brand-success/20 text-brand-success shadow-sm' : 'text-brand-text hover:text-white'
                                }`}
                        >
                            Income
                        </button>
                    </div>

                    <div className="flex gap-4">
                        <div className="flex-1">
                            <label className="block text-xs font-medium text-brand-text mb-1.5">Amount</label>
                            <input
                                type="number"
                                step="0.01"
                                required
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                className="w-full bg-black/50 border border-white/10 rounded-xl py-2.5 px-4 text-white placeholder:text-brand-text/50 focus:outline-none focus:border-brand-accent/50 focus:ring-1 focus:ring-brand-accent/50 transition-all"
                                placeholder="0.00"
                            />
                        </div>
                        <div className="w-28">
                            <label className="block text-xs font-medium text-brand-text mb-1.5">Currency</label>
                            <select
                                value={currency}
                                onChange={(e) => setCurrency(e.target.value as Currency)}
                                className="w-full bg-black/50 border border-white/10 rounded-xl py-2.5 px-3 text-white focus:outline-none focus:border-brand-accent/50 focus:ring-1 focus:ring-brand-accent/50 transition-all appearance-none"
                            >
                                <option value="USD">USD</option>
                                <option value="EUR">EUR</option>
                                <option value="RON">RON</option>
                                <option value="MDL">MDL</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-brand-text mb-1.5">Category</label>
                        <input
                            type="text"
                            required
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="w-full bg-black/50 border border-white/10 rounded-xl py-2.5 px-4 text-white placeholder:text-brand-text/50 focus:outline-none focus:border-brand-accent/50 focus:ring-1 focus:ring-brand-accent/50 transition-all"
                            placeholder="e.g., Groceries, Salary..."
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-brand-text mb-1.5">Description (Optional)</label>
                        <input
                            type="text"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full bg-black/50 border border-white/10 rounded-xl py-2.5 px-4 text-white placeholder:text-brand-text/50 focus:outline-none focus:border-brand-accent/50 focus:ring-1 focus:ring-brand-accent/50 transition-all"
                            placeholder="Detailed note..."
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-brand-text mb-1.5">Date</label>
                        <input
                            type="date"
                            required
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="w-full bg-black/50 border border-white/10 rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-brand-accent/50 focus:ring-1 focus:ring-brand-accent/50 transition-all"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full mt-6 py-3 rounded-xl bg-brand-accent text-white font-medium hover:bg-brand-accent/90 transition-all duration-300 shadow-[0_0_15px_rgba(139,92,246,0.25)] hover:shadow-[0_0_25px_rgba(139,92,246,0.4)]"
                    >
                        Save Transaction
                    </button>
                </form>
            </div>
        </div>
    );
}
