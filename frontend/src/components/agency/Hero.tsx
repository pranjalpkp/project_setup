'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRightIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import { useAgencyModals } from '@/components/agency/SiteShell';

interface HeroProps {
  onOpenBookingModal?: () => void;
  onOpenAuditModal?: () => void;
}

type PillarKey = 'saas' | 'cloud' | 'ai';

const pillars: Record<
  PillarKey,
  {
    id: PillarKey;
    label: string;
    shortLabel: string;
    title: string;
    summary: string;
    architecture: { layer: string; tech: string; sla: string }[];
    footerNote: string;
  }
> = {
  saas: {
    id: 'saas',
    label: 'Web & SaaS Products',
    shortLabel: 'Web & SaaS',
    title: 'Multi-tenant SaaS & customer product platforms',
    summary:
      'Production-grade Next.js and React 19 interfaces engineered with modular design systems, role-based access control, and unified billing.',
    architecture: [
      { layer: 'Application UI', tech: 'Next.js 15 · React 19 · TypeScript', sla: '< 200ms TTFB' },
      { layer: 'Multi-Tenancy', tech: 'RBAC, SSO & Workspace Isolation', sla: 'Enterprise Ready' },
      { layer: 'Billing Engine', tech: 'Stripe Subscriptions & Checkout', sla: 'Automated' },
      { layer: 'Code Handover', tech: 'Full GitHub Repo & Design Tokens', sla: '100% IP' },
    ],
    footerNote: 'Modular component tokens · Zero template bloat',
  },
  cloud: {
    id: 'cloud',
    label: 'Cloud & Backend APIs',
    shortLabel: 'Cloud APIs',
    title: 'Distributed microservices & high-throughput data tiers',
    summary:
      'Resilient Spring Boot and Python backends with event streaming, distributed caching, and zero-downtime CI/CD pipelines.',
    architecture: [
      { layer: 'Service Tier', tech: 'Spring Boot 3 · Python FastAPI', sla: '< 250ms P99' },
      { layer: 'Data & Cache', tech: 'PostgreSQL · pgvector · Redis', sla: '99.99% SLA' },
      { layer: 'Event Bus', tech: 'Kafka · WebSockets · Queues', sla: 'Real-Time' },
      { layer: 'Infrastructure', tech: 'Docker · Kubernetes · Edge CDN', sla: 'Daily CI/CD' },
    ],
    footerNote: 'Auto-scaled cloud clusters · Full observability',
  },
  ai: {
    id: 'ai',
    label: 'Applied AI & Agents',
    shortLabel: 'Applied AI',
    title: 'Private RAG copilots & autonomous workflow agents',
    summary:
      'Custom retrieval pipelines with verified source citations, document extraction, and predictive ML deployed inside dedicated VPCs.',
    architecture: [
      { layer: 'Data Ingestion', tech: 'ERP · PDF · CRM & API Connectors', sla: 'Live Sync' },
      { layer: 'Retrieval Engine', tech: 'Hybrid Vector & Lexical Search', sla: 'Cited Output' },
      { layer: 'Orchestration', tech: 'Multi-Agent Approval Workflows', sla: '85% Ops Saved' },
      { layer: 'Security Layer', tech: 'Isolated VPC · Zero Model Training', sla: 'SOC2 Ready' },
    ],
    footerNote: 'Strict RBAC data boundaries · Human-in-the-loop controls',
  },
};

