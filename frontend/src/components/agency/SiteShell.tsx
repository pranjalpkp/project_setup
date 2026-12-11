'use client';

import React, { createContext, useContext, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from '@/components/agency/Navbar';
import { Footer } from '@/components/agency/Footer';
import { BookingModal } from '@/components/agency/BookingModal';
import { AuditModal } from '@/components/agency/AuditModal';

interface AgencyModalContextValue {
  openBookingModal: () => void;
  openAuditModal: () => void;
}

const AgencyModalContext = createContext<AgencyModalContextValue>({
  openBookingModal: () => {},
  openAuditModal: () => {},
});

export function useAgencyModals() {
  return useContext(AgencyModalContext);
}

interface SiteShellProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Shared public-site layout shell providing unified light-theme navigation,
 * footer, booking/audit modal state, and user-respecting motion preferences.
 */
export function SiteShell({ children, className = '' }: SiteShellProps) {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isAuditOpen, setIsAuditOpen] = useState(false);

  const openBookingModal = () => setIsBookingOpen(true);
  const openAuditModal = () => setIsAuditOpen(true);

  return (
    <MotionConfig reducedMotion="user">
      <AgencyModalContext.Provider value={{ openBookingModal, openAuditModal }}>
        <div
          className={`min-h-screen bg-white text-slate-900 relative overflow-x-hidden font-sans selection:bg-slate-900 selection:text-white flex flex-col ${className}`}
        >
          <Navbar
            onOpenBookingModal={openBookingModal}
            onOpenAuditModal={openAuditModal}
          />

          <main className="flex-1">{children}</main>

          <Footer
            onOpenBookingModal={openBookingModal}
            onOpenAuditModal={openAuditModal}
          />

          <BookingModal
            isOpen={isBookingOpen}
            onClose={() => setIsBookingOpen(false)}
          />
          <AuditModal
            isOpen={isAuditOpen}
            onClose={() => setIsAuditOpen(false)}
          />
        </div>
      </AgencyModalContext.Provider>
    </MotionConfig>
  );
}
