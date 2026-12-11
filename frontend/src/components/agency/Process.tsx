'use client';

import React from 'react';
import { ArrowUpRightIcon } from '@heroicons/react/24/outline';
import { SectionHeader } from '@/components/agency/SectionHeader';
import { useAgencyModals } from '@/components/agency/SiteShell';

interface ProcessProps {
  onOpenBookingModal?: () => void;
}

const sprintStages = [
  {
    num: '01',
    timeline: 'Week 1',
    title: 'Discovery & System Spec',
    deliverable: 'Architecture specification & milestone schedule',
    items: [
      'Product & technical scoping',
      'System architecture & feasibility',
      'Fixed-scope sprint roadmap',
    ],
  },
  {
    num: '02',
    timeline: 'Weeks 2–3',
    title: 'UI/UX & Data Modeling',
    deliverable: 'Interactive prototypes & database schemas',
    items: [
      'Component design system',
      'PostgreSQL & API contracts',
      'AI retrieval & agent topologies',
    ],
  },
  {
    num: '03',
    timeline: 'Weeks 4–6',
    title: 'Agile Engineering & QA',
    deliverable: 'Bi-weekly production staging demos',
    items: [
      'Next.js & Spring Boot builds',
      'AI agent & API integration',
      'Automated CI/CD test coverage',
    ],
  },
  {
    num: '04',
    timeline: 'Week 7+',
    title: 'Launch & IP Handover',
    deliverable: '100% repository & cloud transfer',
    items: [
      'Zero-downtime production cutover',
      'Security & OWASP hardening',
      'Full GitHub & infra handover',
    ],
  },
];

export const Process: React.FC<ProcessProps> = ({ onOpenBookingModal }) => {
  const { openBookingModal } = useAgencyModals();
  const handleBook = onOpenBookingModal ?? openBookingModal;

  return (
    <section id="process" className="py-16 sm:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        <SectionHeader
          eyebrow="Delivery Process"
          title="Predictable sprints."
          highlight="Full transparency."
          description="Work directly with senior engineers from initial specification to production cutover with bi-weekly demos and zero surprises."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {sprintStages.map((stage, idx) => (
            <div
              key={stage.num}
              className="luxury-card rounded-2xl p-6 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-semibold tabular-nums">
                  <span className="text-[#E11D48]">{stage.num}</span>
                  <span className="text-slate-500 font-medium">{stage.timeline}</span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-heading text-lg font-bold text-slate-900">{stage.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{stage.deliverable}</p>
                </div>

                <ul className="space-y-2 pt-3 border-t border-slate-100 text-xs text-slate-700">
                  {stage.items.map((item) => (
                    <li key={item} className="flex items-start space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-1.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="w-full h-1 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full bg-[#E11D48] rounded-full"
                  style={{ width: `${(idx + 1) * 25}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <p className="text-xs sm:text-sm text-slate-600">
            Shipping a focused MVP or internal AI tool? Most scoped phase-one builds launch in 2–3 weeks.
          </p>
          <button
            type="button"
            onClick={handleBook}
            className="btn-luxury-primary w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-full font-medium text-sm cursor-pointer min-h-[44px] flex-shrink-0"
          >
            <span>Schedule discovery call</span>
            <ArrowUpRightIcon className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
