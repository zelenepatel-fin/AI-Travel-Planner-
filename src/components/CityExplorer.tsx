import React, { useState, useEffect } from 'react';
import { 
  Plus, Search, Heart, HelpCircle, Pocket, ChevronLeft, ChevronRight, 
  Trash2, ToggleLeft, ToggleRight, Sparkles, MapPin, Check, Info,
  TrendingUp, Star, Clock, DollarSign, CloudSun, AlertCircle, PhoneCall
} from 'lucide-react';
import { ExplorerItem, EXPLORER_DATABASE } from '../data/explorerDb';
import { UserProfile } from '../types';

interface CityExplorerProps {
  userProfile: UserProfile;
  setUserProfile: (val: UserProfile) => void;
}

// Structure for the itinerary days stored in localStorage
interface ItineraryDay {
  morning: ExplorerItem[];
  afternoon: ExplorerItem[];
  evening: ExplorerItem[];
  night: ExplorerItem[];
  quickTransport: {
    auto: number; // accumulated Auto cost
    metro: number; // accumulated Metro cost
    train: number; // accumulated Train cost
  };
}

export const CityExplorer: React.FC<CityExplorerProps> = ({ userProfile, setUserProfile }) => {
  // 1. DATE CONFIGURATION (Defaults to 2026-06-13 based on metadata)
  const [activeDate, setActiveDate] = useState<string>('2026-06-13');

  // --- PARSE DAILY BUDGET ---
  const dailyBudgetLimit = React.useMemo(() => {
    if (!userProfile?.dailyBudget) return 3000;
    const strVal = String(userProfile.dailyBudget).replace(/[^0-9]/g, '');
    const num = parseInt(strVal, 10);
    return isNaN(num) ? 3000 : num;
  }, [userProfile?.dailyBudget]);

  // --- LOAD ITINERARY HISTORY ---
  const [itineraryHistory, setItineraryHistory] = useState<Record<string, ItineraryDay>>(() => {
    try {
      const saved = localStorage.getItem('itineraryHistory');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Could not load itineraryHistory from localStorage', e);
    }
    // Return empty fallback
    return {};
  });

  // Safe getter for the current day's itinerary slots
  const getActiveDayData = (date: string): ItineraryDay => {
    if (itineraryHistory[date]) {
      return itineraryHistory[date];
    }
    return {
      morning: [],
      afternoon: [],
      evening: [],
      night: [],
      quickTransport: { auto: 0, metro: 0, train: 0 }
    };
  };

  const activeDay = getActiveDayData(activeDate);

  // --- SAVE TO LOCALSTORAGE ---
  const saveItinerary = (updatedHistory: Record<string, ItineraryDay>) => {
    setItineraryHistory(updatedHistory);
    try {
      localStorage.setItem('itineraryHistory', JSON.stringify(updatedHistory));
    } catch (e) {
      console.warn('Could not save itineraryHistory', e);
    }
  };

  // --- RECENT PLACES & FAVORITES ---
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('explorerFavorites');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const toggleFavorite = (itemId: string) => {
    const nextFavs = favorites.includes(itemId)
      ? favorites.filter(id => id !== itemId)
      : [...favorites, itemId];
    setFavorites(nextFavs);
    try {
      localStorage.setItem('explorerFavorites', JSON.stringify(nextFavs));
    } catch (e) {}
  };

  // Keep track of the last 10 added items to show in "Recent Places"
  const [recentAddedIds, setRecentAddedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('recentAddedIds');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const registerRecentAdded = (itemId: string) => {
    if (!itemId) return;
    const listWithoutCurrent = recentAddedIds.filter(id => id !== itemId);
    const nextList = [itemId, ...listWithoutCurrent].slice(0, 10);
    setRecentAddedIds(nextList);
    try {
      localStorage.setItem('recentAddedIds', JSON.stringify(nextList));
    } catch {}
  };

  // --- ACTIVE SEARCH & FILTERS IN MODAL ---
  const [modalOpen, setModalOpen] = useState(false);
  const [targetSlot, setTargetSlot] = useState<'morning' | 'afternoon' | 'evening' | 'night'>('morning');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedCity, setSelectedCity] = useState<string>('All');

  // Expanded details inside modal state
  const [selectedItemForInspect, setSelectedItemForInspect] = useState<ExplorerItem | null>(null);
  const [customizedCostINR, setCustomizedCostINR] = useState<number>(0);
  const [customizedCostUSD, setCustomizedCostUSD] = useState<number>(0);

  // Custom Item Creator toggles and form states
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [customFormState, setCustomFormState] = useState({
    name: '',
    category: 'Attractions' as ExplorerItem['category'],
    city: 'Jaipur',
    country: 'India',
    estimatedCostINR: 200,
    durationHours: 2,
    rating: 4,
    tags: 'Local, Budget',
    description: 'Custom entry added by user.',
    openingHours: '9:00 AM - 6:00 PM',
    isStreetFood: false
  });

  // --- JUGAAD MODE TOGGLE ---
  const [jugaadMode, setJugaadMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('jugaadMode');
      return saved ? JSON.parse(saved) : true; // default ON
    } catch (_) {
      return true;
    }
  });

  const toggleJugaadMode = () => {
    const nextVal = !jugaadMode;
    setJugaadMode(nextVal);
    try {
      localStorage.setItem('jugaadMode', JSON.stringify(nextVal));
    } catch {}
  };

  // --- WEEKLY STATS VIEW ---
  const [weeklyView, setWeeklyView] = useState<boolean>(true);

  // --- LIVE JS CLOCK STATE ---
  const [liveTime, setLiveTime] = useState('');
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setLiveTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // --- TABS IN QUICK FACTS ---
  const [activeFactTab, setActiveFactTab] = useState<'weather' | 'currency' | 'language' | 'emergency' | 'culture'>('weather');
  const [selectedFactCity, setSelectedFactCity] = useState<string>('Jaipur');

  // Sync Quick Facts City with current destination when changing days or loading items
  useEffect(() => {
    // If the active day has any logged spots, make the facts city match the first item's city for instant relevance!
    const allLoggedItems = [
      ...activeDay.morning,
      ...activeDay.afternoon,
      ...activeDay.evening,
      ...activeDay.night
    ];
    if (allLoggedItems.length > 0) {
      setSelectedFactCity(allLoggedItems[0].city);
    }
  }, [activeDate, itineraryHistory]);

  // Unique list of cities in database to fill dropdown
  const dbCities = React.useMemo(() => {
    const citiesSet = new Set<string>();
    EXPLORER_DATABASE.forEach(item => citiesSet.add(item.city));
    return Array.from(citiesSet);
  }, []);

  // Filtered db items
  const filteredDbItems = React.useMemo(() => {
    return EXPLORER_DATABASE.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            item.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesCity = selectedCity === 'All' || item.city === selectedCity;
      return matchesSearch && matchesCategory && matchesCity;
    });
  }, [searchQuery, selectedCategory, selectedCity]);

  // --- CALCULATE DAY STATS ---
  const dayStats = React.useMemo(() => {
    const morningCost = activeDay.morning.reduce((sum, item) => sum + item.estimatedCostINR, 0);
    const afternoonCost = activeDay.afternoon.reduce((sum, item) => sum + item.estimatedCostINR, 0);
    const eveningCost = activeDay.evening.reduce((sum, item) => sum + item.estimatedCostINR, 0);
    const nightCost = activeDay.night.reduce((sum, item) => sum + item.estimatedCostINR, 0);
    const transportCost = (activeDay.quickTransport?.auto || 0) + 
                          (activeDay.quickTransport?.metro || 0) + 
                          (activeDay.quickTransport?.train || 0);

    const totalSpent = morningCost + afternoonCost + eveningCost + nightCost + transportCost;
    const remainingBudget = dailyBudgetLimit - totalSpent;
    const spentPercent = dailyBudgetLimit > 0 ? (totalSpent / dailyBudgetLimit) * 100 : 0;

    // Split spend by category for horizontal bars: Stay, Food, Transport, Activities, Shopping
    let stayCost = activeDay.morning.filter(i => i.category === 'Stays').reduce((s, i) => s + i.estimatedCostINR, 0) +
                   activeDay.afternoon.filter(i => i.category === 'Stays').reduce((s, i) => s + i.estimatedCostINR, 0) +
                   activeDay.evening.filter(i => i.category === 'Stays').reduce((s, i) => s + i.estimatedCostINR, 0) +
                   activeDay.night.filter(i => i.category === 'Stays').reduce((s, i) => s + i.estimatedCostINR, 0);

    let foodCost = activeDay.morning.filter(i => i.category === 'Restaurants').reduce((s, i) => s + i.estimatedCostINR, 0) +
                   activeDay.afternoon.filter(i => i.category === 'Restaurants').reduce((s, i) => s + i.estimatedCostINR, 0) +
                   activeDay.evening.filter(i => i.category === 'Restaurants').reduce((s, i) => s + i.estimatedCostINR, 0) +
                   activeDay.night.filter(i => i.category === 'Restaurants').reduce((s, i) => s + i.estimatedCostINR, 0);

    let activitiesCost = activeDay.morning.filter(i => i.category === 'Activities' || i.category === 'Events' || i.category === 'Attractions').reduce((s, i) => s + i.estimatedCostINR, 0) +
                         activeDay.afternoon.filter(i => i.category === 'Activities' || i.category === 'Events' || i.category === 'Attractions').reduce((s, i) => s + i.estimatedCostINR, 0) +
                         activeDay.evening.filter(i => i.category === 'Activities' || i.category === 'Events' || i.category === 'Attractions').reduce((s, i) => s + i.estimatedCostINR, 0) +
                         activeDay.night.filter(i => i.category === 'Activities' || i.category === 'Events' || i.category === 'Attractions').reduce((s, i) => s + i.estimatedCostINR, 0);

    // Let any custom item tagged 'Shopping' go into Shopping or standard calculations
    let shoppingCost = 0;
    const allDayItems = [...activeDay.morning, ...activeDay.afternoon, ...activeDay.evening, ...activeDay.night];
    allDayItems.forEach(i => {
      if (i.tags.some(t => t.toLowerCase().includes('shop') || t.toLowerCase().includes('bazaar'))) {
        shoppingCost += i.estimatedCostINR * 0.3; // estimate shopping footprint inside tags
      }
    });

    return {
      totalSpent,
      remainingBudget,
      spentPercent,
      categories: {
        Stay: stayCost,
        Food: foodCost,
        Transport: transportCost,
        Activities: activitiesCost,
        Shopping: shoppingCost
      }
    };
  }, [activeDay, dailyBudgetLimit]);

  // --- ACTIONS ---
  const handleQuickTransportLog = (type: 'auto' | 'metro' | 'train') => {
    // Standard quick cost additions based on type
    const values = {
      auto: 100, // standard autorickshaw ride
      metro: 40,  // typical metro fare
      train: 120  // standard local passenger train fare
    };

    const addedValue = values[type];
    const currentQuick = activeDay.quickTransport || { auto: 0, metro: 0, train: 0 };
    const updatedDay: ItineraryDay = {
      ...activeDay,
      quickTransport: {
        ...currentQuick,
        [type]: currentQuick[type] + addedValue
      }
    };

    const updatedHistory = {
      ...itineraryHistory,
      [activeDate]: updatedDay
    };
    saveItinerary(updatedHistory);
  };

  const handleClearTransport = (type: 'auto' | 'metro' | 'train') => {
    const updatedDay: ItineraryDay = {
      ...activeDay,
      quickTransport: {
        ...(activeDay.quickTransport || { auto: 0, metro: 0, train: 0 }),
        [type]: 0
      }
    };
    const updatedHistory = {
      ...itineraryHistory,
      [activeDate]: updatedDay
    };
    saveItinerary(updatedHistory);
  };

  const openAddModal = (slot: typeof targetSlot) => {
    setTargetSlot(slot);
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedCity(selectedFactCity !== 'All' ? selectedFactCity : 'All');
    setSelectedItemForInspect(null);
    setShowCustomForm(false);
    setModalOpen(true);
  };

  const handleSelectInspect = (item: ExplorerItem) => {
    setSelectedItemForInspect(item);
    setCustomizedCostINR(item.estimatedCostINR);
    setCustomizedCostUSD(item.estimatedCostUSD);
  };

  const handleAddItemToSlot = () => {
    if (!selectedItemForInspect) return;

    // Map customized item
    const finalItem: ExplorerItem = {
      ...selectedItemForInspect,
      estimatedCostINR: customizedCostINR,
      estimatedCostUSD: customizedCostUSD
    };

    const updatedSlot = [...activeDay[targetSlot], finalItem];
    const updatedDay: ItineraryDay = {
      ...activeDay,
      [targetSlot]: updatedSlot
    };

    const updatedHistory = {
      ...itineraryHistory,
      [activeDate]: updatedDay
    };
    
    saveItinerary(updatedHistory);
    registerRecentAdded(finalItem.id);
    setModalOpen(false);
  };

  const handleRemoveItem = (slot: typeof targetSlot, idxToRemove: number) => {
    const updatedSlot = activeDay[slot].filter((_, idx) => idx !== idxToRemove);
    const updatedDay: ItineraryDay = {
      ...activeDay,
      [slot]: updatedSlot
    };

    const updatedHistory = {
      ...itineraryHistory,
      [activeDate]: updatedDay
    };
    saveItinerary(updatedHistory);
  };

  const handleCreateCustomItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customFormState.name) return;

    const rawTags = customFormState.tags.split(',').map(t => t.trim());
    const isStreetFoodBool = customFormState.isStreetFood || rawTags.some(t => t.toLowerCase().includes('street'));

    const customGeneratedItem: ExplorerItem = {
      id: `custom-${Date.now()}`,
      name: customFormState.name,
      category: customFormState.category,
      city: customFormState.city,
      country: customFormState.country,
      estimatedCostINR: customFormState.estimatedCostINR,
      estimatedCostUSD: Math.round(customFormState.estimatedCostINR / 83 * 10) / 10,
      durationHours: customFormState.durationHours,
      rating: customFormState.rating,
      tags: rawTags,
      description: customFormState.description,
      openingHours: customFormState.openingHours,
      isStreetFood: isStreetFoodBool
    };

    const updatedSlot = [...activeDay[targetSlot], customGeneratedItem];
    const updatedDay: ItineraryDay = {
      ...activeDay,
      [targetSlot]: updatedSlot
    };

    const updatedHistory = {
      ...itineraryHistory,
      [activeDate]: updatedDay
    };

    saveItinerary(updatedHistory);
    registerRecentAdded(customGeneratedItem.id);
    setModalOpen(false);

    // Reset Form state
    setCustomFormState({
      name: '',
      category: 'Attractions',
      city: 'Jaipur',
      country: 'India',
      estimatedCostINR: 200,
      durationHours: 2,
      rating: 4,
      tags: 'Local, Budget',
      description: 'Custom entry added by user.',
      openingHours: '9:00 AM - 6:00 PM',
      isStreetFood: false
    });
  };

  // --- DAY SCROLL CODES ---
  const handlePrevDay = () => {
    const d = new Date(activeDate);
    d.setDate(d.getDate() - 1);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    setActiveDate(`${yyyy}-${mm}-${dd}`);
  };

  const handleNextDay = () => {
    const d = new Date(activeDate);
    d.setDate(d.getDate() + 1);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    setActiveDate(`${yyyy}-${mm}-${dd}`);
  };

  // --- JUGAAD MODE TIPS GENERATOR ---
  const jugaadTips = React.useMemo(() => {
    const tips: string[] = [];
    if (!jugaadMode) return [];

    // Category based suggestions
    if (dayStats.categories.Stay > 2000) {
      tips.push("Stay looks high. Ditch costly rooms — book a rustic local dharamshala or Zostel room (save ₹1,200+ per night!)");
    }
    if (dayStats.categories.Food > 500) {
      tips.push("Arey bhaiya, luxury hotels cost too much! Hunt for street stalls or legendary low-cost spots like MTR or Bademiya. High hygiene, low bill!");
    }
    if (activeDay.quickTransport?.auto > 150) {
      tips.push("Autorickshaws charging heavy sum? Hop on the local metro or standard double-decker buses for immediate, traffic-free travel (save ₹150!)");
    }
    if (dayStats.categories.Activities > 1500) {
      tips.push("Local activity charges are steep. Avoid agency brokers! Rent your guide directly at the monument gate or book boat safaris on-site to dodge 40% online booking premiums.");
    }

    // Default general tips if spent is still low or empty
    if (tips.length === 0) {
      tips.push("Pro tip: Always bid exactly 40% of their initial offer in local bazaars. Say: 'Bhaiya, thoda thik thik lagao, hum roz aate hain!'");
      tips.push("Carry a few ₹10 and ₹50 notes. Autowalas notoriously claim 'no change!' to keep your remaining hundreds.");
      tips.push("Planning a trek? Refuse bottled water at high peaks for ₹80; carry filtration bottles to secure mountain springs for free.");
    }

    return tips;
  }, [jugaadMode, dayStats, activeDay]);

  // --- WEEKLY BAR GRID STATS ---
  // Calculates spent across the week surrounding active date: [activeDate - 3 to activeDate + 3]
  const weeklyDayData = React.useMemo(() => {
    const rawList = [];
    const baseDate = new Date(activeDate);
    
    for (let i = -3; i <= 3; i++) {
      const d = new Date(baseDate);
      d.setDate(baseDate.getDate() + i);
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const dd = String(d.getDate()).padStart(2, '0');
      const dateStr = `${yyyy}-${mm}-${dd}`;
      
      const dayData = getActiveDayData(dateStr);
      let daySpend = 0;
      ['morning', 'afternoon', 'evening', 'night'].forEach(slot => {
        const items = dayData[slot as keyof ItineraryDay] as ExplorerItem[];
        if (Array.isArray(items)) {
          daySpend += items.reduce((sum, item) => sum + item.estimatedCostINR, 0);
        }
      });
      if (dayData.quickTransport) {
        daySpend += (dayData.quickTransport.auto || 0) + 
                   (dayData.quickTransport.metro || 0) + 
                   (dayData.quickTransport.train || 0);
      }

      const dayLabel = d.toLocaleDateString([], { weekday: 'short', day: 'numeric' });
      rawList.push({
        dateStr,
        dayLabel,
        spend: daySpend,
        isCurrent: dateStr === activeDate
      });
    }
    return rawList;
  }, [activeDate, itineraryHistory]);

  // --- CHOOSE CULTURAL RULES & DICTIONARY FOR QUICK FACTS ---
  const activeCityDetails = React.useMemo(() => {
    const city = selectedFactCity;
    
    // Default fallback
    let desc = "Indian travel destination. Explore safe, colorful streets, sweet sights, and historic monuments.";
    let weather = "31°C ⛅";
    let emergency = { police: '100', ambulance: '108', tourist: '1363', country: 'India' };
    let culture = [
      "Remove your shoes before stepping into home entries or temple floors.",
      "Use your right hand strictly for sanitary food sharing and money handovers.",
      "Dress conservatively in sacred quarters — ensure shoulders and knees are fully covered."
    ];
    let phrases = [
      { eng: "Where do we go?", local: "Kahan jaana hai?", translation: "Hindi" },
      { eng: "How much does it cost?", local: "Kitna hua?", translation: "Hindi" },
      { eng: "Bhaiya, thoda discount help!", local: "Thoda kam karo na bhaiya.", translation: "Hindi" },
      { eng: "Provide mineral water please.", local: "Ek bislery paani dena.", translation: "Hindi" },
      { eng: "Thanks visual buddy", local: "Bahut bahut Dhanyawaad! 🙏", translation: "Hindi" }
    ];

    if (city === 'Jaipur' || city === 'Jodhpur' || city === 'Udaipur') {
      desc = "The majestic desert cities of Rajasthan surrounded by golden forts and royal Havelis.";
      weather = "38°C ☀️ (Dry Desert Heat)";
      phrases = [
        { eng: "Where to go?", local: "Kathe chalno hai?", translation: "Rajasthani" },
        { eng: "How much?", local: "Kattha pessa hosi?", translation: "Rajasthani" },
        { eng: "Brother, make it cheaper", local: "Ghanera pessa manggo, thoda sasto karo sa.", translation: "Rajasthani" },
        { eng: "Water please", local: "Thando paani pivao.", translation: "Rajasthani" },
        { eng: "Ram Ram / Hello", local: "Ram Ram sa! 🙏", translation: "Traditional Greeting" }
      ];
    } else if (city === 'Munnar') {
      desc = "Breathless tea plantations and peaceful backwater streams in emerald Kerala.";
      weather = "23°C 🌧️ (Misty Showers)";
      phrases = [
        { eng: "Where are we heading?", local: "Engottaanu pokendathu?", translation: "Malayalam" },
        { eng: "How much is this?", local: "Ithinulla vila enthaanu?", translation: "Malayalam" },
        { eng: "Reduce price please", local: "Vila kuraykkumo koottaara?", translation: "Malayalam" },
        { eng: "Give me water", local: "Kudikkaan vellam tharumo?", translation: "Malayalam" },
        { eng: "Thank you", local: "Nanni! 🙏", translation: "Malayalam" }
      ];
    } else if (city === 'Mumbai') {
      desc = "The fast-paced coastal city of dreams. Home of Bollywood, coastal rains, and Vada Pav.";
      weather = "32°C 🌦️ (Humid Coastal)";
      phrases = [
        { eng: "How much?", local: "Kiti jhale bhau?", translation: "Marathi" },
        { eng: "Reduce price", local: "Thoda kammi kara na saheb.", translation: "Marathi" },
        { eng: "Where to go?", local: "Kuthe jaycha aahe?", translation: "Marathi" },
        { eng: "Water bottle", local: "Paani dya na.", translation: "Marathi" },
        { eng: "Super / Nice", local: "Kkadak aahe ekdam! 😎", translation: "Bambaiya slang" }
      ];
    } else if (city === 'Bengaluru' || city === 'Mysuru') {
      desc = "The tech capital and garden city. Pristine heritage buildings, filter coffee, and beautiful weather.";
      weather = "28°C ☁️ (Pleasant & Clear)";
      phrases = [
        { eng: "How much?", local: "Eshtu aaythu?", translation: "Kannada" },
        { eng: "Brother, make it less", local: "Swalpa kammi madi, please.", translation: "Kannada" },
        { eng: "Where to go?", local: "Yelli hogabeku?", translation: "Kannada" },
        { eng: "Water, please", local: "Kudiyalu neeru kodi.", translation: "Kannada" },
        { eng: "Thank you indeed", local: "Dhanyavadagalu! 🙏", translation: "Kannada" }
      ];
    } else if (city === 'Chennai' || city === 'Madurai' || city === 'Thanjavur') {
      desc = "The cultural soul of South India. Grand ancient stone temples, rich Carnatic tunes, and spicy food.";
      weather = "34°C ☀️ (Coastal Warmth)";
      phrases = [
        { eng: "How much?", local: "Yevalavu aachu?", translation: "Tamil" },
        { eng: "Please lower price", local: "Swalpa kammi pannunga anna.", translation: "Tamil" },
        { eng: "Where to go?", local: "Yenga poganum?", translation: "Tamil" },
        { eng: "Water requested", local: "Kudikka thanni tharunga.", translation: "Tamil" },
        { eng: "Vanakkam / Hello", local: "Vanakkam! 🙏", translation: "Tamil" }
      ];
    } else if (city === 'Kolkata') {
      desc = "The intellectual City of Joy. Classic yellow taxis, majestic Victorian architecture, and Rasgullas.";
      weather = "30°C 🌦️ (Sweet Coastal)";
      phrases = [
        { eng: "How much?", local: "Koto holo?", translation: "Bengali" },
        { eng: "Reduce a bit", local: "Ektu kom korun na dada.", translation: "Bengali" },
        { eng: "Where to go?", local: "Kothay jabo?", translation: "Bengali" },
        { eng: "Water bottle", local: "Khabaar jol din.", translation: "Bengali" },
        { eng: "Understood", local: "Ami bujhte perechi.", translation: "Bengali" }
      ];
    } else if (city === 'Paris') {
      desc = "The iconic global capital of art, fashion, gastronomy, and architectural masterpieces.";
      weather = "19°C ⛅ (Chilly & Breezy)";
      emergency = { police: '17', ambulance: '15', tourist: '112', country: 'France' };
      phrases = [
        { eng: "Hello / Good day", local: "Bonjour!", translation: "French" },
        { eng: "How much is this?", local: "Combien ça coûte?", translation: "French" },
        { eng: "Water, please", local: "L'eau, s'il vous plaît.", translation: "French" },
        { eng: "Thank you very much", local: "Merci beaucoup! 🙏", translation: "French" },
        { eng: "Excuse me", local: "Excusez-moi / Pardon", translation: "French" }
      ];
      culture = [
        "Always say 'Bonjour' (Hello) as a mandatory politeness rule before addressing any merchant.",
        "Keep your speaking voice soft inside cafes, restaurants, and the Metro subway.",
        "Avoid picking up rings or gold items from sidewalks offered by helpful strangers (scam alerts)."
      ];
    } else if (city === 'Tokyo') {
      desc = "Where ultra-modern skyscrapers stand in absolute harmony with ancient wooden shrines.";
      weather = "21°C 🌸 (Very Pleasant)";
      emergency = { police: '110', ambulance: '119', tourist: '03-3501-3405', country: 'Japan' };
      phrases = [
        { eng: "Hello", local: "Konnichiwa!", translation: "Japanese" },
        { eng: "How much is this?", local: "Kore wa ikura desu ka?", translation: "Japanese" },
        { eng: "Water, please", local: "Mizu o kudasai.", translation: "Japanese" },
        { eng: "Thank you", local: "Arigatou gozaimasu! 🙏", translation: "Japanese" },
        { eng: "Excuse me", local: "Sumimasen", translation: "Japanese" }
      ];
      culture = [
        "Never consume food or drinks while actively walking down public sidewalks or streets.",
        "Never leave a cash tip at a restaurant; high quality service is included and tipping is offensive.",
        "Keep your phone on 'Manner Mode' (silent) and avoid talking on standard subways."
      ];
    } else if (city === 'Rome') {
      desc = "The eternal city boasting layers of classical Roman history, fountains, and pizza slices.";
      weather = "24°C ☀️ (Clear Sun)";
      emergency = { police: '113', ambulance: '118', tourist: '112', country: 'Italy' };
      phrases = [
        { eng: "Hello", local: "Ciao / Salve!", translation: "Italian" },
        { eng: "How much is it?", local: "Quanto costa?", translation: "Italian" },
        { eng: "Water, please", local: "Acqua, per favore.", translation: "Italian" },
        { eng: "Thank you", local: "Grazie!", translation: "Italian" },
        { eng: "Please / You're welcome", local: "Per favore / Prego", translation: "Italian" }
      ];
      culture = [
        "Do not order cappuccinos or milky drinks after 11:30 AM; Italians strictly hold it ruins digestion.",
        "Dress respectfully when stepping into holy spaces — knees and shoulders must be covered.",
        "Guard your pockets carefully in metropolitan hubs, coliseum stations, and crowded buses."
      ];
    } else if (city === 'Dubai') {
      desc = "The desert metropolis known for luxury shopping, ultramodern architecture and lively night scenes.";
      weather = "40°C 🔥 (Intense Sun)";
      emergency = { police: '999', ambulance: '998', tourist: '800-4438', country: 'UAE' };
      phrases = [
        { eng: "Hello", local: "Ahlan wa Sahlan / Marhaban!", translation: "Arabic" },
        { eng: "How much?", local: "Kam hadha?", translation: "Arabic" },
        { eng: "Reduce price", local: "Akhfidh as-sira min fadlik.", translation: "Arabic" },
        { eng: "Water", local: "Al-maa' min fadlik.", translation: "Arabic" },
        { eng: "Thank you", local: "Shukran! 🙏", translation: "Arabic" }
      ];
      culture = [
        "Dress with high modesty inside malls and state landmarks (shoulders and knees covered).",
        "Avoid eating or drinking in the open during daylight hours in active Ramadan months.",
        "Do not offer handshakes to local citizens of the opposite gender unless initiated."
      ];
    }

    return { desc, weather, emergency, culture, phrases };
  }, [selectedFactCity]);

  // --- LAST 10 ADDED ITEMS FULL OBJECTS ---
  const recentAddedItems = React.useMemo(() => {
    return recentAddedIds
      .map(id => EXPLORER_DATABASE.find(item => item.id === id))
      .filter((item): item is ExplorerItem => !!item);
  }, [recentAddedIds]);

  return (
    <div className="space-y-6 text-slate-800" id="city-explorer-container">
      
      {/* HEADER CONTROLLER (Day navigation, Daily budget indicator) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 bg-white rounded-2xl border border-slate-200/60 shadow-sm">
        <div className="flex items-center space-x-3">
          <button 
            onClick={handlePrevDay}
            className="p-2 hover:bg-slate-100 rounded-xl border border-slate-200 cursor-pointer transition-all active:scale-95 text-slate-600"
          >
            <ChevronLeft className="h-4.5 w-4.5" />
          </button>
          <div className="text-center md:text-left">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Active Explorer Date</p>
            <h3 className="text-lg font-bold text-slate-800 font-mono">
              {new Date(activeDate).toLocaleDateString([], { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' })}
            </h3>
          </div>
          <button 
            onClick={handleNextDay}
            className="p-2 hover:bg-slate-100 rounded-xl border border-slate-200 cursor-pointer transition-all active:scale-95 text-slate-600"
          >
            <ChevronRight className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Dynamic Budget Editor right inside header for fluid control! */}
        <div className="flex items-center space-x-4">
          <div className="bg-slate-100/80 p-1 rounded-xl border border-slate-200 flex items-center">
            <span className="text-xs text-slate-500 font-bold px-3">Daily Target:</span>
            <input 
              type="number"
              value={dailyBudgetLimit}
              onChange={(e) => {
                const val = parseInt(e.target.value, 10);
                if (!isNaN(val)) {
                  setUserProfile({
                    ...userProfile,
                    dailyBudget: `₹${val.toLocaleString('en-IN')}`
                  });
                }
              }}
              className="w-20 bg-white border border-slate-200 rounded-lg px-2 py-1 text-xs font-bold font-mono text-center focus:outline-none focus:ring-1 focus:ring-teal-500"
            />
            <span className="text-xs font-bold text-slate-600 px-2">₹</span>
          </div>

          {/* JUGAAD TOGGLE */}
          <button 
            onClick={toggleJugaadMode}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-xl border transition-all ${
              jugaadMode 
                ? 'bg-amber-500/10 border-amber-300 text-amber-700 font-bold' 
                : 'bg-slate-100 border-slate-200 text-slate-400'
            }`}
          >
            <Sparkles className={`h-4 w-4 ${jugaadMode ? 'animate-pulse text-amber-500' : ''}`} />
            <span className="text-xs">Jugaad {jugaadMode ? "ON" : "OFF"}</span>
          </button>
        </div>
      </div>

      {/* TOP GRID: CIRCULAR PROGRESS RING & CATEGORY BARS & QUICK TRANSPORT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* PROGRESS CIRCLE (Col-span 5) */}
        <div className="lg:col-span-4 bg-white p-6 rounded-[24px] border border-slate-250/70 shadow-sm flex flex-col items-center justify-between text-center min-h-[300px]" id="budget-progress-card">
          <div className="w-full text-left">
            <span className="text-[10px] bg-slate-150 text-slate-500 font-extrabold tracking-wider uppercase px-2 py-0.5 rounded border border-slate-205">Paisa Tracker</span>
            <h4 className="text-sm font-bold text-slate-700 mt-1">Today's Wallet Ring</h4>
          </div>

          {/* SVG Circular Dial with smooth percentage fills */}
          <div className="relative my-4 flex items-center justify-center">
            {/* Base grey background circle */}
            <svg className="w-40 h-40 transform -rotate-90">
              <circle 
                cx="80" 
                cy="80" 
                r="64" 
                className="stroke-slate-100 fill-none" 
                strokeWidth="10" 
              />
              <circle 
                cx="80" 
                cy="80" 
                r="64" 
                className={`fill-none transition-all duration-700 ease-out ${
                  dayStats.spentPercent < 80 
                    ? 'stroke-emerald-500' 
                    : dayStats.spentPercent <= 100 
                    ? 'stroke-amber-500' 
                    : 'stroke-rose-500'
                }`}
                strokeWidth="11" 
                strokeDasharray={2 * Math.PI * 64}
                strokeDashoffset={2 * Math.PI * 64 * Math.max(0, 1 - Math.min(dayStats.spentPercent, 100) / 100)}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Spent Today</p>
              <h3 className="text-xl font-black font-mono mt-0.5 text-slate-800">
                ₹{dayStats.totalSpent.toLocaleString('en-IN')}
              </h3>
              <p className="text-[10px] text-slate-400 font-semibold font-mono border-t border-slate-100 pt-1 mt-1">
                Limit: ₹{dailyBudgetLimit.toLocaleString('en-IN')}
              </p>
            </div>
          </div>

          <div className="w-full pt-2 border-t border-slate-100">
            <p className="text-xs text-slate-450">
              {dayStats.remainingBudget >= 0 ? (
                <span>Remaining Today: <strong className="text-emerald-600 font-mono font-bold">₹{dayStats.remainingBudget.toLocaleString('en-IN')}</strong></span>
              ) : (
                <span className="text-rose-600 font-bold flex items-center justify-center"><AlertCircle className="h-3.5 w-3.5 mr-1" /> Over budget by ₹{Math.abs(dayStats.remainingBudget).toLocaleString('en-IN')}</span>
              )}
            </p>
          </div>
        </div>

        {/* 5 CATEGORY PROG BARS & QUICK LOGS (Col-span 8) */}
        <div className="lg:col-span-8 bg-white p-6 rounded-[24px] border border-slate-250/70 shadow-sm flex flex-col justify-between" id="category-spend-card">
          <div>
            <span className="text-[10px] bg-slate-150 text-slate-500 font-extrabold tracking-wider uppercase px-2 py-0.5 rounded border border-slate-205">Category Metrics</span>
            <h4 className="text-sm font-bold text-slate-700 mt-1 mb-4">Daily Budget Fills (Stay, Food, Transport, Sights, Shopping)</h4>
            
            {/* The 5 Horizontal Category Bars */}
            <div className="space-y-3.5">
              {[
                { name: 'Stay', spent: dayStats.categories.Stay, color: 'bg-indigo-500' },
                { name: 'Food', spent: dayStats.categories.Food, color: 'bg-rose-500' },
                { name: 'Transport', spent: dayStats.categories.Transport, color: 'bg-teal-500' },
                { name: 'Activities', spent: dayStats.categories.Activities, color: 'bg-amber-500' },
                { name: 'Shopping', spent: dayStats.categories.Shopping, color: 'bg-purple-500' }
              ].map((cat, idx) => {
                const totalCalculated = Math.max(1, dayStats.totalSpent);
                const pct = Math.min(Math.round((cat.spent / totalCalculated) * 100), 100);
                
                return (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-semibold text-slate-600 text-[11px]">{cat.name}</span>
                      <span className="font-mono font-bold text-slate-700 text-[11px]">
                        ₹{cat.spent.toLocaleString('en-IN')} <span className="text-[10px] text-slate-400 font-normal">({pct}%)</span>
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                      <div 
                        className={`${cat.color} h-2.5 rounded-full transition-all duration-700`} 
                        style={{ width: `${pct}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* NEW ROW BELOW BARS: Transport Subcategory Counters */}
          <div className="mt-5 pt-4 border-t border-slate-100">
            <h5 className="text-[10.5px] uppercase font-bold tracking-wider text-slate-400 mb-2">Desi Transit Quick Logs (Tap to Log Spent)</h5>
            <div className="grid grid-cols-3 gap-3">
              {[
                { name: 'Auto/Rickshaw', type: 'auto' as const, cost: '₹100' },
                { name: 'Metro/Bus', type: 'metro' as const, cost: '₹40' },
                { name: 'Train', type: 'train' as const, cost: '₹120' }
              ].map((tItem, idx) => {
                const accumulated = (activeDay.quickTransport?.[tItem.type] || 0);
                return (
                  <div key={idx} className="p-2 border border-slate-100/80 hover:border-teal-500/20 rounded-xl bg-slate-50 relative group flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <p className="text-[10px] text-slate-500 font-medium truncate">{tItem.name}</p>
                      {accumulated > 0 && (
                        <button 
                          onClick={() => handleClearTransport(tItem.type)}
                          className="text-[9px] hover:text-rose-500 text-slate-400 font-bold px-1 rounded hover:bg-rose-50 cursor-pointer"
                          title="Clear spend"
                        >
                          Clear
                        </button>
                      )}
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-xs font-mono font-extrabold text-[#1A1A2E]">{accumulated > 0 ? `₹${accumulated}` : "₹0"}</span>
                      <button 
                        onClick={() => handleQuickTransportLog(tItem.type)}
                        className="bg-teal-500 hover:bg-teal-600 text-white font-bold text-[9px] px-2 py-1 rounded cursor-pointer transition-all active:scale-95 shadow-xs"
                      >
                        +{tItem.cost}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>

      {/* JUGAAD ADVICE NOTIFICATION BANNER */}
      {jugaadMode && (
        <div className="bg-gradient-to-r from-amber-500/10 to-amber-500/5 border border-amber-300/60 p-4 rounded-2xl flex items-start space-x-3 shadow-xs animate-in slide-in-from-top-2 duration-200">
          <div className="h-9 w-9 bg-amber-500/20 text-amber-700 rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-lg">
            💡
          </div>
          <div className="flex-1">
            <h5 className="text-xs font-black text-amber-800 tracking-wide uppercase">Active Jugaad Mode Bargain Assistance</h5>
            <ul className="list-disc ml-4 mt-1 text-xs text-amber-700/90 space-y-1">
              {jugaadTips.map((tip, idx) => (
                <li key={idx} className="leading-relaxed">{tip}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* MID SECTION: WEEKLY 7-DAY BAR CHART */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm" id="weekly-spend-panel">
        <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-2">
          <div className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5 text-teal-600" />
            <h4 className="text-sm font-bold text-slate-700">7-Day Weekly Budget Overlay Outline</h4>
          </div>

          <button 
            onClick={() => setWeeklyView(!weeklyView)}
            className="text-xs text-teal-650 hover:underline cursor-pointer font-bold"
          >
            {weeklyView ? "Hide Chart" : "Show Chart"}
          </button>
        </div>

        {weeklyView && (
          <div className="pt-2 animate-in fade-in duration-200">
            {/* The 7-Day Chart Grid */}
            <div className="relative h-44 flex items-end justify-between border-b border-slate-200 px-4 pt-4">
              {/* Daily Budget Dashed Line */}
              <div 
                className="absolute left-0 right-0 border-t-2 border-dashed border-rose-450/60 flex items-center justify-end z-10"
                style={{ bottom: '70%', transform: 'translateY(50%)' }}
              >
                <span className="bg-rose-50 text-rose-600 font-mono font-black text-[9px] px-2 py-0.5 rounded border border-rose-200 transform -translate-y-2.5 mr-2">
                  Daily Budget: ₹{dailyBudgetLimit.toLocaleString('en-IN')}
                </span>
              </div>

              {weeklyDayData.map((day, idx) => {
                // Determine heights relative to budget line
                // Let 70% height represent the dailyBudgetLimit
                const maxRep = dailyBudgetLimit * 1.5 || 3000;
                const ratio = day.spend / maxRep;
                const calculatedHeightPct = Math.min(Math.round(ratio * 100), 100);
                const isOver = day.spend > dailyBudgetLimit;

                return (
                  <button 
                    key={idx} 
                    onClick={() => setActiveDate(day.dateStr)}
                    className="flex-1 flex flex-col items-center group z-20 cursor-pointer"
                  >
                    {/* Floating spend bubble */}
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-32 bg-slate-900 text-white rounded px-2 py-1 text-[10px] font-mono font-bold">
                      ₹{day.spend.toLocaleString('en-IN')}
                    </div>

                    <div className="w-8 sm:w-12 bg-slate-50 rounded-t-lg h-28 flex items-end justify-center relative overflow-hidden border border-slate-100">
                      <div 
                        className={`w-full rounded-t-md transition-all duration-500 ${
                          day.isCurrent 
                            ? isOver ? 'bg-rose-500' : 'bg-teal-500' 
                            : isOver ? 'bg-rose-250' : 'bg-slate-300 hover:bg-slate-400'
                        }`}
                        style={{ height: `${Math.max(4, calculatedHeightPct)}%` }}
                      ></div>
                    </div>

                    <span className={`text-[10px] mt-2 font-mono ${day.isCurrent ? 'font-black text-teal-600 border-b-2 border-teal-500 px-1' : 'text-slate-500'}`}>
                      {day.dayLabel}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="text-[10px] text-slate-450 text-right italic mt-2">💡 Hover on columns to inspect precise amounts. Click a date under charts to quick jump to that day's logging portal.</p>
          </div>
        )}
      </div>

      {/* CORE TIMELINE CODES: DAY-SLOTS */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm" id="timeline-itinerary-panel border border-dashed border-teal-500">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-5">
          <div>
            <span className="text-[10px] bg-slate-100 text-slate-500 font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-slate-200">Active Day Timeline</span>
            <h3 className="font-display font-black text-xl text-[#1a1a2e] mt-1">Four-Slot Schedule List</h3>
          </div>
          
          <div className="text-right">
            <span className="text-xs font-semibold text-slate-400">Selected Day Spent:</span>
            <p className="text-base font-black font-mono text-slate-800">
              ₹{dayStats.totalSpent.toLocaleString('en-IN')}
            </p>
          </div>
        </div>

        <div className="space-y-6 relative before:absolute before:left-[111px] before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-100">
          
          {/* Day Slots mapper */}
          {([
            { id: 'morning' as const, label: '08:00 AM - 12:00 PM', name: 'Morning Slot' },
            { id: 'afternoon' as const, label: '12:00 PM - 04:00 PM', name: 'Afternoon Slot' },
            { id: 'evening' as const, label: '04:00 PM - 08:30 PM', name: 'Evening Slot' },
            { id: 'night' as const, label: '08:30 PM - 04:00 AM', name: 'Night Slot' }
          ]).map((slot, sIdx) => {
            const list = activeDay[slot.id] || [];
            return (
              <div key={slot.id} className="flex relative z-15 align-top">
                
                {/* Visual side timer column */}
                <div className="w-24 text-right flex-shrink-0 pr-4 mt-1.5">
                  <span className="text-[10.5px] font-black font-mono text-teal-600 block">{slot.name}</span>
                  <span className="text-[9px] text-slate-400 block">{slot.label}</span>
                </div>

                {/* Bullets */}
                <div className="w-8 flex items-start justify-center mt-1">
                  <div className="h-4.5 w-4.5 rounded-full border-2 border-teal-500 bg-white flex items-center justify-center relative">
                    {list.length > 0 && <span className="h-1.5 w-1.5 rounded-full bg-teal-500"></span>}
                  </div>
                </div>

                {/* Content Details list */}
                <div className="flex-1 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wide">Registered Spots</h5>
                    <button 
                      onClick={() => openAddModal(slot.id)}
                      className="bg-teal-50 hover:bg-teal-100 text-teal-650 hover:text-teal-700 border border-teal-200 font-bold text-[10px] px-2.5 py-1 rounded-lg flex items-center space-x-1 cursor-pointer transition-all active:scale-95 shadow-xs"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add Spot / Lodging</span>
                    </button>
                  </div>

                  {list.length > 0 ? (
                    <div className="space-y-2.5">
                      {list.map((item, idx) => (
                        <div key={idx} className="p-3.5 border border-slate-100 rounded-xl bg-slate-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs hover:border-teal-500/20 transition-all">
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2">
                              {item.isStreetFood && (
                                <span className="bg-red-50 text-red-650 border border-red-200 text-[9px] font-extrabold px-1.5 py-0.2 rounded inline-flex items-center">
                                  🌶️ SECURE STREET FOOD
                                </span>
                              )}
                              <span className="bg-slate-200 text-slate-600 font-bold text-[9px] px-1.5 py-0.2 rounded uppercase">
                                {item.category}
                              </span>
                              <span className="text-[10px] text-slate-450 italic">{item.city}, {item.country}</span>
                            </div>
                            <h6 className="text-xs font-black text-slate-800">{item.name}</h6>
                            <p className="text-[10.5px] text-slate-500 font-normal max-w-lg leading-relaxed">{item.description}</p>
                            <p className="text-[9.5px] text-slate-400">⏱️ Scheduled: {item.durationHours} hrs • Hours: {item.openingHours}</p>
                          </div>

                          <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto mt-2 sm:mt-0 gap-3">
                            <div className="text-left sm:text-right">
                              <span className="bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded text-[10px] border border-emerald-200 inline-block">⭐ {item.rating}</span>
                              <p className="text-xs font-mono font-black text-[#1A1A2E] mt-1">₹{item.estimatedCostINR.toLocaleString('en-IN')}</p>
                              {item.estimatedCostUSD > 0 && <span className="text-[9.5px] text-slate-400 block">($ {item.estimatedCostUSD})</span>}
                            </div>
                            
                            <button 
                              onClick={() => handleRemoveItem(slot.id, idx)}
                              className="text-slate-400 hover:text-rose-600 p-1.5 rounded-lg hover:bg-rose-50 cursor-pointer transition-all"
                              title="Delete this itinerary entry"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center p-4 border border-dashed border-slate-200 rounded-xl text-slate-400 text-xs italic bg-slate-50/50">
                      Empty slot. No spots scheduled yet. Tap "+ Add Spot" to query locations.
                    </div>
                  )}

                </div>

              </div>
            );
          })}

        </div>
      </div>

      {/* QUICK FACTS TABBED SUBSECTION (5 tabs) */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm" id="city-facts-panel">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-3 mb-4">
          <div>
            <span className="text-[10px] bg-slate-100 text-slate-500 font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-slate-200">Regional Assistance Wiki</span>
            <h3 className="font-display font-black text-base text-[#1a1a2e] mt-0.5">Quick Facts Helper Desk</h3>
          </div>

          {/* City Selection sync dropdown */}
          <div className="flex items-center space-x-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
            <span className="text-xs font-semibold text-slate-400">Information City:</span>
            <select 
              value={selectedFactCity} 
              onChange={(e) => setSelectedFactCity(e.target.value)}
              className="bg-transparent text-xs font-bold text-slate-800 outline-none cursor-pointer focus:ring-0"
            >
              {dbCities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>
        </div>

        {/* TABS SELECTOR DESK */}
        <div className="flex border-b border-slate-200 overflow-x-auto scroller-hidden">
          {[
            { id: 'weather' as const, label: 'Weather & Time', icon: CloudSun },
            { id: 'currency' as const, label: 'Currency rates', icon: DollarSign },
            { id: 'language' as const, label: 'Language phrasebook', icon: Info },
            { id: 'emergency' as const, label: 'Emergency Numbers', icon: PhoneCall },
            { id: 'culture' as const, label: 'Cultural Do / Donts', icon: Star }
          ].map((tab, idx) => {
            const Icon = tab.icon;
            const isSel = activeFactTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveFactTab(tab.id)}
                className={`flex items-center space-x-1.5 py-2.5 px-4 text-xs font-semibold border-b-2 whitespace-nowrap cursor-pointer transition-all ${
                  isSel 
                    ? 'border-teal-500 text-teal-600' 
                    : 'border-transparent text-slate-400 hover:text-slate-600'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB PANES */}
        <div className="pt-4 min-h-[140px]">
          
          {/* TAB 1: Weather & Time */}
          {activeFactTab === 'weather' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in duration-150">
              <div className="p-4 rounded-xl border border-slate-100 bg-slate-50 flex items-center justify-between">
                <div>
                  <h5 className="text-xs font-bold text-slate-500 uppercase">Live Destination Time Desk</h5>
                  <p className="text-2xl font-black font-mono text-[#1a1a2e] mt-1">{liveTime || "04:32:00 AM"}</p>
                  <p className="text-[10px] text-slate-400 font-semibold">{selectedFactCity} Standard Time Meridian</p>
                </div>
                <div className="text-3xl">⏰</div>
              </div>

              <div className="p-4 rounded-xl border border-slate-100 bg-slate-50 flex items-center justify-between">
                <div>
                  <h5 className="text-xs font-bold text-slate-500 uppercase">Interactive Climate Radar</h5>
                  <p className="text-2xl font-black text-slate-800 mt-1">{activeCityDetails.weather}</p>
                  <p className="text-[10px] text-slate-400 font-semibold">{activeCityDetails.desc}</p>
                </div>
                <div className="text-3xl">🌥️</div>
              </div>
            </div>
          )}

          {/* TAB 2: Currency converter */}
          {activeFactTab === 'currency' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-in fade-in duration-150 text-xs">
              
              <div className="p-4 rounded-xl border border-slate-100 bg-slate-50 md:col-span-2">
                <h5 className="text-xs font-bold text-slate-500 uppercase mb-2">Static Conversion Exchange Rates</h5>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-2.5 bg-white border border-slate-100 rounded-lg text-center">
                    <span className="text-[10px] text-slate-400 uppercase font-black">1 USD</span>
                    <p className="font-mono font-bold text-slate-700 mt-0.5">₹83.50</p>
                  </div>
                  <div className="p-2.5 bg-white border border-slate-100 rounded-lg text-center">
                    <span className="text-[10px] text-slate-400 uppercase font-black">1 EUR</span>
                    <p className="font-mono font-bold text-slate-700 mt-0.5">₹90.20</p>
                  </div>
                  <div className="p-2.5 bg-white border border-slate-100 rounded-lg text-center">
                    <span className="text-[10px] text-slate-400 uppercase font-black">1 GBP</span>
                    <p className="font-mono font-bold text-slate-700 mt-0.5">₹106.10</p>
                  </div>
                  <div className="p-2.5 bg-white border border-slate-100 rounded-lg text-center">
                    <span className="text-[10px] text-slate-400 uppercase font-black">1 AED</span>
                    <p className="font-mono font-bold text-slate-700 mt-0.5">₹22.70</p>
                  </div>
                </div>
              </div>

              {/* Instant interactive currency calculator */}
              <div className="p-4 rounded-xl border border-slate-100 bg-teal-500/5 flex flex-col justify-between">
                <div>
                  <h5 className="text-xs font-bold text-teal-700 uppercase">Quick Convert helper</h5>
                  <p className="text-[10px] text-teal-600">Enter USD amount to view cost in standard INR scale:</p>
                </div>
                <div className="flex items-center space-x-2 mt-2">
                  <input 
                    type="number" 
                    placeholder="Enter USD" 
                    defaultValue="50"
                    id="facts-usd-calculator"
                    onChange={(e) => {
                      const num = parseFloat(e.target.value);
                      const el = document.getElementById('facts-inr-output');
                      if (el) {
                        el.innerText = isNaN(num) ? "₹0.00" : `₹${(num * 83.5).toLocaleString('en-IN', {maximumFractionDigits: 1})}`;
                      }
                    }}
                    className="w-full bg-white border border-teal-200 rounded-lg px-2.5 py-1 text-xs focus:outline-none"
                  />
                  <span className="text-teal-600 font-bold">USD</span>
                </div>
                <div className="text-right mt-1">
                  <span className="text-[10px] text-teal-600 uppercase">Equivalence Out:</span>
                  <p className="font-mono font-black text-xs text-teal-800" id="facts-inr-output">₹4,175.0</p>
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: Language */}
          {activeFactTab === 'language' && (
            <div className="animate-in fade-in duration-150">
              <span className="text-[10px] text-slate-400 uppercase font-black tracking-wider block mb-2">Regional Pronunciation Phrasebook</span>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-3.5">
                {activeCityDetails.phrases.map((phrase, idx) => (
                  <div key={idx} className="p-3 border border-slate-100 rounded-xl bg-slate-50 flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] bg-teal-50 text-teal-700 font-bold px-1.5 py-0.2 rounded border border-teal-100">
                        {phrase.translation}
                      </span>
                      <p className="text-xs font-bold text-[#1a1a2e] italic mt-1.5">"{phrase.local}"</p>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-2 border-t border-slate-100/60 pt-1">🇬🇧 {phrase.eng}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: Emergency Contacts */}
          {activeFactTab === 'emergency' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-in fade-in duration-150 text-xs">
              <div className="p-4 rounded-xl border border-rose-100 bg-rose-50/50 flex items-center space-x-3">
                <div className="h-10 w-10 bg-rose-500/10 text-rose-600 rounded-lg flex items-center justify-center font-bold text-lg leading-none">
                  🚨
                </div>
                <div>
                  <h6 className="font-extrabold text-rose-950 uppercase text-[10px]">Police Station Force</h6>
                  <p className="text-xl font-mono font-black text-rose-700 mt-0.5">{activeCityDetails.emergency.police}</p>
                  <p className="text-[9px] text-slate-450 uppercase font-semibold">{activeCityDetails.emergency.country} Emergency Line</p>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-red-100 bg-red-50/50 flex items-center space-x-3">
                <div className="h-10 w-10 bg-red-500/10 text-red-650 rounded-lg flex items-center justify-center font-bold text-lg leading-none">
                  🚑
                </div>
                <div>
                  <h6 className="font-extrabold text-red-950 uppercase text-[10px]">Ambulance Units</h6>
                  <p className="text-xl font-mono font-black text-red-700 mt-0.5">{activeCityDetails.emergency.ambulance}</p>
                  <p className="text-[9px] text-slate-450 uppercase font-semibold">Medical emergency services</p>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-teal-100 bg-teal-50/55 flex items-center space-x-3">
                <div className="h-10 w-10 bg-teal-500/10 text-teal-600 rounded-lg flex items-center justify-center font-bold text-lg leading-none">
                  🧑‍✈️
                </div>
                <div>
                  <h6 className="font-extrabold text-teal-950 uppercase text-[10px]">Tourist Helpline Assistance</h6>
                  <p className="text-xl font-mono font-black text-teal-700 mt-0.5">{activeCityDetails.emergency.tourist}</p>
                  <p className="text-[9px] text-slate-450 uppercase font-semibold">24hr multi language support desk</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: Cultural do's / dont's */}
          {activeFactTab === 'culture' && (
            <div className="p-4 rounded-xl border border-slate-100 bg-slate-50 animate-in fade-in duration-150">
              <span className="text-[10px] text-slate-400 uppercase font-black tracking-wider block mb-2">Essential Etiquettes & Traditions</span>
              <ul className="space-y-2 mt-2">
                {activeCityDetails.culture.map((rule, idx) => (
                  <li key={idx} className="text-xs text-slate-700 flex items-start space-x-2">
                    <span className="text-teal-600 font-bold mt-0.5">✔</span>
                    <span className="leading-relaxed">{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

        </div>
      </div>

      {/* RECENT PLACES & FAVORITES SECTION */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm" id="recent-favorites-panel">
        <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-4 flex items-center space-x-2">
          <span>Favorites & Visited Database</span>
          <span className="h-1.5 w-1.5 rounded-full bg-slate-300"></span>
          <span className="font-normal text-[10px] transform translate-y-0.2 lowercase text-slate-450">Favs logged: {favorites.length} spots</span>
        </h4>

        {recentAddedItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {recentAddedItems.map((item, idx) => {
              const isFav = favorites.includes(item.id);
              return (
                <div key={idx} className="border border-slate-100 hover:border-teal-500/10 p-3 bg-slate-50 rounded-xl relative flex flex-col justify-between group h-32">
                  
                  {/* Heart absolute toggle index */}
                  <button 
                    onClick={() => toggleFavorite(item.id)}
                    className="absolute top-2.5 right-2.5 p-1 rounded-full bg-white hover:bg-slate-100/50 shadow-xs cursor-pointer text-rose-500"
                    title="Add or remove favorites list"
                  >
                    <Heart className={`h-4 w-4 ${isFav ? 'fill-rose-500 stroke-rose-500 animate-pulse' : 'stroke-slate-400'}`} />
                  </button>

                  <div>
                    <div className="flex items-center space-x-1">
                      {item.isStreetFood && (
                        <span className="text-[10px]" title="Famous street food Stall">🌶️</span>
                      )}
                      <span className="bg-white border border-slate-150 text-[10px] text-slate-400 font-bold px-1 rounded uppercase tracking-wide">
                        {item.category.slice(0, 4)}
                      </span>
                    </div>
                    <h5 className="text-xs font-bold text-slate-800 tracking-tight truncate max-w-[110px] mt-1.5" title={item.name}>
                      {item.name}
                    </h5>
                    <p className="text-[9.5px] text-slate-400 font-mono truncate">{item.city}, {item.country}</p>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-150/60 pt-2 mt-auto">
                    <span className="text-[10px] font-mono text-[#1a1a2e] font-black">₹ {item.estimatedCostINR}</span>
                    <span className="text-[10px] text-amber-600 font-bold">⭐ {item.rating}</span>
                  </div>

                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center p-6 border border-dashed border-slate-100 rounded-xl text-slate-400 italic text-xs bg-slate-50/50">
            No recently scheduled items. Add spots in schedule grids above to automatically record them here.
          </div>
        )}
      </div>

      {/* --- ADD PLACE / EXPANDED DETAILS MODAL MODAL --- */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full border border-slate-350 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            
            <div className="bg-[#1A1A2E] text-white p-5 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-amber-500 uppercase font-black tracking-wiest">Schedule catalog query planner</span>
                <h4 className="text-base font-bold font-display uppercase">Add spot to: <span className="text-teal-400 font-mono capitalize">{targetSlot}</span></h4>
              </div>
              <button 
                onClick={() => setModalOpen(false)}
                className="text-slate-400 hover:text-white font-bold text-lg px-2 rounded hover:bg-white/10"
              >
                ✕
              </button>
            </div>

            {/* Custom/Regular Toggle buttons */}
            <div className="flex border-b border-slate-200">
              <button 
                onClick={() => setShowCustomForm(false)}
                className={`flex-1 py-2.5 text-xs font-bold transition-all cursor-pointer ${
                  !showCustomForm ? 'bg-white text-teal-600 border-b-2 border-teal-500' : 'bg-slate-50 text-slate-400'
                }`}
              >
                Search Database ({EXPLORER_DATABASE.length}+ spots)
              </button>
              <button 
                onClick={() => setShowCustomForm(true)}
                className={`flex-1 py-2.5 text-xs font-bold transition-all cursor-pointer ${
                  showCustomForm ? 'bg-white text-teal-600 border-b-2 border-teal-500' : 'bg-slate-50 text-slate-400'
                }`}
              >
                ➕ Create Custom Spot
              </button>
            </div>

            {!showCustomForm ? (
              // REGULAR DATABASE BROWSER WITH DETAILED INSPECT COST EDITORS
              <div className="p-5 space-y-4">
                
                {/* Search inputs and Filters */}
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                    <input 
                      type="text"
                      placeholder="Live search by name, desc, tags..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs outline-none focus:ring-1 focus:ring-teal-500"
                    />
                  </div>

                  <select 
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="bg-slate-50 border border-slate-200 rounded-xl p-2 text-xs outline-none cursor-pointer focus:ring-1 focus:ring-teal-500"
                  >
                    <option value="All">All Categories</option>
                    <option value="Restaurants">Restaurants</option>
                    <option value="Attractions">Attractions</option>
                    <option value="Events">Events</option>
                    <option value="Activities">Activities</option>
                    <option value="Stays">Stays</option>
                  </select>

                  <select 
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="bg-slate-50 border border-slate-200 rounded-xl p-2 text-xs outline-none cursor-pointer focus:ring-1 focus:ring-teal-500"
                  >
                    <option value="All">All Cities</option>
                    {dbCities.map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>

                {/* Grid Split: Left (Filtered Search Results List) -- Right (Expanded Inspector Cost editor) */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  
                  {/* Results directory (Col span 7) */}
                  <div className="md:col-span-7 border border-slate-200 rounded-2xl h-80 overflow-y-auto p-2 bg-slate-50/50 space-y-1.5 scrollbar-thin">
                    {filteredDbItems.length > 0 ? (
                      filteredDbItems.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => handleSelectInspect(item)}
                          className={`w-full p-2.5 text-left border rounded-xl flex items-center justify-between text-xs transition-all cursor-pointer ${
                            selectedItemForInspect?.id === item.id 
                              ? 'bg-teal-50 border-teal-500/60 shadow-xs' 
                              : 'bg-white border-slate-100 hover:border-slate-250'
                          }`}
                        >
                          <div className="max-w-[75%] space-y-0.5">
                            <div className="flex items-center space-x-1.5">
                              {item.isStreetFood && <span className="text-[10px]">🌶️</span>}
                              <span className="text-[9px] bg-slate-150 font-bold px-1 rounded uppercase tracking-wide text-slate-500">{item.category}</span>
                              <span className="text-[9.5px] text-slate-400 truncate">{item.city}</span>
                            </div>
                            <h6 className="font-bold text-slate-800 truncate">{item.name}</h6>
                          </div>
                          <div className="text-right">
                            <span className="font-mono font-bold text-[#1C1C2E]">₹ {item.estimatedCostINR}</span>
                            <span className="text-[9px] text-[#FF9933] block">⭐ {item.rating}</span>
                          </div>
                        </button>
                      ))
                    ) : (
                      <div className="text-center p-8 text-xs italic text-slate-400">
                        No matches inside dataset. Change keywords.
                      </div>
                    )}
                  </div>

                  {/* Inspector / Customized price block (Col span 5) */}
                  <div className="md:col-span-5 border border-slate-200 rounded-2xl p-4 bg-slate-50 relative flex flex-col justify-between min-h-[320px]">
                    {selectedItemForInspect ? (
                      <div className="space-y-3 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center space-x-2">
                            {selectedItemForInspect.isStreetFood && (
                              <span className="bg-red-50 text-red-650 border border-red-200 text-[8px] font-extrabold px-1.5 py-0.2 rounded">
                                🌶️ STREET VENTURE
                              </span>
                            )}
                            <span className="text-[9.5px] uppercase font-bold text-teal-600 bg-teal-50 border border-teal-100 px-1.5 rounded">{selectedItemForInspect.category}</span>
                          </div>
                          <h5 className="text-sm font-extrabold text-[#1a1a2e] mt-1.5">{selectedItemForInspect.name}</h5>
                          <p className="text-[10px] text-slate-450">{selectedItemForInspect.city}, {selectedItemForInspect.country} • Hours: {selectedItemForInspect.openingHours}</p>
                          <p className="text-[10.5px] text-slate-500 mt-2 leading-relaxed italic">"{selectedItemForInspect.description}"</p>
                          <div className="flex flex-wrap gap-1 mt-2.5">
                            {selectedItemForInspect.tags.map((t, idx) => (
                              <span key={idx} className="bg-white border text-slate-400 text-[9px] px-1.5 py-0.2 rounded-full font-medium">#{t}</span>
                            ))}
                          </div>
                        </div>

                        {/* Interactive customized cost editor right inside detail block! */}
                        <div className="pt-3 border-t border-slate-200 mt-auto">
                          <span className="text-[9.5px] uppercase font-black text-slate-400 block mb-1">Adjust entry logging spent amount:</span>
                          <div className="flex items-center space-x-2 bg-white rounded-xl border border-slate-200 p-1">
                            <input 
                              type="number" 
                              value={customizedCostINR}
                              onChange={(e) => {
                                const val = parseInt(e.target.value, 10);
                                if (!isNaN(val)) {
                                  setCustomizedCostINR(val);
                                  setCustomizedCostUSD(Math.round(val / 83 * 10) / 10);
                                }
                              }}
                              className="w-full bg-transparent px-2.5 py-1 text-xs font-bold font-mono outline-none"
                            />
                            <span className="text-xs font-bold text-slate-400 pr-2">₹ (INR)</span>
                          </div>
                          
                          <div className="text-right mt-1.5">
                            <span className="text-[9px] text-slate-400 uppercase">Conversion: $ {customizedCostUSD}</span>
                          </div>

                          <button
                            onClick={handleAddItemToSlot}
                            className="w-full mt-3 bg-teal-500 hover:bg-teal-600 text-white font-bold text-xs py-2.5 rounded-xl cursor-pointer transition-all active:scale-95 shadow-md shadow-teal-500/10"
                          >
                            Add to Timeline Slot
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 p-4">
                        <Info className="h-8 w-8 text-slate-300 animate-bounce" />
                        <p className="text-xs mt-2 font-semibold">Select left catalog spot to view custom costs & add rules.</p>
                      </div>
                    )}
                  </div>

                </div>

              </div>
            ) : (
              // CUSTOM ENTRY CREATION FORM WITH INPUT CONTROLLER
              <form onSubmit={handleCreateCustomItem} className="p-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  
                  <div className="space-y-1">
                    <label className="font-bold text-slate-600 block">Spot name *</label>
                    <input 
                      type="text" 
                      required 
                      placeholder="e.g. Laxmi Mishthan Bhandar" 
                      value={customFormState.name}
                      onChange={(e) => setCustomFormState({...customFormState, name: e.target.value})}
                      className="w-full border rounded-xl p-2.5 bg-slate-50 outline-none focus:ring-1 focus:ring-teal-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-600 block">Category *</label>
                    <select 
                      value={customFormState.category}
                      onChange={(e) => setCustomFormState({...customFormState, category: e.target.value as any})}
                      className="w-full border rounded-xl p-2.5 bg-slate-50 outline-none cursor-pointer focus:ring-1 focus:ring-teal-500"
                    >
                      <option value="Restaurants">Restaurants</option>
                      <option value="Attractions">Attractions</option>
                      <option value="Events">Events</option>
                      <option value="Activities">Activities</option>
                      <option value="Stays">Stays</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-600 block">Destination City *</label>
                    <input 
                      type="text" 
                      required 
                      placeholder="e.g. Pune" 
                      value={customFormState.city}
                      onChange={(e) => setCustomFormState({...customFormState, city: e.target.value})}
                      className="w-full border rounded-xl p-2.5 bg-slate-50 outline-none focus:ring-1 focus:ring-teal-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-600 block">Custom Spent Cost (₹ INR) *</label>
                    <input 
                      type="number" 
                      required 
                      value={customFormState.estimatedCostINR}
                      onChange={(e) => setCustomFormState({...customFormState, estimatedCostINR: parseInt(e.target.value, 10) || 0})}
                      className="w-full border rounded-xl p-2.5 bg-slate-50 font-mono font-bold outline-none focus:ring-1 focus:ring-teal-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-600 block">Custom Tags (split by commas)</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Street, Budget, Spicy" 
                      value={customFormState.tags}
                      onChange={(e) => setCustomFormState({...customFormState, tags: e.target.value})}
                      className="w-full border rounded-xl p-2.5 bg-slate-50 outline-none focus:ring-1 focus:ring-teal-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-slate-600 block">Estimated Hours *</label>
                    <input 
                      type="number" 
                      required 
                      value={customFormState.durationHours}
                      onChange={(e) => setCustomFormState({...customFormState, durationHours: parseFloat(e.target.value) || 1})}
                      className="w-full border rounded-xl p-2.5 bg-slate-50 outline-none focus:ring-1 focus:ring-teal-500"
                    />
                  </div>

                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="font-bold text-slate-600 flex items-center">
                      <input 
                        type="checkbox" 
                        checked={customFormState.isStreetFood}
                        onChange={(e) => setCustomFormState({...customFormState, isStreetFood: e.target.checked})}
                        className="mr-2 h-4 w-4 text-teal-500 focus:ring-0"
                      />
                      <span>Mark as Street Food (Enables traditional custom badges and spicy chilis)</span>
                    </label>
                  </div>

                  <div className="space-y-1 sm:col-span-2">
                    <label className="font-bold text-slate-600 block">Short spot description</label>
                    <textarea 
                      placeholder="Add custom notes..." 
                      value={customFormState.description}
                      onChange={(e) => setCustomFormState({...customFormState, description: e.target.value})}
                      className="w-full border rounded-xl p-2.5 bg-slate-50 h-20 outline-none focus:ring-1 focus:ring-teal-500"
                    />
                  </div>

                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                  <button 
                    type="button" 
                    onClick={() => setShowCustomForm(false)}
                    className="px-4 py-2 border rounded-xl text-xs font-semibold hover:bg-slate-50 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="px-5 py-2 bg-teal-500 hover:bg-teal-600 text-white font-bold text-xs rounded-xl cursor-pointer shadow-md shadow-teal-500/10"
                  >
                    Create and Add Spot
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
