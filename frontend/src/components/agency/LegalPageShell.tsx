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
  icon?: React.ReactNode;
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
  children,
}: LegalPageShellProps) {
  return (
    <SiteShell>
      <div className="pt-28 sm:pt-36 pb-20 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-3 text-left border-b border-zinc-200 pb-8">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-xs font-medium text-zinc-600 hover:text-zinc-950 transition-colors"
          >
            <ArrowLeftIcon className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>

          <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 pt-2">
            {badge}
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl font-bold text-zinc-950 tracking-tight">
            {titlePrefix} {titleAccent}
          </h1>

          <p className="text-zinc-500 text-sm">{subtitle}</p>
        </div>

        <div className="space-y-8 text-zinc-600 text-sm leading-relaxed text-left">
          {children}
        </div>
      </div>
    </SiteShell>
  );
}
