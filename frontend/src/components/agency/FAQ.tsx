'use client';

import React, { useState } from 'react';
import { ChevronDownIcon, QuestionMarkCircleIcon, EnvelopeIcon } from '@heroicons/react/24/outline';

const faqs = [
  {
    question: 'What core capabilities does Ink Urban provide?',
    answer:
      'Ink Urban operates across three integrated pillars: 1) Custom Software Development (Next.js 15, React 19, Spring Boot, PostgreSQL, Cloudflare Edge microservices), 2) Growth & Performance Marketing (Conversion Rate Optimization, high-converting UI/UX, programmatic SEO, and full-funnel acquisition), and 3) AI & ML Automation (autonomous multi-agent workflows, custom predictive models, and enterprise LLM applications).',
  },
  {
    question: 'Why choose custom engineering and growth systems over generic templates?',
    answer:
      'Generic page builders and template plugins cause 3–5s load times, severe mobile bounce rates, security CVE vulnerabilities, and inflexible data models. Ink Urban engineers bespoke, sub-300ms platforms with 99–100 Core Web Vitals, high-converting UX funnels, and enterprise scalability with zero plugin bloat.',
  },
  {
    question: 'What kind of AI & Machine Learning solutions do you build?',
    answer:
      'We go far beyond basic chatbots. We architect autonomous multi-agent orchestration systems that automate complex multi-step workflows, train custom predictive ML models for churn, pricing, and anomaly detection, and deploy secure enterprise LLM copilots with domain-adapted fine-tuning and document intelligence.',
  },
  {
    question: 'What does the complimentary Technical, Growth & AI Audit include?',
    answer:
      'A senior principal engineer records a personalized 15-minute video teardown evaluating your current software architecture, API latency, conversion funnel drop-offs, and high-ROI opportunities for AI & ML workflow automation.',
  },
  {
    question: 'What is the typical project timeline and delivery cadence?',
    answer:
      'Growth funnels and modern web applications typically launch in 2 to 3 weeks across our 4-stage sprint process. Complex SaaS platforms, mobile applications, and enterprise AI automation pipelines take 4 to 8 weeks with bi-weekly staging demos and continuous CI/CD deployments.',
  },
  {
    question: 'Do we retain 100% full intellectual property and source code ownership?',
    answer:
      'Yes, 100%. Upon milestone completion, all GitHub repositories, Figma design systems, database schemas, trained ML model checkpoints, and cloud deployment pipelines belong exclusively to your company with zero vendor lock-in or recurring agency royalties.',
  },
];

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
      className="py-16 sm:py-20 bg-white relative border-t border-slate-200"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-4 space-y-4 text-center lg:text-left lg:sticky lg:top-28">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold uppercase tracking-wider">
              <QuestionMarkCircleIcon className="w-3.5 h-3.5 text-rose-600" aria-hidden="true" />
              <span>Frequently Asked Questions</span>
            </div>

            <h2 id="faq-heading" className="font-heading text-3xl sm:text-4xl font-bold text-slate-900">
              Frequently Asked <span className="text-rose-600">Questions</span>
            </h2>

            <p className="text-slate-600 text-sm leading-relaxed">
              Clear, honest answers about our technical stack, growth methodologies, AI capabilities, and delivery standards.
            </p>

            <div className="pt-2 hidden lg:block">
              <a
                href="mailto:inkurban.in@gmail.com"
                className="inline-flex items-center space-x-2 text-xs font-bold text-slate-700 hover:text-rose-600 px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-rose-300 transition-all"
              >
                <EnvelopeIcon className="w-4 h-4 text-rose-600" />
                <span>Still have questions? Email us</span>
              </a>
            </div>
          </div>

          {/* Right Numbered Accordion */}
          <div className="lg:col-span-8 space-y-3" role="region" aria-label="FAQ Accordion">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              const answerId = `faq-answer-${idx}`;
              const buttonId = `faq-btn-${idx}`;
              const num = String(idx + 1).padStart(2, '0');
              return (
                <div
                  key={faq.question}
                  className={`rounded-2xl transition-all border ${
                    isOpen
                      ? 'bg-rose-50/40 border-rose-200 shadow-xs'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between space-x-3 focus:outline-none group cursor-pointer min-h-[52px]"
                  >
                    <div className="flex items-start space-x-3">
                      <span
                        className={`text-xs font-mono font-bold pt-0.5 flex-shrink-0 ${
                          isOpen ? 'text-rose-600' : 'text-slate-400'
                        }`}
                      >
                        {num}
                      </span>
                      <span
                        className={`font-semibold text-sm sm:text-base transition-colors ${
                          isOpen ? 'text-rose-700 font-bold' : 'text-slate-900 group-hover:text-rose-600'
                        }`}
                      >
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDownIcon
                      aria-hidden="true"
                      className={`w-4 h-4 text-rose-600 flex-shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={answerId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="px-4 sm:px-5 pb-5 pl-11 sm:pl-12 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-rose-200/70 pt-3"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
