'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  EnvelopeIcon,
  ArrowUpIcon,
  ArrowUpRightIcon,
} from '@heroicons/react/24/outline';

interface FooterProps {
  onOpenBookingModal?: () => void;
  onOpenAuditModal?: () => void;
}

const ENGINEERING_LINKS = [
  { label: 'Custom Web & SaaS Apps', href: '/#services' },
  { label: 'Cloud Microservices & APIs', href: '/#services' },
  { label: 'Enterprise AI & RAG Systems', href: '/#services' },
  { label: 'Multi-Agent Workflows', href: '/#services' },
  { label: 'Headless Commerce & CRO', href: '/#services' },
  { label: 'Data & Predictive ML', href: '/#services' },
];

const COMPANY_LINKS = [
  { label: 'About Ink Urban', href: '/#about' },
  { label: 'System Architecture', href: '/#craftsmanship' },
  { label: 'Delivery Process', href: '/#process' },
  { label: 'Industries', href: '/#industries' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'FAQ', href: '/#faq' },
];

export const Footer: React.FC<FooterProps> = ({
  onOpenBookingModal,
  onOpenAuditModal,
}) => {
  const router = useRouter();

  const handleBooking = () => {
    if (onOpenBookingModal) {
      onOpenBookingModal();
    } else {
      router.push('/#booking');
    }
  };

  const handleAudit = () => {
    if (onOpenAuditModal) {
      onOpenAuditModal();
    } else {
      router.push('/#audit');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-50 text-slate-600 border-t border-slate-200/90 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Editorial CTA Band */}
        <div className="py-12 sm:py-16 border-b border-slate-200/90 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-2.5 text-left">
            <div className="inline-flex items-center space-x-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              <span className="w-5 h-[1.5px] bg-[#E11D48]" aria-hidden="true" />
              <span>Engage Ink Urban</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-[2rem] font-bold text-slate-900 tracking-tight leading-tight">
              Ready to architect your next software platform or AI system?
            </h2>
            <p className="text-slate-600 text-sm sm:text-[15px] max-w-xl leading-relaxed">
              Speak directly with senior engineers for a structured architecture briefing or a technical review of your existing stack.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end items-stretch sm:items-center gap-3">
            <button
              type="button"
              onClick={handleAudit}
              className="btn-luxury-secondary w-full sm:w-auto text-center px-5 py-3 rounded-full font-medium text-sm cursor-pointer min-h-[44px]"
            >
              Request system review
            </button>
            <button
              type="button"
              onClick={handleBooking}
              className="btn-luxury-crimson w-full sm:w-auto inline-flex items-center justify-center space-x-1.5 px-6 py-3 rounded-full font-medium text-sm cursor-pointer min-h-[44px]"
            >
              <span>Start a project</span>
              <ArrowUpRightIcon className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Main Footer Directory */}
        <div className="py-12 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 text-left">
          {/* Brand Anchor & Direct Channels */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              aria-label="Ink Urban Home"
              className="inline-flex items-center"
            >
              <img
                src="/images/ink_logo.png"
                alt="Ink Urban Logo"
                width="110"
                height="30"
                className="h-7 w-auto object-contain"
              />
            </Link>

            <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
              Custom software engineering, cloud architecture, and applied AI systems built for high-growth and enterprise teams worldwide.
            </p>

            <div className="space-y-2.5 text-xs sm:text-sm text-slate-700">
              <div className="flex items-center space-x-2.5">
                <EnvelopeIcon
                  className="w-4 h-4 text-[#E11D48] flex-shrink-0"
                  aria-hidden="true"
                />
                <a
                  href="mailto:inkurban.in@gmail.com"
                  className="hover:text-slate-900 font-medium transition-colors"
                >
                  inkurban.in@gmail.com
                </a>
              </div>
              <div className="flex items-center space-x-2.5">
                <svg
                  className="w-4 h-4 text-emerald-700 flex-shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.275.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824zm-3.392-10.416c-4.298 0-7.79 3.491-7.79 7.788 0 1.492.423 2.889 1.157 4.081l-1.398 5.111 5.251-1.377c1.139.67 2.457 1.055 3.866 1.055 4.299 0 7.79-3.492 7.79-7.789 0-4.297-3.491-7.788-7.79-7.788zm0 14.137c-1.231 0-2.385-.36-3.354-.98l-.24-.153-2.483.651.663-2.42-.157-.249c-.689-1.096-1.054-2.368-1.054-3.676 0-3.626 2.951-6.577 6.578-6.577 3.626 0 6.577 2.951 6.577 6.577 0 3.626-2.951 6.577-6.577 6.577z" />
                </svg>
                <a
                  href="https://wa.me/918340123740"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-slate-900 font-medium tabular-nums transition-colors"
                >
                  +91 83401 23740
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://www.linkedin.com/company/inkurban/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ink Urban LinkedIn"
                title="Ink Urban LinkedIn"
                className="btn-luxury-secondary w-9 h-9 rounded-full flex items-center justify-center text-slate-600 hover:text-slate-900"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.4 1.4 0 1 0-.01-2.8 1.4 1.4 0 0 0 .01 2.8m1.39 9.74v-8.37H5.07v8.37h2.78z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/inkurban.in"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ink Urban Instagram"
                title="Ink Urban Instagram"
                className="btn-luxury-secondary w-9 h-9 rounded-full flex items-center justify-center text-slate-600 hover:text-[#E11D48]"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="https://wa.me/918340123740"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ink Urban WhatsApp"
                title="Ink Urban WhatsApp"
                className="btn-luxury-secondary w-9 h-9 rounded-full flex items-center justify-center text-slate-600 hover:text-emerald-700"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.275.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824zm-3.392-10.416c-4.298 0-7.79 3.491-7.79 7.788 0 1.492.423 2.889 1.157 4.081l-1.398 5.111 5.251-1.377c1.139.67 2.457 1.055 3.866 1.055 4.299 0 7.79-3.492 7.79-7.789 0-4.297-3.491-7.788-7.79-7.788zm0 14.137c-1.231 0-2.385-.36-3.354-.98l-.24-.153-2.483.651.663-2.42-.157-.249c-.689-1.096-1.054-2.368-1.054-3.676 0-3.626 2.951-6.577 6.578-6.577 3.626 0 6.577 2.951 6.577 6.577 0 3.626-2.951 6.577-6.577 6.577z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Balanced Navigation Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="space-y-3.5">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                Engineering
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
                {ENGINEERING_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="hover:text-slate-900 transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3.5">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                Company
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
                {COMPANY_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="hover:text-slate-900 transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1 space-y-3.5">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                Insights &amp; Trust
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
                <li>
                  <Link
                    href="/blog"
                    className="inline-flex items-center space-x-1.5 font-medium text-slate-900 hover:text-[#E11D48] transition-colors"
                  >
                    <span>Blog &amp; Regulatory Insights</span>
                    <ArrowUpRightIcon className="w-3.5 h-3.5 text-[#E11D48]" aria-hidden="true" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="hover:text-slate-900 transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="hover:text-slate-900 transition-colors"
                  >
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link
                    href="/security"
                    className="hover:text-slate-900 transition-colors"
                  >
                    Security Overview
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Utility Strip */}
        <div className="py-6 border-t border-slate-200/90 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p className="text-center sm:text-left">
            &copy; {new Date().getFullYear()}{' '}
            <a
              href="https://inkurban.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-slate-800 hover:text-[#E11D48] underline decoration-slate-300 hover:decoration-[#E11D48] underline-offset-4 transition-colors"
            >
              INK URBAN LLP
            </a>
            . All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top of page"
            className="btn-luxury-secondary inline-flex items-center space-x-1.5 px-4 py-2 rounded-full text-xs font-medium text-slate-700 hover:text-slate-900 cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUpIcon className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};
