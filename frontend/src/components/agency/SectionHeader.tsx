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
 * Editorial tech section header with clean tracked sans-serif eyebrow,
 * crisp crimson hairline accent, and balanced Manrope display typography.
 */
export function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
  headingId,
  align = 'left',
}: SectionHeaderProps) {
  if (align === 'center') {
    return (
      <div className="max-w-2xl mx-auto text-center space-y-3.5">
        <div className="inline-flex items-center space-x-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
          <span className="w-5 h-[1.5px] bg-[#E11D48]" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
        <h2
          id={headingId}
          className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-slate-900 tracking-tight leading-[1.12]"
        >
          {title}{' '}
          {highlight ? <span className="text-slate-500 font-semibold">{highlight}</span> : null}
        </h2>
        {description ? (
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{description}</p>
        ) : null}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end">
      <div className="lg:col-span-7 space-y-3">
        <div className="inline-flex items-center space-x-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
          <span className="w-6 h-[1.5px] bg-[#E11D48]" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
        <h2
          id={headingId}
          className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-slate-900 tracking-tight leading-[1.12]"
        >
          {title}{' '}
          {highlight ? <span className="text-slate-500 font-semibold">{highlight}</span> : null}
        </h2>
      </div>
      {description ? (
        <p className="lg:col-span-5 text-slate-600 text-sm sm:text-base leading-relaxed">
          {description}
        </p>
      ) : null}
    </div>
  );
}
