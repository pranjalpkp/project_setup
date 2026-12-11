'use client';

import React, { useState, useEffect } from 'react';
import { Bars3Icon, XMarkIcon, ArrowUpRightIcon } from '@heroicons/react/24/outline';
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
      setIsScrolled(window.scrollY > 12);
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
          ? 'bg-white/90 backdrop-blur-xl border-b border-slate-200/80 py-3 shadow-[0_4px_24px_-8px_rgba(15,23,42,0.06)] text-slate-900'
          : 'bg-white/80 backdrop-blur-md border-b border-slate-200/50 py-3.5 text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="Ink Urban Home"
            className="flex items-center flex-shrink-0 z-10"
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
            className="hidden lg:flex items-center space-x-8 text-[13px] font-medium text-slate-600"
          >
            <Link
              href="/#services"
              onClick={(e) => handleNavClick(e, '/#services')}
              className="hover:text-slate-900 transition-colors py-1"
            >
              Capabilities
            </Link>
            <Link
              href="/#craftsmanship"
              onClick={(e) => handleNavClick(e, '/#craftsmanship')}
              className="hover:text-slate-900 transition-colors py-1"
            >
              Architecture
            </Link>
            <Link
              href="/#industries"
              onClick={(e) => handleNavClick(e, '/#industries')}
              className="hover:text-slate-900 transition-colors py-1"
            >
              Industries
            </Link>
            <Link
              href="/#process"
              onClick={(e) => handleNavClick(e, '/#process')}
              className="hover:text-slate-900 transition-colors py-1"
            >
              Process
            </Link>
            <Link href="/case-studies" className="hover:text-slate-900 transition-colors py-1">
              Case Studies
            </Link>
            <Link
              href="/#faq"
              onClick={(e) => handleNavClick(e, '/#faq')}
              className="hover:text-slate-900 transition-colors py-1"
            >
              FAQ
            </Link>
          </nav>

          {/* Desktop Tactile Luxury CTAs */}
          <div className="hidden lg:flex items-center space-x-3">
            <button
              type="button"
              onClick={onOpenAuditModal}
              className="btn-luxury-secondary text-[13px] font-medium px-4 py-2 rounded-full cursor-pointer min-h-[40px] flex items-center"
            >
              System review
            </button>

            <button
              type="button"
              onClick={onOpenBookingModal}
              className="btn-luxury-primary inline-flex items-center space-x-1.5 text-[13px] font-medium px-5 py-2 rounded-full cursor-pointer min-h-[40px]"
            >
              <span>Start a project</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
            </button>
          </div>

          {/* Mobile & Tablet Action Controls */}
          <div className="flex items-center space-x-2 lg:hidden z-10">
            <button
              type="button"
              onClick={onOpenBookingModal}
              className="btn-luxury-primary text-xs font-medium px-4 py-2 rounded-full cursor-pointer min-h-[38px] flex items-center whitespace-nowrap"
            >
              Start a project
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
              className="btn-luxury-secondary p-2 rounded-full cursor-pointer min-h-[38px] min-w-[38px] flex items-center justify-center text-slate-900"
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
            className="fixed inset-0 top-0 bg-slate-900/30 backdrop-blur-xs z-40 lg:hidden animate-fadeIn"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          <div
            id="mobile-navigation-drawer"
            className="absolute top-full left-0 right-0 w-full bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-4 shadow-xl z-50 text-slate-900 max-h-[calc(100vh-64px)] overflow-y-auto animate-slideDown"
          >
            <nav
              aria-label="Mobile Navigation"
              className="divide-y divide-slate-100 text-sm font-medium text-slate-800"
            >
              <Link
                href="/#services"
                onClick={(e) => handleNavClick(e, '/#services')}
                className="py-3.5 flex items-center justify-between hover:text-slate-950"
              >
                <span>Capabilities</span>
                <span className="text-xs font-medium text-slate-400 tabular-nums">01</span>
              </Link>
              <Link
                href="/#craftsmanship"
                onClick={(e) => handleNavClick(e, '/#craftsmanship')}
                className="py-3.5 flex items-center justify-between hover:text-slate-950"
              >
                <span>Architecture</span>
                <span className="text-xs font-medium text-slate-400 tabular-nums">02</span>
              </Link>
              <Link
                href="/#industries"
                onClick={(e) => handleNavClick(e, '/#industries')}
                className="py-3.5 flex items-center justify-between hover:text-slate-950"
              >
                <span>Industries</span>
                <span className="text-xs font-medium text-slate-400 tabular-nums">03</span>
              </Link>
              <Link
                href="/#process"
                onClick={(e) => handleNavClick(e, '/#process')}
                className="py-3.5 flex items-center justify-between hover:text-slate-950"
              >
                <span>Process</span>
                <span className="text-xs font-medium text-slate-400 tabular-nums">04</span>
              </Link>
              <Link
                href="/case-studies"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3.5 flex items-center justify-between hover:text-slate-950"
              >
                <span>Case Studies</span>
                <span className="text-xs font-medium text-slate-400 tabular-nums">05</span>
              </Link>
              <Link
                href="/#faq"
                onClick={(e) => handleNavClick(e, '/#faq')}
                className="py-3.5 flex items-center justify-between hover:text-slate-950"
              >
                <span>FAQ</span>
                <span className="text-xs font-medium text-slate-400 tabular-nums">06</span>
              </Link>
            </nav>

            <div className="pt-3 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuditModal();
                }}
                className="btn-luxury-secondary w-full text-center py-3 rounded-full font-medium text-sm cursor-pointer min-h-[46px]"
              >
                System review
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBookingModal();
                }}
                className="btn-luxury-primary w-full text-center py-3 rounded-full font-medium text-sm cursor-pointer min-h-[46px]"
              >
                Start a project
              </button>
            </div>
          </div>
        </>
      )}
    </header>
  );
};
