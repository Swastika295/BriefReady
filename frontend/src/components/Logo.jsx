import React from 'react';
import { FileCheck2 } from 'lucide-react';

export default function Logo({ size = 'md' }) {
  const iconBox = size === 'sm' ? 'w-7 h-7' : 'w-8 h-8';
  const iconSize = size === 'sm' ? 'w-4 h-4' : 'w-4.5 h-4.5';
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${iconBox} rounded-lg bg-charcoal-900 text-ivory-50 flex items-center justify-center shadow-soft`}
      >
        <FileCheck2 className={iconSize} strokeWidth={2} />
      </div>
      <span className={`${textSize} font-semibold tracking-tight text-charcoal-900`}>
        Brief<span className="text-taupe-600 font-normal">Ready</span>
      </span>
    </div>
  );
}
