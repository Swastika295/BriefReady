import React from 'react';
import { Loader2 } from 'lucide-react';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  className = '',
  type = 'button',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-taupe-500/40 disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary: 'bg-charcoal-900 text-ivory-50 hover:bg-charcoal-800 shadow-soft',
    secondary: 'bg-ivory-200 text-charcoal-900 hover:bg-ivory-300/80 border border-ivory-300',
    outline: 'bg-transparent text-charcoal-900 border border-ivory-300 hover:bg-ivory-100',
    ghost: 'bg-transparent text-charcoal-700 hover:text-charcoal-900 hover:bg-ivory-200/60',
    danger: 'bg-status-redBg text-status-redText border border-status-redBorder hover:bg-status-redBorder/40',
  };

  const sizes = {
    sm: 'text-xs px-3 py-1.5',
    md: 'text-sm px-4 py-2.5',
    lg: 'text-sm px-6 py-3',
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin" />}
      {children}
    </button>
  );
}
