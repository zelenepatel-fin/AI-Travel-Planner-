import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building, MapPin, Compass, Train, ShieldCheck, ChevronRight, 
  ChevronLeft, Users, Calendar, Coins, Heart, Apple, Landmark, Trophy, CheckCircle
} from 'lucide-react';

interface OnboardingWizardProps {
  initialName: string;
  onFinish: (profile: any) => void;
  bharatMode: boolean;
}

const CITY_SUGGESTIONS = [
  'Mumbai', 'Delhi', 'Bengaluru', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 
  'Jaipur', 'Ahmedabad', 'Surat', 'Varanasi', 'Goa', 'Leh', 'Kochi', 'Shimla', 
  'Agra', 'New York', 'London', 'Paris', 'Tokyo', 'Dubai', 'Sydney', 'Singapore'
];

interface TravelStyleCard {
  id: string;
  emoji: string;
  title: string;
  desc: string;
}

const TRAVEL_STYLES: TravelStyleCard[] = [
  { id: 'Adventure', emoji: '🧗', title: 'Adventure', desc: 'Outdoors, trekking & pure adrenaline thrills' },
  { id: 'Relaxation', emoji: '🏖️', title: 'Relaxation', desc: 'Beaches, spas, scenic views & leisure times' },
  { id: 'Cultural', emoji: '🕌', title: 'Cultural', desc: 'Sars, history, art & deep heritage exploration' },
  { id: 'Foodie', emoji: '🍲', title: 'Foodie', desc: 'Culinary walks, local street sweets & spices' },
  { id: 'Backpacker', emoji: '🎒', title: 'Backpacker', desc: 'Utmost savings, off-grid spots & hostel stories' },
  { id: 'Luxury', emoji: '💎', title: 'Luxury', desc: 'Bespoke retreats, high-end stays & supreme comfort' }
];

const BUDGET_TIERS = [
  { id: 'Budget', title: 'Budget', range: '₹500–₹1,500/day', desc: 'Paisa-vasool lodging & local local street feasts' },
  { id: 'Mid-range', title: 'Mid-range', range: '₹1,500–₹4,000/day', desc: '3-star hotels, boutique stays & reliable autos' },
  { id: 'Luxury', title: 'Luxury', range: '₹4,000+/day', desc: 'Premium resorts, private cabs & curated safaris' }
];

