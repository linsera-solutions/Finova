import React from 'react';
import Link from 'next/link';
import { TrendingUp, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 pt-16 pb-12 text-slate-400 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/60">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                <TrendingUp className="w-4 h-4" />
              </div>
              <span className="text-xl font-bold text-white">Finova</span>
            </Link>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Financial clarity for growing businesses. Monitor revenue streams, track recurring operational costs, and make confident business decisions.
            </p>

            {/* Clickable System Status (L6) */}
            <Link
              href="/status"
              className="inline-flex items-center gap-2 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 hover:border-emerald-500/40 px-3 py-1.5 rounded-full transition-colors group"
              aria-label="View live system operational status"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>All Systems Operational (99.9% SLA)</span>
              <ExternalLink className="w-3 h-3 text-emerald-400 opacity-60 group-hover:opacity-100 transition-opacity ml-0.5" />
            </Link>
          </div>

          {/* Links Column 1: Product */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider">Product</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/features#revenue" className="hover:text-blue-400 transition-colors">
                  Revenue Tracking
                </Link>
              </li>
              <li>
                <Link href="/features#expenses" className="hover:text-blue-400 transition-colors">
                  Expense Audits
                </Link>
              </li>
              <li>
                <Link href="/features#insights" className="hover:text-blue-400 transition-colors">
                  Financial Insights
                </Link>
              </li>
              <li>
                <Link href="/features#reports" className="hover:text-blue-400 transition-colors">
                  Automated Reports
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-blue-400 transition-colors">
                  Pricing Plans
                </Link>
              </li>
            </ul>
          </div>

          {/* Links Column 2: Solutions */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider">Solutions</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/pricing" className="hover:text-blue-400 transition-colors">
                  For Startups
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-blue-400 transition-colors">
                  For Digital Agencies
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-blue-400 transition-colors">
                  For Small Business
                </Link>
              </li>
              <li>
                <Link href="/status" className="hover:text-blue-400 transition-colors">
                  Platform Status
                </Link>
              </li>
            </ul>
          </div>

          {/* Links Column 3: Company */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-blue-400 transition-colors">
                  About Finova
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-blue-400 transition-colors">
                  Contact Support
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-blue-400 transition-colors">
                  Sign In
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-blue-400 transition-colors">
                  Request Demo
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} Finova Inc. All rights reserved.</span>
            <span className="hidden sm:inline">•</span>
            <span className="text-slate-400">Portfolio SaaS Showcase</span>
          </div>

          <div className="flex items-center gap-4 text-slate-400">
            <Link href="/contact" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="/status" className="hover:text-white transition-colors">
              Uptime Status
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
