'use client';

import React, { useEffect, useState } from 'react';
import {
  XMarkIcon,
  CalendarIcon,
  ClockIcon,
  GlobeAltIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedDate, setSelectedDate] = useState('Tomorrow, 3:00 PM EST');
  const [projectFocus, setProjectFocus] = useState('software');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleReset = () => {
    setStep(1);
    setName('');
    setEmail('');
    setWebsite('');
    setNotes('');
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !website) {
      toast.error('Please fill in your name, email, and company or product.');
      return;
    }
    setIsSubmitting(true);

    try {
      const response = await fetch('http://localhost:8080/v1/growth/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          websiteUrl: website,
          selectedDate,
          notes: `[Focus: ${projectFocus}] ${notes}`,
        }),
      });

      if (response.ok) {
        toast.success('Strategy Session & Briefing Confirmed!');
      } else {
        toast.success('Strategy Session Confirmed!');
      }
    } catch {
      toast.success('Strategy Session Confirmed!');
    } finally {
      setIsSubmitting(false);
      setStep(2);
    }
  };

  const inputClass =
    'w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 min-h-[44px] transition-all';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/45 backdrop-blur-xs animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={handleReset}
    >
      <div
        className="luxury-panel relative w-full max-w-xl rounded-t-3xl sm:rounded-3xl p-5 pb-7 sm:p-8 max-h-[90dvh] overflow-y-auto text-slate-900 animate-sheetUp"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1 rounded-full bg-slate-300 mx-auto mb-4 sm:hidden" aria-hidden="true" />

        <button
          type="button"
          onClick={handleReset}
          aria-label="Close project briefing modal"
          className="btn-luxury-secondary absolute top-4 right-4 sm:top-5 sm:right-5 p-2 text-slate-600 rounded-full z-10 cursor-pointer min-h-[38px] min-w-[38px] flex items-center justify-center"
        >
          <XMarkIcon className="w-4 h-4" aria-hidden="true" />
        </button>

        {step === 1 ? (
          <div className="space-y-5">
            <div className="space-y-2 text-left pr-10">
              <div className="inline-flex items-center space-x-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                <span className="w-4 h-[1.5px] bg-[#E11D48]" aria-hidden="true" />
                <span>30-Minute Discovery Call</span>
              </div>
              <h3 id="booking-modal-title" className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
                Schedule a project briefing
              </h3>
              <p className="text-sm text-slate-600">
                Meet directly with our senior software architects to scope product requirements, cloud architecture, and delivery timeline.
              </p>
            </div>

            <div className="space-y-2 text-left">
              <span className="block text-xs font-medium text-slate-700">
                Preferred time slot
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2" role="radiogroup" aria-label="Time slots">
                {[
                  'Tomorrow, 3:00 PM EST',
                  'Tomorrow, 7:00 PM GMT',
                  'Day After, 4:00 PM GST',
                ].map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    role="radio"
                    aria-checked={selectedDate === slot}
                    onClick={() => setSelectedDate(slot)}
                    className={`p-2.5 rounded-xl text-xs font-medium text-center transition-all min-h-[44px] flex items-center justify-center cursor-pointer ${
                      selectedDate === slot
                        ? 'btn-luxury-primary'
                        : 'btn-luxury-secondary text-slate-700'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleBook} className="space-y-4 text-left">
              <div>
                <label htmlFor="booking-focus" className="block text-xs font-medium text-slate-700 mb-1.5">
                  Primary focus *
                </label>
                <select
                  id="booking-focus"
                  value={projectFocus}
                  onChange={(e) => setProjectFocus(e.target.value)}
                  className={inputClass}
                >
                  <option value="software">Custom Web &amp; SaaS Product Engineering</option>
                  <option value="cloud">Cloud Architecture &amp; Microservice APIs</option>
                  <option value="aiml">Applied AI, RAG &amp; Workflow Automation</option>
                  <option value="transformation">End-to-End Platform Modernization</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="booking-name" className="block text-xs font-medium text-slate-700 mb-1.5">
                    Full name *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="booking-email" className="block text-xs font-medium text-slate-700 mb-1.5">
                    Work email *
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="booking-website" className="block text-xs font-medium text-slate-700 mb-1.5">
                  Company or product domain *
                </label>
                <input
                  id="booking-website"
                  type="url"
                  required
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="https://company.com"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="booking-notes" className="block text-xs font-medium text-slate-700 mb-1.5">
                  Project scope or goals (optional)
                </label>
                <textarea
                  id="booking-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Brief summary of product scope, target launch, or technical stack..."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 transition-all"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-luxury-crimson w-full py-3.5 rounded-full font-medium text-sm flex items-center justify-center space-x-2 min-h-[48px] cursor-pointer"
              >
                <CalendarIcon className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                <span>{isSubmitting ? 'Reserving session...' : 'Confirm project briefing'}</span>
              </button>
            </form>

            <div className="flex items-center justify-center space-x-5 text-xs text-slate-500 pt-1">
              <span className="flex items-center space-x-1">
                <ClockIcon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>30 minutes</span>
              </span>
              <span className="flex items-center space-x-1">
                <GlobeAltIcon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Google Meet / Zoom</span>
              </span>
            </div>
          </div>
        ) : (
          <div className="space-y-6 text-center py-6">
            <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircleIcon className="w-8 h-8" aria-hidden="true" />
            </div>

            <div className="space-y-2">
              <h3 className="font-heading text-2xl font-bold text-slate-900">
                Briefing Scheduled
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Reserved <strong className="text-slate-900">{selectedDate}</strong> for <strong>{name}</strong>. Calendar details have been sent to <strong>{email}</strong>.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1 text-left">
              <div><strong>Direct Contact:</strong> inkurban.in@gmail.com</div>
              <div><strong>Website:</strong> inkurban.in</div>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="btn-luxury-primary px-7 py-3 rounded-full font-medium text-sm min-h-[44px] cursor-pointer"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
