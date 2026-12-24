export interface PlanComparisonDetail {
  id: string;
  name: string;
  duration: string;
  monthsCount: number;
  totalPrice: number;
  priceFormatted: string;
  originalPriceFormatted?: string;
  effectiveMonthlyPrice: number;
  effectiveMonthlyFormatted: string;
  savingsFormatted?: string;
  savingsPercentage?: string;
  badge?: string;
  popular?: boolean;
  bestFor: string;

  // Features
  gymFloorAccess: string;
  functionalTurf: string;
  zumbaAerobics: string;
  floorTrainer: string;
  ptSessions: string;
  dietGuideline: string;
  bodyAssessment: string;
  freezePolicy: string;
  guestPasses: string;
  merchKit: string;
  lockerShower: string;
  parkingWater: string;
  aiimsDiscount: string;
}

export interface ComparisonRow {
  label: string;
  key: keyof PlanComparisonDetail;
  category: string;
  description?: string;
}

export const PLAN_COMPARISON_DATA: Record<string, PlanComparisonDetail> = {
  monthly: {
    id: 'monthly',
    name: '1-Month Flex',
    duration: '1 Month',
    monthsCount: 1,
    totalPrice: 1500,
    priceFormatted: '₹1,500',
    effectiveMonthlyPrice: 1500,
    effectiveMonthlyFormatted: '₹1,500 / month',
    savingsFormatted: 'Standard Base Rate',
    savingsPercentage: '0%',
    bestFor: 'Short-term visitors, medical interns on brief rotations, or new lifters testing the waters without contract commitments.',
    gymFloorAccess: 'Full Access (Strength & Cardio Deck)',
    functionalTurf: 'Standard Access',
    zumbaAerobics: 'Optional Add-on',
    floorTrainer: 'General Floor Guidance & Safety',
    ptSessions: 'None included (Available as add-on)',
    dietGuideline: 'Starter Nutrition Advice',
    bodyAssessment: '1 Initial Onboarding Check',
    freezePolicy: 'No Freeze Allowance',
    guestPasses: 'None',
    merchKit: 'None',
    lockerShower: 'Day-Use Lockers & Hot Showers',
    parkingWater: 'Free Gagan Regency Parking & Chilled RO Water',
    aiimsDiscount: '10% on subsequent renewal',
  },
  quarterly: {
    id: 'quarterly',
    name: '3-Month Transformation',
    duration: '3 Months',
    monthsCount: 3,
    totalPrice: 3800,
    priceFormatted: '₹3,800',
    originalPriceFormatted: '₹4,500',
    effectiveMonthlyPrice: 1267,
    effectiveMonthlyFormatted: '₹1,267 / month',
    savingsFormatted: 'Save ₹700 (15% OFF)',
    savingsPercentage: '15% OFF',
    badge: 'Most Popular',
    popular: true,
    bestFor: 'Individuals aiming for noticeable body recomposition, progressive fat loss, and consistent fitness habits.',
    gymFloorAccess: 'Full Access (Strength, Free Weights & Cardio)',
    functionalTurf: 'Full Access (Battle Ropes, Tires, Sled Track)',
    zumbaAerobics: 'Included (All scheduled batches)',
    floorTrainer: 'Proactive Biomechanics & Form Correction',
    ptSessions: '1 Free 1-on-1 PT Trial Session',
    dietGuideline: 'Personalized Indian Diet Guideline',
    bodyAssessment: 'Bi-Weekly Body Composition & Weight Analysis',
    freezePolicy: 'Up to 7 Days Membership Freeze',
    guestPasses: '1 Complimentary Guest Pass',
    merchKit: 'None',
    lockerShower: 'Day-Use Lockers & Hot Showers',
    parkingWater: 'Free Gagan Regency Parking & Chilled RO Water',
    aiimsDiscount: '10% Institutional Concession Eligible',
  },
  'half-year': {
    id: 'half-year',
    name: '6-Month Power Pack',
    duration: '6 Months',
    monthsCount: 6,
    totalPrice: 6800,
    priceFormatted: '₹6,800',
    originalPriceFormatted: '₹9,000',
    effectiveMonthlyPrice: 1133,
    effectiveMonthlyFormatted: '₹1,133 / month',
    savingsFormatted: 'Save ₹2,200 (24% OFF)',
    savingsPercentage: '24% OFF',
    badge: 'Great Value',
    bestFor: 'Serious fitness enthusiasts committed to major strength benchmarks, muscle gain, and athletic endurance.',
    gymFloorAccess: 'Unlimited All-Floor Strength & Cardio Access',
    functionalTurf: 'Full Access (CrossFit Functional Turf & Accessories)',
    zumbaAerobics: 'Included (Unlimited morning & evening)',
    floorTrainer: 'Priority Form Correction & Heavy Lift Spotters',
    ptSessions: '2 Free 1-on-1 PT Coaching Sessions',
    dietGuideline: 'Custom Diet Plan with Monthly Revisions',
    bodyAssessment: 'Monthly Metric & Strength Progression Tracking',
    freezePolicy: 'Up to 15 Days Membership Freeze',
    guestPasses: '2 Complimentary Guest Passes',
    merchKit: 'Complimentary Gym Shaker & T-Shirt',
    lockerShower: 'Priority Locker Allocation & Hot Showers',
    parkingWater: 'Free Gagan Regency Parking & Chilled RO Water',
    aiimsDiscount: '10% Institutional Concession Eligible',
  },
  annual: {
    id: 'annual',
    name: '12-Month Elite Annual',
    duration: '1 Full Year (12 Months)',
    monthsCount: 12,
    totalPrice: 11500,
    priceFormatted: '₹11,500',
    originalPriceFormatted: '₹18,000',
    effectiveMonthlyPrice: 958,
    effectiveMonthlyFormatted: '₹958 / month',
    savingsFormatted: 'Save ₹6,500 (36% OFF)',
    savingsPercentage: '36% OFF - Lowest Cost',
    badge: 'Maximum Savings',
    bestFor: 'Dedicated lifelong fitness lovers seeking the lowest per-month rate with VIP access, freeze allowances, and perks.',
    gymFloorAccess: '365 Days Unrestricted All-Floor Access',
    functionalTurf: 'Full Access (CrossFit Turf, Calisthenics, Sled Track)',
    zumbaAerobics: 'Included (Unlimited all year)',
    floorTrainer: 'Dedicated Coaching & Continuous Guidance',
    ptSessions: '1 Month Free PT Kickstart Package',
    dietGuideline: 'Complete Nutritionist Macro Guidance & Updates',
    bodyAssessment: 'Bi-Monthly Full Body Scans & Strength Reports',
    freezePolicy: 'Up to 30 Days (4 Full Weeks) Freeze Protection',
    guestPasses: '5 Complimentary Guest Passes for Friends/Family',
    merchKit: 'VIP Merchandise Pack (Bag, Shaker & T-Shirt)',
    lockerShower: 'VIP Priority Locker & Hot Showers',
    parkingWater: 'Free Gagan Regency Parking & Chilled RO Water',
    aiimsDiscount: '10% Institutional Concession Eligible',
  },
};

