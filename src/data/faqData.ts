import { FAQItem } from '../types';

export const GYM_FAQS: FAQItem[] = [
  // 1. Membership & Pricing
  {
    id: 'faq-free-trial',
    category: 'membership',
    categoryLabel: 'Membership & Pricing',
    question: 'Can I get a Free 1-Day Trial Workout before paying for membership?',
    answer: 'Yes, 100%! We offer a complimentary 1-day free trial workout pass for all first-time visitors. You can experience our 4th-floor workout floor, test the Olympic barbells and machines, and meet our certified trainers with zero advance commitment. Click the "Free Pass" button on this website or walk in with workout attire and sports shoes.',
    badge: 'Free Trial',
  },
  {
    id: 'faq-membership-freeze',
    category: 'membership',
    categoryLabel: 'Membership & Pricing',
    question: 'Can I freeze or pause my membership if I travel, fall sick, or have exams?',
    answer: 'Yes! Members with 6-Month and 12-Month packages can freeze active memberships for up to 30 days. This policy is especially convenient for AIIMS resident doctors during rotation shifts, university students during exam months, and traveling professionals. Simply notify our front desk in advance.',
    badge: 'Flexible',
  },
  {
    id: 'faq-aiims-discount',
    category: 'membership',
    categoryLabel: 'Membership & Pricing',
    question: 'Do you offer special discounts for AIIMS Raipur doctors and medical students?',
    answer: 'Yes! Since we are situated directly opposite AIIMS Raipur Gate No. 1, we proudly extend exclusive institutional concessions and group rates to AIIMS doctors, resident interns, MBBS/paramedical students, and medical staff on presenting valid institutional IDs.',
    badge: 'AIIMS Special',
  },
  {
    id: 'faq-payment-modes',
    category: 'membership',
    categoryLabel: 'Membership & Pricing',
    question: 'What payment modes are accepted at the front desk?',
    answer: 'We accept all major payment modes including UPI (Google Pay, PhonePe, Paytm, BHIM), all Debit & Credit Cards, Net Banking, and direct cash at our 4th-floor reception desk in Gagan Regency. Instant digital receipts and invoices are provided.',
  },
  {
    id: 'faq-hidden-charges',
    category: 'membership',
    categoryLabel: 'Membership & Pricing',
    question: 'Are there any hidden admission or equipment maintenance fees?',
    answer: 'None whatsoever. All our listed membership plans include full access to the strength machines, free weights area, cardio deck, locker rooms, clean showers, and floor trainer guidance. There are no surprise registration deposits or locker rental fees.',
  },
  {
    id: 'faq-couple-plans',
    category: 'membership',
    categoryLabel: 'Membership & Pricing',
    question: 'Do you have couple, buddy, or corporate group packages?',
    answer: 'Yes, we provide special buddy discounts when 2 or more individuals join together, as well as customized corporate wellness packages for local healthcare clinics, offices, and institutions in Raipur.',
  },

  // 2. Training & Coaching
  {
    id: 'faq-personal-trainers',
    category: 'training',
    categoryLabel: 'Training & Coaching',
    question: 'Is general trainer guidance included, or must I hire a personal trainer?',
    answer: 'General floor instructors are always on duty to assist every member at no extra cost—assisting with equipment adjustments, demonstrating proper lifting biomechanics, spotting heavy lifts, and correcting posture. If you desire dedicated 1-on-1 coaching, personalized periodized workout charts, and customized meal planning, dedicated Personal Training (PT) packages are available.',
    badge: 'Coaching',
  },
  {
    id: 'faq-beginners',
    category: 'training',
    categoryLabel: 'Training & Coaching',
    question: 'I am a complete gym beginner. How do I start without getting injured?',
    answer: 'We specialize in beginner onboarding! Over 40% of our members started with zero prior gym experience. Upon joining, our instructors conduct a fitness assessment, walk you through proper machine usage, and prescribe a beginner-friendly 4-week workout routine focusing on fundamental movement patterns.',
  },
  {
    id: 'faq-crossfit-zumba',
    category: 'training',
    categoryLabel: 'Training & Coaching',
    question: 'Are CrossFit conditioning and Zumba sessions included with regular membership?',
    answer: 'Yes! Our dedicated functional turf area—equipped with battle ropes, plyo jump boxes, heavy tire flips, kettlebells, and sled tracks—is fully accessible to all active gym members. Group Zumba and aerobic conditioning sessions are held on scheduled morning and evening slots.',
    badge: 'Zumba & CrossFit',
  },
  {
    id: 'faq-diet-nutrition',
    category: 'training',
    categoryLabel: 'Training & Coaching',
    question: 'Do trainers help with nutrition, protein targets, and diet plans?',
    answer: 'Yes. Our head coaches provide structured guidance on daily caloric targets and macronutrient distributions (protein, carbohydrates, healthy fats) tailored to whether your goal is fat loss, lean muscle gain, or athletic performance.',
  },
  {
    id: 'faq-women-fitness',
    category: 'training',
    categoryLabel: 'Training & Coaching',
    question: 'Is the gym safe and supportive for female fitness enthusiasts?',
    answer: '100% yes. We maintain a respectful, empowering, and disciplined environment with a diverse co-ed community, dedicated women’s changing and shower rooms, and certified trainers who coach female athletes in strength training, glute hypertrophy, core stability, and Zumba.',
  },

  // 3. Facilities & Ambiance
  {
    id: 'faq-4th-floor-view',
    category: 'facilities',
    categoryLabel: 'Facilities & Ambiance',
    question: 'What makes the 4th-floor location of Sky Fit Gym special?',
    answer: 'Our 4th-floor vantage point in Gagan Regency offers panoramic high-rise views overlooking Great Eastern Road and the AIIMS campus, flooded with natural daylight and fresh air. High-speed elevators provide effortless access directly to our gym foyer.',
    badge: '4th Floor View',
  },
  {
    id: 'faq-ac-ventilation',
    category: 'facilities',
    categoryLabel: 'Facilities & Ambiance',
    question: 'Is the facility air-conditioned during hot Raipur summers?',
    answer: 'Yes. Sky Fit Gym is equipped with commercial high-tonnage climate control and cross-ventilation blowers that maintain a crisp, cool 21°C–23°C workout temperature even during peak summer months.',
  },
  {
    id: 'faq-lockers-showers',
    category: 'facilities',
    categoryLabel: 'Facilities & Ambiance',
    question: 'Are secure lockers, changing rooms, and showers available?',
    answer: 'Yes, we provide separate, clean changing facilities for men and women equipped with personal day-use locker cubicles, sanitized washrooms, and clean shower units with 24/7 running water.',
  },
  {
    id: 'faq-parking',
    category: 'facilities',
    categoryLabel: 'Facilities & Ambiance',
    question: 'Where can I park my bike, scooter, or car?',
    answer: 'Gagan Regency features dedicated, secure ground-level and basement parking accommodating both two-wheelers and cars, monitored by CCTV cameras and round-the-clock on-site premises security.',
  },
  {
    id: 'faq-drinking-water',
    category: 'facilities',
    categoryLabel: 'Facilities & Ambiance',
    question: 'Is purified drinking water available on the training floor?',
    answer: 'Yes, we have an industrial multi-stage RO (Reverse Osmosis) water purification station dispensing chilled, clean drinking water for your shaker bottles throughout your workout.',
  },

  // 4. Timings & Location
  {
    id: 'faq-timings',
    category: 'general',
    categoryLabel: 'Timings & Location',
    question: 'What are the operating hours on weekdays vs. weekends?',
    answer: 'Monday through Saturday, Sky Fit Gym is open continuously from 6:00 AM to 10:00 PM with no midday closures. On Sundays, we operate a special morning session from 5:30 AM to 12:00 PM.',
    badge: 'Open 6 AM - 10 PM',
  },
  {
    id: 'faq-landmark-gate1',
    category: 'general',
    categoryLabel: 'Timings & Location',
    question: 'How do I reach Sky Fit Gym from AIIMS Raipur Gate No. 1?',
    answer: 'Exit AIIMS Raipur through Gate No. 1 and look directly across Great Eastern Road. You will see Gagan Regency right in front of you. Take the elevator to the 4th Floor to enter Sky Fit Gym.',
  },
];
