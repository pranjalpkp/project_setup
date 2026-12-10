'use client';

import React from 'react';
import {
  MagnifyingGlassIcon,
  MapIcon,
  CodeBracketSquareIcon,
  RocketLaunchIcon,
  ArrowRightIcon,
  CheckBadgeIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';
import { SectionHeader } from '@/components/agency/SectionHeader';
import { useAgencyModals } from '@/components/agency/SiteShell';

interface ProcessProps {
  onOpenBookingModal?: () => void;
}

const sprintStages = [
  {
    num: '01',
    sprint: 'Phase 01',
    timeline: 'Week 1',
    icon: MagnifyingGlassIcon,
    title: 'Discovery & Blueprint',
    deliverable: 'Architecture Spec & Milestone Roadmap',
    tags: [
      'Technical Requirements Deep-Dive',
      'Tech Debt & Feasibility Audit',
      'Sprint Delivery Milestones',
    ],
  },
  {
    num: '02',
    sprint: 'Phase 02',
    timeline: 'Weeks 2–3',
    icon: MapIcon,
    title: 'UX Design & System Schema',
    deliverable: 'Interactive Prototypes & Database Models',
    tags: [
      'Figma Component Design Tokens',
      'PostgreSQL & API Contracts',
      'AI Pipeline & Vector Topologies',
    ],
  },
  {
    num: '03',
    sprint: 'Phase 03',
    timeline: 'Weeks 4–6',
    icon: CodeBracketSquareIcon,
    title: 'Agile Build & Testing',
    deliverable: 'Bi-Weekly Production Staging Demos',
    tags: [
      'Next.js 15 & Spring Boot Builds',
      'AI Agent & RAG Tuning',
      'Automated CI/CD Test Coverage',
    ],
  },
  {
    num: '04',
    sprint: 'Phase 04',
    timeline: 'Week 7+',
    icon: RocketLaunchIcon,
    title: 'Production Launch & Handover',
    deliverable: '100% Repository & IP Transfer',
    tags: [
      'Zero-Downtime Edge Deployment',
      'Enterprise Security Hardening',
      'Post-Launch Scaling Support',
    ],
  },
];

export const Process: React.FC<ProcessProps> = ({ onOpenBookingModal }) => {
  const { openBookingModal } = useAgencyModals();
  const handleBook = onOpenBookingModal ?? openBookingModal;

  return (
    <section id="process" className="py-16 sm:py-20 bg-white border-t border-slate-200 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          eyebrow="Client Engagement Model"
          title="Predictable Execution."
          highlight="Transparent Partnership."
          description="From initial technical blueprint to production deployment, work directly with senior architects with bi-weekly demos, clear milestones, and zero surprises."
          icon={<SparklesIcon className="w-3.5 h-3.5 text-rose-600" aria-hidden="true" />}
        />

        {/* Desktop Connector Line */}
        <div className="relative mt-10 sm:mt-12">
          <div
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-px bg-slate-200 z-0"
            aria-hidden="true"
          />

          {/* Mobile Vertical Timeline Rail / Desktop 4-Col Grid */}
          <div className="relative pl-6 border-l-2 border-slate-200 space-y-5 lg:pl-0 lg:border-l-0 lg:space-y-0 lg:grid lg:grid-cols-4 lg:gap-5">
            {sprintStages.map((stage, idx) => {
              const Icon = stage.icon;
              return (
                <div
                  key={stage.sprint}
                  className="relative p-5 sm:p-6 rounded-3xl surface-card transition-all duration-200 flex flex-col justify-between space-y-5 group z-10"
                >
                  {/* Mobile Timeline Node Dot */}
                  <span
                    className="lg:hidden absolute -left-[33px] top-7 w-4 h-4 rounded-full bg-white border-4 border-rose-600"
                    aria-hidden="true"
                  />

                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono font-bold text-rose-700 px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200 uppercase">
                        {stage.sprint}
                      </span>
                      <span className="text-[11px] font-mono text-slate-500 font-semibold">
                        {stage.timeline}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-rose-600 group-hover:bg-rose-600 group-hover:text-white group-hover:border-rose-600 transition-colors">
                        <Icon className="w-5 h-5 flex-shrink-0" />
                      </div>
                      <span className="font-heading text-2xl font-black text-slate-200 group-hover:text-rose-200 transition-colors">
                        {stage.num}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-rose-600 transition-colors">
                        {stage.title}
                      </h3>
                      <div className="text-xs font-semibold text-slate-700 mt-1 flex items-start space-x-1.5">
                        <CheckBadgeIcon className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{stage.deliverable}</span>
                      </div>
                    </div>

                    <div className="space-y-2 pt-3 border-t border-slate-200">
                      {stage.tags.map((tag) => (
                        <div key={tag} className="text-xs text-slate-600 flex items-start space-x-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-500 inline-block flex-shrink-0 mt-1.5" />
                          <span>{tag}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-1">
                    <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full bg-rose-600 rounded-full"
                        style={{ width: `${(idx + 1) * 25}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={handleBook}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-7 py-3.5 rounded-xl brand-gradient-bg text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer min-h-[48px]"
          >
            <span>Schedule Project Discovery Call</span>
            <ArrowRightIcon className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
