import React, { useState } from 'react';
import { X, Calendar, User, Phone, CheckCircle2, MessageSquare, Dumbbell, ShieldCheck } from 'lucide-react';
import { GYM_DETAILS, PROGRAMS } from '../data/gymData';
import { MembershipPlan } from '../types';

interface TrialModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPlan?: MembershipPlan | null;
  defaultProgram?: string;
}

export const TrialModal: React.FC<TrialModalProps> = ({
  isOpen,
  onClose,
  selectedPlan,
  defaultProgram,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedProgram, setSelectedProgram] = useState(defaultProgram || 'Heavy Strength & Hypertrophy');
  const [preferredSlot, setPreferredSlot] = useState('Morning (6:00 AM – 9:00 AM)');
  const [isAiims, setIsAiims] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [passCode, setPassCode] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    // Generate random pass code
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const code = `SKYFIT-${randomNum}`;
    setPassCode(code);
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    onClose();
  };

  const getWhatsAppBookingLink = () => {
    const text = encodeURIComponent(
      `Hello Sky Fit Gym! I have booked a Free Trial Pass (Pass: ${passCode}).\n\nName: ${name}\nPhone: ${phone}\nProgram: ${selectedProgram}\nPreferred Time: ${preferredSlot}\nAIIMS Associated: ${isAiims ? 'Yes' : 'No'}\n\nPlease confirm my slot.`
    );
    return `https://wa.me/919244671318?text=${text}`;
  };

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
                    <option value="Heavy Strength & Hypertrophy">Strength & Bodybuilding</option>
                    <option value="CrossFit & Functional Training">CrossFit & Functional</option>
                    <option value="Zumba & Aerobic Dance">Zumba & Dance Cardio</option>
                    <option value="Cardiovascular Conditioning">Cardio & Fat Loss</option>
                    <option value="1-on-1 Personal Coaching">Personal Training Trial</option>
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

              {/* Location reminder */}
              <div className="text-[11px] text-gray-400 flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-orange-400 flex-shrink-0" />
                <span>Zero obligations. Bring sports shoes & comfortable gym wear.</span>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-orange-500 hover:bg-orange-400 text-black font-black text-xs tracking-widest uppercase transition-all shadow-lg"
              >
                Confirm & Generate Free Pass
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
