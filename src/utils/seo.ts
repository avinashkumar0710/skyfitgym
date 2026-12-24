import { PageId } from '../types';

export interface PageSeoConfig {
  title: string;
  description: string;
  keywords?: string[];
  ogType?: string;
}

/**
 * Search engine optimized titles and meta descriptions for each gym service page.
 */
export const PAGE_SEO_METADATA: Record<PageId, PageSeoConfig> = {
  home: {
    title: 'Sky Fit Gym Raipur | 4th Floor Premier Gym Opp. AIIMS Raipur',
    description:
      'Sky Fit Gym at 4th Floor Gagan Regency, Tatibandh, opp. AIIMS Raipur Gate No. 1. 4.6★ Rated Gym featuring high-rise views, Olympic lifting, CrossFit, Zumba & certified personal trainers.',
    keywords: [
      'Sky Fit Gym',
      'Gym in Raipur',
      'Gym opp AIIMS Raipur',
      'Fitness Center Tatibandh',
      'Zumba Raipur',
      'CrossFit Raipur',
      'Best gym in Raipur',
    ],
  },
  about: {
    title: 'About Sky Fit Gym Raipur | 4th Floor Facility, Mission & Certified Trainers',
    description:
      'Discover the story behind Sky Fit Gym in Tatibandh, Raipur. Learn about our 4th-floor high-rise training floor, elite equipment, hygiene standards, and experienced fitness coaches.',
    keywords: [
      'About Sky Fit Gym',
      'Sky Fit Gym story',
      'Gym trainers Raipur',
      'Fitness coaches Tatibandh',
    ],
  },
  programs: {
    title: 'Gym Programs & Workout Classes | Sky Fit Gym Raipur (Opp. AIIMS)',
    description:
      'Explore comprehensive training programs at Sky Fit Gym: Strength Training & Muscle Hypertrophy, High-Intensity CrossFit, Energetic Zumba Dance, and 1-on-1 Personal Training.',
    keywords: [
      'Gym programs Raipur',
      'Strength training Raipur',
      'CrossFit classes Tatibandh',
      'Zumba classes Raipur',
      'Personal trainer Raipur',
    ],
  },
  schedule: {
    title: 'Gym Timings & Batch Schedule | Sky Fit Gym Tatibandh, Raipur',
    description:
      'View daily opening hours and class timings for Sky Fit Gym Raipur. Open Mon–Sat 6:00 AM – 10:00 PM and Sunday 5:30 AM – 12:00 PM with flexible morning and evening shifts.',
    keywords: [
      'Sky Fit Gym timings',
      'Gym opening hours Raipur',
      'Gym batch schedule Tatibandh',
      'Morning gym Raipur',
    ],
  },
  memberships: {
    title: 'Gym Membership Plans & Pricing | Sky Fit Gym Raipur | Free Trial Pass',
    description:
      'Affordable gym memberships with monthly, quarterly, half-yearly, and annual plans at Sky Fit Gym Raipur. Book a 1-day free trial pass with no obligation.',
    keywords: [
      'Sky Fit Gym fees',
      'Gym membership plans Raipur',
      'Gym admission Tatibandh',
      'Free gym pass Raipur',
    ],
  },
  calculator: {
    title: 'Fitness & BMI Calculator | Daily Calorie & Macro Planner | Sky Fit Gym',
    description:
      'Calculate Body Mass Index (BMI), Basal Metabolic Rate (BMR), total daily energy expenditure (TDEE), and target protein/carb/fat macros tailored to your fitness goal.',
    keywords: [
      'BMI calculator Raipur',
      'Calorie calculator',
      'Daily protein intake calculator',
      'Fitness tools',
    ],
  },
  tracker: {
    title: 'Workout Logger & Exercise Tracker | Sky Fit Gym Member Tools',
    description:
      'Track your daily strength workouts, record weights and reps across all muscle groups, and monitor progressive overload with the interactive Sky Fit Gym workout tracker.',
    keywords: [
      'Workout tracker',
      'Exercise logger',
      'Strength training log',
      'Gym workout journal',
    ],
  },
  reviews: {
    title: 'Member Reviews & Google Ratings (4.6★) | Sky Fit Gym Raipur',
    description:
      'Read 21+ genuine member reviews and ratings for Sky Fit Gym Raipur. See why fitness enthusiasts choose our 4th-floor facility opposite AIIMS Raipur Gate No. 1.',
    keywords: [
      'Sky Fit Gym reviews',
      'Sky Fit Gym ratings',
      'Best reviewed gym Raipur',
      'Customer feedback Sky Fit Gym',
    ],
  },
  gallery: {
    title: 'Facility Photo Gallery | Real Google Maps Photos of Sky Fit Gym Raipur',
    description:
      'Take a virtual photo tour of Sky Fit Gym. Browse 11 verified Google Maps and facility images of our 4th-floor workout floor, dumbbell racks, power cages, and panoramic city views.',
    keywords: [
      'Sky Fit Gym photos',
      'Sky Fit Gym images',
      'Gym facility Raipur',
      'Gym equipment photos Tatibandh',
    ],
  },
  location: {
    title: 'Location & Google Maps Directions | Sky Fit Gym Opp. AIIMS Raipur Gate 1',
    description:
      'Find Sky Fit Gym located at 4th Floor, Gagan Regency, Great Eastern Road, Tatibandh, Raipur, Chhattisgarh 492099. Turn-by-turn directions, landmark tips, and parking guide.',
    keywords: [
      'Sky Fit Gym location',
      'Sky Fit Gym address',
      'Gym near AIIMS Raipur',
      'Gym in Tatibandh',
      'Directions to Sky Fit Gym',
    ],
  },
  faqs: {
    title: 'Frequently Asked Questions (FAQs) | Sky Fit Gym Tatibandh, Raipur',
    description:
      'Find answers to common questions about Sky Fit Gym: membership packages, 1-day free trial passes, student discounts, trainers, batch timings, and parking opposite AIIMS Raipur.',
    keywords: [
      'Sky Fit Gym FAQs',
      'Gym questions Raipur',
      'Gym free trial Raipur',
      'AIIMS gym discount',
      'Gym fee Tatibandh',
      'Gym membership questions',
    ],
  },
  blog: {
    title: 'Fitness Blog, Nutrition Advice & Gym Updates | Sky Fit Gym Raipur',
    description:
      'Read expert workout tips, Indian vegetarian high-protein diet blueprints, posture fixes for AIIMS doctors, and the latest facility updates from Sky Fit Gym Tatibandh, Raipur.',
    keywords: [
      'Fitness blog Raipur',
      'Gym workout tips',
      'Vegetarian high protein diet Raipur',
      'AIIMS doctor fitness tips',
      'Sky Fit Gym news',
      'Tatibandh gym blog',
    ],
  },
};

