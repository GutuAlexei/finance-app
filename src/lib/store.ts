"use client";

import { useState, useEffect } from 'react';
import { createClient } from '@/utils/supabase/client';

export type Currency = 'USD' | 'EUR' | 'RON' | 'MDL';

export const EXCHANGE_RATES: Record<Currency, number> = {
    USD: 1,
    EUR: 0.92,
    RON: 4.6,
    MDL: 18.0
};

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
    USD: '$',
    EUR: '€',
    RON: 'RON',
    MDL: 'MDL'
};

export type Transaction = {
    id: string;
    type: 'income' | 'expense';
    amount: number;
    currency: Currency;
    category: string;
    date: string;
    description: string;
};

export function convertAmount(amount: number, from: Currency, to: Currency) {
    if (from === to) return amount;
    // convert to USD first, then to target
    const amountInUSD = amount / EXCHANGE_RATES[from];
    return amountInUSD * EXCHANGE_RATES[to];
}

export function useTransactions() {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [displayCurrency, setDisplayCurrency] = useState<Currency>('USD');
    const [savingsGoal, setSavingsGoal] = useState<number>(20);
    const [debtLimit, setDebtLimit] = useState<number>(36);
    const [debtCategories, setDebtCategories] = useState<string[]>(['loan', 'mortgage', 'credit card']);
    const [isLoaded, setIsLoaded] = useState(false);
    const [user, setUser] = useState<any>(null);

    const supabase = createClient();

    // Load from Supabase on mount
    useEffect(() => {
        async function loadData() {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) {
                // Not logged in, handled by middleware or let the UI handle it
                setIsLoaded(true);
                return;
            }
            setUser(user);

            // Fetch profile/settings
            const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single();
            if (profile) {
                if (profile.display_currency) setDisplayCurrency(profile.display_currency as Currency);
                if (profile.savings_goal) setSavingsGoal(Number(profile.savings_goal));
                if (profile.debt_limit) setDebtLimit(Number(profile.debt_limit));
                if (profile.debt_categories) setDebtCategories(profile.debt_categories);
            }

            // Fetch transactions
            const { data: txs } = await supabase.from('transactions').select('*').order('date', { ascending: false });
            if (txs) {
                const parsedTxs = txs.map(t => ({
                    id: t.id,
                    type: t.type as 'income' | 'expense',
                    amount: Number(t.amount),
                    currency: t.currency as Currency,
                    category: t.category,
                    date: t.date,
                    description: t.description || ''
                }));
                setTransactions(parsedTxs);
            }

            setIsLoaded(true);
        }

        loadData();
    }, []);

    // Sync settings to Supabase when they change (debounced by React state effectively, but ideally we'd trigger explicitly. For simplicity, we trigger on change if loaded)
    useEffect(() => {
        if (!isLoaded || !user) return;

        async function updateProfile() {
            await supabase.from('profiles').update({
                display_currency: displayCurrency,
                savings_goal: savingsGoal,
                debt_limit: debtLimit,
                debt_categories: debtCategories
            }).eq('id', user.id);
        }

        updateProfile();
    }, [displayCurrency, savingsGoal, debtLimit, debtCategories, isLoaded, user]);

    const addTransaction = async (t: Omit<Transaction, 'id'>) => {
        if (!user) return;

        const { data, error } = await supabase.from('transactions').insert([{
            user_id: user.id,
            type: t.type,
            amount: t.amount,
            currency: t.currency,
            category: t.category,
            date: t.date,
            description: t.description
        }]).select().single();

        if (data) {
            const newTx: Transaction = {
                id: data.id,
                type: data.type as 'income' | 'expense',
                amount: Number(data.amount),
                currency: data.currency as Currency,
                category: data.category,
                date: data.date,
                description: data.description || ''
            };
            setTransactions(prev => [newTx, ...prev]);
        }
    };

    const deleteTransaction = async (id: string) => {
        if (!user) return;
        const { error } = await supabase.from('transactions').delete().eq('id', id);
        if (!error) {
            setTransactions(prev => prev.filter(t => t.id !== id));
        }
    };

    const clearAllData = async () => {
        if (!user) return;
        const { error } = await supabase.from('transactions').delete().eq('user_id', user.id);
        if (!error) {
            setTransactions([]);
        }
    };

    const toggleDebtCategory = (category: string) => {
        const lowercaseCat = category.toLowerCase();
        setDebtCategories(prev =>
            prev.includes(lowercaseCat)
                ? prev.filter(c => c !== lowercaseCat)
                : [...prev, lowercaseCat]
        );
    };

    const balanceInDisplayCurrency = transactions.reduce((acc, curr) => {
        const convertedAmount = convertAmount(curr.amount, curr.currency, displayCurrency);
        return curr.type === 'income' ? acc + convertedAmount : acc - convertedAmount;
    }, 0);

    const totalIncomeInDisplayCurrency = transactions.filter(t => t.type === 'income').reduce((acc, curr) => {
        return acc + convertAmount(curr.amount, curr.currency, displayCurrency);
    }, 0);

    const totalExpenseInDisplayCurrency = transactions.filter(t => t.type === 'expense').reduce((acc, curr) => {
        return acc + convertAmount(curr.amount, curr.currency, displayCurrency);
    }, 0);

    return {
        transactions,
        addTransaction,
        deleteTransaction,
        clearAllData,
        balance: balanceInDisplayCurrency,
        totalIncome: totalIncomeInDisplayCurrency,
        totalExpense: totalExpenseInDisplayCurrency,
        displayCurrency,
        setDisplayCurrency,
        currencySymbol: CURRENCY_SYMBOLS[displayCurrency],
        savingsGoal,
        setSavingsGoal,
        debtLimit,
        setDebtLimit,
        debtCategories,
        toggleDebtCategory,
        isLoaded,
        user
    };
}
