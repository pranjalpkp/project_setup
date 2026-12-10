'use client';

import React from 'react';
import Link from 'next/link';
import { MapPinIcon, ArrowRightIcon, SparklesIcon } from '@heroicons/react/24/outline';
import { caseStudiesData } from '@/data/caseStudiesData';
import { SectionHeader } from '@/components/agency/SectionHeader';

interface CaseStudiesProps {
  onOpenBookingModal?: () => void;
}

export const CaseStudies: React.FC<CaseStudiesProps> = () => {
  return (
    <section
      id="case-studies"
      className="py-16 sm:py-20 bg-slate-50 relative border-t border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Proven Agency Track Record"
          title="Real Builds."
          highlight="Empirical Business Results."
          description="Verified performance outcomes from custom software platforms, full-funnel growth campaigns, and autonomous AI automation deployments."
          icon={<SparklesIcon className="w-3.5 h-3.5 text-rose-600" aria-hidden="true" />}
        />

        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {caseStudiesData.map((cs, idx) => (
            <article
              key={cs.slug}
              className="p-6 rounded-3xl surface-card transition-all duration-200 flex flex-col justify-between space-y-5 group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-rose-700 px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200">
                    {cs.niche}
                  </span>
                  <div className="flex items-center space-x-1 text-xs text-slate-500 font-medium">
                    <MapPinIcon className="w-3.5 h-3.5 text-slate-400" />
                    <span>{cs.location}</span>
                  </div>
                </div>

                {/* Editorial Metric Banner */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-3xl font-black text-rose-600 font-heading leading-none">
                      {cs.metrics[0].value}
                    </div>
                    <div className="text-xs font-bold text-slate-900 mt-1">
                      {cs.metrics[0].label}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md inline-block">
                      {cs.metrics[0].change}
                    </span>
                    <div className="text-[11px] font-mono text-slate-400 mt-1">
                      0{idx + 1}
                    </div>
                  </div>
                </div>

                <Link href={`/case-studies/${cs.slug}`} className="block">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-rose-600 transition-colors leading-snug">
                    {cs.clientType}
                  </h3>
                </Link>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {cs.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200">
                <Link
                  href={`/case-studies/${cs.slug}`}
                  className="w-full py-3 rounded-xl bg-white hover:bg-slate-900 border border-slate-300 hover:border-slate-900 text-slate-800 hover:text-white font-semibold text-xs uppercase tracking-wider transition-colors flex items-center justify-center space-x-2 min-h-[46px]"
                >
                  <span>Read Case Study</span>
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/case-studies"
            className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-rose-600 hover:text-rose-700 transition-colors py-2"
          >
            <span>Browse All Case Studies &amp; Benchmarks &rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
};
