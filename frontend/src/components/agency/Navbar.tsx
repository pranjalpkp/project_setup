'use client';

import React, { useState, useEffect } from 'react';
import { CalendarIcon, Bars3Icon, XMarkIcon, ChevronRightIcon, SparklesIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

interface NavbarProps {
  onOpenBookingModal: () => void;
  onOpenAuditModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBookingModal, onOpenAuditModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileMenuOpen(false);
    if (href.startsWith('/#')) {
      const targetId = href.replace('/#', '');
      if (window.location.pathname === '/') {
        e.preventDefault();
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  return (
    <header
      role="banner"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-xl border-b border-slate-200 py-2.5 shadow-sm text-slate-900'
          : 'bg-white/85 backdrop-blur-md border-b border-slate-200/60 py-3 sm:py-3.5 text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          {/* Official Brand Logo */}
          <Link
            href="/"
            aria-label="Ink Urban Home"
            className="flex items-center group flex-shrink-0 z-10"
            onClick={() => setMobileMenuOpen(false)}
          >
            <img
              src="/images/ink_logo.png"
              alt="Ink Urban Logo"
              width="120"
              height="32"
              className="h-7 sm:h-8 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Main Desktop Navigation"
            className="hidden lg:flex items-center space-x-7 text-xs tracking-wider uppercase font-semibold text-slate-600"
          >
            <Link
              href="/#services"
              onClick={(e) => handleNavClick(e, '/#services')}
              className="hover:text-rose-600 transition-colors py-2"
            >
              Services
            </Link>
            <Link
              href="/#industries"
              onClick={(e) => handleNavClick(e, '/#industries')}
              className="hover:text-rose-600 transition-colors py-2"
            >
              Industries
            </Link>
            <Link
              href="/#process"
              onClick={(e) => handleNavClick(e, '/#process')}
              className="hover:text-rose-600 transition-colors py-2"
            >
              Process
            </Link>
            <Link href="/case-studies" className="hover:text-rose-600 transition-colors py-2">
              Case Studies
            </Link>
            <Link
              href="/#audit-offer"
              onClick={(e) => handleNavClick(e, '/#audit-offer')}
              className="hover:text-rose-700 transition-colors text-rose-600 font-bold flex items-center gap-1.5 py-2"
            >
              <span>Free Audit</span>
              <span className="text-[9px] px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 font-bold">
                Free
              </span>
            </Link>
            <Link
              href="/#faq"
              onClick={(e) => handleNavClick(e, '/#faq')}
              className="hover:text-rose-600 transition-colors py-2"
            >
              FAQ
            </Link>
          </nav>

          {/* Desktop Action CTAs */}
          <div className="hidden lg:flex items-center space-x-3">
            <button
              type="button"
              onClick={onOpenAuditModal}
              className="text-xs font-semibold px-4 py-2.5 rounded-xl border border-slate-300 hover:border-slate-400 text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-50 transition-all duration-150 cursor-pointer min-h-[40px] flex items-center shadow-xs"
            >
              Request Free Audit
            </button>

            <button
              type="button"
              onClick={onOpenBookingModal}
              className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-xl brand-gradient-bg text-white transition-all duration-150 cursor-pointer min-h-[40px]"
            >
              <CalendarIcon className="w-4 h-4 text-white flex-shrink-0" aria-hidden="true" />
              <span>Start Your Project</span>
            </button>
          </div>

          {/* Mobile & Tablet Action Controls */}
          <div className="flex items-center space-x-2 lg:hidden z-10">
            <button
              type="button"
              onClick={onOpenAuditModal}
              className="hidden sm:inline-flex items-center text-xs font-semibold px-3.5 py-2 rounded-xl border border-slate-300 text-slate-700 bg-white hover:bg-slate-50 min-h-[40px] cursor-pointer"
            >
              Free Audit
            </button>

            <button
              type="button"
              onClick={onOpenBookingModal}
              className="text-[11px] font-bold px-3.5 py-2 rounded-xl brand-gradient-bg text-white cursor-pointer min-h-[40px] flex items-center whitespace-nowrap"
            >
              Start Project
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setMobileMenuOpen((prev) => !prev);
              }}
              className="p-2 rounded-xl border transition-colors cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center text-slate-700 bg-slate-50 border-slate-200 hover:bg-slate-100"
            >
              {mobileMenuOpen ? (
                <XMarkIcon className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Bars3Icon className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 top-0 bg-slate-900/40 backdrop-blur-xs z-40 lg:hidden animate-fadeIn"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          <div
            id="mobile-navigation-drawer"
            className="absolute top-full left-0 right-0 w-full bg-white border-b border-slate-200 px-4 pt-4 pb-6 space-y-4 shadow-xl z-50 text-slate-900 max-h-[calc(100vh-70px)] overflow-y-auto animate-slideDown"
          >
            <nav aria-label="Mobile Navigation" className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs tracking-wider uppercase font-semibold text-slate-700">
              <Link
                href="/#services"
                onClick={(e) => handleNavClick(e, '/#services')}
                className="hover:text-rose-600 py-3 px-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-rose-300 transition-all flex items-center justify-between min-h-[48px]"
              >
                <span>Services</span>
                <ChevronRightIcon className="w-4 h-4 text-slate-400" aria-hidden="true" />
              </Link>

              <Link
                href="/#industries"
                onClick={(e) => handleNavClick(e, '/#industries')}
                className="hover:text-rose-600 py-3 px-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-rose-300 transition-all flex items-center justify-between min-h-[48px]"
              >
                <span>Industries</span>
                <ChevronRightIcon className="w-4 h-4 text-slate-400" aria-hidden="true" />
              </Link>

              <Link
                href="/#process"
                onClick={(e) => handleNavClick(e, '/#process')}
                className="hover:text-rose-600 py-3 px-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-rose-300 transition-all flex items-center justify-between min-h-[48px]"
              >
                <span>Process</span>
                <ChevronRightIcon className="w-4 h-4 text-slate-400" aria-hidden="true" />
              </Link>

              <Link
                href="/case-studies"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-rose-600 py-3 px-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-rose-300 transition-all flex items-center justify-between min-h-[48px]"
              >
                <span>Case Studies</span>
                <ChevronRightIcon className="w-4 h-4 text-slate-400" aria-hidden="true" />
              </Link>

              <Link
                href="/#audit-offer"
                onClick={(e) => handleNavClick(e, '/#audit-offer')}
                className="py-3 px-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 font-bold flex items-center justify-between min-h-[48px]"
              >
                <div className="flex items-center space-x-2">
                  <SparklesIcon className="w-4 h-4 text-rose-600" aria-hidden="true" />
                  <span>Free Audit</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-white text-rose-700 border border-rose-200 font-bold">
                  Free
                </span>
              </Link>

              <Link
                href="/#faq"
                onClick={(e) => handleNavClick(e, '/#faq')}
                className="hover:text-rose-600 py-3 px-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-rose-300 transition-all flex items-center justify-between min-h-[48px]"
              >
                <span>FAQ</span>
                <ChevronRightIcon className="w-4 h-4 text-slate-400" aria-hidden="true" />
              </Link>
            </nav>

            <div className="pt-3 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuditModal();
                }}
                className="w-full text-center py-3.5 rounded-xl border border-slate-300 text-slate-800 font-bold text-xs uppercase tracking-wider bg-white hover:bg-slate-50 transition-all cursor-pointer min-h-[48px] flex items-center justify-center"
              >
                Request Free Video Audit
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBookingModal();
                }}
                className="w-full text-center py-3.5 rounded-xl brand-gradient-bg text-white font-bold text-xs uppercase tracking-wider cursor-pointer min-h-[48px] flex items-center justify-center"
              >
                Start Your Project
              </button>
            </div>
          </div>
        </>
      )}
    </header>
  );
};
