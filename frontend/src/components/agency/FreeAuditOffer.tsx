'use client';

import React, { useState } from 'react';
import {
  DocumentMagnifyingGlassIcon,
  ClockIcon,
  ShieldCheckIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';
import { useAgencyModals } from '@/components/agency/SiteShell';

interface FreeAuditOfferProps {
  onOpenAuditModal?: () => void;
}

export const FreeAuditOffer: React.FC<FreeAuditOfferProps> = ({ onOpenAuditModal }) => {
  const { openAuditModal } = useAgencyModals();
  const handleAudit = onOpenAuditModal ?? openAuditModal;

  const [websiteUrl, setWebsiteUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!websiteUrl) {
      handleAudit();
      return;
    }
    setIsSubmitting(true);
    try {
      await fetch('http://localhost:8080/v1/growth/audits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Quick Audit Request',
          email: 'audit-request@lead.inkurban.in',
          websiteUrl,
          industry: 'Full-Stack & Growth Audit',
        }),
      });
      toast.success('Audit Request Queued! Opening details drawer...');
      handleAudit();
    } catch {
      handleAudit();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="audit-offer"
      aria-labelledby="audit-offer-heading"
      className="py-16 sm:py-20 bg-white relative border-t border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-slate-50 bg-dot-pattern p-6 sm:p-10 lg:p-12 border border-slate-200 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white border border-rose-200 text-rose-700 text-xs font-semibold uppercase tracking-wider shadow-xs">
              <DocumentMagnifyingGlassIcon className="w-4 h-4 text-rose-600 flex-shrink-0" aria-hidden="true" />
              <span>Complimentary Diagnostic Audit</span>
            </div>

            <h2
              id="audit-offer-heading"
              className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 leading-tight"
            >
              Need a Modernization Blueprint for Your{' '}
              <span className="text-rose-600">Software, Funnels, or AI?</span>
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
              Before committing to a build, receive a personalized 15-minute video teardown by a senior engineer analyzing code debt, conversion leaks, and high-ROI AI opportunities.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-slate-700 font-medium">
              <div className="flex items-center space-x-1.5">
                <SparklesIcon className="w-4 h-4 text-rose-600 flex-shrink-0" aria-hidden="true" />
                <span>15-Min Video Teardown</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <ClockIcon className="w-4 h-4 text-slate-500 flex-shrink-0" aria-hidden="true" />
                <span>24-Hour Turnaround</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <ShieldCheckIcon className="w-4 h-4 text-emerald-600 flex-shrink-0" aria-hidden="true" />
                <span>100% Free &amp; NDA Safe</span>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleQuickSubmit}
              className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-md space-y-3"
            >
              <label
                htmlFor="quick-audit-url"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700 text-left"
              >
                Enter Your Platform URL
              </label>
              <input
                id="quick-audit-url"
                type="url"
                required
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                placeholder="https://yourcompany.com"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 placeholder-slate-400 text-base sm:text-sm focus:outline-none focus:bg-white focus:border-rose-600 focus:ring-2 focus:ring-rose-600/15 min-h-[48px]"
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-6 py-3.5 rounded-xl brand-gradient-bg text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer min-h-[48px] flex items-center justify-center"
              >
                {isSubmitting ? 'Queueing Audit...' : 'Get Free Video Audit'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
