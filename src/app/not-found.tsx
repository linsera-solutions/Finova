import React from 'react';
import Link from 'next/link';
import { ArrowLeft, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <main className="min-h-[70vh] flex items-center justify-center px-4 py-16 text-center">
      <div className="max-w-md space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-blue-600/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mx-auto">
          <TrendingUp className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest">
            ERROR 404
          </span>
          <h1 className="text-3xl font-extrabold text-white">Page Not Found</h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            The page you are looking for doesn't exist or has been moved to a new route in the Finova workspace.
          </p>
        </div>
        <Link href="/" className="inline-block">
          <Button leftIcon={<ArrowLeft className="w-4 h-4" />}>
            Back to Finova Home
          </Button>
        </Link>
      </div>
    </main>
  );
}
