'use client';

import React from 'react';
import { ShieldCheckIcon } from '@heroicons/react/24/outline';
import { LegalPageShell } from '@/components/agency/LegalPageShell';

export function PrivacyView() {
  return (
    <LegalPageShell
      badge="Legal & Privacy Standards"
      titlePrefix="Privacy"
      titleAccent="Policy"
      subtitle="Last Updated: August 17, 2026 · Official Privacy Policy for Ink Urban LLP (inkurban.in)"
      icon={<ShieldCheckIcon className="w-4 h-4" />}
    >
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
          <span className="text-rose-600">1.</span> <span>Scope &amp; Commitment</span>
        </h2>
        <p>
          Ink Urban LLP (&quot;Ink Urban&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is committed to respecting and protecting the privacy of our clients, prospective clients, and website visitors across North America, Europe, the Middle East, and Asia-Pacific.
        </p>
        <p>
          This Privacy Policy details how we collect, process, store, and safeguard your personal data when you visit <strong className="text-slate-900">inkurban.in</strong>, request a technical/growth audit, schedule a strategy briefing, or engage our custom software development, growth marketing, and AI/ML engineering practice.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
          <span className="text-rose-600">2.</span> <span>Information We Collect</span>
        </h2>
        <p>We only collect data necessary to provide high-tier engineering, growth, and AI services:</p>
        <ul className="list-disc pl-6 space-y-2 text-slate-600">
          <li><strong className="text-slate-900">Contact &amp; Intake Details:</strong> Name, work email address, phone number, company/domain URL, project focus area, and preliminary technical requirements submitted via diagnostic request drawers or scheduling forms.</li>
          <li><strong className="text-slate-900">Technical Analytics:</strong> Browser type, device characteristics, operating system, IP address, referring domain, and interactions on our site to maintain optimal sub-second page performance.</li>
          <li><strong className="text-slate-900">Client Project Communications:</strong> Technical briefs, wireframes, asset links, and consultation notes exchanged during strategy briefings.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
          <span className="text-rose-600">3.</span> <span>How We Use Your Data</span>
        </h2>
        <p>Your data is processed strictly for legitimate business execution:</p>
        <ul className="list-disc pl-6 space-y-2 text-slate-600">
          <li>Delivering complimentary 15-point video technical, growth, and AI audits.</li>
          <li>Scheduling and conducting 1-on-1 executive strategy briefings via Google Meet or Zoom.</li>
          <li>Architecting bespoke software applications, high-converting growth funnels, and autonomous AI automation pipelines.</li>
          <li>Maintaining infrastructure security, preventing fraud, and guaranteeing 100/100 Core Web Vitals performance.</li>
        </ul>
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800">
          <strong>Strict Zero Reselling Guarantee:</strong> Ink Urban LLP never sells, rents, monetizes, or trades client or contact information to third-party ad brokers or data vendors.
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
          <span className="text-rose-600">4.</span> <span>Data Protection &amp; GDPR / CCPA Compliance</span>
        </h2>
        <p>
          We implement enterprise-grade security standards including TLS 1.3 SSL encryption, edge-hosted serverless data processing, and restricted access controls compliant with international frameworks including GDPR (EU/UK) and CCPA (California).
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
          <span className="text-rose-600">5.</span> <span>Your Rights &amp; Data Removal</span>
        </h2>
        <p>
          You maintain full rights to request access to, correction of, or permanent deletion of any personal data stored with Ink Urban LLP. To initiate a data request, email our Privacy Officer directly at{' '}
          <a href="mailto:inkurban.in@gmail.com" className="text-rose-600 hover:text-rose-700 underline font-semibold">
            inkurban.in@gmail.com
          </a>.
        </p>
      </section>
    </LegalPageShell>
  );
}
