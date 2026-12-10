'use client';

import React, { useState } from 'react';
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
          name: 'Quick Architecture Review Request',
          email: 'audit-request@lead.inkurban.in',
          websiteUrl,
          industry: 'System & Architecture Review',
        }),
      });
      toast.success('Review Request Queued! Opening details drawer...');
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
      className="py-16 sm:py-24 bg-white border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="luxury-panel rounded-3xl bg-slate-50/70 p-5 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 items-center">
          <div className="lg:col-span-7 space-y-3.5 text-left">
            <div className="inline-flex items-center space-x-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              <span className="w-5 h-[1.5px] bg-[#E11D48]" aria-hidden="true" />
              <span>Architecture &amp; Scoping Review</span>
            </div>
            <h2
              id="audit-offer-heading"
              className="font-heading text-2xl sm:text-4xl font-bold text-slate-900 leading-tight"
            >
              Planning a new software build or modernizing legacy code?
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl">
              Share your current product or company URL for a 15-minute engineering assessment covering system scalability, API bottlenecks, and applied AI opportunities.
            </p>
            <div className="pt-1 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-500">
              <span>Principal architect review</span>
              <span>24-hour turnaround</span>
              <span>Confidential under NDA</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <form
              onSubmit={handleQuickSubmit}
              className="luxury-card p-5 sm:p-6 rounded-2xl space-y-3"
            >
              <label
                htmlFor="quick-audit-url"
                className="block text-xs font-medium text-slate-700 text-left"
              >
                Your product or company URL
              </label>
              <input
                id="quick-audit-url"
                type="url"
                required
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                placeholder="https://app.yourcompany.com"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 min-h-[46px] transition-all"
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-luxury-crimson w-full px-6 py-3 rounded-full font-medium text-sm cursor-pointer min-h-[46px]"
              >
                {isSubmitting ? 'Submitting...' : 'Request architecture review'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
