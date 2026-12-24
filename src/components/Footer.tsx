import React from 'react';
import { 
  Dumbbell, 
  Phone, 
  MapPin, 
  Clock, 
  MessageSquare, 
  ExternalLink, 
  ArrowUp,
  Instagram,
  Facebook,
  Twitter,
  Sun,
  Moon
} from 'lucide-react';
import { GYM_DETAILS } from '../data/gymData';
import { PageId } from '../types';
import { useTheme } from '../context/ThemeContext';

interface FooterProps {
  onNavigate?: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { theme, toggleTheme } = useTheme();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNav = (page: PageId) => {
    if (onNavigate) {
      onNavigate(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const socialLinks = [
    {
      name: 'Instagram',
      url: GYM_DETAILS.socials.instagram,
      icon: Instagram,
      ariaLabel: 'Follow Sky Fit Gym on Instagram (@skyfitgymraipur)',
    },
    {
      name: 'Facebook',
      url: GYM_DETAILS.socials.facebook,
      icon: Facebook,
      ariaLabel: 'Connect with Sky Fit Gym on Facebook',
    },
    {
      name: 'Twitter',
      url: GYM_DETAILS.socials.twitter,
      icon: Twitter,
      ariaLabel: 'Follow Sky Fit Gym on Twitter (@skyfitgymraipur)',
    },
  ];

  return (
    <footer className="bg-white border-t border-gray-200 text-slate-800 text-xs">
      {/* Top CTA Banner */}
      <div className="border-b border-gray-200 bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div className="space-y-2">
              <span className="text-orange-600 font-bold uppercase tracking-[0.3em] text-[10px]">
                START TODAY IN TATIBANDH, RAIPUR
              </span>
              <h3 className="text-2xl sm:text-4xl font-black text-slate-900 font-display uppercase tracking-tight">
                ELEVATE YOUR FITNESS ON THE <span className="text-orange-600 italic">4TH FLOOR</span>
              </h3>
              <p className="text-slate-700 text-xs sm:text-sm font-sans max-w-xl">
                Call or WhatsApp our team for batch enrollment, personal training, or directions from AIIMS Raipur Gate No. 1.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={`tel:${GYM_DETAILS.phoneRaw}`}
                className="flex items-center gap-2 px-6 py-3.5 bg-white border border-gray-300 hover:border-orange-500 hover:text-orange-600 text-slate-900 text-xs font-black uppercase tracking-widest transition-all"
              >
                <Phone className="w-4 h-4 text-orange-600" />
                <span>Call {GYM_DETAILS.phone}</span>
              </a>
              <a
                href={GYM_DETAILS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3.5 bg-orange-500 hover:bg-orange-400 text-black text-xs font-black uppercase tracking-widest transition-all shadow-lg"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat On WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 px-2 py-1 bg-white rounded-sm border border-gray-200 flex items-center justify-center shadow-sm flex-shrink-0">
                <img
                  src="/images/gym/skyfit-official-logo.png"
                  alt="Sky Fit Gym Official Logo"
                  width={280}
                  height={116}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-auto object-contain"
                />
              </div>
              <div>
                <span className="text-xl font-black tracking-tight text-slate-900 font-display uppercase">
                  SKY FIT <span className="text-orange-600">GYM</span>
                </span>
                <p className="text-[10px] uppercase tracking-wider text-slate-700 font-bold">
                  Tatibandh, Raipur (C.G.)
                </p>
              </div>
            </div>
            
            <p className="text-xs text-slate-700 leading-relaxed font-sans">
              Raipur’s premier fitness center located on the 4th Floor of Gagan Regency, directly opposite AIIMS Raipur Gate No. 1 on Great Eastern Road. Offering heavy strength training, CrossFit, Zumba, and certified coaching.
            </p>

            <div className="flex items-center gap-2 pt-1 text-[10px] uppercase font-bold tracking-widest text-orange-600">
              <span>Google 4.6★ Rated</span>
              <span>•</span>
              <span>21+ Verified Reviews</span>
            </div>

            {/* Social Media Section */}
            <div id="footer-social-media" className="pt-2 space-y-2.5">
              <span className="text-[10px] uppercase font-mono tracking-widest text-orange-600 font-bold block">
                Follow Us On Social
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.ariaLabel}
                      className="flex items-center gap-2 px-3 py-2 bg-gray-50 border border-gray-200 hover:border-orange-500 hover:text-orange-600 text-slate-800 transition-all text-xs font-medium group"
                    >
                      <Icon className="w-3.5 h-3.5 text-orange-600 group-hover:scale-110 transition-transform" />
                      <span className="text-[11px] uppercase font-bold tracking-wider font-mono">
                        {social.name}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quick Nav Col */}
          <div className="lg:col-span-2 space-y-2">
            <h4 className="text-xs font-black text-slate-900 uppercase font-display tracking-widest pb-2 border-b-2 border-red-600">
              Pages
            </h4>
            <ul className="divide-y divide-red-500/50 uppercase text-[11px] font-bold tracking-wider text-slate-700">
              <li className="py-1.5">
                <button onClick={() => handleNav('home')} className="hover:text-orange-600 transition-colors text-left uppercase cursor-pointer">
                  Home
                </button>
              </li>
              <li className="py-1.5">
                <button onClick={() => handleNav('about')} className="hover:text-orange-600 transition-colors text-left uppercase cursor-pointer">
                  About Facility
                </button>
              </li>
              <li className="py-1.5">
                <button onClick={() => handleNav('programs')} className="hover:text-orange-600 transition-colors text-left uppercase cursor-pointer">
                  Workout Programs
                </button>
              </li>
              <li className="py-1.5">
                <button onClick={() => handleNav('schedule')} className="hover:text-orange-600 transition-colors text-left uppercase cursor-pointer">
                  Batch Timings
                </button>
              </li>
              <li className="py-1.5">
                <button onClick={() => handleNav('memberships')} className="hover:text-orange-600 transition-colors text-left uppercase cursor-pointer">
                  Membership Plans
                </button>
              </li>
              <li className="py-1.5">
                <button onClick={() => handleNav('calculator')} className="hover:text-orange-600 transition-colors text-left uppercase cursor-pointer">
                  BMI Diagnostics
                </button>
              </li>
              <li className="py-1.5">
                <button onClick={() => handleNav('blog')} className="hover:text-orange-600 transition-colors text-left uppercase cursor-pointer">
                  Fitness & Health Blog
                </button>
              </li>
              <li className="py-1.5">
                <button onClick={() => handleNav('tracker')} className="hover:text-orange-600 transition-colors text-left uppercase cursor-pointer">
                  Workout Tracker
                </button>
              </li>
              <li className="py-1.5">
                <button onClick={() => handleNav('reviews')} className="hover:text-orange-600 transition-colors text-left uppercase cursor-pointer">
                  Google Reviews
                </button>
              </li>
              <li className="py-1.5">
                <button onClick={() => handleNav('gallery')} className="hover:text-orange-600 transition-colors text-left uppercase cursor-pointer">
                  Gym Gallery
                </button>
              </li>
              <li className="py-1.5">
                <button onClick={() => handleNav('location')} className="hover:text-orange-600 transition-colors text-left uppercase cursor-pointer">
                  Location & Map
                </button>
              </li>
              <li className="py-1.5">
                <button onClick={() => handleNav('faqs')} className="hover:text-orange-600 transition-colors text-left uppercase cursor-pointer">
                  FAQs & Help
                </button>
              </li>
            </ul>
          </div>

          {/* Programs Col */}
          <div className="lg:col-span-3 space-y-2">
            <h4 className="text-xs font-black text-slate-900 uppercase font-display tracking-widest pb-2 border-b-2 border-red-600">
              Training Modules
            </h4>
            <ul className="divide-y divide-red-500/50 text-slate-700 uppercase text-[11px] font-medium tracking-wider">
              <li className="py-1.5">• Heavy Strength & Hypertrophy</li>
              <li className="py-1.5">• CrossFit & Metabolic Conditioning</li>
              <li className="py-1.5">• Zumba Dance Cardio & Aerobics</li>
              <li className="py-1.5">• Cardiovascular Stamina (Treadmills)</li>
              <li className="py-1.5">• 1-on-1 Certified Personal Training</li>
              <li className="py-1.5">• Body Transformation & Diet Guidance</li>
              <li className="py-1.5">• AIIMS Student & Doctor Batches</li>
            </ul>
          </div>

          {/* Contact Details Col */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-black text-slate-900 uppercase font-display tracking-widest">
              Visit & Inquire
            </h4>
            
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-orange-600 flex-shrink-0 mt-0.5" />
                <span className="text-[11px] leading-relaxed text-slate-700 font-sans">
                  Gate No.1, 4th Floor, Gagan Regency, Great Eastern Rd, opp. AIIMS Raipur, Tatibandh, Raipur, Chhattisgarh 492099
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-orange-600 flex-shrink-0" />
                <a href={`tel:${GYM_DETAILS.phoneRaw}`} className="hover:text-orange-600 font-bold text-slate-900 font-mono tracking-wider">
                  {GYM_DETAILS.phone}
                </a>
              </div>

              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-orange-600 flex-shrink-0 mt-0.5" />
                <div className="font-mono text-[11px]">
                  <div className="text-slate-900">Mon – Sat: 6:00 AM – 10:00 PM</div>
                  <div className="text-orange-600 font-semibold">Sunday: 5:30 AM – 12:00 PM</div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={GYM_DETAILS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-orange-600 hover:text-orange-700 font-bold uppercase tracking-wider"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Social Media Connect Row */}
        <div className="pt-8 mt-12 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
            <span className="text-[10px] uppercase font-mono tracking-widest text-orange-600 font-bold">
              Follow Sky Fit Gym:
            </span>
            <div className="flex items-center gap-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={`bottom-${social.name}`}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.ariaLabel}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 border border-gray-200 hover:border-orange-500 hover:text-orange-600 text-slate-800 text-xs transition-colors group"
                  >
                    <Icon className="w-3.5 h-3.5 text-orange-600 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] uppercase font-bold tracking-wider font-mono">
                      {social.name}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
          <div className="text-[10px] uppercase tracking-wider text-slate-700 font-mono text-center md:text-right">
            <span>Tag us on workouts: </span>
            <strong className="text-slate-900">#SkyFitGymRaipur</strong>
          </div>
        </div>

        {/* Bottom copyright & legal row */}
        <div className="pt-6 mt-6 border-t border-gray-200 flex flex-col lg:flex-row items-center justify-between gap-4 text-[10px] uppercase tracking-widest text-slate-700">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span>© {new Date().getFullYear()} Sky Fit Gym, Raipur. All rights reserved.</span>
            <span className="hidden sm:inline">•</span>
            <button
              type="button"
              onClick={() => handleNav('privacy')}
              className="hover:text-orange-600 font-bold uppercase cursor-pointer"
            >
              Privacy Policy
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => handleNav('terms')}
              className="hover:text-orange-600 font-bold uppercase cursor-pointer"
            >
              Terms & Conditions
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('skyfit:open-cookie-preferences'))}
              className="hover:text-orange-600 font-bold uppercase cursor-pointer"
            >
              Cookie Preferences
            </button>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={toggleTheme}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 hover:bg-gray-100 border border-gray-300 hover:border-orange-500 text-slate-900 transition-colors uppercase font-bold text-[10px] tracking-wider cursor-pointer"
              title={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
              aria-label="Toggle dark or light theme"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-600 stroke-[2.5]" />
                  <span>Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-orange-600 stroke-[2.5]" />
                  <span>Dark Mode</span>
                </>
              )}
            </button>
            <span className="hidden sm:inline">•</span>
            <span>Plus Code: <strong className="text-slate-900 font-mono">{GYM_DETAILS.plusCode}</strong></span>
            <span>•</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-slate-700 hover:text-orange-600 transition-colors uppercase font-bold cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3 h-3 text-orange-600" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
