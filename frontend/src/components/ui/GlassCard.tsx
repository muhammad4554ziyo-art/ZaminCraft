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
    ? 'cursor-pointer hover:border-slate-500/70 hover:bg-slate-800/80 transition-all duration-200'
    : '';

  return (
    <div
      className={`
        bg-slate-900/70 backdrop-blur-xl border border-slate-700/50 rounded-xl
        ${paddingClasses} ${hoverClasses} ${className}
      `}
      onClick={onClick}
    >
      {children}
    </div>
  );
};
