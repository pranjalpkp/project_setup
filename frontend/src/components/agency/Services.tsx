'use client';

import React from 'react';
import {
  CodeBracketIcon,
  ArrowTrendingUpIcon,
  CpuChipIcon,
  ArrowRightIcon,
  SparklesIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline';
import { SectionHeader } from '@/components/agency/SectionHeader';
import { useAgencyModals } from '@/components/agency/SiteShell';

interface ServicesProps {
  onOpenBookingModal?: () => void;
}

const serviceCards = [
  {
    num: '01',
    badge: 'Software',
    stackTag: 'Next.js 15 & Spring Boot',
    icon: CodeBracketIcon,
    image: '/images/hero_ai_cloud.jpg',
    imageAlt: 'Custom Web and Cloud Architecture by Ink Urban',
    title: 'Custom Web & Cloud Platforms',
    description:
      'High-throughput web applications, multi-tenant SaaS platforms, and distributed microservices engineered for sub-second global speed.',
    deliverables: [
      'Full-Stack Web & SaaS Engineering (React 19 & Next.js)',
      'Scalable Backend APIs & Microservices (Spring Boot & Python)',
      '100% Repository & Intellectual Property Transfer',
    ],
    tags: ['Next.js 15', 'React 19', 'Spring Boot', 'PostgreSQL', 'Redis', 'Docker'],
    ctaLabel: 'Scope Web Development',
  },
  {
    num: '02',
    badge: 'Growth',
    stackTag: '+3.4x Conversion Lift',
    icon: ArrowTrendingUpIcon,
    image: '/images/cro_growth_engine.jpg',
    imageAlt: 'Growth Engineering and Conversion Rate Optimization by Ink Urban',
    title: 'Growth Marketing & Programmatic SEO',
    description:
      'Data-driven conversion funnels, programmatic organic search architectures, and analytics pipelines designed to capture qualified customers.',
    deliverables: [
      'High-Converting Landing Pages & Intake Systems',
      'Programmatic Technical SEO & Structured Entity Schemas',
      'Server-Side Attribution & Full-Funnel Conversion Tracking',
    ],
    tags: ['Conversion Funnels', 'Technical SEO', 'Schema Graphs', 'Attribution', 'UI/UX'],
    ctaLabel: 'Plan Growth Strategy',
  },
  {
    num: '03',
    badge: 'AI & ML',
    stackTag: 'Enterprise AI & Automation',
    icon: CpuChipIcon,
    image: '/images/ai_neural_core.jpg',
    imageAlt: 'Enterprise AI and Intelligent Automation by Ink Urban',
    title: 'Enterprise AI & Intelligent Automation',
    description:
      'Custom RAG assistants, internal document intelligence, and multi-agent workflows that automate repetitive operations securely.',
    deliverables: [
      'Custom RAG Knowledge Assistants (Grounded Citations)',
      'Automated Document Processing & Extraction Pipelines',
      'Autonomous Multi-Agent Workflow Orchestration',
    ],
    tags: ['RAG Knowledge', 'Document AI', 'Private LLMs', 'Workflows', 'Vector Search'],
    ctaLabel: 'Deploy AI Automation',
  },
];

export const Services: React.FC<ServicesProps> = ({ onOpenBookingModal }) => {
  const { openBookingModal } = useAgencyModals();
  const handleBook = onOpenBookingModal ?? openBookingModal;

  const servicesSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        item: {
          '@type': 'Service',
          name: 'Custom Software Development & Cloud Microservices',
          description:
            'Full-stack Next.js 15, Spring Boot microservices, and high-performance cloud APIs.',
          provider: { '@type': 'ProfessionalService', name: 'Ink Urban LLP' },
        },
      },
      {
        '@type': 'ListItem',
        position: 2,
        item: {
          '@type': 'Service',
          name: 'Growth Engineering & Conversion Rate Optimization (CRO)',
          description:
            'High-converting UI/UX, programmatic SEO entity graphs, and performance marketing funnels.',
          provider: { '@type': 'ProfessionalService', name: 'Ink Urban LLP' },
        },
      },
      {
        '@type': 'ListItem',
        position: 3,
        item: {
          '@type': 'Service',
          name: 'Autonomous AI & Machine Learning Automation',
          description:
            'Multi-agent autonomous workflows, custom predictive models, and enterprise LLM fine-tuning.',
          provider: { '@type': 'ProfessionalService', name: 'Ink Urban LLP' },
        },
      },
    ],
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="py-16 sm:py-20 bg-white relative border-t border-slate-200"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          headingId="services-heading"
          eyebrow="End-to-End Capabilities"
          title="Engineering, Growth & AI."
          highlight="Built for Scale."
          description="We partner with fast-growing teams to build production-grade web applications, capture high-intent organic search demand, and deploy intelligent AI automation."
          icon={<SparklesIcon className="w-3.5 h-3.5 text-rose-600" aria-hidden="true" />}
        />

        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {serviceCards.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.badge}
                className="p-5 sm:p-6 rounded-3xl surface-card transition-all duration-200 flex flex-col justify-between space-y-5 group"
              >
                <div className="space-y-4">
                  {/* Editorial Number + Pillar Label */}
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-2xl font-black text-slate-300 group-hover:text-rose-600 transition-colors">
                      {card.num}
                    </span>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200 uppercase font-mono">
                      {card.badge}
                    </span>
                  </div>

                  {/* Clean Framed Image Banner */}
                  <div className="relative h-40 rounded-2xl overflow-hidden border border-slate-200">
                    <img
                      src={card.image}
                      alt={card.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                    <div className="absolute bottom-2.5 left-2.5 flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-white/95 border border-slate-200 text-[10px] font-bold text-slate-800 shadow-xs">
                      <Icon className="w-3.5 h-3.5 text-rose-600" />
                      <span>{card.stackTag}</span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-rose-600 transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs text-slate-700">
                    {card.deliverables.map((item) => (
                      <div key={item} className="flex items-start space-x-2">
                        <CheckCircleIcon className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200">
                  <button
                    type="button"
                    onClick={handleBook}
                    className="w-full py-3 rounded-xl bg-slate-900 hover:bg-rose-600 text-white font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center space-x-2 cursor-pointer min-h-[46px]"
                  >
                    <span>{card.ctaLabel}</span>
                    <ArrowRightIcon className="w-3.5 h-3.5 text-white" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
