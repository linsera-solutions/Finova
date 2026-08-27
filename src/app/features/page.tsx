import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import {
  TrendingUp,
  PieChart,
  Activity,
  FileSpreadsheet,
  Sliders,
  Lock,
  MessageSquare,
  LineChart,
  Bell,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { DETAILED_FEATURES } from '@/lib/mock-data';

export const metadata: Metadata = {
  title: 'Platform Features & Capabilities | Finova',
  description:
    'Explore Finova features for financial visibility, automated P&L reporting, team collaboration, and predictive cash flow insights.',
  openGraph: {
    title: 'Finova Features — Complete Financial Visibility for Growing Teams',
    description: 'Real-time revenue aggregation, automated expense audits, board-ready reporting, and runway modeling.',
  },
};

export default function FeaturesPage() {
  const iconMap: Record<string, React.ElementType> = {
    TrendingUp,
    PieChart,
    Activity,
    FileSpreadsheet,
    Sliders,
    Lock,
    MessageSquare,
    LineChart,
    Bell,
  };

  // Purposeful semantic colors (H2)
  const categoryMeta: Record<string, { id: string; title: string; desc: string; accentColor: string; iconBg: string; borderCol: string }> = {
    visibility: {
      id: 'revenue',
      title: 'Financial Visibility',
      desc: 'Complete real-time monitoring of all connected bank accounts, credit card feeds, and merchant revenue streams.',
      accentColor: 'text-emerald-400',
      iconBg: 'bg-emerald-600/10 text-emerald-400 border-emerald-500/20',
      borderCol: 'border-emerald-500/30',
    },
    reporting: {
      id: 'reports',
      title: 'Automated Reporting',
      desc: 'Board-ready P&L reports, balance sheets, and tax packages generated with a single click or recurring schedule.',
      accentColor: 'text-amber-400',
      iconBg: 'bg-amber-600/10 text-amber-400 border-amber-500/20',
      borderCol: 'border-amber-500/30',
    },
    collaboration: {
      id: 'collaboration',
      title: 'Team Collaboration',
      desc: 'Granular role-based permissions and inline transaction annotations for total team financial alignment.',
      accentColor: 'text-purple-400',
      iconBg: 'bg-purple-600/10 text-purple-400 border-purple-500/20',
      borderCol: 'border-purple-500/30',
    },
    insights: {
      id: 'insights',
      title: 'Predictive Insights',
      desc: 'Intelligent cash flow runway modeling, software subscription audits, and automated anomaly alerts.',
      accentColor: 'text-blue-400',
      iconBg: 'bg-blue-600/10 text-blue-400 border-blue-500/20',
      borderCol: 'border-blue-500/30',
    },
  };

  // Deep-link anchor mapping for specific sub-features (P0)
  const featureAnchorMap: Record<string, string> = {
    'feat-exp-mgmt': 'expenses',
    'feat-roles': 'security',
  };

  const categories = Object.keys(categoryMeta) as (keyof typeof categoryMeta)[];

  return (
    <main className="space-y-20 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <Badge variant="primary" size="md">
          PLATFORM CAPABILITIES
        </Badge>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Everything your business needs for <span className="text-blue-500">financial clarity</span>.
        </h1>
        <p className="text-lg text-slate-300">
          Discover how Finova automates financial monitoring, simplifies reporting, and protects your gross margin.
        </p>
      </div>

      {/* Feature Categories with matching anchor IDs (#revenue, #reports, #collaboration, #insights, #expenses, #security) */}
      {categories.map((catKey) => {
        const cat = categoryMeta[catKey];
        const catFeatures = DETAILED_FEATURES.filter((f) => f.category === catKey);

        return (
          <section
            key={catKey}
            id={cat.id}
            className="space-y-8 pt-8 border-t border-slate-800/80 scroll-mt-28"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <span className={`w-2.5 h-2.5 rounded-full ${cat.accentColor === 'text-emerald-400' ? 'bg-emerald-400' : cat.accentColor === 'text-amber-400' ? 'bg-amber-400' : cat.accentColor === 'text-purple-400' ? 'bg-purple-400' : 'bg-blue-400'}`} />
                <span className={`text-xs font-bold uppercase tracking-widest ${cat.accentColor}`}>
                  {cat.title}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {cat.title} Architecture
              </h2>
              <p className="text-sm sm:text-base text-slate-400 max-w-2xl">{cat.desc}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {catFeatures.map((feat) => {
                const IconComp = iconMap[feat.iconName] || TrendingUp;
                const cardAnchorId = featureAnchorMap[feat.id];

                return (
                  <Card
                    key={feat.id}
                    id={cardAnchorId}
                    glass
                    hoverEffect
                    className={`space-y-4 flex flex-col justify-between ${cardAnchorId ? 'scroll-mt-28' : ''}`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${cat.iconBg}`}>
                          <IconComp className="w-5 h-5" />
                        </div>
                        {feat.badge && (
                          <Badge variant="emerald" size="sm">
                            {feat.badge}
                          </Badge>
                        )}
                      </div>
                      <h3 className="text-xl font-bold text-white">{feat.title}</h3>
                      <p className="text-sm text-slate-400 leading-relaxed">{feat.description}</p>
                    </div>

                    <div className="pt-4 border-t border-slate-800/60 space-y-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block">
                        Included Capabilities:
                      </span>
                      <ul className="space-y-1.5 text-xs text-slate-300">
                        {feat.benefits.map((b, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Card>
                );
              })}
            </div>
          </section>
        );
      })}

      {/* Feature CTA */}
      <section className="pt-8 text-center">
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 border border-slate-800 space-y-6 max-w-3xl mx-auto shadow-xl">
          <h3 className="text-2xl sm:text-3xl font-bold text-white">Experience Finova in your workflow</h3>
          <p className="text-slate-300 text-sm max-w-lg mx-auto">
            Start your 14-day free trial or request a customized product walkthrough with our solutions engineering team.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link href="/pricing">
              <Button size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
                Start free trial
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg">
                Schedule demo
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
