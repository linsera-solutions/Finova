import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hoverEffect?: boolean;
  glass?: boolean;
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  hoverEffect = false,
  glass = true,
  className = '',
  ...props
}) => {
  const baseStyles = 'rounded-xl p-6 transition-all duration-300 relative overflow-hidden';
  const glassStyles = glass
    ? 'bg-slate-900/60 backdrop-blur-md border border-slate-800/80 shadow-lg'
    : 'bg-slate-900 border border-slate-800 shadow-md';
  const hoverStyles = hoverEffect
    ? 'hover:border-blue-500/40 hover:shadow-blue-900/10 hover:-translate-y-1'
    : '';

  return (
    <div
      className={`${baseStyles} ${glassStyles} ${hoverStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
