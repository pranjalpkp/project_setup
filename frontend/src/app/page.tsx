'use client';

import React from 'react';
import { SiteShell } from '@/components/agency/SiteShell';
import { Hero } from '@/components/agency/Hero';
import { Services } from '@/components/agency/Services';
import { AuditTeardown } from '@/components/agency/AuditTeardown';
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
      <Services />
      <AuditTeardown />
      <Industries />
      <Process />
      <CaseStudies />
      <FreeAuditOffer />
      <AboutUs />
      <FAQ />
    </SiteShell>
  );
}
