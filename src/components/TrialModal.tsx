import React, { useState, useEffect } from 'react';
import { X, Calendar, User, Phone, CheckCircle2, MessageSquare, ShieldCheck, Loader2 } from 'lucide-react';
import { GYM_DETAILS, PROGRAMS } from '../data/gymData';
import { MembershipPlan, PageId } from '../types';
import { trackEvent } from '../utils/analytics';

interface TrialModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPlan?: MembershipPlan | null;
  defaultProgram?: string;
  onNavigate?: (page: PageId) => void;
}

export const TrialModal: React.FC<TrialModalProps> = ({
  isOpen,
  onClose,
  selectedPlan,
  defaultProgram,
  onNavigate,
}) => {
  const defaultProgramTitle = PROGRAMS[0]?.title || 'Heavy Strength & Hypertrophy';
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedProgram, setSelectedProgram] = useState(defaultProgram || defaultProgramTitle);
  const [preferredSlot, setPreferredSlot] = useState('Morning (6:00 AM – 9:00 AM)');
  const [isAiims, setIsAiims] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [formLoadedAt, setFormLoadedAt] = useState<number>(() => Date.now());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [passCode, setPassCode] = useState('');

  useEffect(() => {
    if (isOpen) {
      setSelectedProgram(defaultProgram || defaultProgramTitle);
      setFormError('');
      setHoneypot('');
      setFormLoadedAt(Date.now());
    }
  }, [isOpen, defaultProgram, defaultProgramTitle]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    if (!cleanName || cleanPhone.replace(/\D/g, '').length < 7) {
      setFormError('Please enter your name and a valid mobile number (at least 7 digits).');
      return;
    }

    setFormError('');
    setIsSubmitting(true);
    const programLabel = selectedPlan
      ? `${selectedPlan.name} (${selectedPlan.price})`
      : selectedProgram;

    let shouldConfirm = true;
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          phone: cleanPhone,
          program: programLabel,
          preferredSlot,
          notes: isAiims ? 'AIIMS Raipur doctor/student concession inquiry' : '',
          website: honeypot,
          formLoadedAt,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (response.status >= 400 && response.status < 500) {
          setFormError(data.error || 'Please check your booking details and try again.');
          shouldConfirm = false;
          return;
        }
        throw new Error(data.error || `HTTP ${response.status}`);
      }

      const code = data?.booking?.id || `SKYFIT-${Math.floor(1000 + Math.random() * 9000)}`;
      setPassCode(code);
      trackEvent('trial_booking_submitted', { program: programLabel, aiims: isAiims });
    } catch {
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      setPassCode(`SKYFIT-${randomNum}`);
    } finally {
      setIsSubmitting(false);
      if (shouldConfirm) {
        setSubmitted(true);
      }
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setFormError('');
    setName('');
    setPhone('');
    onClose();
  };

  const getWhatsAppBookingLink = () => {
    const whatsappDigits = GYM_DETAILS.phoneRaw.replace(/\D/g, '');
    const inquiryDetail = selectedPlan ? `Plan: ${selectedPlan.name} (${selectedPlan.price})` : `Program: ${selectedProgram}`;
    const text = encodeURIComponent(
      `Hello Sky Fit Gym! I have booked a Free Trial Pass (Pass: ${passCode}).\n\nName: ${name}\nPhone: ${phone}\n${inquiryDetail}\nPreferred Time: ${preferredSlot}\nAIIMS Associated: ${isAiims ? 'Yes' : 'No'}\n\nPlease confirm my slot.`
    );
    return `https://wa.me/${whatsappDigits}?text=${text}`;
  };

  const programOptions = PROGRAMS.map((p) => p.title);
  if (selectedProgram && !programOptions.includes(selectedProgram)) {
    programOptions.unshift(selectedProgram);
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div
        id="trial-modal-container"
        className="relative max-w-lg w-full bg-[#0A0A0A] border border-white/20 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10 bg-black">
          <div>
            <div className="text-[10px] font-bold text-orange-500 uppercase tracking-[0.2em]">
              {selectedPlan ? `Enroll in ${selectedPlan.name}` : 'Complimentary Workout Pass'}
            </div>
            <h3 className="text-xl font-black text-white font-display uppercase tracking-tight mt-0.5">
              {selectedPlan ? 'Confirm Membership Inquiry' : 'Book 1-Day Free Trial Session'}
            </h3>
          </div>
          <button
            onClick={resetAndClose}
            className="p-2 text-gray-400 hover:text-white border border-transparent hover:border-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              {selectedPlan && (
                <div className="p-4 bg-black border border-orange-500/30 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-orange-400 font-bold uppercase tracking-wider block">{selectedPlan.name}</span>
                    <span className="text-gray-400 font-sans">{selectedPlan.duration} full access pass</span>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-black text-white font-display">{selectedPlan.price}</span>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-1.5">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-3 bg-black text-white text-xs border border-white/20 focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-1.5">
                  Mobile Number (WhatsApp) *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-3 bg-black text-white text-xs border border-white/20 focus:outline-none focus:border-orange-500 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-1.5">
                    Program Focus
                  </label>
                  <select
                    value={selectedProgram}
                    onChange={(e) => setSelectedProgram(e.target.value)}
                    className="w-full py-3 px-3 bg-black text-white text-xs border border-white/20 focus:outline-none focus:border-orange-500"
                  >
                    {programOptions.map((prog) => (
                      <option key={prog} value={prog}>
                        {prog}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-1.5">
                    Preferred Batch Time
                  </label>
                  <select
                    value={preferredSlot}
                    onChange={(e) => setPreferredSlot(e.target.value)}
                    className="w-full py-3 px-3 bg-black text-white text-xs border border-white/20 focus:outline-none focus:border-orange-500"
                  >
                    <option value="Morning (6:00 AM – 9:00 AM)">Morning (6:00 AM – 9:00 AM)</option>
                    <option value="Mid-Morning (9:00 AM – 12:00 PM)">Mid-Morning (9:00 AM – 12:00 PM)</option>
                    <option value="Afternoon Flex (12:00 PM – 4:00 PM)">Afternoon Flex (12:00 PM – 4:00 PM)</option>
                    <option value="Evening Prime (5:00 PM – 8:00 PM)">Evening Prime (5:00 PM – 8:00 PM)</option>
                    <option value="Night Shift (8:00 PM – 10:00 PM)">Night Shift (8:00 PM – 10:00 PM)</option>
                  </select>
                </div>
              </div>

              {/* AIIMS Doctor / Student check */}
              <label className="flex items-center gap-3 p-3.5 bg-black border border-white/10 cursor-pointer hover:border-orange-500/50 transition-colors">
                <input
                  type="checkbox"
                  checked={isAiims}
                  onChange={(e) => setIsAiims(e.target.checked)}
                  className="w-4 h-4 accent-orange-500 bg-black border-white/20"
                />
                <span className="text-xs text-gray-300 font-sans">
                  I am a student or healthcare staff at <strong className="text-orange-400">AIIMS Raipur</strong> (special concession eligible)
                </span>
              </label>

              {/* Honeypot spam trap (invisible to real users) */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="trial-website-field">Website</label>
                <input
                  id="trial-website-field"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              {/* Location & privacy reminder */}
              <div className="text-[11px] text-gray-400 flex items-start gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-orange-400 flex-shrink-0 mt-0.5" />
                <span>
                  Zero obligations. Bring sports shoes &amp; gym wear. By submitting, you agree to our{' '}
                  {onNavigate ? (
                    <>
                      <button
                        type="button"
                        onClick={() => onNavigate('privacy')}
                        className="text-orange-400 hover:underline font-semibold cursor-pointer"
                      >
                        Privacy Policy
                      </button>{' '}
                      &amp;{' '}
                      <button
                        type="button"
                        onClick={() => onNavigate('terms')}
                        className="text-orange-400 hover:underline font-semibold cursor-pointer"
                      >
                        Terms
                      </button>
                      .
                    </>
                  ) : (
                    'Privacy Policy & Terms.'
                  )}
                </span>
              </div>

              {formError && (
                <div role="alert" className="p-3 bg-red-500/10 border border-red-500/40 text-red-400 text-xs font-sans">
                  {formError}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-orange-500 hover:bg-orange-400 disabled:opacity-60 text-black font-black text-xs tracking-widest uppercase transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Reserving Your Pass...</span>
                  </>
                ) : (
                  <span>Confirm & Generate Free Pass</span>
                )}
              </button>
            </form>
          ) : (
            /* Submission Success State */
            <div className="text-center py-4 space-y-5">
              <div className="w-14 h-14 bg-orange-500 text-black flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
              </div>

              <div className="space-y-1">
                <h4 className="text-2xl font-black text-white font-display uppercase tracking-tight">
                  TRIAL WORKOUT CONFIRMED!
                </h4>
                <p className="text-xs text-gray-400 font-sans">
                  Welcome, <strong className="text-white">{name}</strong>. Your single-day complimentary workout pass has been issued.
                </p>
              </div>

              {/* Pass Ticket Box */}
              <div className="p-5 bg-black border border-dashed border-orange-500 space-y-2.5 text-left font-mono">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-400 uppercase">Pass Code:</span>
                  <span className="font-bold text-orange-500 text-base tracking-widest">{passCode}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-400 uppercase">Location:</span>
                  <span className="text-white font-sans font-medium">4th Floor, Gagan Regency, Tatibandh</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-400 uppercase">Landmark:</span>
                  <span className="text-orange-400 font-sans">Opposite AIIMS Raipur Gate No. 1</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-400 uppercase">Selected Slot:</span>
                  <span className="text-gray-200">{preferredSlot}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-2.5 pt-2">
                <a
                  href={getWhatsAppBookingLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send Pass To Gym WhatsApp</span>
                </a>
                <button
                  onClick={resetAndClose}
                  className="w-full py-2.5 border border-white/20 hover:border-white/40 text-gray-300 text-xs font-bold uppercase tracking-wider"
                >
                  Done & Close
                </button>
              </div>

            </div>
          )}
        </div>
      </div>
    </div>
  );
};
