'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRightIcon } from '@heroicons/react/24/outline';
import { SectionHeader } from '@/components/agency/SectionHeader';
import { useAgencyModals } from '@/components/agency/SiteShell';

interface IndustriesProps {
  onOpenBookingModal?: () => void;
}

const niches = [
  {
    id: 'saas',
    name: 'SaaS & Tech',
    tagline: 'Multi-tenant platforms and high-throughput APIs',
    problem:
      'Monolithic codebases slowing feature velocity, creating tenant isolation gaps, and driving trial churn.',
    solution:
      'Modular Next.js and Spring Boot platforms with RBAC workspaces, billing automation, and sub-250ms edge APIs.',
    metric: '3.8x trial activation',
  },
  {
    id: 'fintech',
    name: 'FinTech & Banking',
    tagline: 'Encrypted transaction workflows and anomaly detection',
    problem:
      'Rigid legacy systems slowing down transaction clearing and complicating audit compliance.',
    solution:
      'Zero-trust encrypted microservices, real-time ML anomaly detection, and automated compliance reporting.',
    metric: '99.4% anomaly precision',
  },
  {
    id: 'ecommerce',
    name: 'Commerce & Retail',
    tagline: 'Headless storefronts, inventory sync, and checkout APIs',
    problem:
      'Plugin-heavy storefronts with slow mobile checkout, fragmented inventory sync, and high cart drop-off.',
    solution:
      'Custom headless commerce in Next.js, unified Stripe/payment APIs, and real-time ERP inventory pipelines.',
    metric: '+240% revenue growth',
  },
  {
    id: 'healthtech',
    name: 'HealthTech & Medical',
    tagline: 'Compliant patient intake, telehealth, and pharmacy portals',
    problem:
      'Disconnected clinical workflows and manual intake queues creating operational bottlenecks.',
    solution:
      'Encrypted patient and pharmacy portals, automated AI triage workflows, and seamless EHR integrations.',
    metric: '3.2x operational throughput',
  },
  {
    id: 'corporate',
    name: 'Legal & Enterprise',
    tagline: 'Secure client portals and automated document intelligence',
    problem:
      'Manual contract review, fragmented client file exchange, and slow internal knowledge retrieval.',
    solution:
      'Encrypted client data rooms, private RAG knowledge assistants, and automated document parsing pipelines.',
    metric: '80% faster doc review',
  },
  {
    id: 'logistics',
    name: 'Logistics & Ops',
    tagline: 'Automated dispatch and predictive fleet analytics',
    problem:
      'Manual back-office verification causing bottlenecks in cross-border dispatch and documentation.',
    solution:
      'Multi-agent AI pipelines automating document verification and real-time inventory forecasting.',
    metric: '85% manual ops saved',
  },
];

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export const Industries: React.FC<IndustriesProps> = ({ onOpenBookingModal }) => {
  const { openBookingModal } = useAgencyModals();
  const handleBook = onOpenBookingModal ?? openBookingModal;
  const [activeNiche, setActiveNiche] = useState(0);

  const current = niches[activeNiche];

  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        <SectionHeader
          headingId="industries-heading"
          eyebrow="Industries"
          title="Engineered for your"
          highlight="domain requirements."
          description="Software architectures, security controls, and AI workflows tailored to your industry's compliance and operational scale."
        />

        <div className="luxury-panel rounded-2xl overflow-hidden">
          <div
            className="flex items-center border-b border-slate-200/80 bg-slate-50/80 px-3 sm:px-6 overflow-x-auto no-scrollbar"
            role="tablist"
            aria-label="Target industries"
          >
            {niches.map((niche, idx) => {
              const isSelected = activeNiche === idx;
              return (
                <button
                  key={niche.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveNiche(idx)}
                  className={`relative flex-shrink-0 py-3.5 sm:py-4 px-3.5 sm:px-5 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap min-h-[46px] ${
                    isSelected ? 'text-slate-900' : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <span>{niche.name}</span>
                  {isSelected && (
                    <motion.span
                      layoutId="industries-tab-underline"
                      transition={{ duration: 0.25, ease: LUXURY_EASE }}
                      className="absolute left-2 right-2 bottom-0 h-[2px] bg-[#E11D48]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="p-5 sm:p-9 bg-white">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: LUXURY_EASE }}
                className="space-y-6 sm:space-y-8"
              >
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200/80">
                  <div className="space-y-1">
                    <h3 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
                      {current.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600">{current.tagline}</p>
                  </div>
                  <div className="text-left sm:text-right">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                      Measured Outcome
                    </div>
                    <div className="font-heading text-xl font-bold text-emerald-700">
                      {current.metric}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                  <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                      System Bottleneck
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">{current.problem}</p>
                  </div>
                  <div className="p-4 sm:p-5 rounded-xl bg-white border border-slate-200/90 shadow-xs space-y-2">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E11D48]">
                      Engineering Solution
                    </div>
                    <p className="text-sm text-slate-900 leading-relaxed font-medium">
                      {current.solution}
                    </p>
                  </div>
                </div>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="text-xs text-slate-500">
                    Includes security hardening, design system tokens, and full repository handover.
                  </span>
                  <button
                    type="button"
                    onClick={handleBook}
                    className="btn-luxury-primary w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-full font-medium text-sm cursor-pointer min-h-[44px]"
                  >
                    <span>Discuss {current.name}</span>
                    <ArrowUpRightIcon className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
