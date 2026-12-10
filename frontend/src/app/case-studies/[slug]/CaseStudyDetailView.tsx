'use client';

import React from 'react';
import Link from 'next/link';
import { SiteShell, useAgencyModals } from '@/components/agency/SiteShell';
import { CaseStudy } from '@/data/caseStudiesData';
import {
  ArrowLeftIcon,
  MapPinIcon,
  CheckIcon,
  SparklesIcon,
  ArrowRightIcon,
  ShieldCheckIcon,
  ChatBubbleLeftRightIcon,
} from '@heroicons/react/24/outline';

interface CaseStudyDetailViewProps {
  caseStudy: CaseStudy;
}

function CaseStudyDetailContent({ cs }: { cs: CaseStudy }) {
  const { openBookingModal, openAuditModal } = useAgencyModals();

  return (
    <>
      {/* Top Breadcrumb Header */}
      <div className="pt-32 pb-10 bg-white bg-grid-pattern">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-xs font-semibold text-slate-500 mb-6">
            <Link href="/" className="hover:text-rose-600 transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/case-studies" className="hover:text-rose-600 transition-colors">
              Case Studies
            </Link>
            <span>/</span>
            <span className="text-rose-600 truncate max-w-[200px] sm:max-w-none">
              {cs.clientType}
            </span>
          </nav>

          <Link
            href="/case-studies"
            className="inline-flex items-center space-x-2 text-xs font-bold text-rose-600 hover:text-rose-700 transition-colors mb-6"
          >
            <ArrowLeftIcon className="w-4 h-4" />
            <span>Back to All Case Studies</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-bold text-rose-700 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 uppercase tracking-wider">
              {cs.niche}
            </span>
            <span className="inline-flex items-center space-x-1.5 text-xs text-slate-700 font-medium px-3 py-1 rounded-full bg-slate-100 border border-slate-200">
              <MapPinIcon className="w-3.5 h-3.5 text-slate-500" />
              <span>{cs.location}</span>
            </span>
            <span className="text-xs text-slate-700 font-semibold px-3 py-1 rounded-full bg-white border border-slate-200">
              {cs.tagline}
            </span>
          </div>

          <h1 className="mt-6 font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {cs.headline}
          </h1>

          <p className="mt-5 text-slate-600 text-base sm:text-lg leading-relaxed max-w-4xl">
            {cs.summary}
          </p>
        </div>
      </div>

      {/* Empirical Performance Metrics Banner */}
      <div className="py-8 bg-slate-50 border-y border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cs.metrics.map((metric) => (
              <div
                key={metric.label}
                className="p-6 rounded-2xl surface-card text-center space-y-2"
              >
                <div className="font-heading text-4xl sm:text-5xl font-black text-rose-600">
                  {metric.value}
                </div>
                <div className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                  {metric.label}
                </div>
                <div className="text-xs font-semibold text-emerald-700">{metric.change}</div>
                {metric.description && (
                  <div className="text-[11px] text-slate-600 pt-2 border-t border-slate-200">
                    {metric.description}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Details */}
      <div className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 bg-white">
        {/* Before vs After Benchmark Table */}
        <section className="space-y-6">
          <div className="flex items-center space-x-2">
            <SparklesIcon className="w-5 h-5 text-rose-600" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Empirical Before vs. After Benchmarks
            </h2>
          </div>

          {/* Mobile Benchmark Cards */}
          <div className="space-y-3 md:hidden">
            {cs.beforeAfter.map((item) => (
              <div key={item.metric} className="p-4 rounded-2xl surface-card space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900">{item.metric}</span>
                  <span className="text-[11px] font-bold text-rose-700 bg-rose-50 border border-rose-200 px-2.5 py-0.5 rounded-full">
                    {item.impact}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-200">
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-[10px] font-semibold uppercase text-rose-600">Before</div>
                    <div className="font-semibold text-slate-800 mt-0.5">{item.before}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200">
                    <div className="text-[10px] font-semibold uppercase text-emerald-700">After</div>
                    <div className="font-bold text-slate-900 mt-0.5">{item.after}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Benchmark Table */}
          <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-600 border-b border-slate-200 text-[11px] uppercase tracking-wider">
                <tr>
                  <th className="p-4 sm:p-5 font-bold">Performance Metric</th>
                  <th className="p-4 sm:p-5 font-bold text-rose-700">Pre-Ink Urban</th>
                  <th className="p-4 sm:p-5 font-bold text-emerald-700">Post-Ink Urban</th>
                  <th className="p-4 sm:p-5 font-bold text-slate-900">Net Business Impact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {cs.beforeAfter.map((item) => (
                  <tr key={item.metric} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 sm:p-5 font-bold text-slate-900">{item.metric}</td>
                    <td className="p-4 sm:p-5 text-rose-600 font-medium">{item.before}</td>
                    <td className="p-4 sm:p-5 text-emerald-700 font-bold">{item.after}</td>
                    <td className="p-4 sm:p-5 text-slate-800 font-semibold">{item.impact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* The Challenge Breakdown */}
        <section className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            The Diagnostic Challenge
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{cs.challenge}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-200">
            {cs.challengePoints.map((point, idx) => (
              <div
                key={point}
                className="p-4 rounded-xl bg-white border border-slate-200 text-xs text-slate-700 space-y-1.5"
              >
                <div className="text-rose-600 font-bold">Bottleneck #{idx + 1}</div>
                <div className="leading-relaxed">{point}</div>
              </div>
            ))}
          </div>
        </section>

        {/* The Engineering Solution */}
        <section className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold text-emerald-700">
            The Ink Urban Architectural Solution
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{cs.solution}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-200">
            {cs.solutionPoints.map((point, idx) => (
              <div
                key={point}
                className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200 text-xs text-slate-700 space-y-1.5"
              >
                <div className="text-emerald-700 font-bold">Implementation #{idx + 1}</div>
                <div className="leading-relaxed">{point}</div>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-slate-200 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Core Technologies Deployed:
            </div>
            <div className="flex flex-wrap gap-2">
              {cs.techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-semibold text-slate-700 px-3 py-1 rounded-lg bg-slate-100 border border-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Key Deliverables */}
        <section className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center space-x-2">
            <ShieldCheckIcon className="w-6 h-6 text-rose-600" />
            <span>Key Project Deliverables</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cs.deliverables.map((item) => (
              <div
                key={item}
                className="flex items-start space-x-3 p-3.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-700"
              >
                <CheckIcon className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Client Testimonial Quote */}
        <section className="p-8 sm:p-10 rounded-2xl bg-rose-50/40 border border-rose-200 space-y-4">
          <ChatBubbleLeftRightIcon className="w-9 h-9 text-rose-400" />
          <blockquote className="text-base sm:text-xl font-medium text-slate-900 italic leading-relaxed">
            &ldquo;{cs.quote.text}&rdquo;
          </blockquote>
          <div className="pt-4 border-t border-rose-200 flex items-center justify-between text-xs">
            <div>
              <div className="font-bold text-rose-700 text-sm">{cs.quote.author}</div>
              <div className="text-slate-600">
                {cs.quote.role} · {cs.clientType}
              </div>
            </div>
            <div className="text-slate-500 hidden sm:block">Verified Client Engagement</div>
          </div>
        </section>

        {/* Bottom CTA Card */}
        <section className="p-8 sm:p-12 rounded-3xl brand-gradient-bg text-white shadow-lg text-center space-y-6">
          <h2 className="font-heading text-2xl sm:text-4xl font-black">
            Ready to Replicate These Results for Your Enterprise?
          </h2>
          <p className="text-white/90 text-sm sm:text-base max-w-2xl mx-auto">
            Get an empirical 15-point diagnostic video audit of your current software, funnels, and AI opportunities, or schedule a strategic briefing with our technical architects.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={openBookingModal}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white text-slate-900 hover:bg-slate-100 font-extrabold text-sm uppercase tracking-wider transition-all shadow-sm flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Schedule Strategy Call</span>
              <ArrowRightIcon className="w-4 h-4 text-slate-900" />
            </button>
            <button
              type="button"
              onClick={openAuditModal}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-rose-800/40 hover:bg-rose-900/50 text-white font-extrabold text-sm uppercase tracking-wider transition-all border border-white/30 cursor-pointer"
            >
              Request Free Video Audit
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
