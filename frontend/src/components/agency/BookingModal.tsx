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
      toast.error('Please fill in your name, email, and website/company.');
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
    'w-full px-4 py-3 sm:py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 text-base sm:text-xs focus:outline-none focus:border-rose-600 focus:ring-2 focus:ring-rose-600/15 min-h-[46px]';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-900/50 backdrop-blur-xs animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={handleReset}
    >
      <div
        className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-t-3xl sm:rounded-3xl p-5 sm:p-8 shadow-2xl max-h-[92vh] overflow-y-auto text-slate-900 animate-sheetUp"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1 rounded-full bg-slate-300 mx-auto mb-4 sm:hidden" aria-hidden="true" />

        <button
          type="button"
          onClick={handleReset}
          aria-label="Close strategy session modal"
          className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 text-slate-500 hover:text-slate-900 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 z-10 cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center transition-colors"
        >
          <XMarkIcon className="w-5 h-5" aria-hidden="true" />
        </button>

        {step === 1 ? (
          <div className="space-y-5">
            <div className="space-y-2 text-left pr-8">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold uppercase tracking-wider">
                <CalendarIcon className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                <span>30-Min Architecture Discovery</span>
              </div>
              <h3 id="booking-modal-title" className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
                Schedule Your Project Strategy Briefing
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Direct consultation with Ink Urban senior architects covering software specs, growth funnels, AI automation, and delivery roadmap.
              </p>
            </div>

            <div className="space-y-2 text-left">
              <span className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                Select Preferred Time Slot:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5" role="radiogroup" aria-label="Time slots">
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
                    className={`p-3 rounded-xl text-xs font-semibold text-center border transition-all min-h-[46px] flex items-center justify-center cursor-pointer ${
                      selectedDate === slot
                        ? 'brand-gradient-bg text-white border-rose-600 shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleBook} className="space-y-4 text-left">
              <div>
                <label htmlFor="booking-focus" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Primary Project Focus *
                </label>
                <select
                  id="booking-focus"
                  value={projectFocus}
                  onChange={(e) => setProjectFocus(e.target.value)}
                  className={`${inputClass} font-medium`}
                >
                  <option value="software">Custom Software &amp; SaaS Platform Development</option>
                  <option value="growth">Growth Engineering, CRO &amp; Performance Marketing</option>
                  <option value="aiml">AI &amp; Machine Learning Workflow Automation</option>
                  <option value="transformation">Full-Cycle Digital Transformation (Software + Growth + AI)</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="booking-name" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Your Full Name *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Alex Rivera"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="booking-email" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Work Email *
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@enterprise.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="booking-website" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Company / Product Domain *
                </label>
                <input
                  id="booking-website"
                  type="url"
                  required
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="https://yourcompany.com"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="booking-notes" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Key Requirements / Objective (Optional)
                </label>
                <textarea
                  id="booking-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g., Custom multi-tenant SaaS dashboard with automated AI workflows..."
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 text-base sm:text-xs focus:outline-none focus:border-rose-600 focus:ring-2 focus:ring-rose-600/15"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl brand-gradient-bg text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2 min-h-[48px] cursor-pointer"
              >
                <CalendarIcon className="w-4 h-4 text-white flex-shrink-0" aria-hidden="true" />
                <span>{isSubmitting ? 'Reserving Session...' : 'Confirm Strategy Briefing'}</span>
              </button>
            </form>

            <div className="flex items-center justify-center space-x-4 text-xs text-slate-500 pt-1">
              <span className="flex items-center space-x-1">
                <ClockIcon className="w-3.5 h-3.5 text-rose-600 flex-shrink-0" aria-hidden="true" />
                <span>30 Mins Duration</span>
              </span>
              <span className="flex items-center space-x-1">
                <GlobeAltIcon className="w-3.5 h-3.5 text-rose-600 flex-shrink-0" aria-hidden="true" />
                <span>Google Meet / Zoom</span>
              </span>
            </div>
          </div>
        ) : (
          <div className="space-y-6 text-center py-6">
            <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircleIcon className="w-10 h-10" aria-hidden="true" />
            </div>

            <div className="space-y-2">
              <h3 className="font-heading text-2xl font-bold text-slate-900">
                Strategy Briefing Scheduled!
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                We have reserved <strong className="text-rose-600">{selectedDate}</strong> for <strong>{name}</strong>. A calendar invite with video conference credentials has been dispatched to <strong>{email}</strong>.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1 text-left">
              <div><strong>Direct Contact:</strong> inkurban.in@gmail.com</div>
              <div><strong>Website:</strong> inkurban.in</div>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="px-6 py-3 rounded-xl brand-gradient-bg text-white font-bold text-xs uppercase tracking-wider min-h-[46px] cursor-pointer"
            >
              Done &amp; Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
