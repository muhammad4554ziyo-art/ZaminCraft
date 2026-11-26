// ============================================================
// components/ui/Badge.tsx
// ============================================================
import React from 'react';

type BadgeVariant = 'emerald' | 'amber' | 'red' | 'sky' | 'slate' | 'violet';
type BadgeSize = 'sm' | 'md' | 'lg';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  className?: string;
  pulse?: boolean;
}

const variantClasses: Record<BadgeVariant, string> = {
  emerald: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  amber: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  red: 'bg-red-500/20 text-red-400 border-red-500/30',
  sky: 'bg-sky-500/20 text-sky-400 border-sky-500/30',
  slate: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
  violet: 'bg-violet-500/20 text-violet-400 border-violet-500/30',
};

const sizeClasses: Record<BadgeSize, string> = {
  sm: 'text-xs px-2 py-0.5',
  md: 'text-sm px-2.5 py-1',
  lg: 'text-base px-3 py-1.5 font-semibold',
};

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'slate',
  size = 'sm',
  className = '',
  pulse = false,
}) => {
  return (
    <span
      className={`
        inline-flex items-center gap-1 rounded-full border font-medium
        ${variantClasses[variant]} ${sizeClasses[size]}
        ${pulse ? 'animate-pulse' : ''}
        ${className}
      `}
    >
      {children}
    </span>
  );
};

/** Grade badge that picks color based on grade letter */
export const GradeBadge: React.FC<{ grade: string }> = ({ grade }) => {
  const variantMap: Record<string, BadgeVariant> = {
    'A+': 'emerald', A: 'emerald', B: 'sky', C: 'amber', D: 'red', F: 'red',
  };
  const variant = variantMap[grade] ?? 'slate';
  return (
    <Badge variant={variant} size="lg" className="text-2xl px-4 py-2">
      {grade}
    </Badge>
  );
};
