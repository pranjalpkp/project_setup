import React from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  headingId?: string;
  align?: 'center' | 'left';
  icon?: React.ReactNode;
}

/**
 * Standardized editorial section header enforcing consistent spacing,
 * restrained single-accent typography, and balanced hierarchy across sections.
 */
export function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
  headingId,
  align = 'center',
  icon,
}: SectionHeaderProps) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-3xl space-y-3 ${alignment}`}>
      <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200/80 text-rose-700 text-xs font-semibold uppercase tracking-wider">
        {icon}
        <span>{eyebrow}</span>
      </div>

      <h2
        id={headingId}
        className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-slate-900 tracking-tight leading-[1.15]"
      >
        {title}{' '}
        {highlight ? <span className="text-rose-600">{highlight}</span> : null}
      </h2>

      {description ? (
        <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
      ) : null}
    </div>
  );
}
