'use client';

import React from 'react';
import { SiteShell } from '@/components/agency/SiteShell';
import { Hero } from '@/components/agency/Hero';
import { AuditTeardown } from '@/components/agency/AuditTeardown';
import { Services } from '@/components/agency/Services';
import { Industries } from '@/components/agency/Industries';
import { Process } from '@/components/agency/Process';
import { CaseStudies } from '@/components/agency/CaseStudies';
import { FreeAuditOffer } from '@/components/agency/FreeAuditOffer';
import { AboutUs } from '@/components/agency/AboutUs';
import { FAQ } from '@/components/agency/FAQ';

export default function HomePage() {
  return (
    <SiteShell>
      <Hero />
      <AuditTeardown />
      <Services />
      <Industries />
      <Process />
      <CaseStudies />
      <FreeAuditOffer />
      <AboutUs />
      <FAQ />
    </SiteShell>
  );
}
