'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { AlertCircle, RefreshCw, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log non-sensitive error metadata in development
    console.error('Finova App Error Boundary caught:', error.message);
  }, [error]);

  return (
    <main className="min-h-[70vh] flex items-center justify-center px-4 py-16 text-center">
      <div className="max-w-md space-y-6">
        <div className="w-14 h-14 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center mx-auto shadow-lg shadow-rose-500/10">
          <AlertCircle className="w-7 h-7" />
        </div>
        <div className="space-y-2">
          <span className="text-xs font-semibold text-rose-400 uppercase tracking-widest">
            Application Notice
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Something went wrong</h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            We encountered an unexpected issue while loading this view. You can try refreshing the component or return to the main dashboard.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Button
            onClick={() => reset()}
            leftIcon={<RefreshCw className="w-4 h-4" />}
            size="md"
          >
            Try again
          </Button>
          <Link href="/">
            <Button variant="outline" size="md" leftIcon={<ArrowLeft className="w-4 h-4" />}>
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
