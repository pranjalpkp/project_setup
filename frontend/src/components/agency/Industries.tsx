'use client';

import React, { useState } from 'react';
import {
  BuildingOffice2Icon,
  ShoppingBagIcon,
  CheckBadgeIcon,
  ArrowRightIcon,
  RectangleStackIcon,
  BanknotesIcon,
  HeartIcon,
  TruckIcon,
} from '@heroicons/react/24/outline';
import { SectionHeader } from '@/components/agency/SectionHeader';
import { useAgencyModals } from '@/components/agency/SiteShell';

interface IndustriesProps {
  onOpenBookingModal?: () => void;
}

const niches = [
  {
    id: 'saas',
    name: 'SaaS & Tech',
    icon: RectangleStackIcon,
    tagline: 'Multi-Tenant Platforms & High-Throughput APIs',
    problem:
      'Complex product features explained poorly, leading to slow onboarding and high trial churn.',
    solution:
      'Interactive product walkthroughs, frictionless self-serve billing, and sub-300ms edge APIs.',
    metric: '3.8x Trial Activation',
  },
  {
    id: 'fintech',
    name: 'FinTech & Banking',
    icon: BanknotesIcon,
    tagline: 'Encrypted Transaction Gateways & Predictive Fraud ML',
    problem:
      'Rigid legacy architectures failing compliance, slowing down transactions, and vulnerable to anomalous fraud.',
    solution:
      'Zero-trust encrypted microservices, real-time ML anomaly detection, and automated regulatory reporting.',
    metric: '99.4% Anomaly Precision',
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce & DTC',
    icon: ShoppingBagIcon,
    tagline: 'Headless Storefronts & 1-Click Checkout Drawers',
    problem:
      'Bloated templates with 4+ second load times causing 70%+ shopping cart abandonment.',
    solution:
      'Next.js 15 headless commerce, instant slide-out checkout, and programmatic SEO catalog engines.',
    metric: '+240% Revenue Growth',
  },
  {
    id: 'healthtech',
    name: 'HealthTech & Medical',
    icon: HeartIcon,
    tagline: 'HIPAA-Ready Patient Intake & Telehealth Systems',
    problem:
      'Fragmented clinical portals with high drop-off rates on outdated patient intake forms.',
    solution:
      'Encrypted patient portals, automated AI appointment triage, and seamless EHR integrations.',
    metric: '3.2x Patient Inquiries',
  },
  {
    id: 'corporate',
    name: 'Legal & Consulting',
    icon: BuildingOffice2Icon,
    tagline: 'Prestige Partner Portfolios & Secure Client Rooms',
    problem:
      'Outdated web presence undermining prestige and losing institutional retainers to global competitors.',
    solution:
      'Editorial typography, encrypted document upload gateways, and structured search engine entity graphs.',
    metric: '3.4x Retainer Wins',
  },
  {
    id: 'logistics',
    name: 'Logistics & Ops',
    icon: TruckIcon,
    tagline: 'Autonomous Workflow Dispatch & Predictive Fleet Analytics',
    problem:
      'Manual back-office coordination causing costly delays in cross-border dispatch and paperwork clearance.',
    solution:
      'Multi-agent autonomous AI pipelines automating document verification and real-time inventory forecasting.',
    metric: '85% Manual Ops Saved',
  },
];

export const Industries: React.FC<IndustriesProps> = ({ onOpenBookingModal }) => {
  const { openBookingModal } = useAgencyModals();
  const handleBook = onOpenBookingModal ?? openBookingModal;
  const [activeNiche, setActiveNiche] = useState(0);

  const current = niches[activeNiche];
  const CurrentIcon = current.icon;

  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="py-16 sm:py-20 bg-slate-50 relative border-t border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          headingId="industries-heading"
          eyebrow="Vertical Industry Expertise"
          title="Engineered For Your"
          highlight="Specific Business Model"
          description="Custom software architectures, growth funnels, and automated AI systems built around your industry's workflows, compliance needs, and customer psychology."
          icon={<BuildingOffice2Icon className="w-3.5 h-3.5 text-rose-600" aria-hidden="true" />}
        />

        {/* Swipeable Mobile Pill Rail / Centered Desktop Tabs */}
        <div
          className="mt-8 flex items-center gap-2 overflow-x-auto no-scrollbar snap-x -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:justify-center pb-1"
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
                className={`flex-shrink-0 snap-start px-4 py-2.5 rounded-full text-xs font-bold transition-all border cursor-pointer min-h-[44px] whitespace-nowrap ${
                  isSelected
                    ? 'brand-gradient-bg text-white border-rose-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:text-slate-900 shadow-xs'
                }`}
              >
                {niche.name}
              </button>
            );
          })}
        </div>

        {/* Active Industry Bento Card */}
        <div className="mt-6 p-5 sm:p-8 rounded-3xl surface-card max-w-4xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
            <div className="flex items-center space-x-3.5">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600 flex-shrink-0">
                <CurrentIcon className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">{current.name}</h3>
                <p className="text-xs sm:text-sm font-medium text-rose-600">{current.tagline}</p>
              </div>
            </div>

            <div className="inline-flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
              <CheckBadgeIcon className="w-4 h-4 text-emerald-600 flex-shrink-0" aria-hidden="true" />
              <span>Outcome: {current.metric}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
              <span className="font-bold uppercase tracking-wider text-slate-500 block text-[11px]">
                The Industry Challenge
              </span>
              <p className="text-slate-700 leading-relaxed">{current.problem}</p>
            </div>
            <div className="p-4 sm:p-5 rounded-2xl bg-rose-50/50 border border-rose-200 space-y-1.5">
              <span className="font-bold uppercase tracking-wider text-rose-700 block text-[11px]">
                The Ink Urban Solution
              </span>
              <p className="text-slate-800 leading-relaxed">{current.solution}</p>
            </div>
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={handleBook}
              className="w-full sm:w-auto px-6 py-3 rounded-xl brand-gradient-bg text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2 cursor-pointer min-h-[46px]"
            >
              <span>Build For {current.name}</span>
              <ArrowRightIcon className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
