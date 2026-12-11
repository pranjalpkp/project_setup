'use client';

import React from 'react';
import { EnvelopeIcon } from '@heroicons/react/24/outline';

const principles = [
  {
    num: '01',
    title: 'Direct principal architect access',
    desc: 'Collaborate directly with lead software architects and AI engineers—no account managers or outsourced junior layers.',
  },
  {
    num: '02',
    title: '100% intellectual property ownership',
    desc: 'You own every GitHub repository, design token, database schema, and model checkpoint upon completion with zero royalties.',
  },
  {
    num: '03',
    title: 'Production reliability standards',
    desc: 'Every system is engineered for sub-250ms API latency, automated CI/CD testing, and OWASP security hygiene.',
  },
];

export const AboutUs: React.FC = () => {
  return (
    <section id="about" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-4 text-left">
            <div className="inline-flex items-center space-x-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              <span className="w-6 h-[1.5px] bg-[#E11D48]" aria-hidden="true" />
              <span>Operating Model</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
              Senior engineers. Zero middlemen.
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              We operate as an embedded engineering partner—communicating directly in Slack and architecture reviews with the team writing your code.
            </p>

            <div className="pt-2">
              <a
                href="mailto:inkurban.in@gmail.com"
                className="btn-luxury-secondary w-full sm:w-auto inline-flex items-center justify-center space-x-2 text-xs sm:text-sm font-medium px-5 py-3 rounded-full min-h-[44px]"
              >
                <EnvelopeIcon className="w-4 h-4 text-[#E11D48]" aria-hidden="true" />
                <span>inkurban.in@gmail.com</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 luxury-card rounded-2xl divide-y divide-slate-200/80 overflow-hidden">
            {principles.map((item) => (
              <div
                key={item.num}
                className="p-6 sm:p-7 flex items-start space-x-4 text-left"
              >
                <span className="text-xs font-semibold text-[#E11D48] pt-1 flex-shrink-0 tabular-nums">
                  {item.num}
                </span>
                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
