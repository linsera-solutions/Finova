import React from 'react';
import { TrendingUp } from 'lucide-react';

export default function Loading() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 px-4">
      <div className="relative flex items-center justify-center">
        <div className="w-12 h-12 rounded-2xl bg-blue-600/10 border border-blue-500/30 flex items-center justify-center text-blue-400 animate-pulse">
          <TrendingUp className="w-6 h-6" />
        </div>
        <div className="absolute inset-0 rounded-2xl border-2 border-blue-500/20 border-t-blue-500 animate-spin" />
      </div>
      <p className="text-xs font-medium text-slate-400 tracking-wide uppercase">
        Loading Finova Workspace...
      </p>
    </div>
  );
}
