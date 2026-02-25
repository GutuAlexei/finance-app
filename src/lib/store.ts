"use client";

import { useState, useEffect } from 'react';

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
    const [isLoaded, setIsLoaded] = useState(false);

    // Load from local storage
    useEffect(() => {
        const saved = localStorage.getItem('finance_transactions');
        const savedCurrency = localStorage.getItem('finance_currency') as Currency;

        if (savedCurrency && EXCHANGE_RATES[savedCurrency]) {
            setDisplayCurrency(savedCurrency);
        }

        if (saved) {
            try {
                // Handle backwards compatibility for older transactions without currency
                const parsed = JSON.parse(saved).map((t: any) => ({
                    ...t,
                    currency: t.currency || 'USD'
                }));
                setTransactions(parsed);
            } catch (e) {
                console.error("Failed to parse transactions", e);
            }
        } else {
            // Add some sample data if empty
            const sampleData: Transaction[] = [
                { id: '1', type: 'income', amount: 5000, currency: 'USD', category: 'Salary', date: new Date().toISOString(), description: 'Monthly Salary' },
                { id: '2', type: 'expense', amount: 80, currency: 'USD', category: 'Food', date: new Date().toISOString(), description: 'Groceries' },
            ];
            setTransactions(sampleData);
            localStorage.setItem('finance_transactions', JSON.stringify(sampleData));
        }
        setIsLoaded(true);
    }, []);

    // Save to local storage whenever transactions change
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem('finance_transactions', JSON.stringify(transactions));
            localStorage.setItem('finance_currency', displayCurrency);
        }
    }, [transactions, displayCurrency, isLoaded]);

    const addTransaction = (t: Omit<Transaction, 'id'>) => {
        const newTransaction = { ...t, id: crypto.randomUUID() };
        setTransactions(prev => [newTransaction, ...prev]);
    };

    const deleteTransaction = (id: string) => {
        setTransactions(prev => prev.filter(t => t.id !== id));
    };

    const clearAllData = () => {
        setTransactions([]);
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
        isLoaded
    };
}
