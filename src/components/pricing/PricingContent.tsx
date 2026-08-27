'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, X, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { PRICING_PLANS, FAQS } from '@/lib/mock-data';
import { Accordion } from '@/components/ui/Accordion';

export const PricingContent: React.FC = () => {
  const [isAnnual, setIsAnnual] = useState(true);

  const pricingFaqs = FAQS.filter((f) => f.category === 'pricing' || f.category === 'general');

  // Shared dynamic prices (C5)
  const starterPrice = isAnnual ? 15 : 19;
  const growthPrice = isAnnual ? 39 : 49;
  const scalePrice = isAnnual ? 79 : 99;

  return (
    <div className="space-y-20 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-6">
        <Badge variant="primary" size="md">
          TRANSPARENT PRICING
        </Badge>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Simple, predictable pricing for <span className="text-blue-500">every stage</span>.
        </h1>
        <p className="text-lg text-slate-300">
          No hidden fees, no complex setup costs. Upgrade, downgrade, or cancel anytime.
        </p>

        {/* Monthly / Annual Toggle */}
        <div className="pt-2 flex items-center justify-center gap-4">
          <span className={`text-sm font-medium ${!isAnnual ? 'text-white' : 'text-slate-400'}`}>
            Monthly Billing
          </span>
          <button
            type="button"
            onClick={() => setIsAnnual(!isAnnual)}
            className="w-14 h-8 rounded-full bg-slate-800 border border-slate-700 p-1 relative transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Toggle annual billing"
          >
            <span
              className={`w-6 h-6 rounded-full bg-blue-600 shadow-md inline-block transform transition-transform ${
                isAnnual ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
          <div className="flex items-center gap-2">
            <span className={`text-sm font-medium ${isAnnual ? 'text-white' : 'text-slate-400'}`}>
              Annual Billing
            </span>
            <Badge variant="emerald" size="sm">
              Save 20%
            </Badge>
          </div>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {PRICING_PLANS.map((plan) => {
          const price = isAnnual ? plan.annualPrice : plan.monthlyPrice;
          return (
            <Card
              key={plan.id}
              glass
              className={`space-y-6 flex flex-col justify-between relative ${
                plan.popular
                  ? 'border-2 border-blue-500/80 shadow-2xl shadow-blue-500/10 bg-slate-900/90'
                  : 'border-slate-800'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Most Popular
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
                  <p className="text-xs text-slate-400 mt-1 min-h-[36px]">{plan.tagline}</p>
                </div>

                <div className="flex items-baseline gap-1 py-2 border-y border-slate-800/80">
                  <span className="text-4xl font-extrabold text-white">${price}</span>
                  <span className="text-sm text-slate-400 font-medium">/month</span>
                  {isAnnual && (
                    <span className="text-xs text-slate-500 block ml-auto">Billed annually</span>
                  )}
                </div>

                <ul className="space-y-3 pt-2 text-sm text-slate-300">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4">
                <Link href="/contact" className="w-full">
                  <Button
                    variant={plan.popular ? 'primary' : 'outline'}
                    className="w-full justify-center"
                    size="lg"
                  >
                    {plan.ctaText}
                  </Button>
                </Link>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Pricing Comparison Matrix (C5 & M10) */}
      <section className="space-y-8 pt-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Detailed Plan Comparison</h2>
          <p className="text-sm text-slate-400">
            Compare feature specifications across all {isAnnual ? 'annual' : 'monthly'} tiers
          </p>
        </div>

        <div className="space-y-3">
          <div className="md:hidden text-center text-xs text-slate-500 font-medium tracking-wide">
            ← Swipe to compare plans →
          </div>
          <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <table className="w-full text-left text-sm min-w-[540px]">
            <thead>
              <tr className="border-b border-slate-800 text-slate-300 font-bold">
                <th className="pb-4 w-1/3">Feature</th>
                <th className="pb-4 text-center">Starter (${starterPrice})</th>
                <th className="pb-4 text-center text-blue-400">Growth (${growthPrice})</th>
                <th className="pb-4 text-center">Scale (${scalePrice})</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              <tr>
                <td className="py-3.5 font-medium text-white">Workspaces Included</td>
                <td className="py-3.5 text-center">1</td>
                <td className="py-3.5 text-center">1</td>
                <td className="py-3.5 text-center font-bold text-emerald-400">Unlimited</td>
              </tr>
              <tr>
                <td className="py-3.5 font-medium text-white">Connected Bank Accounts</td>
                <td className="py-3.5 text-center">3 Accounts</td>
                <td className="py-3.5 text-center font-bold text-emerald-400">Unlimited</td>
                <td className="py-3.5 text-center font-bold text-emerald-400">Unlimited</td>
              </tr>
              <tr>
                <td className="py-3.5 font-medium text-white">Automated P&amp;L Reports</td>
                <td className="py-3.5 text-center">Monthly</td>
                <td className="py-3.5 text-center">Weekly &amp; Monthly</td>
                <td className="py-3.5 text-center font-bold text-emerald-400">Real-Time Custom</td>
              </tr>
              <tr>
                <td className="py-3.5 font-medium text-white">Team Member Seats</td>
                <td className="py-3.5 text-center">1 User</td>
                <td className="py-3.5 text-center">Up to 5 Users</td>
                <td className="py-3.5 text-center font-bold text-emerald-400">Unlimited Seats</td>
              </tr>
              <tr>
                <td className="py-3.5 font-medium text-white">Cash Flow Runway Modeling</td>
                <td className="py-3.5 text-center">
                  <span className="inline-flex items-center justify-center text-slate-600" aria-label="Not included">
                    <X className="w-4 h-4" />
                  </span>
                </td>
                <td className="py-3.5 text-center">
                  <span className="inline-flex items-center justify-center text-emerald-400" aria-label="Included">
                    <Check className="w-4 h-4" />
                  </span>
                </td>
                <td className="py-3.5 text-center font-bold text-emerald-400">Advanced Scenarios</td>
              </tr>
              <tr>
                <td className="py-3.5 font-medium text-white">Support SLA</td>
                <td className="py-3.5 text-center">Standard Email</td>
                <td className="py-3.5 text-center">Priority Chat</td>
                <td className="py-3.5 text-center font-bold text-emerald-400">Dedicated Account Lead</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

      {/* Pricing FAQs */}
      <section className="space-y-8 max-w-4xl mx-auto pt-8">
        <h2 className="text-2xl font-bold text-white text-center">Pricing FAQ</h2>
        <Accordion items={pricingFaqs} defaultOpenId="faq-4" />
      </section>
    </div>
  );
};