export const COMPARISON_CATEGORIES = [
  {
    category: 'Pricing & Economics',
    rows: [
      {
        key: 'effectiveMonthlyFormatted' as keyof PlanComparisonDetail,
        label: 'Effective Monthly Rate',
        description: 'True cost calculated on a per-month basis',
      },
      {
        key: 'priceFormatted' as keyof PlanComparisonDetail,
        label: 'Total Package Price',
        description: 'One-time investment with zero hidden fees',
      },
      {
        key: 'savingsFormatted' as keyof PlanComparisonDetail,
        label: 'Discount & Savings',
        description: 'Compared to standard month-to-month rate',
      },
      {
        key: 'bestFor' as keyof PlanComparisonDetail,
        label: 'Recommended For',
        description: 'Best suited member profile',
      },
    ],
  },
  {
    category: 'Facilities & Equipment Access',
    rows: [
      {
        key: 'gymFloorAccess' as keyof PlanComparisonDetail,
        label: 'Strength & Cardio Deck',
        description: '4th Floor panoramic training gym floor',
      },
      {
        key: 'functionalTurf' as keyof PlanComparisonDetail,
        label: 'Functional CrossFit Turf',
        description: 'Battle ropes, heavy tires, jump boxes, and sleds',
      },
      {
        key: 'zumbaAerobics' as keyof PlanComparisonDetail,
        label: 'Zumba & Aerobics Batches',
        description: 'Instructor-led group aerobic cardio sessions',
      },
      {
        key: 'lockerShower' as keyof PlanComparisonDetail,
        label: 'Lockers & Clean Showers',
        description: 'Sanitized private washrooms and changing spaces',
      },
      {
        key: 'parkingWater' as keyof PlanComparisonDetail,
        label: 'Parking & RO Water',
        description: 'Dedicated parking at Gagan Regency + chilled RO water',
      },
    ],
  },
  {
    category: 'Coaching & Nutrition Guidance',
    rows: [
      {
        key: 'floorTrainer' as keyof PlanComparisonDetail,
        label: 'Floor Trainer Assistance',
        description: 'Daily posture, form guidance, and safety spotting',
      },
      {
        key: 'ptSessions' as keyof PlanComparisonDetail,
        label: '1-on-1 Personal Training (PT)',
        description: 'Dedicated individual trainer coaching included',
      },
      {
        key: 'dietGuideline' as keyof PlanComparisonDetail,
        label: 'Diet & Nutrition Plan',
        description: 'Indian diet meal charts and macronutrient guidance',
      },
      {
        key: 'bodyAssessment' as keyof PlanComparisonDetail,
        label: 'Body Composition Tracking',
        description: 'Progressive body measurements and fat/muscle assessments',
      },
    ],
  },
  {
    category: 'Member Perks & Flexibility',
    rows: [
      {
        key: 'freezePolicy' as keyof PlanComparisonDetail,
        label: 'Membership Freeze Protection',
        description: 'Pause subscription during exams, vacations, or hospital duties',
      },
      {
        key: 'guestPasses' as keyof PlanComparisonDetail,
        label: 'Complimentary Guest Passes',
        description: 'Bring a friend or workout partner for free',
      },
      {
        key: 'merchKit' as keyof PlanComparisonDetail,
        label: 'Welcome Kit & Merchandise',
        description: 'Official Sky Fit Gym shaker, apparel, or gym bag',
      },
      {
        key: 'aiimsDiscount' as keyof PlanComparisonDetail,
        label: 'AIIMS & Student Privilege',
        description: 'Special concessions for doctors, nurses, and students',
      },
    ],
  },
];
