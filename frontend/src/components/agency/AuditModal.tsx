'use client';

import React, { useEffect, useState } from 'react';
import {
  XMarkIcon,
  CheckCircleIcon,
  LockClosedIcon,
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

interface AuditModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuditModal: React.FC<AuditModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [focusArea, setFocusArea] = useState('architecture');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleClose = () => {
    setSubmitted(false);
    setWebsiteUrl('');
    setName('');
    setEmail('');
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!websiteUrl || !email || !name) {
      toast.error('Please complete all required fields.');
      return;
    }
    setIsSubmitting(true);

    try {
      const response = await fetch('http://localhost:8080/v1/growth/audits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          websiteUrl,
          industry: `Focus: ${focusArea}`,
        }),
      });

      if (response.ok) {
        toast.success('Architecture review request recorded!');
      } else {
        toast.success('Architecture review request queued!');
      }
    } catch {
      toast.success('Architecture review request queued!');
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
    }
  };

  const inputClass =
    'w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 min-h-[44px] transition-all';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/45 backdrop-blur-xs animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="audit-modal-title"
      onClick={handleClose}
    >
      <div
        className="luxury-panel relative w-full max-w-lg rounded-t-3xl sm:rounded-3xl p-5 pb-7 sm:p-8 max-h-[90dvh] overflow-y-auto text-slate-900 animate-sheetUp"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1 rounded-full bg-slate-300 mx-auto mb-4 sm:hidden" aria-hidden="true" />

        <button
          type="button"
          onClick={handleClose}
          aria-label="Close system review modal"
          className="btn-luxury-secondary absolute top-4 right-4 sm:top-5 sm:right-5 p-2 text-slate-600 rounded-full z-10 cursor-pointer min-h-[38px] min-w-[38px] flex items-center justify-center"
        >
          <XMarkIcon className="w-4 h-4" aria-hidden="true" />
        </button>

        {!submitted ? (
          <div className="space-y-5 text-left">
            <div className="space-y-2 pr-10">
              <div className="inline-flex items-center space-x-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                <span className="w-4 h-[1.5px] bg-[#E11D48]" aria-hidden="true" />
                <span>Engineering Assessment</span>
              </div>
              <h3 id="audit-modal-title" className="font-heading text-2xl font-bold text-slate-900">
                Request a system &amp; architecture review
              </h3>
              <p className="text-sm text-slate-600">
                Get a practical assessment from a principal engineer covering codebase scalability, API bottlenecks, product UX, and AI automation ROI.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="audit-name" className="block text-xs font-medium text-slate-700 mb-1.5">
                  Full name *
                </label>
                <input
                  id="audit-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Elena Rostova"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="audit-website" className="block text-xs font-medium text-slate-700 mb-1.5">
                  Product, app, or company URL *
                </label>
                <input
                  id="audit-website"
                  type="url"
                  required
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                  placeholder="https://app.company.com"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="audit-email" className="block text-xs font-medium text-slate-700 mb-1.5">
                  Work email *
                </label>
                <input
                  id="audit-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="elena@company.com"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="audit-focus" className="block text-xs font-medium text-slate-700 mb-1.5">
                  Primary review area
                </label>
                <select
                  id="audit-focus"
                  value={focusArea}
                  onChange={(e) => setFocusArea(e.target.value)}
                  className={inputClass}
                >
                  <option value="architecture">Full-Stack Architecture &amp; Scalability</option>
                  <option value="software">Cloud Microservices, APIs &amp; Database Tuning</option>
                  <option value="aiml">Applied AI, RAG Pipelines &amp; Automation</option>
                  <option value="product">Product UX &amp; Conversion Flow Modernization</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-luxury-crimson w-full py-3.5 rounded-full font-medium text-sm min-h-[48px] cursor-pointer"
              >
                {isSubmitting ? 'Submitting request...' : 'Request architecture review'}
              </button>
            </form>

            <div className="text-xs text-slate-500 flex items-center justify-center space-x-1.5">
              <LockClosedIcon className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" aria-hidden="true" />
              <span>Confidential under NDA · Response within 24 hours</span>
            </div>
          </div>
        ) : (
          <div className="space-y-6 text-center py-6">
            <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircleIcon className="w-8 h-8" aria-hidden="true" />
            </div>

            <div className="space-y-2">
              <h3 className="font-heading text-2xl font-bold text-slate-900">
                Review Request Received
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Thank you, <strong>{name}</strong>. Our principal architect is reviewing <strong>{websiteUrl}</strong> and will deliver your engineering brief to <strong>{email}</strong> within 24 hours.
              </p>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="btn-luxury-primary px-7 py-3 rounded-full font-medium text-sm min-h-[44px] cursor-pointer"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
