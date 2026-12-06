import React from 'react';
import { Loader2 } from 'lucide-react';

export default function Loading({ fullScreen = false, message = 'Loading...' }) {
  if (fullScreen) {
    return (
      <div className="min-h-screen bg-ivory-50 flex flex-col items-center justify-center gap-3 px-4">
        <Loader2 className="w-7 h-7 text-taupe-600 animate-spin" />
        <p className="text-sm text-charcoal-700 font-medium">{message}</p>
      </div>
    );
  }

  return (
    <div className="py-14 flex flex-col items-center justify-center gap-3 text-center">
      <Loader2 className="w-6 h-6 text-taupe-600 animate-spin" />
      <p className="text-sm text-charcoal-700">{message}</p>
    </div>
  );
}

export function SkeletonBlock({ className = 'h-24 w-full' }) {
  return <div className={`animate-pulse rounded-lg bg-ivory-200/80 ${className}`} />;
}
