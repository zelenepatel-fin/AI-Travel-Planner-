export type View = 'landing' | 'auth' | 'onboarding' | 'app';

export type Tab = 'dashboard' | 'trips' | 'explore' | 'concierge' | 'profile';

export interface UserProfile {
  name: string;
  dob?: string;
  homeCity?: string;
  currency?: string;
  travelStyle?: string;
  tripDuration?: string;
  budgetTier?: string;
  accommodation?: string[];
  companions?: string;
  foodPrefs?: string;
  interests?: string[];
  languages?: string[];
  mobility?: string;
  festivalInterests?: string[];
  trainMode?: boolean;
  travelPersona: string;
  dailyBudget?: string;
  budgetSplit?: {
    stay: number;
    food: number;
    transport: number;
    activities: number;
    shopping: number;
  };
  avatarUrl: string;
  bharatMode: boolean;
  hometown: string;
}

export interface FeatureCard {
  id: string;
  title: string;
  hindiTitle?: string;
  description: string;
  iconName: string;
  tag?: string;
}

export interface TimelineStep {
  step: number;
  title: string;
  description: string;
  badge?: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  billing: string;
  features: string[];
  ctaText: string;
  isPopular: boolean;
  highlightColor: string;
}

export interface Testimonial {
  name: string;
  location: string;
  text: string;
  avatarUrl: string;
  tag: string;
}
