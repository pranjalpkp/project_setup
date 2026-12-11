'use client';

import React from 'react';
import {
  BoltIcon,
  ArrowTrendingUpIcon,
  CpuChipIcon,
  ShieldCheckIcon,
  CheckIcon,
} from '@heroicons/react/24/outline';
import { SectionHeader } from '@/components/agency/SectionHeader';

const problems = [
  {
    icon: BoltIcon,
    problem: 'Fragile Tech Debt & Slow Apps',
    description:
      'Legacy codebases and bloated templates causing 3+ second latencies, database deadlocks, and costly maintenance.',
    solution: 'Bespoke Next.js 15 & Spring Boot microservices delivering sub-300ms global speeds.',
  },
  {
    icon: ArrowTrendingUpIcon,
    problem: 'Leaky Funnels & Stagnant Growth',
    description:
      'High acquisition spend landing on low-converting pages with clunky multi-step forms and high bounce rates.',
    solution: 'Scientific CRO funnels, frictionless 2-click intake drawers, and programmatic SEO engines.',
  },
  {
    icon: CpuChipIcon,
    problem: 'Costly Manual Operations',
    description:
      'Teams spending hundreds of hours on repetitive document parsing, manual data validation, and customer triage.',
    solution: 'Autonomous multi-agent AI pipelines reducing manual operations by up to 85%.',
  },
  {
    icon: ShieldCheckIcon,
    problem: 'Vendor Lock-In & Security Risks',
    description:
      'Trapped in proprietary software builders with recurring monthly royalties and vulnerable third-party dependencies.',
    solution: '100% source code ownership, zero vendor lock-in, and OWASP defense-in-depth security.',
  },
];

export const ProblemsWeSolve: React.FC = () => {
  return (
    <section id="problems" className="py-16 sm:py-20 bg-slate-50 relative border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Bottlenecks We Resolve"
          title="Built To Eliminate Engineering, Growth &"
          highlight="Operational Friction"
          description="We replace outdated systems and fragmented agencies with cohesive, high-performance execution."
        />

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {problems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.problem}
                className="p-5 rounded-2xl surface-card transition-all duration-200 space-y-4 group flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600">
                    <Icon className="w-5 h-5 flex-shrink-0" />
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-rose-600 transition-colors">
                      {item.problem}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 flex items-start space-x-2 text-xs text-slate-700">
                  <CheckIcon className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span className="font-medium">{item.solution}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
