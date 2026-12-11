'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRightIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import { SectionHeader } from '@/components/agency/SectionHeader';
import { useAgencyModals } from '@/components/agency/SiteShell';

interface AuditTeardownProps {
  onOpenAuditModal?: () => void;
}

const benchmarkComparisons = [
  {
    metric: 'API Response Latency (P95)',
    legacyLabel: '3,200 ms',
    legacyWidth: '88%',
    inkLabel: '< 250 ms',
    inkWidth: '14%',
    delta: '12.8x faster',
  },
  {
    metric: 'Cloud Infrastructure Overhead',
    legacyLabel: 'Unbounded',
    legacyWidth: '82%',
    inkLabel: 'Up to 65% leaner',
    inkWidth: '30%',
    delta: 'Auto-scaled',
  },
  {
    metric: 'Production Release Cadence',
    legacyLabel: 'Bi-weekly manual',
    legacyWidth: '75%',
    inkLabel: 'Daily CI/CD',
    inkWidth: '18%',
    delta: 'Zero downtime',
  },
  {
    metric: 'Source Code & Data Ownership',
    legacyLabel: 'Platform lock-in',
    legacyWidth: '90%',
    inkLabel: '100% GitHub IP',
    inkWidth: '100%',
    isFullBar: true,
    delta: 'Full control',
  },
];

const readinessMetrics = [
  { label: 'Availability SLA', value: '99.99%' },
  { label: 'P95 API Target', value: '< 250ms' },
  { label: 'Security Model', value: 'Zero-Trust' },
  { label: 'Code Handover', value: '100% IP' },
];

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export const AuditTeardown: React.FC<AuditTeardownProps> = ({ onOpenAuditModal }) => {
  const { openAuditModal } = useAgencyModals();
  const handleAudit = onOpenAuditModal ?? openAuditModal;

  return (
    <section
      id="craftsmanship"
      aria-labelledby="craftsmanship-heading"
      className="py-16 sm:py-24 bg-white border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        <SectionHeader
          headingId="craftsmanship-heading"
          eyebrow="Engineering Standards"
          title="Architected for scale,"
          highlight="security, and maintainability."
          description="We replace fragile monoliths and duct-taped integrations with clean, modular systems built to run reliably under production load."
        />

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: LUXURY_EASE }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          {/* Left: Visual Benchmark Comparison Cards */}
          <div className="lg:col-span-7 luxury-card rounded-2xl p-5 sm:p-7 flex flex-col justify-between space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
              <div>
                <h3 className="font-heading text-lg font-bold text-slate-900">
                  Custom Architecture vs. Legacy Systems
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Measured across production client deployments
                </p>
              </div>
              <div className="flex items-center space-x-3 text-[11px] font-medium">
                <span className="inline-flex items-center space-x-1.5 text-slate-500">
                  <span className="w-2 h-2 rounded-full bg-slate-300" />
                  <span>Legacy</span>
                </span>
                <span className="inline-flex items-center space-x-1.5 text-slate-900 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-[#E11D48]" />
                  <span>Ink Urban</span>
                </span>
              </div>
            </div>

            <div className="space-y-5">
              {benchmarkComparisons.map((row) => (
                <div
                  key={row.metric}
                  className="p-4 rounded-xl bg-slate-50/75 border border-slate-200/70 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-semibold text-slate-900">
                      {row.metric}
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2.5 py-0.5 rounded-full">
                      {row.delta}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {/* Legacy Bar */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-slate-500">
                        <span>Legacy Monolith</span>
                        <span className="font-medium tabular-nums">{row.legacyLabel}</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-200/80 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-slate-400/70"
                          style={{ width: row.legacyWidth }}
                        />
                      </div>
                    </div>

                    {/* Ink Urban Bar */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-slate-900 font-semibold">
                        <span>Ink Urban Stack</span>
                        <span className="text-[#E11D48] tabular-nums">{row.inkLabel}</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-200/80 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            row.isFullBar ? 'bg-emerald-600' : 'bg-[#E11D48]'
                          }`}
                          style={{ width: row.inkWidth }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Production Readiness Baseline Card */}
          <div className="lg:col-span-5 luxury-card rounded-2xl p-5 sm:p-7 flex flex-col justify-between space-y-6 bg-slate-50/60">
            <div className="space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                Production Readiness
              </div>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-900">
                Enterprise Delivery Baseline
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Every application ships with automated CI/CD, OWASP security hygiene, structured telemetry, and full documentation.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {readinessMetrics.map((m) => (
                <div
                  key={m.label}
                  className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs space-y-1"
                >
                  <div className="text-[11px] font-medium text-slate-500">{m.label}</div>
                  <div className="font-heading text-lg sm:text-xl font-bold text-slate-900 tabular-nums">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-white border border-slate-200/80 space-y-2.5 text-xs text-slate-700">
              <div className="flex items-center space-x-2">
                <CheckCircleIcon className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>OWASP defense-in-depth &amp; RBAC isolation</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircleIcon className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Automated Docker &amp; multi-region CI/CD</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-medium text-slate-600">
                Modernize an existing system
              </span>
              <button
                type="button"
                onClick={handleAudit}
                className="btn-luxury-primary w-full sm:w-auto inline-flex items-center justify-center space-x-1.5 px-5 py-2.5 rounded-full text-xs font-medium cursor-pointer min-h-[44px]"
              >
                <span>Review your architecture</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
