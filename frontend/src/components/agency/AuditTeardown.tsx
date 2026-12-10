'use client';

import React from 'react';
import {
  SparklesIcon,
  BoltIcon,
  ShieldCheckIcon,
  CpuChipIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  XCircleIcon,
} from '@heroicons/react/24/outline';
import { SectionHeader } from '@/components/agency/SectionHeader';
import { useAgencyModals } from '@/components/agency/SiteShell';

interface AuditTeardownProps {
  onOpenAuditModal?: () => void;
}

export const AuditTeardown: React.FC<AuditTeardownProps> = ({ onOpenAuditModal }) => {
  const { openAuditModal } = useAgencyModals();
  const handleAudit = onOpenAuditModal ?? openAuditModal;

  const vitals = [
    { label: 'Performance', score: '100' },
    { label: 'Accessibility', score: '100' },
    { label: 'Best Practices', score: '100' },
    { label: 'SEO Authority', score: '100' },
  ];

  return (
    <section
      id="craftsmanship"
      aria-labelledby="craftsmanship-heading"
      className="py-16 sm:py-20 bg-slate-50 relative border-t border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          headingId="craftsmanship-heading"
          eyebrow="Engineering Standards & Reliability"
          title="Built for Velocity,"
          highlight="Security & High Conversion"
          description="Why leading businesses partner with Ink Urban instead of struggling with slow legacy agencies or fragile template builders."
          icon={<SparklesIcon className="w-3.5 h-3.5 text-rose-600" aria-hidden="true" />}
        />

        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Card 1: Lighthouse 100 Ring Gauges */}
          <div className="lg:col-span-5 p-5 sm:p-7 rounded-3xl surface-card flex flex-col justify-between space-y-5 group">
            <div className="space-y-4">
              <div className="relative h-36 sm:h-40 rounded-2xl overflow-hidden border border-slate-200">
                <img
                  src="/images/diagnostic_speed_core.jpg"
                  alt="High Performance Architecture Diagnostic by Ink Urban"
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/15 to-transparent" />
                <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-white/95 border border-emerald-200 text-[10px] font-mono text-emerald-700 font-bold flex items-center space-x-1.5 shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>100/100 Lighthouse Vitals</span>
                </div>
                <span className="absolute bottom-2.5 left-2.5 right-2.5 text-[11px] font-semibold text-white">
                  Clean Modular Architecture Standards
                </span>
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                  100/100 Core Web Vitals Standard
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  Sub-second page load times, 0.00 CLS zero layout shifts, and instant server-side hydration.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
              {vitals.map((gauge) => (
                <div
                  key={gauge.label}
                  className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 flex flex-col items-center"
                >
                  <div
                    className="w-11 h-11 rounded-full p-[3px] flex items-center justify-center"
                    style={{ background: 'conic-gradient(#059669 100%, #e2e8f0 0)' }}
                  >
                    <div className="w-full h-full rounded-full bg-white flex items-center justify-center font-heading font-extrabold text-sm text-emerald-700">
                      {gauge.score}
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-slate-700 uppercase leading-tight">
                    {gauge.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
              <span className="flex items-center space-x-1.5">
                <CheckCircleIcon className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Sub-0.4s Largest Contentful Paint</span>
              </span>
              <span className="font-mono text-slate-500 font-semibold">0.00 CLS</span>
            </div>
          </div>

          {/* Card 2: Latency & Architecture Benchmark */}
          <div className="lg:col-span-7 p-5 sm:p-7 rounded-3xl surface-card flex flex-col justify-between space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <span className="text-[11px] font-mono text-rose-600 font-bold uppercase tracking-wider">
                  Architecture &amp; Speed Benchmark
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Custom Engineering vs. Legacy Fragility
                </h3>
              </div>
              <span className="text-xs px-3 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 font-mono font-semibold">
                P99 Latency
              </span>
            </div>

            <div className="space-y-5 p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200">
              {/* Legacy Bar */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-slate-700 flex items-center space-x-1.5">
                    <XCircleIcon className="w-4 h-4 text-rose-600 flex-shrink-0" />
                    <span>Bloated Plugins &amp; Unoptimized Monoliths</span>
                  </span>
                  <span className="font-mono font-bold text-rose-600">3,800ms (High Churn)</span>
                </div>
                <div className="w-full h-3.5 rounded-full bg-white overflow-hidden border border-slate-200 p-0.5">
                  <div className="h-full bg-rose-500/80 rounded-full w-[90%]" />
                </div>
              </div>

              {/* Ink Urban Edge Bar */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-slate-900 flex items-center space-x-1.5">
                    <CheckCircleIcon className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span>Ink Urban High-Performance Architecture</span>
                  </span>
                  <span className="font-mono font-bold text-emerald-700">240ms (Instant Global)</span>
                </div>
                <div className="w-full h-3.5 rounded-full bg-white overflow-hidden border border-slate-200 p-0.5">
                  <div className="h-full bg-emerald-600 rounded-full w-[14%]" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 font-semibold flex items-center space-x-2.5">
                <ShieldCheckIcon className="w-4 h-4 text-rose-600 flex-shrink-0" />
                <span>Enterprise Security</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 font-semibold flex items-center space-x-2.5">
                <CpuChipIcon className="w-4 h-4 text-rose-600 flex-shrink-0" />
                <span>Autonomous AI</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 font-semibold flex items-center space-x-2.5">
                <BoltIcon className="w-4 h-4 text-rose-600 flex-shrink-0" />
                <span>Sub-300ms APIs</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs text-slate-600">
                Want to benchmark your live codebase &amp; funnel speed?
              </span>
              <button
                type="button"
                onClick={handleAudit}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-rose-600 text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center space-x-1.5 cursor-pointer min-h-[44px]"
              >
                <span>Request Speed Audit</span>
                <ArrowRightIcon className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
