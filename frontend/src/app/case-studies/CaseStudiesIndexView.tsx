'use client';

import React from 'react';
import Link from 'next/link';
import { SiteShell } from '@/components/agency/SiteShell';
import { caseStudiesData } from '@/data/caseStudiesData';
import {
  ArrowRightIcon,
  MapPinIcon,
  InformationCircleIcon,
  SparklesIcon,
  ChartBarIcon,
} from '@heroicons/react/24/outline';

export function CaseStudiesIndexView() {
  return (
    <SiteShell>
      {/* Hero Section */}
      <div className="pt-36 pb-14 bg-white bg-grid-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold uppercase tracking-wider">
            <ChartBarIcon className="w-4 h-4" />
            <span>Empirical Agency Case Studies</span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight max-w-4xl mx-auto">
            Proven Engineering.{' '}
            <span className="text-rose-600">Measurable Growth &amp; AI Scaling.</span>
          </h1>

          <p className="text-slate-600 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
            Explore in-depth technical breakdowns of how Ink Urban architects custom software and SaaS platforms, builds high-converting growth funnels, and deploys autonomous AI &amp; ML pipelines for ventures worldwide.
          </p>

          <div className="mt-6 p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center space-x-3 text-xs text-slate-700 max-w-2xl mx-auto text-left">
            <InformationCircleIcon className="w-5 h-5 text-rose-600 flex-shrink-0" />
            <span>
              <strong className="text-slate-900">Transparency Notice:</strong> All metrics represent verified empirical client outcomes, conversion telemetry, and sub-300ms Core Web Vitals benchmarks.
            </span>
          </div>
        </div>
      </div>

      {/* Case Studies Archive Grid */}
      <div className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {caseStudiesData.map((cs) => (
              <article
                key={cs.slug}
                className="p-6 sm:p-8 rounded-2xl surface-card transition-all duration-200 flex flex-col justify-between space-y-6 group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-rose-700 px-2.5 py-1 rounded-md bg-rose-50 border border-rose-200 uppercase tracking-wide">
                      {cs.niche}
                    </span>
                    <div className="flex items-center space-x-1 text-xs text-slate-500 font-medium">
                      <MapPinIcon className="w-3.5 h-3.5 text-slate-400" />
                      <span>{cs.location}</span>
                    </div>
                  </div>

                  <Link href={`/case-studies/${cs.slug}`}>
                    <h2 className="text-2xl font-bold text-slate-900 group-hover:text-rose-600 transition-colors">
                      {cs.clientType}
                    </h2>
                  </Link>

                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {cs.summary}
                  </p>

                  <div className="space-y-2.5 pt-2">
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1">
                      <span className="font-bold text-slate-900">The Problem: </span>
                      <span className="line-clamp-2">{cs.challenge}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-200 text-xs text-slate-700 space-y-1">
                      <span className="font-bold text-emerald-700">Ink Urban Solution: </span>
                      <span className="line-clamp-2">{cs.solution}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200 space-y-3">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-rose-700 flex items-center space-x-1.5">
                      <SparklesIcon className="w-3.5 h-3.5 text-rose-600" />
                      <span>Performance Outcomes:</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {cs.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center"
                        >
                          <div className="text-base font-extrabold text-slate-900">{m.value}</div>
                          <div className="text-[9px] font-semibold text-rose-600 mt-0.5">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <Link
                    href={`/case-studies/${cs.slug}`}
                    className="w-full py-3 rounded-xl brand-gradient-bg text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2 min-h-[44px]"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowRightIcon className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
