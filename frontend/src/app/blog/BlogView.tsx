'use client';

import React from 'react';
import Link from 'next/link';
import { SiteShell, useAgencyModals } from '@/components/agency/SiteShell';
import {
  ArrowLeftIcon,
  ArrowTopRightOnSquareIcon,
  BookOpenIcon,
  BuildingStorefrontIcon,
  CheckCircleIcon,
  ClipboardDocumentCheckIcon,
  QrCodeIcon,
  ShieldExclamationIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';

const auditStats = [
  {
    value: '214',
    label: 'Hospital Pharmacies',
    detail: 'Medical colleges & private hospitals audited across UP',
  },
  {
    value: '36 / 130',
    label: 'Drugs >10x Markup',
    detail: 'Analyzed medicines with MRPs over 10x purchase cost',
  },
  {
    value: '67.23x',
    label: 'Peak Price Gap',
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
      {/* Article Hero */}
      <header className="pt-32 sm:pt-36 pb-10 bg-white bg-grid-pattern">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center space-x-2 text-xs font-semibold text-slate-500 mb-6"
          >
            <Link href="/" className="hover:text-rose-600 transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-rose-600">Blog</span>
          </nav>

          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-xs font-bold text-rose-600 hover:text-rose-700 transition-colors mb-6"
          >
            <ArrowLeftIcon className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <span className="inline-flex items-center space-x-1.5 text-xs font-semibold text-rose-700 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 uppercase tracking-wider">
              <BookOpenIcon className="w-3.5 h-3.5" />
              <span>Regulatory &amp; Healthcare Summary</span>
            </span>
            <span className="text-xs text-slate-600 font-medium px-3 py-1 rounded-full bg-slate-100 border border-slate-200">
              Effective November 1, 2026 · Uttar Pradesh
            </span>
            <span className="text-xs text-slate-600 font-semibold px-3 py-1 rounded-full bg-white border border-slate-200">
              4 min read
            </span>
          </div>

          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Why UP Made Pharmacy Websites Mandatory:{' '}
            <span className="text-rose-600">
              Inside the 67x Drug Markup Probe &amp; the UP FSDA Rule
            </span>
          </h1>

          <p className="mt-5 text-slate-600 text-base sm:text-lg leading-relaxed">
            Following an October 2026 state-wide inspection by the Uttar Pradesh Food Safety and Drug
            Administration (UPFSDA) that uncovered extreme gaps between hospital purchase rates and
            printed MRPs, regulators introduced a sweeping digital transparency rule requiring retail
            and hospital pharmacies across Uttar Pradesh to publish verified credentials, weekly
            stock logs, and pricing disclosures online.
          </p>
        </div>
      </header>

      {/* Empirical Inspection Metrics Strip */}
      <section
        aria-label="UPFSDA Inspection Highlights"
        className="py-8 bg-slate-50 border-y border-slate-200"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {auditStats.map((stat) => (
              <div
                key={stat.label}
                className="p-5 rounded-2xl surface-card text-center space-y-1.5"
              >
                <div className="font-heading text-3xl sm:text-4xl font-black text-rose-600">
                  {stat.value}
                </div>
                <div className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  {stat.label}
                </div>
                <p className="text-[11px] text-slate-600 pt-1.5 border-t border-slate-200">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Single-Page Article Body */}
      <article className="py-14 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 bg-white">
        {/* Section 1: The Investigation */}
        <section className="space-y-5">
          <div className="flex items-center space-x-2.5">
            <ShieldExclamationIcon className="w-6 h-6 text-rose-600 flex-shrink-0" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              1. The Trigger: Up to 67x Markup on Critical-Care Medicines
            </h2>
          </div>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            In October 2026, UPFSDA inspected{' '}
            <strong className="text-slate-900">214 hospital and medical college pharmacies</strong>{' '}
            and evaluated <strong className="text-slate-900">130 medicines</strong>. The review
            found that{' '}
            <strong className="text-rose-700">
              36 drugs carried printed MRPs more than 10 times their procurement price
            </strong>
            , hitting critical-care antibiotics, liver injections, oncology drugs, and everyday
            consumables.
          </p>

          {/* Mobile Stacked Cards (Zero Horizontal Scroll) */}
          <div className="space-y-3 md:hidden">
            {priceDisparities.map((row) => (
              <div
                key={row.item}
                className="p-4 rounded-2xl surface-card space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{row.item}</h3>
                    <span className="text-[11px] text-slate-500">{row.category}</span>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 flex-shrink-0">
                    {row.gap}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200 text-xs">
                  <div className="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200">
                    <div className="text-[10px] font-semibold uppercase text-emerald-700">Purchase Price</div>
                    <div className="font-bold text-slate-900 mt-0.5">{row.procurement}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-[10px] font-semibold uppercase text-slate-500">Printed MRP</div>
                    <div className="font-bold text-slate-900 mt-0.5">{row.mrp}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Comparison Table */}
          <div className="hidden md:block overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 text-slate-600 border-b border-slate-200 text-[11px] uppercase tracking-wider">
                <tr>
                  <th className="p-4 font-bold">Medicine / Consumable</th>
                  <th className="p-4 font-bold">Category</th>
                  <th className="p-4 font-bold text-emerald-700">Purchase Price</th>
                  <th className="p-4 font-bold text-slate-900">Printed MRP</th>
                  <th className="p-4 font-bold text-rose-700">Markup Gap</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {priceDisparities.map((row) => (
                  <tr key={row.item} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-semibold text-slate-900">{row.item}</td>
                    <td className="p-4 text-slate-600">{row.category}</td>
                    <td className="p-4 text-emerald-700 font-semibold">{row.procurement}</td>
                    <td className="p-4 text-slate-800 font-semibold">{row.mrp}</td>
                    <td className="p-4 text-rose-600 font-bold">{row.gap}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
            Following these findings, UPFSDA wrote to the{' '}
            <strong className="text-slate-900">
              National Pharmaceutical Pricing Authority (NPPA)
            </strong>{' '}
            seeking a review of trade margins and MRP fixation on high-margin medicines, while
            rolling out mandatory public transparency rules across the state.
          </p>
        </section>

        {/* Section 2: The UP FSDA Rule */}
        <section className="space-y-6">
          <div className="flex items-center space-x-2.5">
            <ClipboardDocumentCheckIcon className="w-6 h-6 text-rose-600 flex-shrink-0" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              2. What the UP FSDA Pharmacy Website Rule Requires
            </h2>
          </div>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Effective <strong className="text-slate-900">November 1, 2026</strong>, all retail
            pharmacies, medical stores, and hospital-attached pharmacies in Uttar Pradesh must
            operate a publicly accessible website so patients and inspecting officials can verify
            store legitimacy, stock availability, and pricing.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl surface-card space-y-4">
              <div className="flex items-center space-x-2 text-rose-600">
                <BuildingStorefrontIcon className="w-5 h-5" />
                <h3 className="text-lg font-bold text-slate-900">Mandatory for All Pharmacies</h3>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                {coreDisclosures.map((point) => (
                  <li key={point} className="flex items-start space-x-2.5">
                    <CheckCircleIcon className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-2xl surface-card space-y-4 border-rose-200 bg-rose-50/30">
              <div className="flex items-center space-x-2 text-rose-600">
                <SparklesIcon className="w-5 h-5" />
                <h3 className="text-lg font-bold text-slate-900">
                  Extra Rules for Hospital Pharmacies
                </h3>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                {hospitalDisclosures.map((point) => (
                  <li key={point} className="flex items-start space-x-2.5">
                    <CheckCircleIcon className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Section 3: Counter QR Codes & Digital Automation */}
        <section className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-5">
          <div className="flex items-center space-x-2.5">
            <QrCodeIcon className="w-6 h-6 text-rose-600 flex-shrink-0" />
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              3. Counter QR Codes &amp; Automated Stock Compliance
            </h2>
          </div>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            To make verification effortless at the point of sale, pharmacies must prominently
            display their website link, app details, or{' '}
            <strong className="text-slate-900">scannable QR code standees</strong> right at the
            billing counter for customers, regional Drug Inspectors, and Assistant Commissioners.
          </p>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Because manually updating weekly stock counts, batch details, and PTR/PTC pricing adds
            heavy operational overhead, pharmacy owners are adopting{' '}
            <strong className="text-slate-900">
              automated billing, inventory, and web-portal software
            </strong>{' '}
            (such as Marg ERP, Vyapar, or custom-synced web storefronts) to keep public records
            accurate and audit-ready without manual data entry.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              type="button"
              onClick={openBookingModal}
              className="w-full sm:w-auto px-5 py-3 rounded-xl brand-gradient-bg text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer min-h-[46px]"
            >
              Build a Compliant Pharmacy Portal
            </button>
            <button
              type="button"
              onClick={openAuditModal}
              className="w-full sm:w-auto px-5 py-3 rounded-xl border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 font-semibold text-xs uppercase tracking-wider transition-all cursor-pointer min-h-[46px]"
            >
              Request Technical Audit
            </button>
          </div>
        </section>

        {/* Source Footer Box */}
        <section
          aria-label="Article Source"
          className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2"
        >
          <div className="text-xs font-bold uppercase tracking-wider text-rose-600">Source</div>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed break-all">
            The Indian Express —{' '}
            <a
              href={INDIAN_EXPRESS_SOURCE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-rose-600 hover:text-rose-700 underline underline-offset-4 font-semibold"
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
