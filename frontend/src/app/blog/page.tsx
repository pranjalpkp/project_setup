import type { Metadata } from 'next';
import { BlogView } from './BlogView';

export const metadata: Metadata = {
  title: 'UP FSDA Pharmacy Website Rule & 67x Drug Markup Probe | Ink Urban Blog',
  description:
    'A complete summary of the UPFSDA hospital pharmacy inspection uncovering 67x medicine markups and the mandatory UP FSDA pharmacy website, weekly stock, and QR code rules effective November 1, 2026.',
  keywords: [
    'UP FSDA pharmacy website rule',
    'UPFSDA pharmacy notification',
    'UP hospitals medicines 67 times procurement cost',
    'PTR PTC hospital pharmacy disclosure',
    'pharmacy compliance website Uttar Pradesh',
  ],
  alternates: {
    canonical: 'https://inkurban.in/blog',
  },
  openGraph: {
    title: 'Why UP Made Pharmacy Websites Mandatory: Inside the 67x Drug Markup Probe & UP FSDA Rule',
    description:
      'Summary of the UPFSDA audit of 214 hospital pharmacies, extreme MRP-to-procurement gaps, and the November 1, 2026 mandatory website and pricing transparency rules.',
    url: 'https://inkurban.in/blog',
    siteName: 'Ink Urban LLP',
    images: [
      {
        url: '/images/ink_logo.png',
        width: 1200,
        height: 630,
        alt: 'UP FSDA Pharmacy Website Rule Summary - Ink Urban Blog',
      },
    ],
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UP FSDA Pharmacy Website Rule & 67x Markup Probe | Ink Urban Blog',
    description:
      'Key findings from the UPFSDA hospital pharmacy probe and the compliance requirements for retail and hospital pharmacies in Uttar Pradesh.',
    images: ['/images/ink_logo.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function BlogPage() {
  return <BlogView />;
}
