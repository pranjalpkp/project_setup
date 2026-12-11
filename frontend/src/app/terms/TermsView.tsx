'use client';

import React from 'react';
import { DocumentTextIcon, CheckBadgeIcon } from '@heroicons/react/24/outline';
import { LegalPageShell } from '@/components/agency/LegalPageShell';

export function TermsView() {
  return (
    <LegalPageShell
      badge="Client Service Framework"
      titlePrefix="Terms of"
      titleAccent="Service"
      subtitle="Last Updated: August 17, 2026 · Official Terms of Service for Ink Urban LLP (inkurban.in)"
      icon={<DocumentTextIcon className="w-4 h-4" />}
    >
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
          <span className="text-rose-600">1.</span> <span>Engagement &amp; Scope of Services</span>
        </h2>
        <p>
          These Terms of Service govern all custom software engineering, conversion rate optimization (CRO), search engine positioning, AI &amp; machine learning automation, and technical audit services provided by <strong className="text-slate-900">Ink Urban LLP</strong> (&quot;Agency&quot;) to client enterprises (&quot;Client&quot;).
        </p>
        <p>
          By scheduling a strategy session, requesting a technical audit, or executing a project statement of work, Client agrees to be bound by these Terms.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
          <span className="text-rose-600">2.</span> <span>100% Client Code, Model &amp; Asset Ownership</span>
        </h2>
        <p>We believe in total transparency and zero vendor lock-in traps:</p>
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-slate-700 space-y-2">
          <div className="font-bold text-emerald-700 flex items-center space-x-1.5">
            <CheckBadgeIcon className="w-4 h-4" />
            <span>Full Intellectual Property Transfer</span>
          </div>
          <p>
            Upon completion of agreed project milestones and full settlement of fees, Client receives 100% full, exclusive ownership of all custom software source code, design components, trained machine learning model checkpoints, media assets, analytics configurations, and deployment credentials.
          </p>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
          <span className="text-rose-600">3.</span> <span>Performance Benchmarks &amp; Deliverables</span>
        </h2>
        <p>Ink Urban LLP commits to technical excellence across all client deployments:</p>
        <ul className="list-disc pl-6 space-y-2 text-slate-600">
          <li><strong className="text-slate-900">Sub-300ms Speed Target:</strong> Engineering custom web applications targeting sub-second page loads (Under 0.8s FCP) and 95–100 Google Lighthouse Core Web Vitals scores.</li>
          <li><strong className="text-slate-900">Clean Architecture Guarantee:</strong> 100% bespoke modular architecture built with modern standards — zero fragile, bloated third-party template plugins.</li>
          <li><strong className="text-slate-900">Structured Search &amp; AI Entity Graphs:</strong> Deploying JSON-LD structured data schemas and secure AI integration sandboxes.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
          <span className="text-rose-600">4.</span> <span>Payment Terms &amp; Project Milestones</span>
        </h2>
        <p>
          Project engagements are structured around clear milestone deliverables defined in individual Statements of Work. Deposits and milestone payments are non-refundable once technical discovery, wireframing, engineering, or AI model training phases commence.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
          <span className="text-rose-600">5.</span> <span>Governing Law &amp; Contact</span>
        </h2>
        <p>
          For legal inquiries regarding client agreements or terms, contact Ink Urban LLP executive leadership directly at{' '}
          <a href="mailto:inkurban.in@gmail.com" className="text-rose-600 hover:text-rose-700 underline font-semibold">
            inkurban.in@gmail.com
          </a>.
        </p>
      </section>
    </LegalPageShell>
  );
}
