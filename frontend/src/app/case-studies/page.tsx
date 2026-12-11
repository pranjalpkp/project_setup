import type { Metadata } from 'next';
import { CaseStudiesIndexView } from './CaseStudiesIndexView';

export const metadata: Metadata = {
  title: 'Engineering Case Studies & Benchmarks | Ink Urban',
  description:
    'Explore verified engineering case studies detailing how Ink Urban architects multi-tenant SaaS platforms, headless commerce systems, and autonomous AI workflows for global teams.',
  keywords: [
    'Ink Urban case studies',
    'custom software engineering case study',
    'SaaS architecture benchmarks',
    'enterprise AI automation results',
    'headless commerce engineering',
    'distributed systems performance',
  ],
  alternates: {
    canonical: 'https://inkurban.in/case-studies',
  },
  openGraph: {
    title: 'Engineering Case Studies & Benchmarks | Ink Urban',
    description:
      'Verified engineering results: Sub-280ms API latencies, +240% revenue expansion, and 85% manual operations automated across custom software and AI systems.',
    url: 'https://inkurban.in/case-studies',
    siteName: 'Ink Urban',
    images: [
      {
        url: '/images/ink_logo.png',
        width: 1200,
        height: 630,
        alt: 'Ink Urban Case Studies & Benchmarks',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Case Studies & Benchmarks | Ink Urban',
    description:
      'Empirical benchmarks from custom SaaS engineering, cloud architecture, and applied AI systems.',
    images: ['/images/ink_logo.png'],
  },
};

export default function CaseStudiesPage() {
  return <CaseStudiesIndexView />;
}