export const OnboardingWizard: React.FC<OnboardingWizardProps> = ({
  initialName,
  onFinish,
  bharatMode
}) => {
  const [step, setStep] = useState(1);
  
  // Step 1 States
  const [name, setName] = useState(initialName || 'Yatri');
  const [dob, setDob] = useState('2000-01-01');
  const [homeCity, setHomeCity] = useState('');
  const [citySuggestions, setCitySuggestions] = useState<string[]>([]);
  const [currency, setCurrency] = useState('INR'); // INR, USD, EUR, GBP

  // Step 2 States
  const [travelStyle, setTravelStyle] = useState('Cultural');
  const [tripDuration, setTripDuration] = useState('4–5 Days');
  const [trainMode, setTrainMode] = useState(false);

  // Step 3 States
  const [budgetTier, setBudgetTier] = useState('Budget');
  const [accommodation, setAccommodation] = useState<string[]>(['Homestay']);
  const [companions, setCompanions] = useState('Solo');

  // Step 4 States
  const [foodPrefs, setFoodPrefs] = useState('No Preference');
  const [interests, setInterests] = useState<string[]>(['Heritage', 'Street Food']);
  const [languages, setLanguages] = useState<string[]>(['Hindi', 'English']);
  const [mobility, setMobility] = useState('Moderate'); // Low, Moderate, High
  const [festivalInterests, setFestivalInterests] = useState<string[]>(['Diwali']);

  // Summary State
  const [showSummary, setShowSummary] = useState(false);
  const [finalProfile, setFinalProfile] = useState<any>(null);

  // Address dynamic search filter for city suggestions
  useEffect(() => {
    if (!homeCity) {
      setCitySuggestions([]);
      return;
    }
    const filtered = CITY_SUGGESTIONS.filter(city => 
      city.toLowerCase().startsWith(homeCity.toLowerCase()) && 
      city.toLowerCase() !== homeCity.toLowerCase()
    );
    setCitySuggestions(filtered);
  }, [homeCity]);

  // Accommodations multi-select toggle
  const toggleAccom = (item: string) => {
    if (accommodation.includes(item)) {
      setAccommodation(accommodation.filter(i => i !== item));
    } else {
      setAccommodation([...accommodation, item]);
    }
  };

  // Interests multi-select toggle
  const toggleInterest = (item: string) => {
    if (interests.includes(item)) {
      setInterests(interests.filter(i => i !== item));
    } else {
      setInterests([...interests, item]);
    }
  };

  // Languages multi-select toggle
  const toggleLang = (item: string) => {
    if (languages.includes(item)) {
      setLanguages(languages.filter(i => i !== item));
    } else {
      setLanguages([...languages, item]);
    }
  };

  // Festivals multi-select toggle
  const toggleFestival = (item: string) => {
    if (festivalInterests.includes(item)) {
      setFestivalInterests(festivalInterests.filter(i => i !== item));
    } else {
      setFestivalInterests([...festivalInterests, item]);
    }
  };

  const calculateResults = () => {
    // 1. Calculate travelPersona
    let suffix = 'Globetrotter 🌐';
    if (trainMode) {
      suffix = 'Rail Explorer 🛤️';
    } else if (travelStyle === 'Backpacker') {
      suffix = 'Vagabond 🎒';
    } else if (travelStyle === 'Adventure') {
      suffix = 'Thrillseeker 🧗';
    } else if (budgetTier === 'Luxury') {
      suffix = 'Maharaja Voyager 👑';
    }
    const travelPersona = `${travelStyle} ${budgetTier} ${suffix}`;

    // 2. Calculate dailyBudget
    let dailyBudgetVal = 1000;
    if (budgetTier === 'Mid-range') dailyBudgetVal = 2750;
    if (budgetTier === 'Luxury') dailyBudgetVal = 6000;

    // Convert dailyBudget based on chosen currency
    let formattedBudget = `₹${dailyBudgetVal.toLocaleString('en-IN')}`;
    if (currency === 'USD') {
      const budgetUsd = Math.round(dailyBudgetVal / 83);
      formattedBudget = `$${budgetUsd}`;
    } else if (currency === 'EUR') {
      const budgetEur = Math.round(dailyBudgetVal / 90);
      formattedBudget = `€${budgetEur}`;
    } else if (currency === 'GBP') {
      const budgetGbp = Math.round(dailyBudgetVal / 105);
      formattedBudget = `£${budgetGbp}`;
    }

    // 3. Setup standard budgetSplit ratio
    const budgetSplit = { stay: 35, food: 30, transport: 15, activities: 15, shopping: 5 };

    const profileData = {
      name,
      dob,
      homeCity: homeCity || 'Bengaluru',
      currency,
      travelStyle,
      tripDuration,
      budgetTier,
      accommodation,
      companions,
      foodPrefs,
      interests,
      languages,
      mobility,
      festivalInterests,
      trainMode,
      travelPersona,
      dailyBudget: formattedBudget,
      budgetSplit,
      avatarUrl: `https://images.unsplash.com/photo-${getAvatarHash(name)}?auto=format&fit=crop&w=150&h=150&q=80`,
      bharatMode: trainMode || bharatMode
    };

    setFinalProfile(profileData);
    setShowSummary(true);
  };

  const getAvatarHash = (userName: string) => {
    const isYatri = userName.toLowerCase().includes('yatri');
    return isYatri 
      ? '1535713875002-d1d0cf377fde' // Friendly adventurer avatar
      : '1544005313-94ddf0286df2'; // Beautiful default profile face
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      calculateResults();
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleComplete = () => {
    onFinish(finalProfile);
  };

  return (
    <div className="min-h-[90vh] bg-gradient-to-b from-[#F8F9FA] to-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        
        {/* Progress header */}
        {!showSummary && (
          <div className="mb-8">
            <div className="flex items-center justify-between text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">
              <span>{bharatMode ? `कदम ${step} / ४` : `Step ${step} of 4`}</span>
              <span>{Math.round((step / 4) * 105)}% {bharatMode ? 'पूरा' : 'Complete'}</span>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden shadow-inner">
              <div 
                className="h-full bg-gradient-to-r from-[#14B8A6] to-[#FF9933] transition-all duration-300"
                style={{ width: `${(step / 4) * 100}%` }}
              ></div>
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          {!showSummary ? (
            <motion.div 
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl p-8 border border-gray-150 shadow-xl"
            >
              
              {/* STEP 1: BASICS */}
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-3xl font-display font-black text-[#1A1A2E] leading-tight">
                      {bharatMode ? 'आइए आपकी यात्रा शैली जानें ✈️' : "Let's align your basics 🌍"}
                    </h2>
                    <p className="text-sm text-gray-500 font-medium mt-1">
                      {bharatMode ? 'आपकी सुरक्षा और सुविधा के लिए बुनियादी विवरण दर्ज करें।' : 'Provide core inputs so we can customize safety, budget metrics and listings.'}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                        {bharatMode ? 'आपका पूरा नाम' : 'Full Name'}
                      </label>
                      <input 
                        type="text" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-150 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/50 font-bold text-[#1A1A2E]"
                        required
                      />
                    </div>

                    {/* DOB */}
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                        {bharatMode ? 'जन्म तिथि' : 'Date of Birth'}
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-gray-400 pointer-events-none" />
                        <input 
                          type="date" 
                          value={dob}
                          onChange={(e) => setDob(e.target.value)}
                          className="w-full bg-gray-50 border border-gray-150 rounded-2xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/50 font-medium text-[#1A1A2E]"
                          required
                        />
                      </div>
                    </div>

                    {/* Home City with Autocomplete Suggestions */}
                    <div className="relative">
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                        {bharatMode ? 'गृह नगर (Home City)' : 'Home City'}
                      </label>
                      <div className="relative">
                        <MapPin className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-gray-400 pointer-events-none" />
                        <input 
                          type="text" 
                          value={homeCity}
                          onChange={(e) => setHomeCity(e.target.value)}
                          placeholder="e.g. Mumbai, Delhi, Bengaluru..."
                          className="w-full bg-gray-50 border border-gray-150 rounded-2xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/50 font-medium text-[#1A1A2E]"
                          required
                        />
                      </div>
                      
                      {/* Suggestion Dropdown */}
                      {citySuggestions.length > 0 && (
                        <div className="absolute left-0 right-0 mt-1 bg-white border border-gray-150 rounded-2xl shadow-lg z-50 max-h-48 overflow-y-auto">
                          {citySuggestions.map((city, i) => (
                            <button
                              key={i}
                              type="button"
                              onClick={() => {
                                setHomeCity(city);
                                setCitySuggestions([]);
                              }}
                              className="w-full text-left px-4 py-2.5 hover:bg-gray-50 text-xs text-[#1A1A2E] font-semibold border-b border-gray-50 last:border-b-0"
                            >
                              📍 {city}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Preferred Currency Segment */}
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 text-left">
                        {bharatMode ? 'पसंदीदा मुद्रा' : 'Preferred Currency'}
                      </label>
                      <div className="grid grid-cols-4 gap-2 bg-gray-50 p-1.5 rounded-2xl border border-gray-150">
                        {['INR', 'USD', 'EUR', 'GBP'].map((curr) => (
                          <button
                            key={curr}
                            type="button"
                            onClick={() => setCurrency(curr)}
                            className={`py-2 text-xs font-black rounded-xl transition-all cursor-pointer ${
                              currency === curr
                                ? 'bg-[#1A1A2E] text-white shadow'
                                : 'text-gray-500 hover:text-[#1A1A2E]'
                            }`}
                          >
                            {curr === 'INR' ? '₹ INR' : curr === 'USD' ? '$ USD' : curr === 'EUR' ? '€ EUR' : '£ GBP'}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: TRAVEL STYLE */}
              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-3xl font-display font-black text-[#1A1A2E] leading-tight">
                      {bharatMode ? 'अपना यात्रा स्टाइल चुनें 🧭' : 'Pick your Travel Style'}
                    </h2>
                    <p className="text-sm text-gray-500 font-medium mt-1">
                      {bharatMode ? 'अपनी पसंदीदा यात्रा शैली और अवधि चुनें।' : 'Pick what matches your core vibe & average stay times.'}
                    </p>
                  </div>

                  {/* Travel Style Grid */}
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
                      {bharatMode ? 'यात्रा शैली (चुनें एक)' : 'Travel Style (Pick One)'}
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                      {TRAVEL_STYLES.map((style) => (
                        <button
                          key={style.id}
                          type="button"
                          onClick={() => setTravelStyle(style.id)}
                          className={`p-4 rounded-2xl text-left border-2 transition-all cursor-pointer flex flex-col justify-between h-36 ${
                            travelStyle === style.id
                              ? 'border-[#14B8A6] bg-teal-500/5 shadow-md shadow-teal-500/5'
                              : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50/50'
                          }`}
                        >
                          <span className="text-2xl">{style.emoji}</span>
                          <div>
                            <h4 className="font-bold text-sm text-[#1A1A2E]">{style.title}</h4>
                            <p className="text-[10px] text-gray-500 mt-1 line-clamp-2 font-medium">{style.desc}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Trip Duration Chips */}
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
                      {bharatMode ? 'आमतौर पर यात्रा की अवधि' : 'Preferred Trip Duration'}
                    </label>
                    <div className="flex flex-wrap gap-2.5">
                      {['Weekend Getaway', '4–5 Days', '1 Week', '2 Weeks', '1 Month+'].map((dur) => (
                        <button
                          key={dur}
                          type="button"
                          onClick={() => setTripDuration(dur)}
                          className={`px-4.5 py-2.5 rounded-full text-xs font-bold transition-all border cursor-pointer ${
                            tripDuration === dur
                              ? 'bg-[#1A1A2E] text-white border-[#1A1A2E] shadow-sm'
                              : 'bg-white text-gray-600 border-gray-150 hover:bg-gray-50'
                          }`}
                        >
                          {dur}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Train Mode Toggle Button */}
                  <div className="p-4 bg-blue-50/40 rounded-2xl border border-blue-150/40 flex items-center justify-between">
                    <div className="flex items-center space-x-3.5">
                      <div className="h-10 w-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md">
                        <Train className="h-5.5 w-5.5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-xs text-blue-900 uppercase tracking-widest">{bharatMode ? 'भारत ट्रेन मोड' : 'Activate Bharat Train Mode'}</h4>
                        <p className="text-xs text-blue-700/80 mt-0.5 font-medium">{bharatMode ? 'ट्रेन टिकट की जाँच, तत्काल स्टेटस और रेलवे सेफ्टी एक्टिव करे।' : 'I mostly travel by train. Activates live status, Tatkal guides, and rail safety alerts.'}</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setTrainMode(!trainMode)}
                      className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                        trainMode ? 'bg-blue-600' : 'bg-gray-200'
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                          trainMode ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: BUDGET & STAY */}
              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-3xl font-display font-black text-[#1A1A2E] leading-tight">
                      {bharatMode ? 'बजट और स्टे विवरण 🪙' : "Budget & Accommodation"}
                    </h2>
                    <p className="text-sm text-gray-500 font-medium mt-1">
                      {bharatMode ? 'अपनी बजट क्षमता और ठहरने की शैली चुनें।' : 'Outline your spending styles and hotel priorities.'}
                    </p>
                  </div>

                  {/* Budget Tier custom picker */}
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
                      {bharatMode ? 'दैनिक बजट सीमा (चुनें एक)' : 'Daily Budget Margin (Pick One)'}
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {BUDGET_TIERS.map((tier) => (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => setBudgetTier(tier.id)}
                          className={`p-5 rounded-2xl text-left border-2 transition-all cursor-pointer h-38 flex flex-col justify-between ${
                            budgetTier === tier.id
                              ? 'border-[#14B8A6] bg-[#14B8A6]/5 shadow-sm'
                              : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50/50'
                          }`}
                        >
                          <div>
                            <span className="text-[10px] font-black uppercase text-gray-400 block tracking-widest">{tier.title}</span>
                            <span className="font-display font-extrabold text-lg text-[#1A1A2E] mt-1 block">{tier.range}</span>
                          </div>
                          <p className="text-[10px] text-gray-500 line-clamp-2 mt-2 font-semibold leading-normal">{tier.desc}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Accommodation Multi Select */}
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
                      {bharatMode ? 'पसंदीदा ठहरने की जगहें (मल्टी-सिलेक्ट)' : 'Accommodation Preference (Multi-Select)'}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {['Dharamshala', 'Budget Hotel', '3-Star Hotel', 'Homestay', 'Airbnb', 'Resort'].map((item) => {
                        const isSelected = accommodation.includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleAccom(item)}
                            className={`px-4.5 py-2.5 rounded-2xl text-xs font-black transition-all border cursor-pointer ${
                              isSelected
                                ? 'bg-[#14B8A6] text-white border-[#14B8A6] shadow-sm'
                                : 'bg-white text-gray-600 border-gray-150 hover:bg-gray-50'
                            }`}
                          >
                            🏠 {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Travel Companions */}
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
                      {bharatMode ? 'किसके साथ यात्रा कर रहे हैं?' : 'Travel Companions'}
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {['Solo', 'Couple', 'Family', 'Friends group'].map((item) => {
                        const isSelected = companions === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setCompanions(item)}
                            className={`p-3 rounded-2xl text-center border font-bold transition-all cursor-pointer text-xs flex flex-col items-center justify-center space-y-1.5 ${
                              isSelected
                                ? 'bg-[#1A1A2E] text-white border-[#1A1A2E] shadow'
                                : 'bg-white text-gray-600 border-gray-150 hover:bg-gray-50'
                            }`}
                          >
                            <Users className="h-4.5 w-4.5" />
                            <span>{item}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                </div>
              )}

              {/* STEP 4: PREFERENCES & RESTRICTIONS */}
              {step === 4 && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-3xl font-display font-black text-[#1A1A2E] leading-tight">
                      {bharatMode ? 'प्राथमिकताएं और रुचियां 🍽️' : 'Food & Travel Interests'}
                    </h2>
                    <p className="text-sm text-gray-500 font-medium mt-1">
                      {bharatMode ? 'भोजन शैली, त्यौहार रुचि, भाषा और गतिशीलता चुनें।' : 'Tailor specific hygiene, festivals modes and languages guidelines.'}
                    </p>
                  </div>

                  {/* Food preference chips (one pick) */}
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
                      {bharatMode ? 'भोजन की प्राथमिकता' : 'Food Preference'}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {['No Preference', 'Vegetarian', 'Jain', 'Vegan', 'Halal', 'Non-veg only'].map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setFoodPrefs(item)}
                          className={`px-4 py-2.5 rounded-full text-xs font-bold transition-all border cursor-pointer ${
                            foodPrefs === item
                              ? 'bg-amber-500 text-white border-amber-500 shadow-sm font-black'
                              : 'bg-white text-gray-600 border-gray-150 hover:bg-gray-50'
                          }`}
                        >
                          🍲 {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Interest Chips */}
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 text-left">
                      {bharatMode ? 'मुख्य रुचियां (मल्टी-सिलेक्ट)' : 'Travel Interests (Multi-Select)'}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {['Beaches', 'Mountains', 'Heritage', 'Street Food', 'Nightlife', 'Wildlife', 'Adventure Sports', 'Pilgrimage', 'Forts & Palaces'].map((item) => {
                        const isSelected = interests.includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleInterest(item)}
                            className={`px-3.5 py-2 rounded-2xl text-xs font-semibold border transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-[#14B8A6] text-white border-[#14B8A6] shadow-sm font-bold'
                                : 'bg-white text-gray-600 border-gray-150 hover:bg-gray-50'
                            }`}
                          >
                            ✨ {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Languages Spoken */}
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
                      {bharatMode ? 'बोली जाने वाली भाषाएं (मल्टी-सिलेक्ट)' : 'Languages Spoken (Multi-Select)'}
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {['Hindi', 'English', 'Tamil', 'Telugu', 'Kannada', 'Bengali', 'Marathi', 'Gujarati'].map((item) => {
                        const isSelected = languages.includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleLang(item)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-[#1A1A2E] text-white border-[#1A1A2E] font-bold'
                                : 'bg-white text-gray-500 border-gray-150 hover:bg-gray-50'
                            }`}
                          >
                            🗣️ {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Festival Travel Interests */}
                  <div>
                    <label className="block text-xs font-bold text-amber-600 uppercase tracking-wider mb-3 flex items-center space-x-1.5">
                      <span>🎉</span>
                      <span>{bharatMode ? 'भारतीय त्यौहार यात्रा रुचियां (मल्टी-सिलेक्ट)' : 'Festival Travel Interests (Multi-Select)'}</span>
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {['Holi', 'Diwali', 'Durga Puja', 'Pushkar Fair', 'Hornbill Festival', 'Sunburn Goa'].map((item) => {
                        const isSelected = festivalInterests.includes(item);
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => toggleFestival(item)}
                            className={`px-4 py-2.5 rounded-2xl text-xs font-bold border transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-[#FF9933]/15 text-[#FF9933] border-[#FF9933]/40'
                                : 'bg-white text-gray-600 border-gray-150 hover:bg-gray-50'
                            }`}
                          >
                            🌟 {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Mobility Level Slider */}
                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
                        {bharatMode ? 'शारीरिक गतिशीलता स्तर' : 'Mobility Level'}
                      </label>
                      <span className="text-xs font-black text-[#14B8A6]">{mobility} mobility</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="text-xs text-gray-400 font-bold">Low</span>
                      <input 
                        type="range" 
                        min="1" 
                        max="3" 
                        step="1"
                        value={mobility === 'Low' ? 1 : mobility === 'Moderate' ? 2 : 3}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setMobility(val === 1 ? 'Low' : val === 2 ? 'Moderate' : 'High');
                        }}
                        className="flex-1 h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-[#14B8A6]"
                      />
                      <span className="text-xs text-gray-400 font-bold">High</span>
                    </div>
                    <p className="text-[10px] text-gray-400 mt-1.5 font-medium">
                      {bharatMode ? 'गतिशीलता स्तर के अनुसार चलने, हाइक और ट्रेक की सिफारिशें निर्धारित होंगी।' : 'Controls the complexity of calculated sightseeing walk loops and peak hikes.'}
                    </p>
                  </div>

                </div>
              )}

              {/* Navigation Actions */}
              <div className="flex items-center justify-between mt-10 pt-6 border-t border-gray-100">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={step === 1}
                  className={`flex items-center space-x-1 py-3 px-5 text-xs rounded-xl font-bold transition-all border ${
                    step === 1
                      ? 'opacity-40 pointer-events-none text-gray-300 border-gray-150'
                      : 'text-gray-600 border-gray-200 hover:bg-gray-50 cursor-pointer'
                  }`}
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>{bharatMode ? 'पीछे' : 'Back'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  className="flex items-center space-x-1.5 py-3 px-6 bg-[#1A1A2E] text-white rounded-xl text-xs font-bold hover:scale-105 active:scale-95 transition-all shadow cursor-pointer"
                >
                  <span>{step === 4 ? (bharatMode ? 'समीक्षा करें' : 'Generate Summary') : (bharatMode ? 'आगे बढ़ें' : 'Continue')}</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

            </motion.div>
          ) : (
            /* ONBOARDING SUMMARY CARD */
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-[2.5rem] p-8 md:p-10 border border-gray-250 shadow-2xl relative overflow-hidden"
            >
              {/* Saffron Glowing overlay */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF9933]/10 rounded-full blur-[90px] pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-500/10 rounded-full blur-[90px] pointer-events-none"></div>

              <div className="text-center max-w-xl mx-auto mb-8 relative">
                <div className="inline-flex h-12 w-12 rounded-full bg-emerald-500/10 items-center justify-center text-emerald-600 mb-3 shadow">
                  <CheckCircle className="h-6 w-6" />
                </div>
                <h2 className="text-3xl font-display font-black text-[#1A1A2E] tracking-tight">
                  {bharatMode ? 'जय हो! यात्रा प्रोफ़ाइल तैयार है 🎉' : 'Hurrah! Your travel profile is set! 🎉'}
                </h2>
                <p className="text-xs text-gray-500 font-semibold uppercase tracking-widest mt-1.5">
                  CUSTOM PERSONA GENERATED SECURELY
                </p>
              </div>

              {/* Profile Card Summary Showcase */}
              <div className="border border-gray-150 rounded-[20px] p-6 bg-gradient-to-br from-white to-[#F8F9FA] shadow-sm space-y-6">
                
                {/* Header Avatar row */}
                <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 pb-5 border-b border-gray-100">
                  <img 
                    src={finalProfile?.avatarUrl} 
                    alt={finalProfile?.name} 
                    className="h-20 w-20 rounded-2xl object-cover ring-4 ring-[#14B8A6]/20 shadow-md"
                  />
                  <div>
                    <h3 className="font-display font-black text-2xl text-[#1A1A2E]">{finalProfile?.name}</h3>
                    <p className="text-xs text-gray-500 font-medium">Verified local resident of <span className="font-black text-[#14B8A6]">📍 {finalProfile?.homeCity}</span></p>
                    
                    {/* Persona Badge */}
                    <div className="inline-block mt-3 bg-[#FF9933]/15 text-[#FF9933] border border-[#FF9933]/30 text-xs font-black px-3 py-1.5 rounded-xl">
                      🚀 {finalProfile?.travelPersona}
                    </div>
                  </div>
                </div>

                {/* Split list of specifications */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-medium text-gray-600">
                  <div className="space-y-2.5">
                    <p>🕒 <span className="text-gray-400">Avg Trip Length:</span> <strong className="text-[#1A1A2E]">{finalProfile?.tripDuration}</strong></p>
                    <p>🎒 <span className="text-gray-400">Budget Tier:</span> <strong className="text-[#1A1A2E]">{finalProfile?.budgetTier} ({finalProfile?.dailyBudget}/day)</strong></p>
                    <p>🏠 <span className="text-gray-400">Hotels Preference:</span> <strong className="text-[#1A1A2E]">{finalProfile?.accommodation.join(', ')}</strong></p>
                    <p>🛡️ <span className="text-gray-400">Train Mode Companion:</span> <strong className="text-[#1A1A2E]">{finalProfile?.trainMode ? '🔌 ACTIVE' : '🌐 GLOBAL'}</strong></p>
                    <p>🎉 <span className="text-gray-400">Festival Interests:</span> <strong className="text-[#1A1A2E]">{finalProfile?.festivalInterests.join(', ')}</strong></p>
                  </div>
                  <div className="space-y-2.5">
                    <p>🍲 <span className="text-gray-400">Food restriction:</span> <strong className="text-[#1A1A2E]">{finalProfile?.foodPrefs}</strong></p>
                    <p>⛰️ <span className="text-gray-400">Vibe Interests:</span> <strong className="text-[#1A1A2E]">{finalProfile?.interests.join(', ')}</strong></p>
                    <p>🗣️ <span className="text-gray-400">Languages:</span> <strong className="text-[#1A1A2E]">{finalProfile?.languages.join(', ')}</strong></p>
                    <p>⚡ <span className="text-gray-400">Mobility Level:</span> <strong className="text-[#1A1A2E]">{finalProfile?.mobility}</strong></p>
                    <p>👼 <span className="text-gray-400">Crew / Companions:</span> <strong className="text-[#1A1A2E]">{finalProfile?.companions}</strong></p>
                  </div>
                </div>

                {/* Calculated Budget Split visual */}
                <div className="pt-5 border-t border-gray-100">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider block mb-3 text-left">Recommended Daily Pocket Split ratio</span>
                  <div className="flex rounded-full h-4 overflow-hidden border border-gray-150">
                    <div className="bg-emerald-500" style={{ width: '35%' }} title="Stay (35%)"></div>
                    <div className="bg-amber-500" style={{ width: '30%' }} title="Food (30%)"></div>
                    <div className="bg-sky-500" style={{ width: '15%' }} title="Transport (15%)"></div>
                    <div className="bg-[#FF8E72]" style={{ width: '15%' }} title="Activities (15%)"></div>
                    <div className="bg-[#1A1A2E]" style={{ width: '5%' }} title="Shopping (5%)"></div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between text-[9px] font-bold text-gray-500 mt-2">
                    <span className="flex items-center"><span className="h-2 w-2 rounded-full bg-emerald-500 mr-1 inline-block"></span>Stay (35%)</span>
                    <span className="flex items-center"><span className="h-2 w-2 rounded-full bg-amber-500 mr-1 inline-block"></span>Food (30%)</span>
                    <span className="flex items-center"><span className="h-2 w-2 rounded-full bg-sky-500 mr-1 inline-block"></span>Transport (15%)</span>
                    <span className="flex items-center"><span className="h-2 w-2 rounded-full bg-[#FF8E72] mr-1 inline-block"></span>Activities (15%)</span>
                    <span className="flex items-center"><span className="h-2 w-2 rounded-full bg-[#1A1A2E] mr-1 inline-block"></span>Shop (5%)</span>
                  </div>
                </div>

              </div>

              <button
                type="button"
                onClick={handleComplete}
                className="w-full mt-8 py-4 px-6 bg-gradient-to-r from-[#14B8A6] to-[#0D9488] hover:scale-101 hover:shadow-lg hover:shadow-teal-100 transition-all text-white rounded-2xl font-black cursor-pointer text-sm tracking-wide shadow active:scale-97"
              >
                🚀 {bharatMode ? 'यात्रा शुरू करें (Start Exploring)' : 'Start Exploring'}
              </button>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};
