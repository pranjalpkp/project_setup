'use client';

import React from 'react';
import Link from 'next/link';
import { SiteShell, useAgencyModals } from '@/components/agency/SiteShell';
import {
  ArrowLeftIcon,
  ArrowTopRightOnSquareIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline';

const auditStats = [
  {
    value: '214',
    label: 'Hospital Pharmacies Audited',
    detail: 'Medical colleges & private hospitals across UP',
  },
  {
    value: '36 / 130',
    label: 'Drugs >10x Markup',
    detail: 'Analyzed medicines with MRPs over 10x purchase cost',
  },
  {
    value: '67.23x',
    label: 'Peak Price Disparity',
    detail: 'Polymyxin-B bought at ₹74.09 vs. ₹4,980.94 MRP',
  },
];

const priceDisparities = [
  {
    item: 'Polymyxin-B Injection (GUFIPOL 500,000 units)',
    category: 'Critical-Care Antibiotic',
    procurement: '₹74.09',
    mrp: '₹4,980.94',
    gap: '~67.23x',
  },
  {
    item: 'Terlipressin Injection',
    category: 'Liver Care Injectable',
    procurement: '₹56.00',
    mrp: '₹2,600 – ₹3,050',
    gap: 'Up to ~54x',
  },
  {
    item: 'Colistimethate Sodium',
    category: 'Severe Infection Antibiotic',
    procurement: '₹210.00',
    mrp: '₹9,702.31',
    gap: '~46.2x',
  },
  {
    item: 'Three-Way Stopcock',
    category: 'Medical Consumable',
    procurement: '₹6.40',
    mrp: '₹163.00',
    gap: '~25.5x',
  },
  {
    item: 'Bevacizumab 400 mg',
    category: 'Oncology Medication',
    procurement: '₹7,541.10',
    mrp: '₹69,995.00',
    gap: '~9.3x',
  },
];

const coreDisclosures = [
  'Valid drug licence numbers and licence holder credentials',
  'Registered pharmacist name, official registration number, and photograph',
  'Complete, verified physical address of the licensed premises',
  'Medicine stock and availability inventory updated on a weekly basis',
];

const hospitalDisclosures = [
  'Manufacturer name for each listed medicine',
  'Both brand name and generic name of medicines',
  'Price to Retailer (PTR) alongside Price to Consumer (PTC)',
  'Full adherence to existing DPCO 2013 and NPPA price caps',
];

const INDIAN_EXPRESS_SOURCE =
  'https://indianexpress.com/article/cities/lucknow/up-hospitals-medicines-priced-67-times-procurement-cost-drug-regulator-10907094/';

function BlogContent() {
  const { openBookingModal, openAuditModal } = useAgencyModals();

  return (
    <>
      {/* Editorial Article Header */}
      <header className="pt-28 sm:pt-36 pb-10 bg-white border-b border-zinc-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <Link
              href="/"
              className="inline-flex items-center space-x-2 text-xs font-medium text-zinc-600 hover:text-zinc-950 transition-colors"
            >
              <ArrowLeftIcon className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>

            <span className="text-xs font-medium text-zinc-500">4 min read</span>
          </div>

          <div className="inline-flex items-center space-x-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 pt-2">
            <span className="w-5 h-[1.5px] bg-[#E11D48]" aria-hidden="true" />
            <span>Regulatory Brief · Effective November 1, 2026 · Uttar Pradesh</span>
          </div>

          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-950 tracking-tight leading-[1.1]">
            Why UP Made Pharmacy Websites Mandatory: Inside the 67x Drug Markup Probe &amp; UP FSDA Rule
          </h1>

          <p className="text-zinc-600 text-base sm:text-lg leading-relaxed">
            Following an October 2026 state-wide inspection by the Uttar Pradesh Food Safety and Drug
            Administration (UPFSDA) that uncovered extreme gaps between hospital purchase rates and
            printed MRPs, regulators introduced a sweeping digital transparency rule requiring retail
            and hospital pharmacies across Uttar Pradesh to publish verified credentials, weekly
            stock logs, and pricing disclosures online.
          </p>
        </div>
      </header>

      {/* Hairline Metrics Strip */}
      <section aria-label="UPFSDA Inspection Highlights" className="bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200">
            {auditStats.map((stat) => (
              <div key={stat.label} className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0 space-y-1">
                <div className="font-heading text-3xl font-bold text-zinc-950 tabular-nums">
                  {stat.value}
                </div>
                <div className="text-xs font-semibold text-zinc-900">{stat.label}</div>
                <p className="text-xs text-zinc-600">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Single-Page Article Body */}
      <article className="py-14 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 bg-white">
        {/* Section 1 */}
        <section className="space-y-5">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-zinc-950 tracking-tight">
            1. The Trigger: Up to 67x Markup on Critical-Care Medicines
          </h2>

          <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
            In October 2026, UPFSDA inspected{' '}
            <strong className="text-zinc-950">214 hospital and medical college pharmacies</strong>{' '}
            and evaluated <strong className="text-zinc-950">130 medicines</strong>. The review
            found that{' '}
            <strong className="text-zinc-950">
              36 drugs carried printed MRPs more than 10 times their procurement price
            </strong>
            , hitting critical-care antibiotics, liver injections, oncology drugs, and everyday
            consumables.
          </p>

          {/* Mobile Stacked Cards */}
          <div className="space-y-3 md:hidden">
            {priceDisparities.map((row) => (
              <div
                key={row.item}
                className="p-4 rounded-xl border border-zinc-200 bg-white space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-950">{row.item}</h3>
                    <span className="text-xs text-zinc-500">{row.category}</span>
                  </div>
                  <span className="text-xs font-semibold tabular-nums text-rose-700 flex-shrink-0">
                    {row.gap}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-zinc-100 text-xs">
                  <div>
                    <div className="text-[11px] text-zinc-500">Purchase Price</div>
                    <div className="font-semibold tabular-nums text-emerald-700 mt-0.5">
                      {row.procurement}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-zinc-500">Printed MRP</div>
                    <div className="font-semibold tabular-nums text-zinc-950 mt-0.5">{row.mrp}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto rounded-xl border border-zinc-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-50 text-zinc-500 border-b border-zinc-200 text-xs">
                <tr>
                  <th className="p-4 font-medium">Medicine / Consumable</th>
                  <th className="p-4 font-medium">Category</th>
                  <th className="p-4 font-medium">Purchase Price</th>
                  <th className="p-4 font-medium">Printed MRP</th>
                  <th className="p-4 font-medium text-right">Markup Gap</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {priceDisparities.map((row) => (
                  <tr key={row.item} className="hover:bg-zinc-50/70 transition-colors">
                    <td className="p-4 font-medium text-zinc-950">{row.item}</td>
                    <td className="p-4 text-zinc-600">{row.category}</td>
                    <td className="p-4 text-xs tabular-nums text-emerald-700 font-semibold">
                      {row.procurement}
                    </td>
                    <td className="p-4 text-xs tabular-nums text-zinc-900 font-medium">{row.mrp}</td>
                    <td className="p-4 text-xs tabular-nums text-rose-700 font-semibold text-right">
                      {row.gap}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-zinc-600 text-sm leading-relaxed">
            Following these findings, UPFSDA wrote to the{' '}
            <strong className="text-zinc-950">
              National Pharmaceutical Pricing Authority (NPPA)
            </strong>{' '}
            seeking a review of trade margins and MRP fixation on high-margin medicines, while
            rolling out mandatory public transparency rules across the state.
          </p>
        </section>

        {/* Section 2 */}
        <section className="space-y-6">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-zinc-950 tracking-tight">
            2. What the UP FSDA Pharmacy Website Rule Requires
          </h2>

          <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
            Effective <strong className="text-zinc-950">November 1, 2026</strong>, all retail
            pharmacies, medical stores, and hospital-attached pharmacies in Uttar Pradesh must
            operate a publicly accessible website so patients and inspecting officials can verify
            store legitimacy, stock availability, and pricing.
          </p>

          <div className="border border-zinc-200 rounded-xl bg-white grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-zinc-200">
            <div className="p-6 space-y-4">
              <h3 className="font-heading text-lg font-bold text-zinc-950">
                Mandatory for All Pharmacies
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-700">
                {coreDisclosures.map((point) => (
                  <li key={point} className="flex items-start space-x-2.5">
                    <CheckCircleIcon className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 space-y-4 bg-zinc-50/60">
              <h3 className="font-heading text-lg font-bold text-zinc-950">
                Extra Rules for Hospital Pharmacies
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-700">
                {hospitalDisclosures.map((point) => (
                  <li key={point} className="flex items-start space-x-2.5">
                    <CheckCircleIcon className="w-4 h-4 text-zinc-900 flex-shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Section 3 */}
        <section className="p-6 sm:p-8 rounded-xl bg-zinc-50 border border-zinc-200 space-y-5">
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-zinc-950 tracking-tight">
            3. Counter QR Codes &amp; Automated Stock Compliance
          </h2>

          <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
            To make verification effortless at the point of sale, pharmacies must prominently
            display their website link, app details, or{' '}
            <strong className="text-zinc-950">scannable QR code standees</strong> right at the
            billing counter for customers, regional Drug Inspectors, and Assistant Commissioners.
          </p>

          <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
            Because manually updating weekly stock counts, batch details, and PTR/PTC pricing adds
            heavy operational overhead, pharmacy owners are adopting{' '}
            <strong className="text-zinc-950">
              automated billing, inventory, and web-portal software
            </strong>{' '}
            (such as Marg ERP, Vyapar, or custom-synced web storefronts) to keep public records
            accurate and audit-ready without manual data entry.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              type="button"
              onClick={openBookingModal}
              className="btn-luxury-crimson w-full sm:w-auto px-6 py-3 rounded-full font-medium text-sm cursor-pointer min-h-[44px]"
            >
              Build a compliant portal
            </button>
            <button
              type="button"
              onClick={openAuditModal}
              className="btn-luxury-secondary w-full sm:w-auto px-6 py-3 rounded-full font-medium text-sm cursor-pointer min-h-[44px]"
            >
              Request technical audit
            </button>
          </div>
        </section>

        {/* Source Footer Box */}
        <section
          aria-label="Article Source"
          className="p-5 sm:p-6 rounded-xl bg-white border border-zinc-200 space-y-1.5"
        >
          <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">Source</div>
          <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed break-all">
            The Indian Express —{' '}
            <a
              href={INDIAN_EXPRESS_SOURCE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-zinc-950 hover:text-rose-600 underline underline-offset-4 font-medium"
            >
              <span>{INDIAN_EXPRESS_SOURCE}</span>
              <ArrowTopRightOnSquareIcon className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
            </a>
          </p>
        </section>
      </article>
    </>
  );
}

export function BlogView() {
  return (
    <SiteShell>
      <BlogContent />
    </SiteShell>
  );
}
