'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { SiteShell, useAgencyModals } from '@/components/agency/SiteShell';
import { caseStudiesData, CaseStudy } from '@/data/caseStudiesData';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline';

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

type FilterKey = 'all' | 'saas' | 'ai' | 'commerce';

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Engagements' },
  { key: 'saas', label: 'SaaS & Cloud' },
  { key: 'ai', label: 'Applied AI & ML' },
  { key: 'commerce', label: 'Headless Commerce' },
];

const AGGREGATE_STATS = [
  { value: '< 280ms', label: 'Global P95 API Response' },
  { value: '85%', label: 'Manual Workflow Reduction' },
  { value: '+240%', label: 'Commerce Revenue Lift' },
  { value: '99.99%', label: 'Production Cluster SLA' },
];

function matchesFilter(cs: CaseStudy, filter: FilterKey): boolean {
  if (filter === 'all') return true;
  if (filter === 'saas') return cs.slug === 'enterprise-saas-platform';
  if (filter === 'ai') return cs.slug === 'autonomous-ai-ml-automation';
  if (filter === 'commerce') return cs.slug === 'ecommerce-growth-cro-engine';
  return true;
}

function FeaturedCaseStudyCard({ cs, indexLabel }: { cs: CaseStudy; indexLabel: string }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: LUXURY_EASE }}
      className="luxury-card rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 group"
    >
      {/* Left: Narrative & Architecture Context */}
      <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-7 text-left">
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center space-x-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              <span className="tabular-nums text-[#E11D48] font-bold">{indexLabel}</span>
              <span className="w-4 h-[1px] bg-slate-300" aria-hidden="true" />
              <span>{cs.niche}</span>
            </div>
            <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200/80 text-[11px] font-medium text-slate-600">
              Featured Architecture · {cs.location}
            </span>
          </div>

          <div className="space-y-2.5">
            <div className="text-xs font-semibold uppercase tracking-[0.1em] text-[#E11D48]">
              {cs.clientType}
            </div>
            <Link href={`/case-studies/${cs.slug}`} className="block">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-snug group-hover:text-[#E11D48] transition-colors">
                {cs.headline}
              </h2>
            </Link>
            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              {cs.summary}
            </p>
          </div>

          {/* Challenge vs Delivered Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
              <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                Core Bottleneck
              </div>
              <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                {cs.challenge}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
              <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald-700">
                Engineered System
              </div>
              <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                {cs.solution}
              </p>
            </div>
          </div>
        </div>

        {/* Stack Tags */}
        <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-2">
          {cs.techStack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="text-xs font-medium text-slate-700 px-2.5 py-1 rounded-md bg-slate-100/90 border border-slate-200/80"
            >
              {tech}
            </span>
          ))}
          {cs.techStack.length > 6 && (
            <span className="text-xs font-medium text-slate-500 px-2 py-1 tabular-nums">
              +{cs.techStack.length - 6} more
            </span>
          )}
        </div>
      </div>

      {/* Right: Telemetry, Benchmark Deltas & CTA */}
      <div className="lg:col-span-5 bg-slate-50/90 border-t lg:border-t-0 lg:border-l border-slate-200/80 p-6 sm:p-10 flex flex-col justify-between space-y-7 text-left">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              Verified Production Outcomes
            </span>
            <CheckCircleIcon className="w-4 h-4 text-emerald-600" aria-hidden="true" />
          </div>

          {/* 3 Primary KPI Tiles */}
          <div className="grid grid-cols-3 gap-2.5">
            {cs.metrics.map((m) => (
              <div
                key={m.label}
                className="p-3 sm:p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-1"
              >
                <div className="font-heading text-lg sm:text-xl font-bold text-slate-900 tabular-nums">
                  {m.value}
                </div>
                <div className="text-[11px] font-medium text-slate-600 leading-tight">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          {/* Before -> After Mini Benchmark Rows */}
          <div className="space-y-2.5">
            <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
              Benchmark Telemetry
            </div>
            <div className="space-y-2">
              {cs.beforeAfter.slice(0, 3).map((row) => (
                <div
                  key={row.metric}
                  className="p-3 rounded-xl bg-white border border-slate-200/80 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="min-w-0">
                    <div className="font-medium text-slate-800 truncate">{row.metric}</div>
                    <div className="text-[11px] text-slate-500 tabular-nums mt-0.5">
                      {row.before} <span className="text-slate-400 mx-1">&rarr;</span>{' '}
                      <span className="font-semibold text-slate-900">{row.after}</span>
                    </div>
                  </div>
                  <span className="flex-shrink-0 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-[11px] font-semibold text-emerald-700 tabular-nums">
                    {row.impact}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Executive Quote Excerpt */}
          <blockquote className="pt-2 border-t border-slate-200/80 space-y-1.5">
            <p className="text-xs sm:text-[13px] text-slate-700 italic leading-relaxed">
              &ldquo;{cs.quote.text}&rdquo;
            </p>
            <footer className="text-[11px] text-slate-500">
              <strong className="font-semibold text-slate-900">{cs.quote.author}</strong> ·{' '}
              {cs.quote.role}
            </footer>
          </blockquote>
        </div>

        <Link
          href={`/case-studies/${cs.slug}`}
          className="btn-luxury-primary w-full py-3.5 px-6 rounded-full inline-flex items-center justify-center space-x-2 text-sm font-medium min-h-[46px]"
        >
          <span>Inspect architecture &amp; benchmarks</span>
          <ArrowRightIcon className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </motion.article>
  );
}

function ArchitecturalCaseCard({ cs, indexLabel }: { cs: CaseStudy; indexLabel: string }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.48, ease: LUXURY_EASE }}
      className="luxury-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6 group text-left"
    >
      <div className="space-y-5">
        {/* Card Header Bar */}
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center space-x-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              <span className="tabular-nums text-[#E11D48] font-bold">{indexLabel}</span>
              <span className="w-3.5 h-[1px] bg-slate-300" aria-hidden="true" />
              <span>{cs.niche}</span>
            </div>
            <div className="text-xs font-medium text-slate-500">
              {cs.clientType} · {cs.location}
            </div>
          </div>

          <Link
            href={`/case-studies/${cs.slug}`}
            aria-label={`Read ${cs.clientType} case study`}
            className="w-9 h-9 rounded-full bg-slate-50 border border-slate-200/90 flex items-center justify-center text-slate-600 group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900 transition-all flex-shrink-0"
          >
            <ArrowUpRightIcon className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Headline & Executive Summary */}
        <div className="space-y-2.5">
          <Link href={`/case-studies/${cs.slug}`} className="block">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 tracking-tight leading-snug group-hover:text-[#E11D48] transition-colors">
              {cs.headline}
            </h2>
          </Link>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
            {cs.summary}
          </p>
        </div>

        {/* Metrics Trio Strip */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 grid grid-cols-3 gap-3">
          {cs.metrics.map((m) => (
            <div key={m.label} className="space-y-0.5">
              <div className="font-heading text-lg sm:text-xl font-bold text-slate-900 tabular-nums">
                {m.value}
              </div>
              <div className="text-[11px] font-medium text-slate-700 leading-tight">
                {m.label}
              </div>
              <div className="text-[10px] text-slate-500 leading-tight hidden sm:block">
                {m.change}
              </div>
            </div>
          ))}
        </div>

        {/* Before -> After Snapshot */}
        <div className="space-y-2">
          <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
            Measured Delta
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {cs.beforeAfter.slice(0, 2).map((row) => (
              <div
                key={row.metric}
                className="p-3 rounded-xl bg-white border border-slate-200/80 space-y-1"
              >
                <div className="text-[11px] font-medium text-slate-600 truncate">
                  {row.metric}
                </div>
                <div className="flex items-center justify-between gap-2 text-xs tabular-nums">
                  <span className="text-slate-400 line-through">{row.before}</span>
                  <span className="font-semibold text-slate-900">{row.after}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {cs.techStack.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="text-[11px] font-medium text-slate-700 px-2.5 py-1 rounded-md bg-slate-100/90 border border-slate-200/80"
            >
              {tech}
            </span>
          ))}
          {cs.techStack.length > 5 && (
            <span className="text-[11px] font-medium text-slate-500 px-2 py-1 tabular-nums">
              +{cs.techStack.length - 5}
            </span>
          )}
        </div>
      </div>

      {/* Footer Row */}
      <div className="pt-5 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="text-xs text-slate-500">
          <span className="font-semibold text-slate-800">{cs.quote.author}</span> · {cs.quote.role}
        </div>

        <Link
          href={`/case-studies/${cs.slug}`}
          className="btn-luxury-secondary w-full sm:w-auto px-5 py-2.5 rounded-full inline-flex items-center justify-center space-x-2 text-xs sm:text-sm font-medium min-h-[42px]"
        >
          <span>Read case study</span>
          <ArrowRightIcon className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </motion.article>
  );
}

function CaseStudiesContent() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const { openBookingModal, openAuditModal } = useAgencyModals();

  const filteredStudies = caseStudiesData.filter((cs) => matchesFilter(cs, activeFilter));
  const showFeaturedLayout = activeFilter === 'all' && filteredStudies.length > 1;
  const featuredStudy = showFeaturedLayout ? filteredStudies[0] : null;
  const gridStudies = showFeaturedLayout ? filteredStudies.slice(1) : filteredStudies;

  return (
    <>
      {/* Editorial Hero Header & Aggregate Telemetry Strip */}
      <section className="pt-28 sm:pt-36 pb-12 sm:pb-16 bg-white border-b border-slate-200/80 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:28px_28px] opacity-35 pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative space-y-10 text-left">
          <div className="space-y-5 max-w-3xl">
            <Link
              href="/"
              className="inline-flex items-center space-x-2 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              <ArrowLeftIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>

            <div className="block">
              <div className="inline-flex items-center space-x-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                <span className="w-5 h-[1.5px] bg-[#E11D48]" aria-hidden="true" />
                <span>Engineering Case Studies &amp; Benchmarks</span>
              </div>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-slate-900 tracking-tight leading-[1.08]">
              Production systems.{' '}
              <span className="text-[#E11D48]">Measured outcomes.</span>
            </h1>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl">
              Technical breakdowns across multi-tenant SaaS platforms, distributed cloud APIs, headless commerce storefronts, and enterprise multi-agent AI pipelines.
            </p>
          </div>

          {/* 4-Column Aggregate Telemetry Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {AGGREGATE_STATS.map((stat) => (
              <div
                key={stat.label}
                className="p-4 sm:p-5 rounded-2xl bg-slate-50/90 border border-slate-200/80 space-y-1"
              >
                <div className="font-heading text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
                  {stat.value}
                </div>
                <div className="text-xs font-medium text-slate-600">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Discipline Filter Rail */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <div
              role="tablist"
              aria-label="Filter case studies by engineering discipline"
              className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 -mx-1 px-1"
            >
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter.key;
                return (
                  <button
                    key={filter.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter.key)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all cursor-pointer min-h-[40px] ${
                      isActive
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200/70'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>

            <div className="text-xs font-medium text-slate-500 tabular-nums">
              Showing {filteredStudies.length} of {caseStudiesData.length} verified builds
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Showcase Grid */}
      <section className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {featuredStudy && (
            <FeaturedCaseStudyCard cs={featuredStudy} indexLabel="01" />
          )}

          <div
            className={`grid grid-cols-1 ${
              gridStudies.length > 1 ? 'lg:grid-cols-2' : 'lg:grid-cols-1 max-w-4xl'
            } gap-6 sm:gap-8`}
          >
            {gridStudies.map((cs, idx) => {
              const ordinal = showFeaturedLayout ? idx + 2 : idx + 1;
              const indexLabel = ordinal.toString().padStart(2, '0');
              return (
                <ArchitecturalCaseCard
                  key={cs.slug}
                  cs={cs}
                  indexLabel={indexLabel}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom Executive Briefing CTA */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="luxury-panel rounded-3xl bg-slate-50 p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 text-left">
            <div className="space-y-2.5 max-w-2xl">
              <div className="inline-flex items-center space-x-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                <span className="w-5 h-[1.5px] bg-[#E11D48]" aria-hidden="true" />
                <span>Next Engagement</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Planning a custom build, re-architecture, or applied AI rollout?
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                Get an objective system review or book a working architecture session directly with our principal engineers.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-shrink-0">
              <button
                type="button"
                onClick={openAuditModal}
                className="btn-luxury-secondary w-full sm:w-auto px-6 py-3 rounded-full text-sm font-medium cursor-pointer min-h-[46px]"
              >
                Request system review
              </button>
              <button
                type="button"
                onClick={openBookingModal}
                className="btn-luxury-crimson w-full sm:w-auto inline-flex items-center justify-center space-x-1.5 px-6 py-3 rounded-full text-sm font-medium cursor-pointer min-h-[46px]"
              >
                <span>Schedule architecture call</span>
                <ArrowUpRightIcon className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function CaseStudiesIndexView() {
  return (
    <SiteShell>
      <CaseStudiesContent />
    </SiteShell>
  );
}
