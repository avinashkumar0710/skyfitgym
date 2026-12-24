import { PageId } from '../types';

export interface PageSeoConfig {
  title: string;
  description: string;
  keywords?: string[];
  ogType?: string;
  noIndex?: boolean;
}

/**
 * Search-engine-optimized titles (<= 60 chars) and meta descriptions (<= 156 chars)
 * for every route on Sky Fit Gym Raipur.
 */
export const PAGE_SEO_METADATA: Record<PageId, PageSeoConfig> = {
  home: {
    title: 'Sky Fit Gym Raipur | Opp. AIIMS Gate 1',
    description:
      '4.6★ rated 4th-floor gym opposite AIIMS Raipur Gate 1. Dumbbells to 50kg, CrossFit, Zumba & personal trainers. Book a free 1-day trial pass.',
    keywords: [
      'Sky Fit Gym',
      'Gym in Raipur',
      'Gym opp AIIMS Raipur',
      'Fitness Center Tatibandh',
      'Zumba Raipur',
      'CrossFit Raipur',
    ],
  },
  about: {
    title: 'About Sky Fit Gym Raipur | 4th Floor Facility',
    description:
      'Explore our 4th-floor facility in Gagan Regency, Tatibandh: heavy iron equipment, fresh ventilation, hygiene standards & certified trainers.',
    keywords: ['About Sky Fit Gym', 'Gym trainers Raipur', 'Fitness coaches Tatibandh'],
  },
  programs: {
    title: 'Workout Programs & Classes | Sky Fit Gym Raipur',
    description:
      'Heavy strength training, functional CrossFit, energetic Zumba dance, cardio conditioning, nutrition planning & 1-on-1 personal coaching.',
    keywords: ['Gym programs Raipur', 'Strength training Raipur', 'CrossFit Tatibandh', 'Zumba Raipur'],
  },
  schedule: {
    title: 'Gym Timings & Batch Schedule | Sky Fit Raipur',
    description:
      'Open Mon–Sat 6:00 AM–10:00 PM and Sunday 5:30 AM–12:00 PM. Flexible batches built for AIIMS doctors, students & working professionals.',
    keywords: ['Sky Fit Gym timings', 'Gym opening hours Raipur', 'Batch schedule Tatibandh'],
  },
  memberships: {
    title: 'Membership Plans & Pricing | Sky Fit Gym Raipur',
    description:
      'Transparent 1, 3, 6 & 12-month gym memberships starting at ₹1,500/mo with zero hidden fees, AIIMS concessions & a 1-day free trial pass.',
    keywords: ['Sky Fit Gym fees', 'Gym membership Raipur', 'Free gym pass Raipur'],
  },
  calculator: {
    title: 'BMI, Calorie & Macro Calculator | Sky Fit Gym',
    description:
      'Compute your Body Mass Index (BMI), BMR, daily TDEE calories, and protein targets tailored to fat loss, maintenance, or muscle gain.',
    keywords: ['BMI calculator Raipur', 'Calorie calculator', 'Protein calculator'],
  },
  tracker: {
    title: 'Workout Log & Goal Tracker | Sky Fit Gym Tools',
    description:
      'Log sets, weights & reps, estimate your 1-Rep Max (1RM), and visualize body fat and weight progress with interactive charts.',
    keywords: ['Workout tracker', '1RM calculator', 'Strength training log'],
  },
  reviews: {
    title: 'Member Reviews (4.6★) | Sky Fit Gym Raipur',
    description:
      'Read verified Google reviews from AIIMS Raipur doctors, medical students, and Tatibandh residents training at Sky Fit Gym.',
    keywords: ['Sky Fit Gym reviews', 'Best reviewed gym Raipur', 'Tatibandh gym ratings'],
  },
  gallery: {
    title: 'Gym Photo Tour & Gallery | Sky Fit Gym Raipur',
    description:
      'Browse verified photos of our 4th-floor training deck, 50kg dumbbell racks, Olympic squat cages, functional turf, and cardio row.',
    keywords: ['Sky Fit Gym photos', 'Gym equipment photos Tatibandh', 'Gym gallery Raipur'],
  },
  location: {
    title: 'Location & Directions | Opp. AIIMS Raipur Gate 1',
    description:
      'Visit 4th Floor, Gagan Regency, Great Eastern Rd, Tatibandh, Raipur 492099—1 min walk from AIIMS Gate 1 with parking and elevator access.',
    keywords: ['Sky Fit Gym location', 'Gym near AIIMS Raipur', 'Gagan Regency Tatibandh'],
  },
  faqs: {
    title: 'FAQs: Fees, Timings & Trials | Sky Fit Gym',
    description:
      'Answers on free 1-day trials, membership freeze rules, AIIMS Raipur concessions, trainers, parking, lockers, and AC timings.',
    keywords: ['Sky Fit Gym FAQs', 'AIIMS gym discount', 'Gym free trial Raipur'],
  },
  blog: {
    title: 'Fitness Blog & Indian Diet Guides | Sky Fit Gym',
    description:
      'Strength training tips, Indian high-protein vegetarian blueprints, hydration guides & AIIMS fitness updates from our coaches.',
    keywords: ['Fitness blog Raipur', 'Indian high protein diet', 'Strength workout tips'],
  },
  privacy: {
    title: 'Privacy Policy | Sky Fit Gym Raipur',
    description:
      'Learn how Sky Fit Gym Raipur handles trial booking details, AI chat queries, browser storage, and analytics preferences.',
    keywords: ['Sky Fit Gym privacy policy', 'Data protection Raipur'],
  },
  terms: {
    title: 'Terms & Conditions | Sky Fit Gym Raipur',
    description:
      'Membership terms, 1-day trial rules, freeze allowances, facility safety guidelines & health disclaimers for Sky Fit Gym Raipur.',
    keywords: ['Sky Fit Gym terms', 'Membership policy Raipur'],
  },
  'not-found': {
    title: '404 Page Not Found | Sky Fit Gym Raipur',
    description:
      'The requested page could not be found on Sky Fit Gym Raipur. Return home to view programs, membership plans, or book a free trial.',
    noIndex: true,
  },
};

