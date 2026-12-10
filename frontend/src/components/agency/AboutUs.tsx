'use client';

import React from 'react';
import {
  ShieldCheckIcon,
  CheckCircleIcon,
  EnvelopeIcon,
  CodeBracketIcon,
} from '@heroicons/react/24/outline';

const guarantees = [
  {
    num: '01',
    icon: CheckCircleIcon,
    iconColor: 'text-emerald-600',
    title: 'Direct Senior Architect Access',
    desc: 'Collaborate directly with lead developers and growth engineers. No account managers or outsourced junior teams.',
  },
  {
    num: '02',
    icon: CheckCircleIcon,
    iconColor: 'text-emerald-600',
    title: '100% Intellectual Property Ownership',
    desc: 'You own 100% of all GitHub repositories, Figma design systems, database schemas, and AI checkpoints with zero royalties.',
  },
  {
    num: '03',
    icon: ShieldCheckIcon,
    iconColor: 'text-rose-600',
    title: 'Sub-300ms & High-ROI Performance Standards',
    desc: 'Every build is benchmarked against 100/100 Core Web Vitals, enterprise security standards, and measurable acquisition lift.',
  },
];

export const AboutUs: React.FC = () => {
  return (
    <section id="about" className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-4 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold uppercase tracking-wider">
              <CodeBracketIcon className="w-3.5 h-3.5" />
              <span>Agency Engineering Culture</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
              Direct Principal Access. <br />
              <span className="text-rose-600">Zero Account Middlemen.</span>
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              We operate as your dedicated senior engineering and growth squad. Direct Slack and Meet collaboration with principal software architects and AI researchers.
            </p>

            <div className="pt-2 flex justify-center lg:justify-start">
              <a
                href="mailto:inkurban.in@gmail.com"
                className="inline-flex items-center space-x-2 text-xs font-bold text-slate-800 hover:text-rose-600 px-4 py-3 rounded-xl bg-white border border-slate-200 hover:border-rose-300 shadow-xs transition-all min-h-[44px]"
              >
                <EnvelopeIcon className="w-4 h-4 text-rose-600" />
                <span>inkurban.in@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7 space-y-3.5">
            {guarantees.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-4 sm:p-5 rounded-2xl surface-card flex items-start space-x-3.5 text-left transition-all"
                >
                  <div className="w-9 h-9 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon className={`w-5 h-5 ${item.iconColor}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                        {item.title}
                      </h3>
                      <span className="text-[11px] font-mono font-bold text-slate-300">
                        {item.num}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
