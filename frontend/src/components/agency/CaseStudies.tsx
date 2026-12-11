'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRightIcon } from '@heroicons/react/24/outline';
import { caseStudiesData } from '@/data/caseStudiesData';
import { SectionHeader } from '@/components/agency/SectionHeader';

interface CaseStudiesProps {
  onOpenBookingModal?: () => void;
}

export const CaseStudies: React.FC<CaseStudiesProps> = () => {
  return (
    <section
      id="case-studies"
      className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        <SectionHeader
          eyebrow="Case Studies"
          title="Measured outcomes"
          highlight="in production."
          description="Selected engagements across multi-tenant SaaS architecture, headless commerce engineering, and enterprise AI automation."
        />

        <div className="space-y-4">
          {caseStudiesData.map((cs) => (
            <article
              key={cs.slug}
              className="luxury-card rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center group"
            >
              <div className="lg:col-span-3 space-y-1">
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E11D48]">
                  {cs.niche}
                </div>
                <div className="text-xs text-slate-500">{cs.location}</div>
              </div>

              <div className="lg:col-span-5 space-y-1.5">
                <Link href={`/case-studies/${cs.slug}`} className="block">
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-slate-900 group-hover:text-[#E11D48] transition-colors">
                    {cs.clientType}
                  </h3>
                </Link>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                  {cs.summary}
                </p>
              </div>

              <div className="lg:col-span-2">
                <div className="font-heading text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
                  {cs.metrics[0].value}
                </div>
                <div className="text-xs text-slate-600">
                  {cs.metrics[0].label}{' '}
                  <span className="text-emerald-700 font-medium">({cs.metrics[0].change})</span>
                </div>
              </div>

              <div className="lg:col-span-2 flex lg:justify-end">
                <Link
                  href={`/case-studies/${cs.slug}`}
                  className="btn-luxury-secondary w-full sm:w-auto inline-flex items-center justify-center space-x-1.5 px-5 py-2.5 rounded-full text-xs font-medium min-h-[44px]"
                >
                  <span>Read study</span>
                  <ArrowUpRightIcon className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="flex justify-start">
          <Link
            href="/case-studies"
            className="inline-flex items-center space-x-1.5 text-sm font-medium text-slate-900 hover:text-[#E11D48] transition-colors"
          >
            <span>View all case studies &amp; benchmarks</span>
            <ArrowUpRightIcon className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};
