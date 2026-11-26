// ============================================================
// components/ui/GlassCard.tsx
// ============================================================
import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  onClick?: () => void;
  hover?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  padding = 'md',
  onClick,
  hover = false,
}) => {
  const paddingClasses = {
    none: '',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6',
  }[padding];

  const hoverClasses = hover
    ? 'cursor-pointer hover:border-emerald-400/45 hover:bg-slate-900/80 transition-all duration-200'
    : '';

  return (
    <div
      className={`
        bg-slate-950/75 backdrop-blur-xl border border-emerald-400/20 rounded-2xl
        shadow-[0_12px_36px_rgba(2,6,23,0.65),inset_0_1px_0_rgba(52,211,153,0.12)]
        ${paddingClasses} ${hoverClasses} ${className}
      `}
      onClick={onClick}
    >
      {children}
    </div>
  );
};
