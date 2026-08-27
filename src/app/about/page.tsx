import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { ShieldCheck, Eye, Zap, Heart, ArrowRight, TrendingUp } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'About Finova | Company & Philosophy',
  description: 'Our mission is to bring financial clarity and actionable insights to small and growing businesses worldwide.',
};

export default function AboutPage() {
  const values = [
    {
      icon: Eye,
      title: 'Clarity over Complexity',
      desc: 'Financial software should reveal answers, not create more friction. We design every feature to eliminate spreadsheet confusion.',
      color: 'bg-blue-600/10 border-blue-500/20 text-blue-400',
    },
    {
      icon: ShieldCheck,
      title: 'Privacy & Security First',
      desc: 'Your business finances are sensitive. We use bank-grade 256-bit encryption and read-only OAuth tokens to ensure absolute data safety.',
      color: 'bg-emerald-600/10 border-emerald-500/20 text-emerald-400',
    },
    {
      icon: Zap,
      title: 'Actionable Intelligence',
      desc: 'Numbers without context are just noise. Finova turns raw ledger entries into strategic growth indicators.',
      color: 'bg-amber-600/10 border-amber-500/20 text-amber-400',
    },
    {
      icon: Heart,
      title: 'Customer Ownership',
      desc: 'You own your data. We provide total exportability, zero vendor lock-in, and transparent pricing with no contract tricks.',
      color: 'bg-purple-600/10 border-purple-500/20 text-purple-400',
    },
  ];

  return (
    <main className="space-y-20 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-6">
        <Badge variant="primary" size="md">
          OUR MISSION
        </Badge>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Empowering founders with <span className="text-blue-500">financial clarity</span>.
        </h1>
        <p className="text-lg text-slate-300 leading-relaxed">
          Finova was created to replace scattered spreadsheets and expensive enterprise accounting tools with one clean workspace for growing businesses.
        </p>
      </div>

      {/* Story Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="text-xs font-bold uppercase tracking-widest text-emerald-400">
            THE FINOVA STORY
          </div>
          <h2 className="text-3xl font-bold text-white leading-tight">
            Built by operators who were tired of guessing their cash runway.
          </h2>
          <div className="space-y-4 text-slate-300 text-base leading-relaxed">
            <p>
              Growing a business is hard enough without having to log into five different bank portals, download CSVs, and spend weekends fixing broken spreadsheet formulas.
            </p>
            <p>
              Since 2024, our founding team set out to build a platform that gives business leaders real-time visibility into revenue, expenses, and gross profit margins—in language anyone on the team can understand.
            </p>
            <p>
              Today, Finova monitors millions of dollars in transaction volume for fast-moving startups, digital agencies, and small businesses worldwide.
            </p>
          </div>
        </div>

        <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <div className="text-lg font-bold text-white">Finova Operating Principles</div>
              <div className="text-xs text-slate-400">Product Philosophy</div>
            </div>
          </div>

          <div className="space-y-3.5 border-t border-slate-800 pt-4 text-sm text-slate-300">
            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800">
              <strong className="text-white block mb-1">1. Speed to insight</strong>
              Answers should take seconds, not hours of accounting reconciliation.
            </div>
            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800">
              <strong className="text-white block mb-1">2. Zero fluff UX</strong>
              Every metric on screen must serve an operational decision.
            </div>
            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800">
              <strong className="text-white block mb-1">3. Complete data privacy</strong>
              Read-only architecture means your funds are always safe.
            </div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="space-y-10 pt-8 border-t border-slate-800/80">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="text-xs font-bold uppercase tracking-widest text-amber-400">
            WHAT WE STAND FOR
          </div>
          <h2 className="text-3xl font-bold text-white">Our Product Values</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {values.map((v, i) => {
            const IconComp = v.icon;
            return (
              <Card key={i} glass hoverEffect className="space-y-3">
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${v.color}`}>
                  <IconComp className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-white">{v.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{v.desc}</p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="text-center pt-8">
        <div className="p-10 sm:p-12 rounded-3xl bg-slate-900 border border-slate-800 space-y-6 max-w-3xl mx-auto shadow-xl">
          <h2 className="text-3xl font-bold text-white">Join us on the journey to financial clarity</h2>
          <p className="text-slate-300 text-base max-w-lg mx-auto">
            Start tracking your business operations and burn rate in minutes with Finova.
          </p>
          <div className="pt-2">
            <Link href="/pricing">
              <Button size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Get started with Finova
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
