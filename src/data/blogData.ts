import { BlogPost } from '../types';

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-1',
    title: '5 Posture & Core Fixes for AIIMS Doctors & Desk Workers in Raipur',
    slug: 'posture-core-fixes-aiims-doctors-raipur',
    category: 'fitness-tips',
    categoryLabel: 'Fitness Tips',
    excerpt: 'Standing during 12-hour hospital shifts or sitting at computer terminals takes a heavy toll on the lumbar spine. Here are 5 coach-backed corrective movements.',
    content: [
      'Healthcare workers at AIIMS Raipur and corporate professionals along Great Eastern Road frequently report anterior pelvic tilt, tight hip flexors, and lower back fatigue. Long standing or sitting immobilizes the thoracic spine and de-activates gluteal muscles.',
      '1. The Couch Stretch: Spend 2 minutes per side opening tight hip flexors against our gym pillars or wall before heavy lifting.',
      '2. Bird-Dogs with Core Bracing: Train rotational stability and activate the multifidus without placing shear stress on lumbar vertebrae.',
      '3. Face Pulls on Cable Stations: Set the pulley at eye height with a tricep rope, pulling directly towards the bridge of your nose with external rotation to combat rounded shoulders.',
      '4. Barbell Romanian Deadlifts (RDLs): Hinging deeply at the hips while maintaining a neutral spine strengthens the posterior chain and shields against disc compression.',
      '5. Diaphragmatic 360-Degree Breathing: Prioritize intra-abdominal pressure over chest-only breathing to naturally brace your spine under load.'
    ],
    keyTakeaways: [
      'Perform 5 minutes of hip and thoracic mobility before touching barbells.',
      'Incorporate 3 sets of 15 face pulls twice weekly to reverse slouching.',
      'Focus on hip hinges (RDLs) rather than spinal flexion (crunches) for resilient back health.'
    ],
    author: {
      name: 'Coach Avinash Kumar',
      role: 'Head Strength Coach, Sky Fit Gym',
    },
    date: 'March 6, 2026',
    readTime: '4 min read',
    coverImage: '/images/gym/skyfit-strength-area.webp',
    tags: ['Posture', 'Strength', 'AIIMS', 'Mobility', 'Core'],
    featured: true,
  },
  {
    id: 'post-2',
    title: 'The Indian Vegetarian High-Protein Blueprint: Hitting 120g+ Daily in Raipur',
    slug: 'indian-vegetarian-high-protein-blueprint-raipur',
    category: 'nutrition',
    categoryLabel: 'Nutrition Advice',
    excerpt: 'Debunking the myth that vegetarians cannot build dense muscle. Practical, budget-friendly food combinations available right here in Chhattisgarh markets.',
    content: [
      'One of the most frequent questions our trainers hear on the 4th floor is: "Can I hit my protein targets on a pure vegetarian or Sattvic diet?" The answer is an emphatic yes, provided you focus on protein density and essential amino acid profiles.',
      '1. Low-Fat Paneer & Tofu: 100g of low-fat paneer delivers approximately 18–20g of protein. Cube it into air-fried tikka or mix with green bell peppers.',
      '2. Soya Chunks (The Protein Powerhouse): At over 50g of protein per 100g raw weight, textured soy chunks offer unmatched cost-to-protein efficiency. Boil and rinse thoroughly with lemon and spices.',
      '3. Roasted Chana & Sattu Shakes: Traditional Chhattisgarhi sattu mixed with cold water, roasted cumin, and rock salt serves as a fantastic slow-digesting afternoon replenishment.',
      '4. Hung Curd / Greek-Style Dahi: Strain fresh curd through a muslin cloth to double its protein concentration while keeping gut probiotics high.',
      '5. Strategic Whey Protein Supplementation: Adding one scoop (24–27g) of lab-tested whey isolate post-workout bridges any lingering dietary shortfall seamlessly.'
    ],
    keyTakeaways: [
      'Anchor every major meal around 25–30g of protein rather than relying solely on dal.',
      'Combine grains with legumes (like rice with rajma or sattu with curd) for complete amino acid profiles.',
      'Keep track of liquid calories and focus on whole, minimally processed dairy and legumes.'
    ],
    author: {
      name: 'Dr. R. Sharma (Sports Dietetics)',
      role: 'Clinical Nutrition Consultant',
    },
    date: 'March 2, 2026',
    readTime: '5 min read',
    coverImage: '/images/gym/skyfit-weights-zone.webp',
    tags: ['Nutrition', 'Protein', 'Vegetarian', 'Muscle Gain', 'Diet'],
    featured: true,
  },
  {
    id: 'post-3',
    title: '4th Floor Facility Upgrades: Heavy-Duty Shock Flooring & Dumbbells to 50kg',
    slug: '4th-floor-facility-upgrades-dumbbells-flooring',
    category: 'gym-updates',
    categoryLabel: 'Gym Updates',
    excerpt: 'We have upgraded our strength arena at Gagan Regency with high-density vulcanized rubber flooring, new Olympic bumper plates, and extended dumbbell racks.',
    content: [
      'To provide Tatibandh fitness enthusiasts with a world-class training ground, Sky Fit Gym management has completed significant infrastructure upgrades across the 4th-floor facility.',
      '1. Vulcanized Anti-Vibration Rubber Flooring: Engineered specifically to absorb heavy barbell drops during deadlifts and clean-and-press without acoustic feedback to the floors below.',
      '2. Heavy Dumbbell Range Extended to 50kg: Advanced bodybuilders and strength lifters now have access to heavy-duty cast-iron dumbbells with ergonomic knurled grips.',
      '3. Dual Commercial Olympic Squat Cages: Added reinforced spotter safety arms and multi-grip pull-up handles so members never have to wait during peak evening hours.',
      '4. Air Purification & High-Flow Climate Control: Upgraded dual high-CFM exhaust systems and continuous air-conditioning ensuring a fresh, odor-free breathing environment even during packed HIIT sessions.'
    ],
    keyTakeaways: [
      'New dumbbell racks now span from 2.5kg up to 50kg for progressive overload.',
      'Enhanced safety spotter arms on all barbell stations.',
      'Optimized climate control maintains pleasant temperatures year-round.'
    ],
    author: {
      name: 'Sky Fit Management',
      role: 'Facility Operations Team',
    },
    date: 'February 28, 2026',
    readTime: '3 min read',
    coverImage: '/images/gym/skyfit-dumbbells-rack.webp',
    tags: ['Gym Updates', 'Equipment', 'Dumbbells', 'Facility', 'Tatibandh'],
  },
  {
    id: 'post-4',
    title: 'Progressive Overload 101: How to Safely Add Weight Without Plateauing',
    slug: 'progressive-overload-101-guide',
    category: 'fitness-tips',
    categoryLabel: 'Fitness Tips',
    excerpt: 'Adding more iron to the bar is only one of four ways to stimulate muscle hypertrophy. Learn how to progress your lifts safely week after week.',
    content: [
      'Most gym-goers stall after 6 months because they only think about one metric: adding 5kg plates. But progressive overload is the systematic increase of physical stress over time.',
      'Method 1: Increasing Repetitions in Reserve (RIR). If you can do 60kg bench press for 6 reps with 2 in reserve, aim for 8 clean reps before increasing the load.',
      'Method 2: Improving Movement Tempo & Control. Lowering a weight over a 3-second eccentric phase increases mechanical tension far more than bouncing the bar off your chest.',
      'Method 3: Decreasing Rest Intervals. If 90 seconds of rest between squat sets was standard, performing the same volume in 60 seconds increases metabolic stress.',
      'Method 4: Increasing Range of Motion. Achieving deeper squat depth or full deadlift lockout safely recruits more muscle fibers than partial ego lifting.'
    ],
    keyTakeaways: [
      'Track your workouts using the Sky Fit Workout Tracker tab every session.',
      'Only increase weight when you can execute all sets with pristine technique.',
      'Control the eccentric (lowering) phase for maximum hypertrophy stimulus.'
    ],
    author: {
      name: 'Coach Avinash Kumar',
      role: 'Head Strength Coach, Sky Fit Gym',
    },
    date: 'February 22, 2026',
    readTime: '4 min read',
    coverImage: '/images/gym/skyfit-training-zone.webp',
    tags: ['Hypertrophy', 'Strength', 'Squat', 'Bench', 'Technique'],
  },
  {
    id: 'post-5',
    title: 'Hydration & Electrolyte Strategies for Raipur’s Summer & Monsoon Workouts',
    slug: 'hydration-electrolyte-strategies-raipur',
    category: 'nutrition',
    categoryLabel: 'Nutrition Advice',
    excerpt: 'High humidity and ambient heat drastically increase mineral depletion during intense training. Here is how to prevent cramps and maintain peak stamina.',
    content: [
      'Raipur experiences significant heat and humidity during both summer peaks and the monsoon season. When you sweat profusely during a 45-minute CrossFit circuit or heavy deadlift session, you lose vital sodium, potassium, and magnesium.',
      'The 2% Dehydration Penalty: Dropping just 2% of your bodyweight in fluids causes an estimated 15% reduction in muscular endurance and strength output.',
      'The Salt Pinch Protocol: Add a pinch of Himalayan pink salt and freshly squeezed lemon juice to 500ml of room-temperature water 30 minutes before your workout.',
      'Intra-Workout Coconut Water: Tender coconut water is nature’s optimal isotonic beverage, rich in potassium and gentle on the stomach during intense sets.',
      'Post-Workout Recovery Formula: Rehydrate with 1.5 times the fluid weight lost within 2 hours, ensuring sodium is replenished alongside carbohydrates.'
    ],
    keyTakeaways: [
      'Drink 500ml of water with a pinch of electrolyte salt 30 minutes before training.',
      'Avoid sugary sodas or carbonated energy drinks before cardio sessions.',
      'Water alone does not cure muscle cramps—electrolytes are mandatory.'
    ],
    author: {
      name: 'Dr. R. Sharma (Sports Dietetics)',
      role: 'Clinical Nutrition Consultant',
    },
    date: 'February 15, 2026',
    readTime: '4 min read',
    coverImage: '/images/gym/skyfit-cardio-row.webp',
    tags: ['Hydration', 'Electrolytes', 'Cardio', 'Endurance', 'Raipur Weather'],
  },
  {
    id: 'post-6',
    title: 'AIIMS Healthcare Staff & Student Fitness Program: Timings & Special Discounts',
    slug: 'aiims-raipur-staff-student-fitness-program',
    category: 'gym-updates',
    categoryLabel: 'Gym Updates',
    excerpt: 'Located directly opposite Gate No. 1 of AIIMS Raipur, Sky Fit Gym announces priority batch slots and special fee subsidies for medical interns, residents, and nursing officers.',
    content: [
      'Due to the demanding rotational shifts and unpredictable emergency duties of our healthcare neighbors at AIIMS Raipur, Sky Fit Gym has formalized custom membership benefits.',
      '1. Early Bird Shift (06:00 AM – 09:30 AM): Perfect for night-shift doctors coming off duty or nurses preparing for morning rounds.',
      '2. Extended Late Evening Access: Open until 10:00 PM Monday through Saturday so emergency medical staff can decompress with a workout after long surgical shifts.',
      '3. Verified Medical Discount: Bring your AIIMS Raipur Employee ID or MBBS Student ID card to reception to unlock an exclusive 10% institutional concession on quarterly, 6-month, and annual plans.',
      '4. Flexible Freeze Policy: We understand medical exams and outstation postings happen. Members can pause their plan for up to 30 days without financial penalty.'
    ],
    keyTakeaways: [
      'Valid AIIMS ID unlocks exclusive tier pricing on all long-term memberships.',
      'Complimentary workout freeze privilege during hospital exam and posting cycles.',
      'Literally 2 minutes walking distance from AIIMS Gate No. 1 across GE Road.'
    ],
    author: {
      name: 'Sky Fit Management',
      role: 'Community Outreach',
    },
    date: 'February 10, 2026',
    readTime: '3 min read',
    coverImage: '/images/gym/skyfit-google-map-main.webp',
    tags: ['AIIMS Raipur', 'Medical Perks', 'Discounts', 'Membership', 'Tatibandh'],
  },
  {
    id: 'post-7',
    title: 'Weekend High-Energy Zumba Jam: New Sunday Morning Batch Announced',
    slug: 'weekend-zumba-jam-sunday-morning-batch',
    category: 'gym-updates',
    categoryLabel: 'Gym Updates',
    excerpt: 'Shake off the week’s stress with high-octane Latin and Bollywood beats! Our licensed ZIN instructors are launching an expanded Sunday 07:00 AM aerobic dance session.',
    content: [
      'By popular member demand, our aerobic dance studio on the 4th floor is expanding its weekend schedule with a dedicated 90-minute Sunday Morning Zumba Jam.',
      'Why Zumba is a Premier Conditioning Tool: A single 60-minute session burns between 500 to 800 calories while improving cardiovascular health, rhythm, and mental endorphins.',
      'No Dance Background Needed: All routines are designed with easy-to-follow, progressive choreographies suitable for beginners and seasoned fitness enthusiasts alike.',
      'Air-Conditioned Wooden Sprung Floor: Protect your knees and ankles with our specialized high-rebound flooring engineered for dynamic plyometrics.',
      'Complimentary for Active Members: Sunday Zumba Jam is included at no additional charge for all 3-month, 6-month, and 12-month Sky Fit members.'
    ],
    keyTakeaways: [
      'Sunday Morning Zumba Jam begins promptly at 07:00 AM every weekend.',
      'Included free of cost with standard quarterly, half-yearly, and annual plans.',
      'Hydration station and post-session stretch routine included.'
    ],
    author: {
      name: 'Pooja Verma (ZIN)',
      role: 'Certified Zumba & Aerobics Lead',
    },
    date: 'February 4, 2026',
    readTime: '3 min read',
    coverImage: '/images/gym/skyfit-cover-entry.webp',
    tags: ['Zumba', 'Aerobics', 'Cardio Dance', 'Weekend Batch', 'Weight Loss'],
  },
  {
    id: 'post-8',
    title: 'Creatine Monohydrate Decoded: Myths vs Medical Science',
    slug: 'creatine-monohydrate-decoded-science',
    category: 'nutrition',
    categoryLabel: 'Nutrition Advice',
    excerpt: 'Is creatine safe for your kidneys? Does it cause hair loss? We examine clinical research to give you the clear truth about the world’s most researched supplement.',
    content: [
      'Creatine is widely misunderstood, despite being backed by over 500 peer-reviewed clinical studies. Here is what science actually says about this powerhouse compound.',
      'How It Works: Creatine stores phosphocreatine in muscle tissue, enabling faster regeneration of ATP (adenosine triphosphate) during explosive efforts like a 1RM squat or 100m sprint.',
      'Myth 1: "It Damages Healthy Kidneys." Multiple longitudinal studies show that 3–5g daily has zero negative effect on glomerular filtration rates in individuals without pre-existing renal disease.',
      'Myth 2: "It Causes Fat Gain." The initial 1–2kg weight increase is intracellular water retention inside muscle cells, which actually improves protein synthesis and muscular fullness.',
      'Optimal Dosage Protocol: You do NOT need an aggressive 20g loading phase. Simply take 3–5g of micronized creatine monohydrate once daily with a glass of water or carbohydrate beverage.'
    ],
    keyTakeaways: [
      'Creatine monohydrate is safe, effective, and extensively researched.',
      'Take 3–5 grams daily consistently at any time of day; timing is secondary to consistency.',
      'Maintain adequate daily hydration of at least 3 to 4 liters.'
    ],
    author: {
      name: 'Dr. R. Sharma (Sports Dietetics)',
      role: 'Clinical Nutrition Consultant',
    },
    date: 'January 28, 2026',
    readTime: '5 min read',
    coverImage: '/images/gym/skyfit-machine-circuits.webp',
    tags: ['Creatine', 'Supplements', 'Science', 'Recovery', 'Strength'],
  },
];

export const QUICK_FITNESS_TIPS = [
  '💧 Drink 500ml water immediately upon waking to kickstart metabolic rate and cellular hydration.',
  '🏋️‍♂️ Always warm up with dynamic stretches (arm circles, bodyweight squats) rather than cold static stretches.',
  '🥩 Target 1.6g to 2.2g of protein per kilogram of target body weight for lean muscle recovery.',
  '😴 7 to 8 hours of deep sleep is where 90% of muscle tissue repair and hormone regulation occurs.',
  '⏱️ Keep rest periods between 90–120 seconds on heavy compound lifts like deadlifts and squats for optimal neural recovery.',
  '👟 Never squat or deadlift in soft-cushioned running shoes; use flat, solid-soled footwear or lift barefoot on our rubber turf.'
];