const keyMetrics = [
  { value: '99.99%', label: 'Production uptime SLA' },
  { value: '< 250 ms', label: 'Global edge API latency' },
  { value: '2–6 wks', label: 'Typical production sprint' },
  { value: '100%', label: 'Client IP & repo ownership' },
];

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export const Hero: React.FC<HeroProps> = ({ onOpenBookingModal, onOpenAuditModal }) => {
  const modals = useAgencyModals();
  const handleBook = onOpenBookingModal ?? modals.openBookingModal;
  const handleAudit = onOpenAuditModal ?? modals.openAuditModal;

  const [activePillar, setActivePillar] = useState<PillarKey>('saas');
  const current = pillars[activePillar];

  return (
    <section
      aria-label="Agency Introduction"
      className="relative pt-24 sm:pt-36 pb-14 sm:pb-24 bg-luxury-hero border-b border-slate-200/80 overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-65 pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: LUXURY_EASE }}
            className="lg:col-span-6 space-y-5 sm:space-y-6 text-left"
          >
            <div className="inline-flex items-center space-x-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              <span className="w-6 h-[1.5px] bg-[#E11D48]" aria-hidden="true" />
              <span>Custom Software · Cloud Systems · Applied AI</span>
            </div>

            <h1 className="font-heading text-[34px] sm:text-5xl lg:text-[52px] font-bold text-slate-900 leading-[1.08] tracking-tight">
              We engineer custom software, cloud platforms, and{' '}
              <span className="text-[#E11D48]">applied AI.</span>
            </h1>

            <p className="text-slate-600 text-[15px] sm:text-lg leading-relaxed max-w-xl">
              Ink Urban partners with founders and enterprise teams to build full-stack web products, scalable backend APIs, and private AI automation—with complete source code ownership.
            </p>

            {/* Tactile Luxury CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleBook}
                className="btn-luxury-crimson inline-flex items-center justify-center space-x-2 px-7 py-3.5 rounded-full font-medium text-sm cursor-pointer min-h-[48px]"
              >
                <span>Start a project</span>
                <ArrowUpRightIcon className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleAudit}
                className="btn-luxury-secondary inline-flex items-center justify-center px-6 py-3.5 rounded-full font-medium text-sm cursor-pointer min-h-[48px]"
              >
                Request system review
              </button>
            </div>

            <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-500">
              <span>Direct principal architect access</span>
              <span>Bi-weekly production demos</span>
              <span>Zero vendor lock-in</span>
            </div>
          </motion.div>

          {/* Right Elevated Modular Blueprint Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: LUXURY_EASE }}
            className="lg:col-span-6"
          >
            <div className="luxury-panel rounded-2xl overflow-hidden">
              {/* Segmented Tab Bar with Animated Crimson Underline */}
              <div
                className="flex items-center border-b border-slate-200/80 bg-slate-50/80 px-3 sm:px-5 overflow-x-auto no-scrollbar"
                role="tablist"
                aria-label="Engineering Capabilities Overview"
              >
                {(Object.keys(pillars) as PillarKey[]).map((key) => {
                  const item = pillars[key];
                  const isActive = activePillar === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActivePillar(key)}
                      className={`relative flex-shrink-0 flex-1 sm:flex-initial py-3.5 px-3 sm:px-4 text-xs sm:text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap min-h-[46px] ${
                        isActive ? 'text-slate-900' : 'text-slate-500 hover:text-slate-900'
                      }`}
                    >
                      <span className="sm:hidden">{item.shortLabel}</span>
                      <span className="hidden sm:inline">{item.label}</span>
                      {isActive && (
                        <motion.span
                          layoutId="hero-tab-underline"
                          transition={{ duration: 0.25, ease: LUXURY_EASE }}
                          className="absolute left-2 right-2 bottom-0 h-[2px] bg-[#E11D48]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Clean 2x2 Modular Card Grid Body */}
              <div className="p-5 sm:p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: LUXURY_EASE }}
                    className="space-y-5"
                  >
                    <div className="space-y-1.5">
                      <h2 className="font-heading text-lg sm:text-xl font-bold text-slate-900">
                        {current.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {current.summary}
                      </p>
                    </div>

                    {/* 2x2 Modular Architecture Cards (Clean Sans-Serif, Zero Line Collision) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {current.architecture.map((row) => (
                        <div
                          key={row.layer}
                          className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/80 flex flex-col justify-between space-y-2.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                              {row.layer}
                            </span>
                            <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-full tabular-nums whitespace-nowrap">
                              {row.sla}
                            </span>
                          </div>
                          <div className="text-[13px] font-semibold text-slate-900 leading-snug">
                            {row.tech}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                      <span className="flex items-center space-x-1.5 font-medium text-slate-600">
                        <CheckCircleIcon className="w-4 h-4 text-[#E11D48] flex-shrink-0" />
                        <span>{current.footerNote}</span>
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Elevated 4-Column Metrics Strip */}
        <div className="mt-10 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {keyMetrics.map((item) => (
            <div key={item.label} className="luxury-card rounded-2xl p-4 sm:p-6 space-y-1">
              <div className="font-heading text-xl sm:text-3xl font-bold text-slate-900 tabular-nums">
                {item.value}
              </div>
              <div className="text-[11px] sm:text-xs font-medium text-slate-600 leading-snug">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
