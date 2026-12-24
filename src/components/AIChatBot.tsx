import React, { useState, useRef, useEffect } from 'react';
import {
  Bot,
  Sparkles,
  Send,
  X,
  RotateCcw,
  Calendar,
  Phone,
  CheckCircle2,
  Dumbbell,
  ArrowRight,
  User,
  Loader2,
  ChevronDown,
} from 'lucide-react';
import { ChatMessage, PageId } from '../types';
import { GYM_DETAILS } from '../data/gymData';
import { trackEvent } from '../utils/analytics';

interface AIChatBotProps {
  onOpenBookingModal: () => void;
  onNavigate?: (page: PageId) => void;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'welcome-1',
    role: 'model',
    text: "Welcome to Sky Fit Gym Raipur! I am your AI Fitness Coach & Desk Assistant. Located on the 4th Floor of Gagan Regency, right opposite AIIMS Raipur Gate No. 1.\n\nI can help you with:\n• Membership plans and doctor/student discounts\n• Gym timings & peak hours (Mon-Sat 6am-10pm, Sun 5:30am-12pm)\n• Custom workout splits & diet guidance\n• Instant 1-Day Free Trial Pass reservations\n\nHow can I help you reach your goals today?",
    timestamp: 'Just now',
  },
];

const SUGGESTED_QUESTIONS = [
  'What are your membership fees?',
  'Book a 1-day free trial pass',
  'Batch timings for AIIMS doctors?',
  'What strength equipment do you have?',
  'Create a 3-day muscle building split',
];

