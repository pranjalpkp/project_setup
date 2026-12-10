'use client';

import React, { useState, useEffect } from 'react';
import {
  ArrowRightIcon,
  CpuChipIcon,
  ArrowTrendingUpIcon,
  DocumentMagnifyingGlassIcon,
  CheckCircleIcon,
  ServerStackIcon,
} from '@heroicons/react/24/outline';
import { useAgencyModals } from '@/components/agency/SiteShell';

interface HeroProps {
  onOpenBookingModal?: () => void;
  onOpenAuditModal?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBookingModal, onOpenAuditModal }) => {
  const modals = useAgencyModals();
  const handleBook = onOpenBookingModal ?? modals.openBookingModal;
  const handleAudit = onOpenAuditModal ?? modals.openAuditModal;

  const [activeTab, setActiveTab] = useState<'rag' | 'webdev' | 'seogrowth'>('rag');
  const [simulatedPing, setSimulatedPing] = useState(24);
  const [activeRagStep, setActiveRagStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSimulatedPing(Math.floor(Math.random() * 8) + 21);
      setActiveRagStep((prev) => (prev + 1) % 6);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const ragStages = [
    { step: '01', name: 'Data Ingestion', desc: 'Docs, DBs & APIs' },
    { step: '02', name: 'Private Indexing', desc: 'Vector embeddings' },
    { step: '03', name: 'Context Retrieval', desc: 'Hybrid search' },
    { step: '04', name: 'Fact Verification', desc: 'Source citations' },
    { step: '05', name: 'AI Reasoning', desc: 'Domain LLM rules' },
    { step: '06', name: 'Action & UI', desc: 'Web & Slack tools' },
  ];

  const proofStats = [
    { value: '100/100', label: 'Core Web Vitals' },
    { value: '<250ms', label: 'Global Edge APIs' },
    { value: '100% IP', label: 'Full Code Ownership' },
  ];

  const techBadges = [
    'Custom Web & SaaS',
    'Enterprise AI & RAG',
    'Spring Boot & Python',
    'Next.js & React 19',
    'PostgreSQL & Redis',
    'Programmatic SEO & CRO',
  ];

  return (
    <section
      aria-label="Agency Introduction"
      className="relative pt-24 sm:pt-32 pb-14 sm:pb-20 overflow-hidden bg-white bg-grid-pattern"
    >
      <div className="absolute inset-0 bg-radial-light pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Asymmetric Split Hero on Desktop, Clean Vertical Stack on Mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold shadow-xs">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-rose-600 font-bold">Digital Engineering &amp; Growth Partner</span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl xl:text-[56px] font-extrabold text-slate-900 leading-[1.08] tracking-tight">
              We Build Custom Software,{' '}
              <span className="text-rose-600">Accelerate Growth &amp; Automate with AI.</span>
            </h1>

            <p className="text-slate-600 text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
              We partner with founders and enterprise leaders to engineer high-performance web applications, deploy autonomous AI systems, and build scalable growth engines that convert.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-1">
              <button
                type="button"
                onClick={handleBook}
                className="group inline-flex items-center justify-center space-x-2 px-7 py-3.5 rounded-xl brand-gradient-bg text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer min-h-[48px] whitespace-nowrap"
              >
                <span>Start Your Project</span>
                <ArrowRightIcon className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform flex-shrink-0" />
              </button>

              <button
                type="button"
                onClick={handleAudit}
                className="inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-white border border-slate-300 hover:border-slate-400 text-slate-800 hover:bg-slate-50 font-bold text-xs tracking-wider uppercase transition-all cursor-pointer min-h-[48px] shadow-xs whitespace-nowrap"
              >
                <DocumentMagnifyingGlassIcon className="w-4 h-4 text-rose-600 flex-shrink-0" />
                <span>Free Technical Audit</span>
              </button>
            </div>

            {/* 3-Column Empirical Proof Bar */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-4 pt-4 border-t border-slate-200 max-w-lg mx-auto lg:mx-0">
              {proofStats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-2.5 sm:p-3 rounded-xl bg-slate-50/90 border border-slate-200/80 text-center lg:text-left"
                >
                  <div className="font-heading text-lg sm:text-xl font-extrabold text-slate-900">
                    {stat.value}
                  </div>
                  <div className="text-[10px] sm:text-[11px] font-medium text-slate-600 leading-tight">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Creative Architectural Stage: Interactive Solution Lab */}
          <div className="lg:col-span-6 relative">
            <div className="p-2 sm:p-3 rounded-3xl bg-slate-100/80 bg-dot-pattern border border-slate-200 shadow-lg">
              <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden text-left shadow-xs">
                {/* Console Header + Scrollable Mobile Tabs */}
                <div className="px-3.5 sm:px-4 py-3 bg-slate-50 border-b border-slate-200 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center space-x-2">
                      <div className="flex space-x-1.5" aria-hidden="true">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-400 inline-block" />
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-300 inline-block" />
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-300 inline-block" />
                      </div>
                      <span className="text-[11px] font-mono font-semibold text-slate-600">
                        Solution Lab
                      </span>
                    </div>
                    <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                      {simulatedPing}ms Edge Live
                    </span>
                  </div>

                  {/* Mobile-Friendly Horizontal Scroll Rail Tabs */}
                  <div className="flex items-center p-1 rounded-xl bg-slate-200/70 border border-slate-200 gap-1 text-[11px] font-semibold overflow-x-auto no-scrollbar">
                    <button
                      type="button"
                      onClick={() => setActiveTab('rag')}
                      className={`flex-shrink-0 flex-1 px-3 py-2 rounded-lg transition-all cursor-pointer flex items-center justify-center space-x-1.5 whitespace-nowrap ${
                        activeTab === 'rag'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <CpuChipIcon
                        className={`w-3.5 h-3.5 ${activeTab === 'rag' ? 'text-rose-600' : 'text-slate-500'}`}
                      />
                      <span>AI &amp; RAG</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTab('webdev')}
                      className={`flex-shrink-0 flex-1 px-3 py-2 rounded-lg transition-all cursor-pointer flex items-center justify-center space-x-1.5 whitespace-nowrap ${
                        activeTab === 'webdev'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <ServerStackIcon
                        className={`w-3.5 h-3.5 ${activeTab === 'webdev' ? 'text-rose-600' : 'text-slate-500'}`}
                      />
                      <span>Web &amp; Cloud</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTab('seogrowth')}
                      className={`flex-shrink-0 flex-1 px-3 py-2 rounded-lg transition-all cursor-pointer flex items-center justify-center space-x-1.5 whitespace-nowrap ${
                        activeTab === 'seogrowth'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <ArrowTrendingUpIcon
                        className={`w-3.5 h-3.5 ${activeTab === 'seogrowth' ? 'text-rose-600' : 'text-slate-500'}`}
                      />
                      <span>Growth &amp; SEO</span>
                    </button>
                  </div>
                </div>

                {/* Console Body */}
                <div className="p-3.5 sm:p-5 bg-white">
                  {activeTab === 'rag' && (
                    <div className="space-y-3.5 animate-fadeIn">
                      <div className="relative h-40 sm:h-48 rounded-xl overflow-hidden border border-slate-200">
                        <img
                          src="/images/rag_chatbot_architecture.jpg"
                          alt="Enterprise RAG AI Chatbot Architecture and Intelligent Automation"
                          className="w-full h-full object-cover object-center"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                        <div className="absolute top-2.5 left-2.5 right-2.5 flex flex-wrap items-center justify-between gap-1.5">
                          <span className="px-2 py-0.5 rounded-md bg-white/95 border border-slate-200 text-[10px] font-mono text-slate-800 font-semibold">
                            Private RAG Assistant
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-white/95 border border-emerald-200 text-[10px] font-mono text-emerald-700 font-bold">
                            Grounded Citations
                          </span>
                        </div>
                        <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                          <span className="text-[11px] sm:text-xs font-semibold text-white leading-snug">
                            Role-based enterprise document intelligence
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {ragStages.map((stage, idx) => {
                          const isActive = activeRagStep === idx;
                          return (
                            <div
                              key={stage.step}
                              className={`p-2.5 rounded-xl border transition-all ${
                                isActive
                                  ? 'bg-rose-50 border-rose-300 shadow-xs'
                                  : 'bg-slate-50 border-slate-200'
                              }`}
                            >
                              <div
                                className={`text-[10px] font-mono font-bold ${
                                  isActive ? 'text-rose-600' : 'text-slate-500'
                                }`}
                              >
                                {stage.step} · {stage.name}
                              </div>
                              <div className="text-[11px] text-slate-600 mt-0.5">{stage.desc}</div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 font-mono text-[11px] text-slate-700 flex items-center justify-between gap-2">
                        <span className="truncate">
                          <strong className="text-rose-600">&gt;</strong> Parse &rarr; Index &rarr; Grounded Reply
                        </span>
                        <span className="text-emerald-700 font-bold flex-shrink-0">85% Ops Saved</span>
                      </div>
                    </div>
                  )}

                  {activeTab === 'webdev' && (
                    <div className="space-y-3.5 animate-fadeIn">
                      <div className="relative h-40 sm:h-48 rounded-xl overflow-hidden border border-slate-200">
                        <img
                          src="/images/hero_ai_cloud.jpg"
                          alt="Ink Urban Custom Cloud Architecture and Microservices"
                          className="w-full h-full object-cover object-center"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                        <div className="absolute top-2.5 left-2.5 right-2.5 flex flex-wrap items-center justify-between gap-1.5">
                          <span className="px-2 py-0.5 rounded-md bg-white/95 border border-slate-200 text-[10px] font-mono text-slate-800 font-semibold">
                            Next.js 15 &amp; Spring Boot
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-white/95 border border-emerald-200 text-[10px] font-mono text-emerald-700 font-bold">
                            100/100 Web Vitals
                          </span>
                        </div>
                        <div className="absolute bottom-2.5 left-2.5 right-2.5">
                          <span className="text-[11px] sm:text-xs font-semibold text-white leading-snug">
                            Sub-second response times with zero template bloat
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                          <span className="text-[10px] font-mono text-slate-500 uppercase">Frontend</span>
                          <div className="text-xs font-bold text-slate-900">Next.js &amp; React 19</div>
                          <div className="text-[11px] text-emerald-700 font-mono">0.2s Page Load</div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-rose-50/70 border border-rose-200">
                          <span className="text-[10px] font-mono text-rose-700 uppercase">Edge CDN</span>
                          <div className="text-xs font-bold text-slate-900">Cloudflare Anycast</div>
                          <div className="text-[11px] text-slate-700 font-mono">{simulatedPing}ms Global Ping</div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                          <span className="text-[10px] font-mono text-slate-500 uppercase">APIs</span>
                          <div className="text-xs font-bold text-slate-900">Spring Boot &amp; Python</div>
                          <div className="text-[11px] text-emerald-700 font-mono">Sub-300ms P99</div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                          <span className="text-[10px] font-mono text-slate-500 uppercase">Data Tier</span>
                          <div className="text-xs font-bold text-slate-900">PostgreSQL &amp; Redis</div>
                          <div className="text-[11px] text-emerald-700 font-mono">99.99% Uptime</div>
                        </div>
                      </div>

                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2 text-[11px]">
                        <span className="flex items-center space-x-1.5 text-slate-700 font-medium">
                          <CheckCircleIcon className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                          <span>100% Repository Transfer</span>
                        </span>
                        <span className="font-mono text-rose-700 font-semibold">Zero Lock-In</span>
                      </div>
                    </div>
                  )}

                  {activeTab === 'seogrowth' && (
                    <div className="space-y-3.5 animate-fadeIn">
                      <div className="relative h-40 sm:h-48 rounded-xl overflow-hidden border border-slate-200">
                        <img
                          src="/images/cro_growth_engine.jpg"
                          alt="Ink Urban Growth Marketing and Conversion Funnel Engineering"
                          className="w-full h-full object-cover object-center"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                        <div className="absolute top-2.5 left-2.5 right-2.5 flex flex-wrap items-center justify-between gap-1.5">
                          <span className="px-2 py-0.5 rounded-md bg-white/95 border border-slate-200 text-[10px] font-mono text-slate-800 font-semibold">
                            Acquisition &amp; CRO Funnels
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-white/95 border border-emerald-200 text-[10px] font-mono text-emerald-700 font-bold">
                            4.2x ROI
                          </span>
                        </div>
                        <div className="absolute bottom-2.5 left-2.5 right-2.5">
                          <span className="text-[11px] sm:text-xs font-semibold text-white leading-snug">
                            Programmatic SEO &amp; conversion-first UX architecture
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        <div className="p-2.5 rounded-xl bg-rose-50/70 border border-rose-200 text-center">
                          <div className="text-lg sm:text-xl font-extrabold font-heading text-rose-600">+340%</div>
                          <div className="text-[10px] sm:text-[11px] font-bold text-slate-900">Conv. Lift</div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                          <div className="text-lg sm:text-xl font-extrabold font-heading text-slate-900">#1 Rank</div>
                          <div className="text-[10px] sm:text-[11px] font-bold text-slate-900">SEO Graph</div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                          <div className="text-lg sm:text-xl font-extrabold font-heading text-slate-900">4.2x</div>
                          <div className="text-[10px] sm:text-[11px] font-bold text-slate-900">Pipeline ROI</div>
                        </div>
                      </div>

                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2 text-[11px]">
                        <span className="text-slate-600 truncate">Benchmark your funnel &amp; speed</span>
                        <button
                          type="button"
                          onClick={handleAudit}
                          className="text-rose-600 hover:text-rose-700 font-bold underline cursor-pointer flex-shrink-0"
                        >
                          Free Teardown &rarr;
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Stack Strip */}
        <div className="mt-10 sm:mt-12 pt-6 border-t border-slate-200/80 flex items-center gap-2 overflow-x-auto no-scrollbar sm:flex-wrap sm:justify-center">
          {techBadges.map((tech) => (
            <span
              key={tech}
              className="flex-shrink-0 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs font-medium text-slate-600 whitespace-nowrap"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
