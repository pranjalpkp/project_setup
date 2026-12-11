'use client';

import React from 'react';
import Link from 'next/link';
import { SiteShell, useAgencyModals } from '@/components/agency/SiteShell';
import { CaseStudy } from '@/data/caseStudiesData';
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon } from '@heroicons/react/24/outline';

interface CaseStudyDetailViewProps {
  caseStudy: CaseStudy;
}

function CaseStudyDetailContent({ cs }: { cs: CaseStudy }) {
  const { openBookingModal, openAuditModal } = useAgencyModals();

  return (
    <>
      <div className="pt-28 sm:pt-36 pb-12 bg-white border-b border-zinc-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <Link
            href="/case-studies"
            className="inline-flex items-center space-x-2 text-xs font-medium text-zinc-600 hover:text-zinc-950 transition-colors"
          >
            <ArrowLeftIcon className="w-3.5 h-3.5" />
            <span>Back to Case Studies</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-500 pt-2">
            <span>{cs.niche}</span>
            <span>·</span>
            <span>{cs.location}</span>
            <span>·</span>
            <span>{cs.tagline}</span>
          </div>

          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight leading-[1.1]">
            {cs.headline}
          </h1>

          <p className="text-zinc-600 text-base sm:text-lg leading-relaxed max-w-3xl">
            {cs.summary}
          </p>
        </div>
      </div>

      {/* Metrics Bar */}
      <div className="bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-zinc-200">
            {cs.metrics.map((metric) => (
              <div key={metric.label} className="py-6 md:px-6 first:md:pl-0 last:md:pr-0 space-y-1">
                <div className="font-heading text-3xl sm:text-4xl font-bold text-zinc-950 tabular-nums">
                  {metric.value}
                </div>
                <div className="text-xs font-semibold text-zinc-900">{metric.label}</div>
                <div className="text-xs font-medium text-emerald-700">{metric.change}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 bg-white">
        {/* Before vs After Benchmarks */}
        <section className="space-y-5">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-zinc-950">
            Before vs. After Benchmarks
          </h2>

          {/* Mobile Stacked Cards */}
          <div className="space-y-3 md:hidden">
            {cs.beforeAfter.map((item) => (
              <div
                key={item.metric}
                className="p-4 rounded-xl border border-zinc-200 bg-white space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-zinc-950">{item.metric}</span>
                  <span className="text-xs tabular-nums text-emerald-700 font-semibold">
                    {item.impact}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs pt-2 border-t border-zinc-100">
                  <div>
                    <div className="text-[11px] text-zinc-500">Before</div>
                    <div className="tabular-nums text-zinc-600 mt-0.5">{item.before}</div>
                  </div>
                  <div>
                    <div className="text-[11px] text-zinc-500">After</div>
                    <div className="tabular-nums font-semibold text-zinc-950 mt-0.5">
                      {item.after}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Benchmark Table */}
          <div className="hidden md:block overflow-x-auto rounded-xl border border-zinc-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-50 text-zinc-500 border-b border-zinc-200 text-xs">
                <tr>
                  <th className="p-4 font-medium">Performance Metric</th>
                  <th className="p-4 font-medium">Before</th>
                  <th className="p-4 font-medium text-zinc-950">After</th>
                  <th className="p-4 font-medium text-right">Impact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {cs.beforeAfter.map((item) => (
                  <tr key={item.metric}>
                    <td className="p-4 font-medium text-zinc-950">{item.metric}</td>
                    <td className="p-4 text-xs tabular-nums text-zinc-500">{item.before}</td>
                    <td className="p-4 text-xs tabular-nums font-semibold text-zinc-950">
                      {item.after}
                    </td>
                    <td className="p-4 text-xs font-medium text-emerald-700 text-right">
                      {item.impact}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Challenge & Solution Split */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="p-6 rounded-xl bg-zinc-50 border border-zinc-200 space-y-4">
            <h2 className="font-heading text-xl font-bold text-zinc-950">Diagnostic Challenge</h2>
            <p className="text-sm text-zinc-600 leading-relaxed">{cs.challenge}</p>
            <ul className="space-y-2 pt-3 border-t border-zinc-200 text-xs sm:text-sm text-zinc-700">
              {cs.challengePoints.map((point) => (
                <li key={point} className="flex items-start space-x-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 mt-1.5 flex-shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="p-6 rounded-xl bg-white border border-zinc-200 space-y-4">
            <h2 className="font-heading text-xl font-bold text-zinc-950">
              Architectural Solution
            </h2>
            <p className="text-sm text-zinc-600 leading-relaxed">{cs.solution}</p>
            <ul className="space-y-2 pt-3 border-t border-zinc-200 text-xs sm:text-sm text-zinc-700">
              {cs.solutionPoints.map((point) => (
                <li key={point} className="flex items-start space-x-2">
                  <CheckIcon className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Deliverables & Tech Stack */}
        <section className="p-6 sm:p-8 rounded-xl border border-zinc-200 bg-white space-y-6">
          <h2 className="font-heading text-xl font-bold text-zinc-950">
            Deliverables &amp; Deployed Stack
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {cs.deliverables.map((item) => (
              <div
                key={item}
                className="flex items-start space-x-2.5 text-xs sm:text-sm text-zinc-700"
              >
                <CheckIcon className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <div className="pt-4 border-t border-zinc-200 flex flex-wrap gap-2">
            {cs.techStack.map((tech) => (
              <span
                key={tech}
                className="text-xs font-medium text-slate-700 px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Client Quote */}
        <section className="p-6 sm:p-8 rounded-xl bg-zinc-50 border border-zinc-200 space-y-4">
          <blockquote className="text-base sm:text-xl font-medium text-zinc-950 leading-relaxed">
            &ldquo;{cs.quote.text}&rdquo;
          </blockquote>
          <div className="text-xs text-zinc-600">
            <strong className="text-zinc-950">{cs.quote.author}</strong> · {cs.quote.role} ·{' '}
            {cs.clientType}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="luxury-panel rounded-2xl bg-slate-50 p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="font-heading text-2xl font-bold text-slate-900">
              Ready to plan a similar build?
            </h2>
            <p className="text-slate-600 text-sm max-w-xl">
              Schedule a discovery call with our senior architects or request a complimentary 15-minute engineering review.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <button
              type="button"
              onClick={openBookingModal}
              className="btn-luxury-crimson px-6 py-3 rounded-full font-medium text-sm cursor-pointer inline-flex items-center justify-center space-x-1.5 min-h-[44px]"
            >
              <span>Start a project</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={openAuditModal}
              className="btn-luxury-secondary px-6 py-3 rounded-full font-medium text-sm cursor-pointer min-h-[44px]"
            >
              Request review
            </button>
          </div>
        </section>
      </div>
    </>
  );
}

export const CaseStudyDetailView: React.FC<CaseStudyDetailViewProps> = ({ caseStudy }) => {
  return (
    <SiteShell>
      <CaseStudyDetailContent cs={caseStudy} />
    </SiteShell>
  );
};
