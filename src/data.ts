import { FeatureCard, TimelineStep, PricingPlan, Testimonial } from './types';

export const FEATURE_CARDS: FeatureCard[] = [
  {
    id: 'trip_planner',
    title: 'AI Trip Planner',
    hindiTitle: 'एआई ट्रिप प्लानर',
    description: 'Custom day-by-day itineraries tailoring Ladakh road trips, Goa beaches, or Kerala backwaters to your exact pace and style.',
    iconName: 'Sparkles',
    tag: 'Popular'
  },
  {
    id: 'train_tracker',
    title: 'Bharat Train Tracker',
    hindiTitle: 'भारत ट्रैन ट्रैकर',
    description: 'Smart IRCTC companion: predict delays, suggest optimal routes, and get dynamic updates on platforms and Tatkal windows.',
    iconName: 'Train',
    tag: 'Desi Fav'
  },
  {
    id: 'food_budget',
    title: 'Street Food Budget',
    hindiTitle: 'स्ट्रीट फ़ूड बजट',
    description: 'Eat absolute paisa-vasool! Clean, certified, high-rated local street food guides (chaat, momos, filter coffee) inside your budget.',
    iconName: 'UtensilsCrossed',
    tag: 'Pure Taste'
  },
  {
    id: 'concierge',
    title: 'AI Concierge Globi',
    hindiTitle: 'गोबी एआई साथी',
    description: 'Your multilingual Desi buddy who understands "adjust kar lenge", drafts bargaining scripts, and advises on local scams.',
    iconName: 'MessageSquare',
    tag: 'Smart Assistant'
  },
  {
    id: 'festival_alerts',
    title: 'Festival Travel Alerts',
    hindiTitle: 'त्यौहार अलर्ट',
    description: 'Plan around Grand Durga Puja in Kolkata, Vrindavan Holi, or Ladakh Monasteries with auto-crowd forecasting and guides.',
    iconName: 'CalendarDays',
    tag: 'Must Have'
  },
  {
    id: 'itineraries',
    title: 'Email Itineraries',
    hindiTitle: 'ईमेल यात्रा कार्यक्रम',
    description: 'Simply forward your tickets or hotel bookings to WanderWise, and watch them stitch into a beautiful visual roadmap.',
    iconName: 'MailCheck',
    tag: 'Automation'
  }
];

export const TIMELINE_STEPS: TimelineStep[] = [
  {
    step: 1,
    title: 'Set Your Budget & Vibe',
    description: 'Select your travel mode: standard, luxury backpacker, or "mummy-approved" family saver. Set your daily limits in INR or local currency.',
    badge: 'Step 1'
  },
  {
    step: 2,
    title: 'Consult Globi AI',
    description: 'Chat in English, Hindi, Hinglish, or Tamil. Get immediate itineraries and answers to local questions like "Kochi ferry timings?".',
    badge: 'Step 2'
  },
  {
    step: 3,
    title: 'Stash Your Bookings',
    description: 'Link your railway charts, flights, and stay confirmations. Everything gets compiled into a clean local visual database.',
    badge: 'Step 3'
  },
  {
    step: 4,
    title: 'Wander Sans Worry!',
    description: 'Step out with confidence. Enjoy offline-first map widgets, real-time safety tracking, and share live location status with family.',
    badge: 'Step 4'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Yatri',
    price: '₹0',
    billing: 'Free forever',
    features: [
      '1 AI Active Itinerary at a time',
      'Street Food Cleanliness & Budget Index',
      'Standard Live IRCTC Train Monitoring',
      'Shared Web Itinerary view',
      'Standard community support'
    ],
    ctaText: 'Start Free Planning',
    isPopular: false,
    highlightColor: 'border-slate-200'
  },
  {
    name: 'Explorer',
    price: '₹299',
    billing: 'per month',
    features: [
      'Unlimited Active AI Itineraries',
      'Full Chat with Globi AI Concierge',
      'Bargaining Assist & Regional Translation',
      'Offline-First App Storage mode',
      '"Mummy-Approved" Automatic SOS SMS Alerts',
      'Ad-free clean navigation interface'
    ],
    ctaText: 'Claim 7-Day Free Trial',
    isPopular: true,
    highlightColor: 'border-teal-500 ring-2 ring-teal-500/20'
  },
  {
    name: 'Wanderer',
    price: '₹599',
    billing: 'per month',
    features: [
      'Everything in Explorer tier',
      'Tatkal Booking Ticket Helper Alerts',
      'Airport Lounge Access Advisor (India & Intl)',
      'Global multi-currency bank fee estimator',
      'Auto Visa Document Checker',
      'Custom styled PDF/Printable Itineraries'
    ],
    ctaText: 'Upgrade to Wanderer',
    isPopular: false,
    highlightColor: 'border-slate-200'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Rohan Sharma',
    location: 'New Delhi',
    text: 'Globi saved me ₹3,500 in Kochi! It literally told me how to politely reject overpriced auto scams and use the water metro instead. Absolutely brilliant.',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&h=150&q=80',
    tag: 'Solo Budget Backpacker'
  },
  {
    name: 'Ananya Iyer',
    location: 'Bengaluru',
    text: 'Stitching Durga Puja event hops in Kolkata seemed impossible. This app designed an automated schedule that factored in road closures and recommended perfect kathi roll stalls nearby.',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
    tag: 'Cultural Enthusiast'
  },
  {
    name: 'Kabir Mehta',
    location: 'Mumbai',
    text: 'The Train Tracker coupled with local budget street-food hygiene filters makes travel so stress-free. My kids love exploring with the offline guides. Highly recommended for family trips!',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
    tag: 'Family Planner'
  }
];
