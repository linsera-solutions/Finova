'use client';

import React, { useState } from 'react';
import {
  LayoutDashboard,
  Receipt,
  FileBarChart2,
  Lightbulb,
  Users,
  Settings,
  TrendingUp,
  CreditCard,
  DollarSign,
  Calendar,
  Search,
  Filter,
  ArrowUpRight,
  ChevronRight,
  Bell,
} from 'lucide-react';
import {
  DASHBOARD_METRICS,
  CHART_MONTHLY_DATA,
  SAMPLE_TRANSACTIONS,
} from '@/lib/mock-data';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

export const DashboardPreview: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'transactions' | 'reports' | 'insights'>('overview');
  const [selectedTimeframe, setSelectedTimeframe] = useState<'30d' | '90d' | 'ytd'>('ytd');
  const [hoveredBarIndex, setHoveredBarIndex] = useState<number | null>(null);
  const [transactionSearch, setTransactionSearch] = useState('');
  const [transactionFilter, setTransactionFilter] = useState<'all' | 'income' | 'expense'>('all');

  // Timeframe slice logic (L5)
  const getVisibleChartData = () => {
    switch (selectedTimeframe) {
      case '30d':
        return CHART_MONTHLY_DATA.slice(-2);
      case '90d':
        return CHART_MONTHLY_DATA.slice(-4);
      case 'ytd':
      default:
        return CHART_MONTHLY_DATA;
    }
  };

  const visibleData = getVisibleChartData();
  const maxRevenue = 140000; // Fixed ceiling for consistent scale calculation

  const filteredTransactions = SAMPLE_TRANSACTIONS.filter((tx) => {
    const matchesSearch =
      tx.description.toLowerCase().includes(transactionSearch.toLowerCase()) ||
      tx.category.toLowerCase().includes(transactionSearch.toLowerCase());
    const matchesType = transactionFilter === 'all' || tx.type === transactionFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="w-full rounded-2xl border border-slate-800/90 bg-slate-950/90 shadow-2xl overflow-hidden font-sans text-slate-200">
      {/* Top Application Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-slate-900/80 border-b border-slate-800/80">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 pr-3 border-r border-slate-800">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
            <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[11px] font-mono">
              DEMO
            </span>
            <span className="hidden sm:inline text-slate-400 font-medium">
              Finova Workspace — <strong className="text-slate-200 font-semibold">Brightline Technology Co.</strong>
            </span>
          </div>
        </div>

        {/* Global Controls */}
        <div className="flex items-center gap-2.5">
          <div className="relative hidden md:block">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search ledger..."
              value={transactionSearch}
              onChange={(e) => setTransactionSearch(e.target.value)}
              className="pl-8 pr-3 py-1.5 text-xs bg-slate-950/80 border border-slate-800 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 w-44 transition-colors"
            />
          </div>

          {/* Timeframe Filter with Accessibility Group & aria-pressed (P1) */}
          <div
            role="group"
            aria-label="Dashboard timeframe"
            className="flex items-center gap-0.5 bg-slate-950/80 p-0.5 rounded-lg border border-slate-800 text-xs"
          >
            <button
              type="button"
              aria-pressed={selectedTimeframe === '30d'}
              onClick={() => {
                setSelectedTimeframe('30d');
                setHoveredBarIndex(null);
              }}
              className={`px-2.5 py-1 rounded transition-colors text-[11px] font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                selectedTimeframe === '30d' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              30 Days
            </button>
            <button
              type="button"
              aria-pressed={selectedTimeframe === '90d'}
              onClick={() => {
                setSelectedTimeframe('90d');
                setHoveredBarIndex(null);
              }}
              className={`px-2.5 py-1 rounded transition-colors text-[11px] font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                selectedTimeframe === '90d' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              90 Days
            </button>
            <button
              type="button"
              aria-pressed={selectedTimeframe === 'ytd'}
              onClick={() => {
                setSelectedTimeframe('ytd');
                setHoveredBarIndex(null);
              }}
              className={`px-2.5 py-1 rounded transition-colors text-[11px] font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                selectedTimeframe === 'ytd' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              YTD
            </button>
          </div>

          <button
            type="button"
            className="p-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-400 hover:text-white relative"
            aria-label="Notifications"
          >
            <Bell className="w-3.5 h-3.5" />
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 absolute top-1 right-1 ring-2 ring-slate-950" />
          </button>

          <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
            <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-[10px] font-bold text-white shadow-sm">
              AL
            </div>
            <span className="hidden xl:inline text-xs font-medium text-slate-300">Alex Lin (COO)</span>
          </div>
        </div>
      </div>

      {/* Mobile/Tablet Compact Navigation Bar */}
      <div className="lg:hidden bg-slate-950/90 border-b border-slate-800/80 px-4 py-2 flex items-center gap-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
            activeTab === 'overview'
              ? 'bg-blue-600 text-white'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          <LayoutDashboard className="w-3.5 h-3.5" />
          <span>Overview</span>
        </button>

        <button
          onClick={() => setActiveTab('transactions')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
            activeTab === 'transactions'
              ? 'bg-blue-600 text-white'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          <Receipt className="w-3.5 h-3.5" />
          <span>Transactions ({SAMPLE_TRANSACTIONS.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('reports')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
            activeTab === 'reports'
              ? 'bg-blue-600 text-white'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          <FileBarChart2 className="w-3.5 h-3.5" />
          <span>Reports</span>
        </button>

        <button
          onClick={() => setActiveTab('insights')}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
            activeTab === 'insights'
              ? 'bg-blue-600 text-white'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          <Lightbulb className="w-3.5 h-3.5" />
          <span>AI Insights</span>
        </button>
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Desktop Sidebar Navigation */}
        <aside className="hidden lg:block lg:col-span-3 bg-slate-950/60 border-r border-slate-800/80 p-4 space-y-6">
          <div>
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider px-3">
              Navigation
            </span>
            <nav className="mt-2 space-y-1">
              <button
                onClick={() => setActiveTab('overview')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  activeTab === 'overview'
                    ? 'bg-blue-600/15 text-blue-400 border border-blue-500/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Overview</span>
              </button>

              <button
                onClick={() => setActiveTab('transactions')}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  activeTab === 'transactions'
                    ? 'bg-blue-600/15 text-blue-400 border border-blue-500/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Receipt className="w-4 h-4" />
                  <span>Transactions</span>
                </div>
                <span className="text-xs bg-slate-800 px-2 py-0.5 rounded-full text-slate-300">
                  {SAMPLE_TRANSACTIONS.length}
                </span>
              </button>

              <button
                onClick={() => setActiveTab('reports')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  activeTab === 'reports'
                    ? 'bg-blue-600/15 text-blue-400 border border-blue-500/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                }`}
              >
                <FileBarChart2 className="w-4 h-4" />
                <span>Automated Reports</span>
              </button>

              <button
                onClick={() => setActiveTab('insights')}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  activeTab === 'insights'
                    ? 'bg-blue-600/15 text-blue-400 border border-blue-500/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Lightbulb className="w-4 h-4" />
                  <span>AI Insights</span>
                </div>
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
              </button>
            </nav>
          </div>

          <div>
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider px-3">
              Management
            </span>
            <nav className="mt-2 space-y-1 text-slate-400">
              <button className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium hover:text-slate-200 hover:bg-slate-900/60 transition-colors">
                <Users className="w-4 h-4" />
                <span>Team &amp; Roles</span>
              </button>
              <button className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium hover:text-slate-200 hover:bg-slate-900/60 transition-colors">
                <Settings className="w-4 h-4" />
                <span>Settings</span>
              </button>
            </nav>
          </div>

          {/* Connected Bank Widget */}
          <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800/80 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">Bank Feed Sync</span>
              <Badge variant="emerald" size="sm">
                Live
              </Badge>
            </div>
            <p className="text-xs text-slate-300 font-mono">Chase Operating ****4019</p>
            <p className="text-[11px] text-slate-500">Auto-synced 4 mins ago</p>
          </div>
        </aside>

        {/* Dynamic Content Pane */}
        <main className="lg:col-span-9 p-4 sm:p-6 bg-slate-900/40 space-y-6">
          {/* Overview Tab Content */}
          {activeTab === 'overview' && (
            <>
              {/* KPI Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {DASHBOARD_METRICS.map((metric, idx) => {
                  const icons = [TrendingUp, CreditCard, DollarSign, Calendar];
                  const iconColors = ['text-blue-400', 'text-rose-400', 'text-emerald-400', 'text-amber-400'];
                  const Icon = icons[idx % icons.length];
                  return (
                    <div
                      key={metric.title}
                      className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-400 font-medium">{metric.title}</span>
                        <div className={`w-7 h-7 rounded-lg bg-slate-800/80 ${iconColors[idx]} flex items-center justify-center`}>
                          <Icon className="w-4 h-4" />
                        </div>
                      </div>
                      <div className="flex items-baseline justify-between pt-1">
                        <span className="text-xl font-bold text-white tracking-tight">
                          {metric.value}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-800/50">
                        <span className="flex items-center gap-1 font-semibold text-emerald-400 text-[11px]">
                          <ArrowUpRight className="w-3.5 h-3.5" />
                          {metric.change}
                        </span>
                        <span className="text-slate-500 text-[10px] truncate max-w-[110px] sm:max-w-none">{metric.period}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Main Financial Trend Chart */}
              <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="text-base font-semibold text-white">Financial Trajectory &amp; Burn Rate</h3>
                    <p className="text-xs text-slate-400">
                      Showing {visibleData.length} months data ({selectedTimeframe.toUpperCase()})
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-sm bg-blue-500 inline-block" />
                      <span className="text-slate-300">Revenue ($)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-sm bg-slate-600 inline-block" />
                      <span className="text-slate-400">Expenses ($)</span>
                    </div>
                  </div>
                </div>

                {/* Chart with Y-Axis and Keyboard-Accessible Bars (P1) */}
                <div className="pt-6 pb-2">
                  <div className="flex gap-2 sm:gap-4 items-stretch">
                    {/* Y-Axis Labels */}
                    <div className="flex flex-col justify-between text-[10px] text-slate-500 font-mono text-right w-10 sm:w-12 h-44 pb-6 select-none shrink-0">
                      <span>$140k</span>
                      <span>$105k</span>
                      <span>$70k</span>
                      <span>$35k</span>
                      <span>$0</span>
                    </div>

                    {/* Chart Plot Area with Grid Lines */}
                    <div className="flex-1 relative h-44 pb-6 flex items-end">
                      {/* Horizontal Dashed Grid Lines */}
                      <div className="absolute inset-x-0 top-0 border-t border-dashed border-slate-800/80 pointer-events-none" />
                      <div className="absolute inset-x-0 top-1/4 border-t border-dashed border-slate-800/80 pointer-events-none" />
                      <div className="absolute inset-x-0 top-2/4 border-t border-dashed border-slate-800/80 pointer-events-none" />
                      <div className="absolute inset-x-0 top-3/4 border-t border-dashed border-slate-800/80 pointer-events-none" />
                      <div className="absolute inset-x-0 bottom-6 border-t border-slate-800 pointer-events-none" />

                      {/* Bars with Keyboard Tab Focus & ARIA label (P1) */}
                      <div className="w-full flex items-end justify-around gap-2 sm:gap-4 h-full relative z-10">
                        {visibleData.map((item, index) => {
                          const revHeightPercent = Math.round((item.revenue / maxRevenue) * 100);
                          const expHeightPercent = Math.round((item.expenses / maxRevenue) * 100);
                          const isHovered = hoveredBarIndex === index;

                          return (
                            <div
                              key={item.month}
                              tabIndex={0}
                              role="button"
                              aria-label={`${item.month}: Revenue $${item.revenue.toLocaleString()}, Expenses $${item.expenses.toLocaleString()}`}
                              onMouseEnter={() => setHoveredBarIndex(index)}
                              onMouseLeave={() => setHoveredBarIndex(null)}
                              onFocus={() => setHoveredBarIndex(index)}
                              onBlur={() => setHoveredBarIndex(null)}
                              className="relative flex-1 max-w-[56px] flex flex-col items-center gap-2 group cursor-pointer h-full justify-end focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 rounded"
                            >
                              {/* Centered Relative Tooltip */}
                              {isHovered && (
                                <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-slate-950 border border-blue-500/50 px-3 py-1.5 rounded-lg text-[11px] shadow-2xl text-slate-200 z-20 whitespace-nowrap pointer-events-none animate-in fade-in duration-150">
                                  <span className="font-bold text-white">{item.month}:</span> Rev ${item.revenue.toLocaleString()} | Exp ${item.expenses.toLocaleString()}
                                </div>
                              )}

                              <div className="w-full flex items-end justify-center gap-1 h-36 pb-1">
                                {/* Revenue Bar */}
                                <div
                                  style={{ height: `${revHeightPercent}%` }}
                                  className={`w-1/2 max-w-[16px] rounded-t transition-all duration-300 ${
                                    isHovered ? 'bg-blue-500 shadow-md shadow-blue-500/50' : 'bg-blue-600/85'
                                  }`}
                                />
                                {/* Expense Bar */}
                                <div
                                  style={{ height: `${expHeightPercent}%` }}
                                  className={`w-1/2 max-w-[16px] rounded-t transition-all duration-300 ${
                                    isHovered ? 'bg-slate-400' : 'bg-slate-700/85'
                                  }`}
                                />
                              </div>
                              <span className={`text-[11px] font-medium absolute bottom-0 ${isHovered ? 'text-blue-400 font-bold' : 'text-slate-400'}`}>
                                {item.month}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between text-xs text-slate-400 pt-3 border-t border-slate-800/80 gap-2">
                  <span>Net Profit (Aug 2026): <strong className="text-emerald-400 font-semibold">+$86,270.00</strong></span>
                  <button
                    onClick={() => setActiveTab('reports')}
                    className="text-blue-400 font-medium hover:underline flex items-center gap-1"
                  >
                    <span>View automated P&amp;L export</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Transactions Preview Section */}
              <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold text-white">Recent Transactions</h3>
                  <button
                    onClick={() => setActiveTab('transactions')}
                    className="text-xs text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1"
                  >
                    <span>View all ({SAMPLE_TRANSACTIONS.length})</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 font-semibold">
                        <th className="pb-3 pr-4">Description</th>
                        <th className="pb-3 px-4">Category</th>
                        <th className="pb-3 px-4">Status</th>
                        <th className="pb-3 px-4">Date</th>
                        <th className="pb-3 pl-4 text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 text-slate-300">
                      {SAMPLE_TRANSACTIONS.slice(0, 4).map((tx) => (
                        <tr key={tx.id} className="hover:bg-slate-800/40 transition-colors">
                          <td className="py-3 pr-4 font-medium text-slate-100">{tx.description}</td>
                          <td className="py-3 px-4">
                            <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[11px]">
                              {tx.category}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <Badge variant={tx.status === 'completed' ? 'emerald' : 'amber'} size="sm">
                              {tx.status}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 text-slate-400 font-mono text-[11px]">{tx.date}</td>
                          <td
                            className={`py-3 pl-4 text-right font-mono font-semibold ${
                              tx.type === 'income' ? 'text-emerald-400' : 'text-slate-200'
                            }`}
                          >
                            {tx.type === 'income' ? '+' : '-'}${tx.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {/* Transactions Tab Content */}
          {activeTab === 'transactions' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-slate-400" />
                  <span className="text-xs font-semibold text-slate-300">Filter:</span>
                  <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs">
                    <button
                      onClick={() => setTransactionFilter('all')}
                      className={`px-3 py-1 rounded transition-colors ${
                        transactionFilter === 'all' ? 'bg-blue-600 text-white font-medium' : 'text-slate-400'
                      }`}
                    >
                      All
                    </button>
                    <button
                      onClick={() => setTransactionFilter('income')}
                      className={`px-3 py-1 rounded transition-colors ${
                        transactionFilter === 'income' ? 'bg-emerald-600 text-white font-medium' : 'text-slate-400'
                      }`}
                    >
                      Income
                    </button>
                    <button
                      onClick={() => setTransactionFilter('expense')}
                      className={`px-3 py-1 rounded transition-colors ${
                        transactionFilter === 'expense' ? 'bg-rose-600 text-white font-medium' : 'text-slate-400'
                      }`}
                    >
                      Expenses
                    </button>
                  </div>
                </div>

                <div className="text-xs text-slate-400">
                  Showing <strong className="text-white">{filteredTransactions.length}</strong> of {SAMPLE_TRANSACTIONS.length} items
                </div>
              </div>

              <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/80 border border-slate-800">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 font-semibold">
                        <th className="pb-3 pr-4">Description</th>
                        <th className="pb-3 px-4">Category</th>
                        <th className="pb-3 px-4">Account</th>
                        <th className="pb-3 px-4">Status</th>
                        <th className="pb-3 px-4">Date</th>
                        <th className="pb-3 pl-4 text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 text-slate-300">
                      {filteredTransactions.map((tx) => (
                        <tr key={tx.id} className="hover:bg-slate-800/40 transition-colors">
                          <td className="py-3 pr-4 font-medium text-slate-100">{tx.description}</td>
                          <td className="py-3 px-4">
                            <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[11px]">
                              {tx.category}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-slate-400 font-mono text-[11px]">{tx.account}</td>
                          <td className="py-3 px-4">
                            <Badge variant={tx.status === 'completed' ? 'emerald' : 'amber'} size="sm">
                              {tx.status}
                            </Badge>
                          </td>
                          <td className="py-3 px-4 text-slate-400">{tx.date}</td>
                          <td
                            className={`py-3 pl-4 text-right font-mono font-semibold ${
                              tx.type === 'income' ? 'text-emerald-400' : 'text-slate-200'
                            }`}
                          >
                            {tx.type === 'income' ? '+' : '-'}${tx.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Automated Reports Tab */}
          {activeTab === 'reports' && (
            <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-6">
              <div>
                <h3 className="text-base font-semibold text-white">Automated Financial Reporting</h3>
                <p className="text-xs text-slate-400">Generated tax-ready statements and executive board packages</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-200 text-sm">August 2026 P&amp;L Summary</span>
                    <Badge variant="emerald" size="sm">
                      Ready
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-400">Complete breakdown of revenue, cost of goods sold, and operating overhead.</p>
                  <Button variant="outline" size="sm" className="w-full justify-center">
                    Export PDF / CSV
                  </Button>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-200 text-sm">Q2 2026 Tax Audit Package</span>
                    <Badge variant="emerald" size="sm">
                      Ready
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-400">Categorized expenses with receipt references and vendor tax IDs.</p>
                  <Button variant="outline" size="sm" className="w-full justify-center">
                    Export Zip Package
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* AI Insights Tab */}
          {activeTab === 'insights' && (
            <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
              <div className="flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-amber-400" />
                <h3 className="text-base font-semibold text-white">Finova Intelligence Advisory</h3>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-slate-200 space-y-1">
                  <div className="font-semibold text-blue-400 flex items-center justify-between">
                    <span>Software Vendor Consolidation Opportunity</span>
                    <span>High Impact</span>
                  </div>
                  <p className="text-slate-300">
                    We detected 3 separate cloud hosting subscriptions totaling $3,460/mo. Switching to an enterprise annual commit could save an estimated $7,200/year.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-slate-200 space-y-1">
                  <div className="font-semibold text-emerald-400 flex items-center justify-between">
                    <span>Revenue Velocity Highlight</span>
                    <span>Positive Trend</span>
                  </div>
                  <p className="text-slate-300">
                    Recurring SaaS revenue increased by 14.2% month-over-month. Customer churn dropped below 1.2%.
                  </p>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
