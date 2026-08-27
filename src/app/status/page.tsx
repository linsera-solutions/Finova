import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { CheckCircle2, Server, ShieldCheck, Zap, Database, ArrowLeft } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'System Status | Finova',
  description: 'Real-time uptime, platform health, and operational status of Finova services and banking pipelines.',
};

export default function StatusPage() {
  const services = [
    { name: 'Core Dashboard & Analytics Engine', status: 'Operational', uptime: '99.99%', icon: Zap },
    { name: 'Bank Feeds & Plaid OAuth Connectors', status: 'Operational', uptime: '99.95%', icon: Database },
    { name: 'Stripe & Merchant Payout Webhooks', status: 'Operational', uptime: '100.0%', icon: Server },
    { name: 'Automated P&L Reporting Pipeline', status: 'Operational', uptime: '99.98%', icon: ShieldCheck },
    { name: 'Role-Based Authentication & IAM API', status: 'Operational', uptime: '100.0%', icon: Server },
  ];

  return (
    <main className="space-y-16 py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="space-y-6 text-center sm:text-left sm:flex sm:items-center sm:justify-between sm:space-y-0 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              All Systems Operational
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Finova Platform Status
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Simulated demonstration of Finova service health and SLA monitoring.
          </p>
        </div>
        <Link href="/">
          <Button variant="outline" size="sm" leftIcon={<ArrowLeft className="w-4 h-4" />}>
            Back to Workspace
          </Button>
        </Link>
      </div>

      {/* Global Uptime Metric Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card glass className="p-5 space-y-1">
          <span className="text-xs text-slate-400 font-medium">30-Day Average Uptime</span>
          <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400">99.98%</div>
          <p className="text-[11px] text-slate-500">Above target SLA threshold of 99.9%</p>
        </Card>
        <Card glass className="p-5 space-y-1">
          <span className="text-xs text-slate-400 font-medium">Average Response Latency</span>
          <div className="text-2xl sm:text-3xl font-extrabold text-white">42ms</div>
          <p className="text-[11px] text-slate-500">Global edge CDN endpoint speed</p>
        </Card>
        <Card glass className="p-5 space-y-1">
          <span className="text-xs text-slate-400 font-medium">Incident Count (Past 90 Days)</span>
          <div className="text-2xl sm:text-3xl font-extrabold text-white">0</div>
          <p className="text-[11px] text-slate-500">Zero unplanned outages recorded</p>
        </Card>
      </div>

      {/* Services List */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-white">Service Health Matrix</h2>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 divide-y divide-slate-800/80 overflow-hidden">
          {services.map((srv) => {
            const Icon = srv.icon;
            return (
              <div key={srv.name} className="p-4 sm:p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{srv.name}</div>
                    <div className="text-xs text-slate-400">Past 30d uptime: {srv.uptime}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-xs font-semibold text-emerald-400 hidden sm:inline">
                    {srv.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Past Incidents */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-white">Past Incident History</h2>
        <Card glass className="p-6 space-y-3">
          <div className="flex items-center justify-between text-xs border-b border-slate-800 pb-2">
            <span className="font-semibold text-slate-200">Scheduled Maintenance Completed</span>
            <span className="text-slate-400">August 12, 2026</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Routine zero-downtime database optimization and security patch migration. All financial webhooks and synchronization workers operated without interruption.
          </p>
        </Card>
      </section>
    </main>
  );
}