export const AIChatBot: React.FC<AIChatBotProps> = ({ onOpenBookingModal, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedModel, setSelectedModel] = useState<'gemini-3.8-flash' | 'gemini-3.1-flash-lite'>('gemini-3.8-flash');
  const [showInlineBooking, setShowInlineBooking] = useState(false);
  const [bookingName, setBookingName] = useState('');
  const [bookingPhone, setBookingPhone] = useState('');
  const [bookingSlot, setBookingSlot] = useState('Morning (6:00 AM - 9:00 AM)');
  const [bookingHoneypot, setBookingHoneypot] = useState('');
  const [bookingFormLoadedAt, setBookingFormLoadedAt] = useState<number>(() => Date.now());
  const [bookingSuccess, setBookingSuccess] = useState<string | null>(null);
  const [isBookingSubmitting, setIsBookingSubmitting] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [isOpen, messages]);

  useEffect(() => {
    if (showInlineBooking) {
      setBookingFormLoadedAt(Date.now());
      setBookingHoneypot('');
    }
  }, [showInlineBooking]);

  const handleSend = async (textToSend?: string) => {
    const messageText = (textToSend || input).trim();
    if (!messageText || isLoading) return;

    trackEvent('ai_chat_message', { model: selectedModel });

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: messageText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    // If user query mentions booking or trial, offer the inline booking option
    const lower = messageText.toLowerCase();
    const isBookingIntent = lower.includes('book') || lower.includes('trial') || lower.includes('free pass');

    try {
      // Send conversation history to backend Gemini API endpoint
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({
            role: m.role,
            text: m.text,
          })),
          model: selectedModel,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP status ${response.status}`);
      }

      const data = await response.json();
      const botReply = data.reply || "I'm ready to answer any questions about Sky Fit Gym Raipur!";

      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          role: 'model',
          text: botReply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          action: isBookingIntent ? 'book_pass' : undefined,
        },
      ]);

      if (isBookingIntent) {
        setShowInlineBooking(true);
      }
    } catch (err) {
      console.error('Chat error:', err);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-fallback-${Date.now()}`,
          role: 'model',
          text: "Welcome to Sky Fit Gym Raipur! We are open Monday to Saturday from 6:00 AM to 10:00 PM and Sunday from 5:30 AM to 12:00 PM on the 4th Floor of Gagan Regency, opposite AIIMS Raipur Gate No. 1. You can call us directly at 092446 71318 or claim your 1-Day Free Trial Pass!",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          action: 'book_pass',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetChat = () => {
    setMessages(INITIAL_MESSAGES);
    setShowInlineBooking(false);
    setBookingSuccess(null);
  };

  const handleInlineBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName.trim() || bookingPhone.replace(/\D/g, '').length < 7) {
      setMessages((prev) => [
        ...prev,
        {
          id: `booking-err-${Date.now()}`,
          role: 'model',
          text: 'Please enter your full name and a valid phone number (at least 7 digits) to reserve your free trial pass.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      return;
    }

    setIsBookingSubmitting(true);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: bookingName.trim(),
          phone: bookingPhone.trim(),
          preferredSlot: bookingSlot,
          program: 'AI Chat Assistant Booking',
          website: bookingHoneypot,
          formLoadedAt: bookingFormLoadedAt,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (response.status >= 400 && response.status < 500) {
          setMessages((prev) => [
            ...prev,
            {
              id: `booking-err-${Date.now()}`,
              role: 'model',
              text: data.error || 'Please check your name and phone number and try again.',
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            },
          ]);
          return;
        }
        throw new Error(data.error || `HTTP ${response.status}`);
      }

      const bookingId = data.booking?.id || `SKY-${Math.floor(100000 + Math.random() * 900000)}`;
      setBookingSuccess(bookingId);
      trackEvent('trial_booking_submitted', { program: 'AI Chat Assistant Booking' });

      setMessages((prev) => [
        ...prev,
        {
          id: `booking-confirm-${Date.now()}`,
          role: 'model',
          text: `Booking Confirmed!\n\nPass Reference: ${bookingId}\nName: ${bookingName.trim()}\nContact: ${bookingPhone.trim()}\nTime Window: ${bookingSlot}\nLocation: 4th Floor, Gagan Regency, Opp. AIIMS Raipur Gate No. 1\n\nPlease show this confirmation at the front desk or call 092446 71318 when you arrive. See you on the training deck!`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);

      setBookingName('');
      setBookingPhone('');
    } catch (err) {
      console.error('Booking submission error:', err);
      setBookingSuccess('SKY-LOCAL-001');
    } finally {
      setIsBookingSubmitting(false);
    }
  };

  return (
    <>
      {/* Floating AI Chatbot Button (Bottom-Left on Mobile, Docked Bottom-Right on Desktop) */}
      <div
        id="ai-chatbot-trigger"
        className="fixed bottom-20 left-3 sm:bottom-[172px] sm:left-auto sm:right-8 z-40 select-none"
      >
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="group relative flex items-center gap-2 sm:gap-2.5 bg-[#0e0e0e]/95 hover:bg-black backdrop-blur-md border border-orange-500/50 hover:border-orange-500 py-2 px-2.5 sm:py-2.5 sm:px-4 rounded-full shadow-[0_10px_30px_rgba(249,115,22,0.3)] hover:shadow-[0_14px_40px_rgba(249,115,22,0.45)] transition-all duration-300 cursor-pointer"
          title="Open Sky Fit AI Fitness Coach & Desk Assistant"
        >
          {/* Animated Soft Glow Ring */}
          <span className="absolute -inset-1 rounded-full bg-orange-500/20 animate-pulse pointer-events-none" />

          {/* Bot Avatar Icon */}
          <div className="relative w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-orange-500 flex items-center justify-center text-black shadow-md flex-shrink-0">
            <Bot className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.2]" />
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-green-400 rounded-full border border-black" />
          </div>

          {/* Text Labels */}
          <div className="flex flex-col text-left pr-1">
            <span className="text-[9px] uppercase tracking-widest text-orange-400 font-light flex items-center gap-1 leading-none mb-0.5">
              <Sparkles className="w-2.5 h-2.5 text-orange-400" /> AI Coach & Desk
            </span>
            <span className="text-xs sm:text-sm font-semibold tracking-wider text-white font-mono leading-none group-hover:text-orange-400 transition-colors">
              Chat & Booking
            </span>
          </div>
        </button>
      </div>

      {/* Chat Window Panel */}
      {isOpen && (
        <div
          id="ai-chatbot-panel"
          className="fixed bottom-36 left-4 sm:bottom-8 sm:left-auto sm:right-8 z-50 w-[calc(100vw-32px)] sm:w-[420px] max-w-[440px] h-[560px] max-h-[calc(100vh-110px)] bg-[#0A0A0A] border border-white/20 rounded-xl shadow-2xl flex flex-col overflow-hidden backdrop-blur-xl animate-in fade-in slide-in-from-bottom-5 duration-200"
        >
          {/* Header */}
          <div className="bg-[#121212] border-b border-white/10 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative w-8 h-8 rounded-full bg-orange-500/20 border border-orange-500/50 flex items-center justify-center text-orange-400">
                <Bot className="w-4 h-4" />
                <span className="absolute bottom-0 right-0 w-2 h-2 bg-green-500 rounded-full border border-black" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-semibold text-white tracking-wide">Sky Fit AI Assistant</h3>
                  <span className="text-[10px] px-1.5 py-0.5 bg-orange-500/20 text-orange-400 border border-orange-500/30 rounded font-mono">
                    Online
                  </span>
                </div>
                <p className="text-[10px] text-gray-400 font-light">
                  Raipur Desk & Fitness Guide · Opposite AIIMS Gate 1
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleResetChat}
                className="p-1.5 text-gray-400 hover:text-white rounded hover:bg-white/5 transition-colors"
                title="Restart conversation"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-gray-400 hover:text-white rounded hover:bg-white/5 transition-colors"
                title="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Model Switcher Subheader */}
          <div className="bg-[#0e0e0e] border-b border-white/5 px-4 py-1.5 flex items-center justify-between text-[11px] text-gray-400">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-orange-400" /> Powered by Gemini
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setSelectedModel('gemini-3.8-flash')}
                className={`px-2 py-0.5 rounded text-[10px] uppercase font-mono transition-colors ${
                  selectedModel === 'gemini-3.8-flash'
                    ? 'bg-orange-500 text-black font-semibold'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                3.8 Flash
              </button>
              <button
                type="button"
                onClick={() => setSelectedModel('gemini-3.1-flash-lite')}
                className={`px-2 py-0.5 rounded text-[10px] uppercase font-mono transition-colors ${
                  selectedModel === 'gemini-3.1-flash-lite'
                    ? 'bg-orange-500 text-black font-semibold'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                Lite
              </button>
            </div>
          </div>

          {/* Chat Messages Thread */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 custom-scrollbar bg-gradient-to-b from-[#0A0A0A] to-[#070707] chat-thread-container">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div key={msg.id} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
                  <div className="flex items-start gap-2 max-w-[88%]">
                    {!isUser && (
                      <div className="w-6 h-6 rounded-full bg-orange-500/20 border border-orange-500/40 text-orange-400 flex items-center justify-center flex-shrink-0 mt-1">
                        <Bot className="w-3 h-3" />
                      </div>
                    )}
                    <div
                      className={`px-3.5 py-2.5 rounded-lg text-xs leading-relaxed font-light ${
                        isUser
                          ? 'bg-orange-500 text-black font-normal rounded-tr-none'
                          : 'bg-[#151515] text-gray-200 border border-white/10 rounded-tl-none whitespace-pre-wrap'
                      }`}
                    >
                      {msg.text}

                      {/* Action buttons if attached to model response */}
                      {!isUser && msg.action === 'book_pass' && (
                        <div className="mt-3 pt-2.5 border-t border-white/10 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => setShowInlineBooking(true)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-orange-500 hover:bg-orange-400 text-black font-semibold text-[11px] rounded transition-colors"
                          >
                            <Calendar className="w-3 h-3" /> Reserve Pass In Chat
                          </button>
                          <button
                            type="button"
                            onClick={onOpenBookingModal}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/20 hover:border-white text-white text-[11px] rounded transition-colors"
                          >
                            Open Full Form &rarr;
                          </button>
                        </div>
                      )}
                    </div>
                    {isUser && (
                      <div className="w-6 h-6 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center flex-shrink-0 mt-1">
                        <User className="w-3 h-3" />
                      </div>
                    )}
                  </div>
                  <span className="text-[9px] text-gray-500 mt-1 px-1">{msg.timestamp}</span>
                </div>
              );
            })}

            {/* Loading / Typing indicator */}
            {isLoading && (
              <div className="flex items-center gap-2 text-gray-400 text-xs pl-8">
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce" />
                </div>
                <span className="text-[10px] text-gray-500">Sky Fit AI is typing...</span>
              </div>
            )}

            {/* Inline Booking Card within the thread */}
            {showInlineBooking && !bookingSuccess && (
              <div className="bg-[#141414] border border-orange-500/40 rounded-lg p-3.5 my-2 shadow-lg animate-in fade-in duration-150">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-orange-500" />
                    <h4 className="text-xs font-semibold text-white tracking-wide uppercase">
                      Reserve 1-Day Free Trial Pass
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowInlineBooking(false)}
                    className="text-gray-400 hover:text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-[11px] text-gray-400 mb-3 font-light">
                  Enter your details to reserve your free visit opposite AIIMS Raipur Gate 1.
                </p>

                <form onSubmit={handleInlineBookingSubmit} className="space-y-2.5">
                  <div className="sr-only" aria-hidden="true">
                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={bookingHoneypot}
                      onChange={(e) => setBookingHoneypot(e.target.value)}
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name"
                      value={bookingName}
                      onChange={(e) => setBookingName(e.target.value)}
                      className="w-full px-3 py-1.5 bg-[#0C0C0C] border border-white/15 text-white text-xs rounded focus:outline-none focus:border-orange-500"
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      required
                      placeholder="Phone Number (e.g. 092446 71318)"
                      value={bookingPhone}
                      onChange={(e) => setBookingPhone(e.target.value)}
                      className="w-full px-3 py-1.5 bg-[#0C0C0C] border border-white/15 text-white text-xs rounded focus:outline-none focus:border-orange-500"
                    />
                  </div>
                  <div>
                    <select
                      value={bookingSlot}
                      onChange={(e) => setBookingSlot(e.target.value)}
                      className="w-full px-3 py-1.5 bg-[#0C0C0C] border border-white/15 text-gray-300 text-xs rounded focus:outline-none focus:border-orange-500"
                    >
                      <option value="Morning (6:00 AM - 9:00 AM)">Morning (6:00 AM - 9:00 AM)</option>
                      <option value="Mid-Day (11:00 AM - 3:00 PM)">Mid-Day (11:00 AM - 3:00 PM)</option>
                      <option value="Evening (5:00 PM - 8:00 PM)">Evening (5:00 PM - 8:00 PM)</option>
                      <option value="Late Night (8:00 PM - 10:00 PM)">Late Night (8:00 PM - 10:00 PM)</option>
                    </select>
                  </div>
                  {onNavigate && (
                    <p className="text-[10px] text-gray-400">
                      Protected by our{' '}
                      <button
                        type="button"
                        onClick={() => {
                          setIsOpen(false);
                          onNavigate('privacy');
                        }}
                        className="text-orange-400 hover:underline cursor-pointer"
                      >
                        Privacy Policy
                      </button>
                      .
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={isBookingSubmitting}
                    className="w-full py-2 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-black font-semibold text-xs uppercase tracking-wider rounded transition-colors flex items-center justify-center gap-1.5"
                  >
                    {isBookingSubmitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Confirming Pass...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Confirm Free Pass</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestion Chips */}
          <div className="px-3 py-2 bg-[#0e0e0e] border-t border-white/5 flex gap-1.5 overflow-x-auto no-scrollbar">
            {SUGGESTED_QUESTIONS.map((q, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSend(q)}
                disabled={isLoading}
                className="whitespace-nowrap flex-shrink-0 text-[10px] px-2.5 py-1 bg-[#181818] hover:bg-white/10 text-gray-300 hover:text-white border border-white/10 rounded-full transition-colors"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <div className="p-3 bg-[#111111] border-t border-white/10">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about workouts, fees, or book a trial..."
                disabled={isLoading}
                className="flex-1 bg-[#1a1a1a] border border-white/15 focus:border-orange-500 text-white placeholder-gray-500 text-xs px-3.5 py-2.5 rounded-lg focus:outline-none transition-colors"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="p-2.5 bg-orange-500 hover:bg-orange-400 disabled:opacity-40 text-black rounded-lg transition-colors flex-shrink-0"
                title="Send message"
              >
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4 stroke-[2.2]" />}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
