export type PageId =
  | 'home'
  | 'about'
  | 'programs'
  | 'schedule'
  | 'memberships'
  | 'calculator'
  | 'tracker'
  | 'reviews'
  | 'gallery'
  | 'location'
  | 'faqs'
  | 'blog'
  | 'privacy'
  | 'terms'
  | 'not-found';

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: 'fitness-tips' | 'nutrition' | 'gym-updates';
  categoryLabel: string;
  excerpt: string;
  content: string[];
  keyTakeaways: string[];
  author: {
    name: string;
    role: string;
    avatar?: string;
  };
  date: string;
  readTime: string;
  coverImage: string;
  tags: string[];
  featured?: boolean;
}

export interface FAQItem {
  id: string;
  category: 'membership' | 'training' | 'facilities' | 'general';
  categoryLabel: string;
  question: string;
  answer: string;
  badge?: string;
}

export interface GymProgram {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  tag: string;
  bgImage: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  date: string;
  text: string;
  avatarColor: string;
  verified: boolean;
  highlight?: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  duration: string;
  price: string;
  originalPrice?: string;
  badge?: string;
  popular?: boolean;
  description: string;
  features: string[];
}

export interface ScheduleSlot {
  time: string;
  title: string;
  category: 'Gym' | 'CrossFit' | 'Zumba' | 'Personal Training';
  intensity: 'Low' | 'Medium' | 'High';
  trainer: string;
  days: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'floor' | 'equipment' | 'training' | 'zumba';
  imageUrl: string;
  caption: string;
  source?: string;
  sourceUrl?: string;
  aspect?: 'wide' | 'square' | 'tall';
}

export interface TrialBooking {
  name: string;
  phone: string;
  email?: string;
  goal: string;
  preferredTime: string;
  experienceLevel: string;
  date: string;
  notes?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
  action?: 'book_pass' | 'call' | 'schedule';
}

export type MuscleGroup =
  | 'Chest'
  | 'Back'
  | 'Legs'
  | 'Shoulders'
  | 'Arms'
  | 'Core'
  | 'Full Body';

export interface WorkoutSet {
  id: string;
  setNumber: number;
  weightKg: number;
  reps: number;
  completed: boolean;
}

export interface WorkoutExerciseLog {
  id: string;
  exerciseName: string;
  muscleGroup: MuscleGroup;
  date: string; // YYYY-MM-DD
  sets: WorkoutSet[];
  notes?: string;
  createdAt: number;
}

export type FitnessGoalType = 'fat_loss' | 'muscle_gain' | 'recomp' | 'fitness';

export interface GoalProgressEntry {
  id: string;
  date: string; // YYYY-MM-DD
  weightKg: number;
  bodyFatPercent: number;
  notes?: string;
  waistCm?: number;
  chestCm?: number;
  armsCm?: number;
}

export interface MemberGoalProfile {
  name: string;
  goalType: FitnessGoalType;
  startingWeightKg: number;
  targetWeightKg: number;
  startingBodyFatPercent: number;
  targetBodyFatPercent: number;
  heightCm: number;
  startDate: string;
  targetDate: string;
}


