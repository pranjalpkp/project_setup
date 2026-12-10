'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import { SiteShell } from '@/components/agency/SiteShell';

interface LegalPageShellProps {
  badge: string;
  titlePrefix: string;
  titleAccent: string;
  subtitle: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}

/**
 * Shared layout shell for Privacy, Terms, and Security documentation pages.
 */
export function LegalPageShell({
  badge,
  titlePrefix,
  titleAccent,
  subtitle,
  icon,
  children,
}: LegalPageShellProps) {
  return (
    <SiteShell>
      <div className="pt-32 sm:pt-36 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-4 text-left border-b border-slate-200 pb-8">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-xs font-semibold text-rose-600 hover:text-rose-700 transition-colors min-h-[44px]"
          >
            <ArrowLeftIcon className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <div>
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold uppercase tracking-wider">
              {icon}
              <span>{badge}</span>
            </div>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            {titlePrefix} <span className="text-rose-600">{titleAccent}</span>
          </h1>

          <p className="text-slate-500 text-sm">{subtitle}</p>
        </div>

        <div className="space-y-8 text-slate-600 text-sm leading-relaxed text-left">
          {children}
        </div>
      </div>
    </SiteShell>
  );
}
