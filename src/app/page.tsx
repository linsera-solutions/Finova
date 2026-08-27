import React from 'react';
import Link from 'next/link';
import {
  TrendingUp,
  CreditCard,
  BarChart3,
  FileText,
  Users,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ChevronRight,
  Clock,
  Lock,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Accordion } from '@/components/ui/Accordion';
import { DashboardPreview } from '@/components/dashboard/DashboardPreview';
import {
  TRUSTED_COMPANIES,
  KEY_METRICS,
  HOMEPAGE_FEATURES,
  TESTIMONIALS,
  FAQS,
} from '@/lib/mock-data';

export default function HomePage() {
  // Semantic icon color mapping (H2)
  const featureMeta: Record<string, { icon: React.ElementType; color: string; href: string }> = {
    'f-revenue': { icon: TrendingUp, color: 'bg-emerald-600/10 border-emerald-500/20 text-emerald-400', href: '/features#revenue' },
    'f-expense': { icon: CreditCard, color: 'bg-rose-600/10 border-rose-500/20 text-rose-400', href: '/features#expenses' },
    'f-insights': { icon: BarChart3, color: 'bg-blue-600/10 border-blue-500/20 text-blue-400', href: '/features#insights' },
    'f-reports': { icon: FileText, color: 'bg-amber-600/10 border-amber-500/20 text-amber-400', href: '/features#reports' },
    'f-collab': { icon: Users, color: 'bg-purple-600/10 border-purple-500/20 text-purple-400', href: '/features#collaboration' },
    'f-security': { icon: ShieldCheck, color: 'bg-indigo-600/10 border-indigo-500/20 text-indigo-400', href: '/features#security' },
  };

  return (
    <main className="space-y-16 sm:space-y-24 lg:space-y-32 pb-24">
      {/* 1. HERO SECTION (Treatment A) */}
      <section className="relative pt-8 sm:pt-14 lg:pt-18 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto hero-gradient">
        {/* Glow backdrop */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-blue-600/15 blur-[120px] rounded-full pointer-events-none -z-10" />

        <div className="text-center max-w-3xl mx-auto space-y-6">
          {/* Linked announcement pill (L1) */}
          <Link
            href="/features#revenue"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 hover:border-blue-500/50 text-xs font-semibold text-blue-400 transition-colors group shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>New → Real-time cash flow runway modeling</span>
            <ChevronRight className="w-3.5 h-3.5 text-blue-400 opacity-60 group-hover:translate-x-0.5 group-hover:opacity-100 transition-all" />
          </Link>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
            Financial clarity for <span className="text-blue-500">growing businesses.</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed font-normal">
            Finova gives your team one clear view of revenue, expenses, and business performance so you can make smarter decisions with confidence.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link href="/pricing" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Get started
              </Button>
            </Link>
            <Link href="/features" className="w-full sm:w-auto">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                Explore features
              </Button>
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 pt-3">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> No credit card required
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 14-day free trial
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 2-minute setup
            </span>
          </div>
        </div>

        {/* Dashboard Visual Frame */}
        <div className="mt-12 sm:mt-16">
          <DashboardPreview />
        </div>
      </section>

      {/* 2. TRUST / SOCIAL PROOF STRIP (Treatment B - H4) */}
      <section className="border-y border-slate-800/80 bg-slate-950/70 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-6">
          <p className="text-center text-[11px] font-bold uppercase tracking-widest text-slate-400">
            Trusted by fast-moving finance teams &amp; founders
          </p>

          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-16 text-slate-300">
            {TRUSTED_COMPANIES.map((company) => (
              <div
                key={company.name}
                className="flex flex-col items-center sm:items-start group cursor-default select-none transition-colors"
              >
                <span className="text-xl sm:text-2xl font-bold tracking-tight text-slate-300 group-hover:text-white transition-colors">
                  {company.name}
                </span>
                <span className="text-[10px] text-slate-500 font-medium tracking-wide">
                  {company.industry}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. KEY METRICS STRIP (Treatment C - Large numbers without nested cards) */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-3xl border border-slate-800/90 bg-slate-900/60 p-8 sm:p-10 shadow-xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-slate-800/80">
            {KEY_METRICS.map((metric, idx) => (
              <div key={metric.id} className={`space-y-2 ${idx !== 0 ? 'pt-6 sm:pt-0 sm:pl-8' : ''}`}>
                <div className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
                  {metric.value}
                </div>
                <div className="text-base font-semibold text-slate-200">{metric.label}</div>
                <p className="text-xs text-slate-400">{metric.subtext}</p>
                <div className="pt-2 flex items-center gap-2 text-xs text-emerald-400 font-semibold">
                  <span>{metric.change}</span>
                  <span className="text-slate-500 font-normal">• {metric.timeframe}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURES GRID (Treatment D - H2 & H3) */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="text-xs font-bold uppercase tracking-widest text-blue-400">
            CORE CAPABILITIES
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Everything you need to understand your business.
          </h2>
          <p className="text-base sm:text-lg text-slate-400">
            Ditch fragile spreadsheets for an intelligent workspace that turns raw numbers into operational clarity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HOMEPAGE_FEATURES.map((feat) => {
            const meta = featureMeta[feat.id] || { icon: TrendingUp, color: 'bg-blue-600/10 border-blue-500/20 text-blue-400', href: '/features' };
            const IconComponent = meta.icon;

            return (
              <Link
                key={feat.id}
                href={meta.href}
                className="group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-xl"
              >
                <Card glass hoverEffect className="space-y-4 flex flex-col justify-between h-full group-hover:border-slate-700">
                  <div className="space-y-4">
                    <div className={`w-11 h-11 rounded-xl border flex items-center justify-center ${meta.color}`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{feat.description}</p>
                  </div>

                  {/* Working interactive Next.js Link CTA (H3) */}
                  <div className="pt-4 border-t border-slate-800/60 text-xs text-blue-400 font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>Explore feature details</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5. PRODUCT SHOWCASE (Treatment E - Split layout with deep dive) */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-slate-900 border border-slate-800 p-8 sm:p-12 space-y-8 relative overflow-hidden shadow-2xl">
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              CENTRALIZED CONTROL
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              See your business from every angle.
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              Whether you are tracking recurring subscription growth, auditing software expenses, or forecasting cash runway for next quarter, Finova connects the dots automatically.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm">
                <TrendingUp className="w-4 h-4" />
                <span>Unified Revenue Streams</span>
              </div>
              <p className="text-xs text-slate-400">Sync Stripe payouts, invoice wires, and merchant feeds in one consolidated timeline.</p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-2">
              <div className="flex items-center gap-2 text-rose-400 font-semibold text-sm">
                <CreditCard className="w-4 h-4" />
                <span>Automated Expense Audits</span>
              </div>
              <p className="text-xs text-slate-400">Flag duplicate charges and unallocated software subscriptions before they compound.</p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-2">
              <div className="flex items-center gap-2 text-indigo-400 font-semibold text-sm">
                <Lock className="w-4 h-4" />
                <span>Granular Privacy Safety</span>
              </div>
              <p className="text-xs text-slate-400">Share board-ready reports with investors without exposing sensitive master credentials.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. HOW IT WORKS (Treatment F - M3 step sequence connectors) */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="text-xs font-bold uppercase tracking-widest text-amber-400">
            SIMPLE WORKFLOW
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            How Finova works in 3 easy steps.
          </h2>
          <p className="text-base text-slate-400">
            Get up and running in minutes without complex accounting software training.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {/* Step 1 */}
          <Card glass className="space-y-4 relative">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center text-sm shadow-md shadow-blue-600/30">
                01
              </div>
              <span className="text-xs font-mono text-slate-500 uppercase">Step One</span>
            </div>
            <h3 className="text-xl font-bold text-white">Connect your data</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Bring your bank accounts, merchant feeds, and financial records into one secure workspace using read-only integration keys.
            </p>
          </Card>

          {/* Step 2 */}
          <Card glass className="space-y-4 relative">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center text-sm shadow-md shadow-blue-600/30">
                02
              </div>
              <span className="text-xs font-mono text-slate-500 uppercase">Step Two</span>
            </div>
            <h3 className="text-xl font-bold text-white">Understand performance</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Track real-time revenue velocity, monitor operating expenses, and understand gross profit margins without manual formulas.
            </p>
          </Card>

          {/* Step 3 */}
          <Card glass className="space-y-4 relative">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center text-sm shadow-md shadow-blue-600/30">
                03
              </div>
              <span className="text-xs font-mono text-slate-500 uppercase">Step Three</span>
            </div>
            <h3 className="text-xl font-bold text-white">Make better decisions</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Use automated P&amp;L exports, burn rate estimates, and actionable insights to plan hires, budget marketing, and scale.
            </p>
          </Card>
        </div>
      </section>

      {/* 7. BUSINESS BENEFITS / OUTCOMES (Treatment G - M5 standardized containers) */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="text-xs font-bold uppercase tracking-widest text-blue-400">
            BUSINESS IMPACT
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Designed for outcomes, not vanity metrics.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4 hover:border-slate-700 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-blue-600/10 border border-blue-500/20 text-blue-400 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-white">Spend less time searching for numbers</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Bring important financial information into one place. Eliminate endless searches across email receipts, multiple bank logins, and scattered team spreadsheets.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4 hover:border-slate-700 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-emerald-600/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-white">Know what is driving growth</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Understand revenue and expense trends at a glance. Quickly isolate which products, services, or customer tiers deliver your highest gross profit margins.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4 hover:border-slate-700 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-purple-600/10 border border-purple-500/20 text-purple-400 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-white">Give your team better visibility</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Make business insights easier to access for department heads without risking security or exposing master credentials.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4 hover:border-slate-700 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-amber-600/10 border border-amber-500/20 text-amber-400 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-white">Make decisions with confidence</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Replace gut-feeling decisions with validated cash flow trends, burn rate warnings, and board-ready reports.
            </p>
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS (Treatment H - H5 improved avatar attribution) */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="text-xs font-bold uppercase tracking-widest text-emerald-400">
            CUSTOMER STORIES
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Loved by founders and finance leads.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <Card key={t.id} glass className="space-y-6 flex flex-col justify-between">
              <p className="text-sm text-slate-300 italic leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="space-y-3 pt-4 border-t border-slate-800/80">
                {t.metrics && (
                  <div className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded w-fit border border-emerald-500/20">
                    {t.metrics}
                  </div>
                )}
                <div className="flex items-center gap-3.5">
                  {/* Upgraded 48px avatar with ring and shadow (H5) */}
                  <div className={`w-12 h-12 rounded-full ${t.avatarBg} ring-2 ring-white/10 shadow-lg flex items-center justify-center text-white font-bold text-sm shrink-0`}>
                    {t.avatarInitials}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">{t.name}</div>
                    <div className="text-xs text-slate-400">
                      {t.role} • <span className="text-slate-300">{t.company}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 9. FAQ ACCORDION SNAPSHOT */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-3">
          <div className="text-xs font-bold uppercase tracking-widest text-slate-400">
            FREQUENTLY ASKED QUESTIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Got questions? We have answers.
          </h2>
          <p className="text-base text-slate-400">
            Everything you need to know about setting up Finova for your business.
          </p>
        </div>

        <Accordion items={FAQS} defaultOpenId="faq-1" />
      </section>

      {/* 10. FINAL CONVERSION CTA (H6 - Consistent dark Finova surface with blue glow) */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-slate-900 border border-blue-500/30 p-10 sm:p-16 text-center space-y-8 relative overflow-hidden shadow-2xl">
          {/* Subtle diffused glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-blue-600/10 blur-[100px] rounded-full pointer-events-none -z-10" />

          <div className="max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Ready to bring clarity to your business finances?
            </h2>
            <p className="text-base sm:text-lg text-slate-300">
              Join thousands of growing companies that monitor revenue, cut wasted expenses, and make better decisions with Finova.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/pricing" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Start your 14-day free trial
              </Button>
            </Link>
            <Link href="/contact" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Schedule live demo
              </Button>
            </Link>
          </div>

          <p className="text-xs text-slate-400">
            No credit card required. Setup takes under 2 minutes. Cancel anytime.
          </p>
        </div>
      </section>
    </main>
  );
}
