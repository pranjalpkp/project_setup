'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDownIcon } from '@heroicons/react/24/outline';

const faqs = [
  {
    question: 'What types of software and systems does Ink Urban build?',
    answer:
      'We engineer full-stack web applications and multi-tenant SaaS platforms (Next.js, React 19, TypeScript), resilient backend microservices and APIs (Spring Boot, Python FastAPI, PostgreSQL, Redis), headless commerce architectures, and private AI automation workflows.',
  },
  {
    question: 'Why choose custom software engineering over off-the-shelf templates?',
    answer:
      'Generic templates and plugin stacks introduce rigid data models, high latency, security vulnerabilities, and recurring vendor lock-in. Custom engineering gives you clean modular architecture, sub-250ms API performance, tailored workflows, and 100% ownership of your codebase.',
  },
  {
    question: 'What kind of AI & Machine Learning solutions do you deploy?',
    answer:
      'We build private Retrieval-Augmented Generation (RAG) knowledge assistants with source citations, automated document extraction and validation pipelines, multi-agent workflow orchestration, and custom predictive ML models deployed inside isolated VPC environments.',
  },
  {
    question: 'What does the complimentary System & Architecture Review include?',
    answer:
      'A senior principal engineer evaluates your existing platform architecture, database and API bottlenecks, product UX friction, and practical opportunities to automate manual workflows using applied AI.',
  },
  {
    question: 'What is the typical project timeline and delivery cadence?',
    answer:
      'Focused web products, portals, and phase-one AI integrations typically ship in 2 to 3 weeks. Full multi-tenant SaaS platforms, distributed microservices, and enterprise automation pipelines take 4 to 8 weeks with bi-weekly staging demos and automated CI/CD.',
  },
  {
    question: 'Do we retain 100% intellectual property and source code ownership?',
    answer:
      'Yes, 100%. Upon milestone completion, all GitHub repositories, Figma design systems, database schemas, trained model checkpoints, and cloud deployment configurations belong exclusively to your organization with zero recurring royalties.',
  },
];

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-16 sm:py-24 bg-white"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 space-y-3 text-left lg:sticky lg:top-28">
            <div className="inline-flex items-center space-x-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              <span className="w-5 h-[1.5px] bg-[#E11D48]" aria-hidden="true" />
              <span>FAQ</span>
            </div>
            <h2 id="faq-heading" className="font-heading text-3xl sm:text-4xl font-bold text-slate-900">
              Common questions
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Practical details on our technology stack, sprint cadence, AI data isolation, and intellectual property ownership.
            </p>
          </div>

          <div
            className="lg:col-span-8 luxury-card rounded-2xl divide-y divide-slate-200/80 overflow-hidden"
            role="region"
            aria-label="FAQ Accordion"
          >
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              const answerId = `faq-answer-${idx}`;
              const buttonId = `faq-btn-${idx}`;
              return (
                <div key={faq.question} className={isOpen ? 'bg-slate-50/70' : 'bg-white'}>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between space-x-4 focus:outline-none group cursor-pointer min-h-[54px]"
                  >
                    <span className="font-medium text-sm sm:text-base text-slate-900 group-hover:text-[#E11D48] transition-colors">
                      {faq.question}
                    </span>
                    <ChevronDownIcon
                      aria-hidden="true"
                      className={`w-4 h-4 text-slate-500 flex-shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#E11D48]' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={answerId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: LUXURY_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-6 text-sm text-slate-600 leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
