'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  CodeBracketIcon,
  ServerStackIcon,
  CpuChipIcon,
  ArrowUpRightIcon,
  CheckIcon,
} from '@heroicons/react/24/outline';
import { SectionHeader } from '@/components/agency/SectionHeader';
import { useAgencyModals } from '@/components/agency/SiteShell';

interface ServicesProps {
  onOpenBookingModal?: () => void;
}

const pillars = [
  {
    index: '01',
    icon: CodeBracketIcon,
    title: 'Custom Web & SaaS Engineering',
    description:
      'Production web applications, multi-tenant SaaS products, and customer portals engineered for speed, usability, and long-term maintainability.',
    deliverables: [
      'Full-stack Next.js 15, React 19 & TypeScript apps',
      'Multi-tenant RBAC, SSO & Stripe billing flows',
      'Modular design systems & headless commerce',
      '100% repository & intellectual property transfer',
    ],
    ctaLabel: 'Scope a software build',
  },
  {
    index: '02',
    icon: ServerStackIcon,
    title: 'Cloud Architecture & Backend APIs',
    description:
      'High-throughput microservices, distributed data pipelines, and resilient cloud infrastructure engineered to scale without bottlenecks.',
    deliverables: [
      'Spring Boot 3 & Python FastAPI microservices',
      'PostgreSQL, Redis caching & Kafka event streams',
      'ERP, payment gateway & third-party API integrations',
      'Automated Docker CI/CD & zero-downtime deploys',
    ],
    ctaLabel: 'Plan cloud architecture',
  },
  {
    index: '03',
    icon: CpuChipIcon,
    title: 'Applied AI & Workflow Automation',
    description:
      'Private RAG assistants, automated document intelligence, and multi-agent orchestration deployed inside secure isolated environments.',
    deliverables: [
      'Private RAG knowledge copilots with citations',
      'Automated document extraction & validation',
      'Predictive ML scoring & anomaly detection',
      'Dedicated VPC sandboxing & RBAC data isolation',
    ],
    ctaLabel: 'Deploy AI workflows',
  },
];

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export const Services: React.FC<ServicesProps> = ({ onOpenBookingModal }) => {
  const { openBookingModal } = useAgencyModals();
  const handleBook = onOpenBookingModal ?? openBookingModal;

  const servicesSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: pillars.map((p, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Service',
        name: p.title,
        description: p.description,
        provider: { '@type': 'ProfessionalService', name: 'Ink Urban LLP' },
      },
    })),
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200/80"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        <SectionHeader
          headingId="services-heading"
          eyebrow="Capabilities"
          title="Full-cycle software."
          highlight="Built end to end."
          description="From product UX and frontend engineering to distributed APIs and private AI pipelines, one senior squad owns the entire stack."
        />

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: LUXURY_EASE }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.index}
                className="luxury-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-7 group"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-slate-50 border border-slate-200/90 shadow-xs flex items-center justify-center text-slate-900 group-hover:border-[#E11D48]/40 group-hover:text-[#E11D48] transition-colors">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs text-slate-400 font-semibold tabular-nums">
                      {pillar.index}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-heading text-xl font-bold text-slate-900">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{pillar.description}</p>
                  </div>

                  <ul className="space-y-2.5 pt-4 border-t border-slate-100 text-xs sm:text-sm text-slate-700">
                    {pillar.deliverables.map((item) => (
                      <li key={item} className="flex items-start space-x-2.5">
                        <CheckIcon className="w-4 h-4 text-[#E11D48] mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleBook}
                    className="btn-luxury-secondary w-full py-3 px-4 rounded-full text-xs sm:text-sm font-medium inline-flex items-center justify-center space-x-1.5 cursor-pointer min-h-[44px]"
                  >
                    <span>{pillar.ctaLabel}</span>
                    <ArrowUpRightIcon className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