/**
 * Dynamically updates document title and SEO meta tags (description, og tags, twitter cards)
 * based on the active PageId to enhance search engine indexing for different gym services.
 * 
 * @param pageId The currently active PageId
 */
export function updateDocumentMetadata(pageId: PageId): void {
  if (typeof document === 'undefined') return;

  const seoConfig = PAGE_SEO_METADATA[pageId] || PAGE_SEO_METADATA.home;

  // 1. Update Document Title
  document.title = seoConfig.title;

  // 2. Helper to set or create meta tag
  const setMetaTag = (attributeName: 'name' | 'property', attributeValue: string, content: string) => {
    let element = document.querySelector(`meta[${attributeName}="${attributeValue}"]`);
    if (!element) {
      element = document.createElement('meta');
      element.setAttribute(attributeName, attributeValue);
      document.head.appendChild(element);
    }
    element.setAttribute('content', content);
  };

  // 3. Update Standard Meta Description
  setMetaTag('name', 'description', seoConfig.description);

  // 4. Update Meta Keywords if present
  if (seoConfig.keywords && seoConfig.keywords.length > 0) {
    setMetaTag('name', 'keywords', seoConfig.keywords.join(', '));
  }

  // 5. Update Open Graph Meta Tags (for social share & search indexing)
  setMetaTag('property', 'og:title', seoConfig.title);
  setMetaTag('property', 'og:description', seoConfig.description);
  setMetaTag('property', 'og:type', seoConfig.ogType || 'website');

  // 6. Update Twitter Card Meta Tags
  setMetaTag('name', 'twitter:title', seoConfig.title);
  setMetaTag('name', 'twitter:description', seoConfig.description);
}
