'use client';

import React from 'react';
import { LockClosedIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';
import { LegalPageShell } from '@/components/agency/LegalPageShell';

export function SecurityView() {
  return (
    <LegalPageShell
      badge="Enterprise Infrastructure Security"
      titlePrefix="Security"
      titleAccent="Overview"
      subtitle="Technical Architecture Security & Confidentiality Framework · Ink Urban LLP (inkurban.in)"
      icon={<LockClosedIcon className="w-4 h-4" />}
    >
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
          <span className="text-rose-600">1.</span> <span>Zero-Trust Modular Architecture</span>
        </h2>
        <p>
          Traditional CMS platforms account for over 90% of web application security breaches worldwide due to vulnerable third-party plugins, outdated PHP runtimes, and exposed database admin paths.
        </p>
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs text-slate-700 space-y-2">
          <div className="font-bold text-rose-700 flex items-center space-x-1.5">
            <ShieldCheckIcon className="w-4 h-4" />
            <span>Modern Serverless &amp; Sandboxed Security Standard</span>
          </div>
          <p>
            Ink Urban architects custom software platforms using pre-compiled serverless rendering, hardened Spring Boot microservices, and sandboxed AI inference environments. Because there is no exposed CMS admin panel or vulnerable third-party plugins, client applications are inherently immune to standard database injection and brute-force exploits.
          </p>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
          <span className="text-rose-600">2.</span> <span>Global Edge Infrastructure &amp; Encryption</span>
        </h2>
        <p>We deploy client web applications on enterprise global CDN edge networks equipped with:</p>
        <ul className="list-disc pl-6 space-y-2 text-slate-600">
          <li><strong className="text-slate-900">TLS 1.3 &amp; SSL Encryption:</strong> 256-bit automated SSL certificates enforcing end-to-end HTTPS communication worldwide.</li>
          <li><strong className="text-slate-900">DDoS &amp; Layer 7 Protection:</strong> Automated edge mitigation against Distributed Denial-of-Service attacks and malicious bot traffic.</li>
          <li><strong className="text-slate-900">Global Edge Node CDN:</strong> Sub-second global asset delivery with automated failover and 99.99% infrastructure uptime SLAs.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
          <span className="text-rose-600">3.</span> <span>Data Confidentiality &amp; Enterprise AI Sandboxing</span>
        </h2>
        <p>
          All technical audit teardowns, preliminary intake forms, and strategic client briefs are stored in encrypted environments. For AI &amp; machine learning deployments, client data is strictly segregated in dedicated VPCs and never utilized for general foundational model re-training without explicit authorization. We routinely execute Non-Disclosure Agreements (NDAs) prior to project commencement.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
          <span className="text-rose-600">4.</span> <span>Security Inquiries</span>
        </h2>
        <p>
          For security compliance questions or infrastructure disclosures, contact Ink Urban LLP technical directors at{' '}
          <a href="mailto:inkurban.in@gmail.com" className="text-rose-600 hover:text-rose-700 underline font-semibold">
            inkurban.in@gmail.com
          </a>.
        </p>
      </section>
    </LegalPageShell>
  );
}
