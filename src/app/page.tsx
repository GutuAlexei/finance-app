"use client";

import { useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
import { FinancialHealthCards } from "@/components/FinancialHealthCards";
import { MetricCard } from "@/components/MetricCard";
import { CashflowChart } from "@/components/CashflowChart";
import { RecentTransactions } from "@/components/RecentTransactions";
import { AddTransactionModal } from "@/components/AddTransactionModal";
import { Wallet2, TrendingUp, TrendingDown, Plus } from "lucide-react";
import { useTransactions } from "@/lib/store";

export default function Home() {
  const { balance, totalIncome, totalExpense, addTransaction, isLoaded, currencySymbol } = useTransactions();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // keep the charts data as visual mockups for now
  const revenueData = [
    { name: 'Jan', value: 200 }, { name: 'Feb', value: 300 },
    { name: 'Mar', value: 400 }, { name: 'Apr', value: 350 },
    { name: 'May', value: 500 }, { name: 'Jun', value: 450 },
    { name: 'Jul', value: 650 },
  ];

  const subscriptionsData = [
    { name: 'Jan', value: 100 }, { name: 'Feb', value: 150 },
    { name: 'Mar', value: 250 }, { name: 'Apr', value: 200 },
    { name: 'May', value: 300 }, { name: 'Jun', value: 400 },
    { name: 'Jul', value: 350 },
  ];

  const renewalData = [
    { name: 'Jan', value: 150 }, { name: 'Feb', value: 200 },
    { name: 'Mar', value: 250 }, { name: 'Apr', value: 300 },
    { name: 'May', value: 350 }, { name: 'Jun', value: 400 },
    { name: 'Jul', value: 500 },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-brand-bg relative">
      <Sidebar />
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative z-0">
        <Header />
        <main className="flex-1 overflow-y-auto p-8 z-10 relative">
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="flex justify-between items-center border-b border-white/5 pb-4">
              <h1 className="text-2xl font-bold text-white tracking-tight">Financial Overview</h1>
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 bg-brand-accent text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-brand-accent/90 transition-all shadow-[0_0_15px_rgba(139,92,246,0.25)]"
              >
                <Plus className="w-4 h-4" />
                Add Transaction
              </button>
            </div>

            <FinancialHealthCards />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <MetricCard
                title="Total Balance"
                amount={`${currencySymbol}${balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
                trend="Current"
                trendUp={balance >= 0}
                data={revenueData}
                icon={<Wallet2 className="w-4 h-4 text-[#8B5CF6]" />}
                highlightColor="#8B5CF6"
              />
              <MetricCard
                title="Total Income"
                amount={`${currencySymbol}${totalIncome.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
                trend="+ Income"
                trendUp={true}
                data={subscriptionsData}
                icon={<TrendingUp className="w-4 h-4 text-[#10B981]" />}
                highlightColor="#10B981"
                className="bg-black/40 border-black/50"
              />
              <MetricCard
                title="Total Expenses"
                amount={`${currencySymbol}${totalExpense.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
                trend="- Expenses"
                trendUp={false}
                data={renewalData}
                icon={<TrendingDown className="w-4 h-4 text-red-400" />}
                highlightColor="#F87171"
              />
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <CashflowChart />
              <RecentTransactions />
            </div>

            <div className="h-8"></div>
          </div>
        </main>
      </div>

      <AddTransactionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={addTransaction}
      />
    </div>
  );
}