/**
 * Dynamically updates document title, canonical URL, SEO meta tags, and Open Graph / Twitter tags
 * for the active route.
 */
export function updateDocumentMetadata(pageId: PageId, currentPath?: string): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  const seoConfig = PAGE_SEO_METADATA[pageId] || PAGE_SEO_METADATA.home;
  const origin = window.location.origin;
  const pathUrl = currentPath || `${window.location.pathname}${window.location.search}`;
  const canonicalUrl = `${origin}${pathUrl === '/' ? '/' : pathUrl}`;
  const ogImageUrl = `${origin}/images/gym/skyfit-og-preview.jpg`;

  document.title = seoConfig.title;

  const setMetaTag = (attributeName: 'name' | 'property', attributeValue: string, content: string) => {
    let element = document.querySelector(`meta[${attributeName}="${attributeValue}"]`);
    if (!element) {
      element = document.createElement('meta');
      element.setAttribute(attributeName, attributeValue);
      document.head.appendChild(element);
    }
    element.setAttribute('content', content);
  };

  let canonicalEl = document.querySelector('link[rel="canonical"]');
  if (!canonicalEl) {
    canonicalEl = document.createElement('link');
    canonicalEl.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalEl);
  }
  canonicalEl.setAttribute('href', canonicalUrl);

  setMetaTag('name', 'description', seoConfig.description);
  setMetaTag('name', 'robots', seoConfig.noIndex ? 'noindex, nofollow' : 'index, follow');

  if (seoConfig.keywords && seoConfig.keywords.length > 0) {
    setMetaTag('name', 'keywords', seoConfig.keywords.join(', '));
  }

  setMetaTag('property', 'og:title', seoConfig.title);
  setMetaTag('property', 'og:description', seoConfig.description);
  setMetaTag('property', 'og:type', seoConfig.ogType || 'website');
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('property', 'og:image', ogImageUrl);

  setMetaTag('name', 'twitter:title', seoConfig.title);
  setMetaTag('name', 'twitter:description', seoConfig.description);
  setMetaTag('name', 'twitter:image', ogImageUrl);
}
