import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, Train, Compass, MessageCircle, User, LogOut,
  MapPin, Calendar, TrendingUp, Search, Plus, ExternalLink, ArrowRight,
  AlertTriangle, CheckCircle2, ChevronRight, RefreshCw, Send, HelpCircle,
  Clock, DollarSign, Award, Smile, ShieldAlert
} from 'lucide-react';
import { UserProfile, Tab } from '../types';
import { TripsPlanner } from './TripsPlanner';

interface AppShellProps {
  onLogOut: () => void;
  bharatMode: boolean;
  setBharatMode: (val: boolean) => void;
}

export const AppShell: React.FC<AppShellProps> = ({
  onLogOut,
  bharatMode,
  setBharatMode
}) => {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  
  // Dashboard states
  const [pnrNumber, setPnrNumber] = useState('');
  const [pnrResult, setPnrResult] = useState<any>(null);
  const [pnrLoading, setPnrLoading] = useState(false);

  // AI Concierge Chat Simulation
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'globi'; text: string; time: string }>>([
    { sender: 'globi', text: "Namaste! 🙏 I am Globi, your Desi Travel Sidekick! Ask me anything about trains, bargaining, or the best safe golgappas. Try typing 'delhi metro' or ' bargaining tips'!", time: '10:00' }
  ]);

  // Profile management
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    try {
      const savedProfile = localStorage.getItem('userProfile');
      if (savedProfile) {
        const parsed = JSON.parse(savedProfile);
        return {
          ...parsed,
          hometown: parsed.homeCity || parsed.hometown || "Bengaluru, India",
          avatarUrl: parsed.avatarUrl || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80",
          bharatMode: parsed.bharatMode !== undefined ? parsed.bharatMode : bharatMode
        };
      }
    } catch (e) {
      console.warn("Could not load userProfile inside AppShell", e);
    }
    return {
      name: "Rajesh Kumar",
      avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80",
      travelPersona: "Paisa-Vasool Cultural Backpacker 🎒🎒",
      bharatMode: bharatMode,
      hometown: "Bengaluru, India"
    };
  });

  // Sync profile Bharat Mode with parent state
  const handleProfileToggleBharat = () => {
    const updated = !bharatMode;
    setBharatMode(updated);
    setUserProfile(prev => {
      const nextProfile = { ...prev, bharatMode: updated };
      try {
        localStorage.setItem('userProfile', JSON.stringify(nextProfile));
      } catch (e) {
        console.warn("Could not save updated profile under Bharat toggle", e);
      }
      return nextProfile;
    });
  };

  // Mock places database for Search inside Explore
  const [searchQuery, setSearchQuery] = useState('');
  const mockPlaces = [
    { name: 'Varanasi Ghats', state: 'Uttar Pradesh', category: 'Spiritual', rating: '4.9', cost: 'Budget' },
    { name: 'Munnar Tea Gardens', state: 'Kerala', category: 'Nature', rating: '4.8', cost: 'Moderate' },
    { name: 'Hampi Ruins', state: 'Karnataka', category: 'Historical Heritage', rating: '4.9', cost: 'Budget' },
    { name: 'Pangong Tso Lake', state: 'Ladakh', category: 'Adventure Adventure', rating: '5.0', cost: 'Premium' },
    { name: 'Calangute Beach Coast', state: 'Goa', category: 'Leisure Shore', rating: '4.7', cost: 'Moderate' },
    { name: 'Taj Mahal', state: 'Uttar Pradesh', category: 'Sights Sights', rating: '5.0', cost: 'Moderate' }
  ];

  const filteredPlaces = mockPlaces.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.state.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Train PNR simulation search handler
  const handlePnrSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pnrNumber || pnrNumber.length < 5) {
      alert("Please enter a valid PNR number.");
      return;
    }
    setPnrLoading(true);
    setTimeout(() => {
      setPnrLoading(false);
      // Generate randomized but realistic output
      setPnrResult({
        pnr: pnrNumber,
        trainName: "12626 - KERALA EXPRESS (New Delhi to Trivandrum)",
        date: "15th June 2026",
        class: "3R / Third AC",
        chartStatus: "CHART NOT PREPARED",
        passengers: [
          { sNo: 1, currentStatus: "CNF (Confirmed) - Coach B3, Seat 24 (Middle Berth)" },
          { sNo: 2, currentStatus: "WL-4 (Waitlisted) - Moving up from WL-18" }
        ],
        delay: "Expected 15 min delays at Jhansi Jn."
      });
    }, 1200);
  };

  // Chat message submission simulation
  const handleChatSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setChatMessages(prev => [...prev, { sender: 'user', text: userMsg, time: timeStr }]);
    setChatInput('');

    // Trigger customized automated response
    setTimeout(() => {
      let globiResponse = "Arey wah! That sounds like an amazing plan. As your Desi buddy, I am currently preparing offline data maps for this. (By the way, as a mockup, my fully animated live query engine is coming very soon!) ✈️";
      
      const lmsg = userMsg.toLowerCase();
      if (lmsg.includes('delhi') || lmsg.includes('metro')) {
        globiResponse = "Delhi Metro Hack: Always grab an automated smart card at Rajiv Chowk to skip the long token queues! Go for the yellow line if heading to Hauz Khas village for the best vibes. Ⓜ️";
      } else if (lmsg.includes('bargain') || lmsg.includes('auto') || lmsg.includes('bargaining')) {
        globiResponse = "Globi Pro bargaining tip: Start by bidding exactly 40% of their initial offer. Smile, look confident, and say 'Arey bhaiya, hum roz aate hain yahan!' (Brother, I come here every day!). It works 90% of the time across Mumbai or Delhi markets! 😉";
      } else if (lmsg.includes('food') || lmsg.includes('street')) {
        globiResponse = "Hygiene Protocol active! Always check if the stall has active running mineral water jars and high crowds. For Bengaluru: Filter coffee at Rameshwaram Cafe, for Delhi: Natraj Dahi Bhallay are absolute top-notch! ☕🍲";
      } else if (lmsg.includes('ladakh') || lmsg.includes('altitude')) {
        globiResponse = "Important Leh-Ladakh advice! Spend your first 36 hours resting fully in Leh. Don't rush to Khardung La immediately, let your body acclimatize to escape hypoxia (altitude sickness). Keep Hydrated! 🏔️";
      }

      setChatMessages(prev => [...prev, { sender: 'globi', text: globiResponse, time: timeStr }]);
    }, 900);
  };

  // Nav mapping with labels
  const navItems = [
    { id: 'dashboard' as Tab, label: bharatMode ? 'डैशबोर्ड' : 'Dashboard', icon: LayoutDashboard },
    { id: 'trips' as Tab, label: bharatMode ? 'मेरी यात्रा' : 'Trips', icon: Train },
    { id: 'explore' as Tab, label: bharatMode ? 'खोजें' : 'Explore', icon: Compass },
    { id: 'concierge' as Tab, label: bharatMode ? 'गोबी साथी' : 'AI Concierge', icon: MessageCircle },
    { id: 'profile' as Tab, label: bharatMode ? 'प्रोफाइल' : 'Profile', icon: User },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col md:flex-row text-slate-800 font-sans">
      
      {/* 1. LEFT SIDEBAR NAV (Desktop) */}
      <aside className="hidden md:flex flex-col w-64 bg-[#1A1A2E] text-white border-r border-slate-800 flex-shrink-0">
        
        {/* Sidebar Logo */}
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-teal-400 to-[#FF9933] flex items-center justify-center shadow-md">
              <Compass className="h-5 w-5 text-white animate-spin" style={{ animationDuration: '20s' }} />
            </div>
            <div>
              <span className="font-display font-bold text-lg tracking-tight text-white block">WanderWise</span>
              <span className="text-[10px] text-[#FF9933] font-semibold tracking-wider">
                {bharatMode ? "🇮🇳 भारत मोड एक्टिव" : "🌐 BHARAT & BEYOND"}
              </span>
            </div>
          </div>
        </div>

        {/* Sidebar User Details Quick-Look */}
        <div className="p-4 mx-3 my-4 bg-slate-800/40 rounded-2xl border border-slate-800">
          <div className="flex items-center space-x-3">
            <img 
              src={userProfile.avatarUrl} 
              alt={userProfile.name} 
              className="h-10 w-10 rounded-full object-cover ring-2 ring-teal-500/20"
              referrerPolicy="no-referrer"
            />
            <div className="overflow-hidden">
              <p className="text-xs font-semibold text-slate-200 truncate">{userProfile.name}</p>
              <span className="text-[9px] bg-teal-500/15 text-teal-400 border border-teal-500/30 font-medium px-1.5 py-0.2 rounded-full inline-block mt-0.5">
                {bharatMode ? 'यात्री स्टार' : 'Globetrotter'}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs List */}
        <nav className="flex-1 px-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center space-x-3.5 px-4 py-3.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer ${
                  isActive 
                    ? 'bg-gradient-to-r from-teal-500/20 to-teal-500/5 text-teal-400 border-l-4 border-teal-500' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <Icon className={`h-5 w-5 ${isActive ? 'text-teal-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Logout at bottom of sidebar */}
        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={onLogOut}
            className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 text-sm font-medium transition-all cursor-pointer"
          >
            <div className="flex items-center space-x-3.5">
              <LogOut className="h-5 w-5" />
              <span>{bharatMode ? "लॉग आउट" : "Log Out"}</span>
            </div>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

      </aside>

      {/* 2. MAIN WORKSPACE */}
      <main className="flex-1 flex flex-col justify-between overflow-x-hidden pb-18 md:pb-0">
        
        {/* Header Ribbon bar */}
        <header className="bg-white border-b border-slate-200 px-4 md:px-8 py-4 flex items-center justify-between flex-shrink-0">
          <div>
            <h2 className="text-xl font-display font-semibold text-slate-800 capitalize flex items-center space-x-2">
              <span>{activeTab}</span>
              <span className="text-[10px] bg-slate-100 text-slate-500 rounded px-1.5 py-0.5 border border-slate-200 uppercase font-mono font-bold tracking-wider">
                {bharatMode ? 'भारत मोड एक्टिव' : 'Sandbox v2.5'}
              </span>
            </h2>
          </div>

          <div className="flex items-center space-x-4">
            {/* Header Mode toggle buttons */}
            <div className="hidden sm:flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button 
                onClick={() => setBharatMode(false)}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all cursor-pointer ${!bharatMode ? 'bg-white shadow text-teal-600' : 'text-slate-500 hover:text-slate-800'}`}
              >
                Global Mode
              </button>
              <button 
                onClick={() => setBharatMode(true)}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all cursor-pointer ${bharatMode ? 'bg-[#FF9933] text-white shadow' : 'text-slate-500 hover:text-slate-800'}`}
              >
                Bharat Mode 🇮🇳
              </button>
            </div>

            {/* Quick logo for small header sizes */}
            <div className="md:hidden flex items-center space-x-1">
              <Compass className="h-6 w-6 text-teal-500" />
              <span className="font-display font-medium text-sm text-slate-800">WW</span>
            </div>

            <button 
              onClick={onLogOut} 
              className="sm:hidden p-1.5 hover:bg-rose-50 text-rose-500 rounded-lg cursor-pointer"
            >
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        </header>

        {/* 3. SCROLLABLE TAB WORK AREA */}
        <div className="flex-1 p-4 md:p-8 overflow-y-auto max-w-6xl w-full mx-auto">
          
          {/* TAB 1: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              
              {/* Row 1: Header Alert Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* 🌟 USER REQUEST PLACEMENT: Upcoming Trip Card */}
                <div id="upcoming-trip-card" className="bg-white p-6 rounded-[20px] border border-dashed border-teal-500 relative shadow-sm overflow-hidden md:col-span-2">
                  <div className="absolute top-0 right-0 bg-teal-500/10 text-teal-600 font-semibold text-[10px] px-3 py-1 rounded-bl-xl tracking-wider">
                    DASHED: Upcoming Trip Card
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                    <div>
                      <span className="text-[10px] bg-slate-100 text-slate-500 font-bold tracking-wider uppercase px-2 py-0.5 rounded border border-slate-200">Next Adventure</span>
                      <h3 className="font-display font-bold text-xl text-[#1A1A2E] mt-1">Himalayan Magic: Leh & Ladakh Road Trip</h3>
                    </div>
                    <div className="text-left sm:text-right">
                      <p className="text-xs text-slate-400">Departing In</p>
                      <p className="text-lg font-display font-bold text-[#FF9933]">12 Days Left</p>
                    </div>
                  </div>

                  {/* Route Timeline mockup */}
                  <div className="my-5 flex items-center space-x-2 text-xs text-slate-600 bg-slate-50 px-4 py-3 rounded-xl border border-slate-100">
                    <span className="font-semibold text-teal-600">DEL</span>
                    <span className="text-slate-400">→</span>
                    <span className="font-semibold">Leh Airport (IXL)</span>
                    <span className="text-slate-450">•</span>
                    <span className="italic">FL-329 Air India</span>
                    <span className="ml-auto bg-emerald-500/10 text-emerald-600 text-[10px] font-bold px-2 py-0.5 rounded">Paisa-Vasool Deal</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 border-t border-slate-100 text-xs">
                    <div>
                      <p className="text-slate-400">Accomodation</p>
                      <p className="font-medium text-slate-800">4-Star Homestay</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Acclimatization</p>
                      <p className="font-medium text-amber-600">36 Hrs Mandatory</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Daily Budget Fits</p>
                      <p className="font-medium text-slate-800">₹3,000 / day</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Offline Maps</p>
                      <p className="font-medium text-emerald-600 flex items-center"><CheckCircle2 className="h-3.5 w-3.5 mr-1" /> Active</p>
                    </div>
                  </div>

                </div>

                {/* 🌟 USER REQUEST PLACEMENT: Travel Persona */}
                <div id="travel-persona" className="bg-white p-6 rounded-[20px] border border-dashed border-[#FF9933] relative shadow-sm">
                  <div className="absolute top-0 right-0 bg-[#FF9933]/15 text-[#FF9933] font-semibold text-[10px] px-3 py-1 rounded-bl-xl tracking-wider">
                    DASHED: Travel Persona
                  </div>

                  <span className="text-slate-400 text-[10px] font-bold tracking-wider uppercase">VIBE PROFILE</span>
                  <div className="flex items-center space-x-3.5 mt-2 mb-4">
                    <div className="h-11 w-11 rounded-xl bg-[#FF9933]/10 flex items-center justify-center">
                      <Award className="h-6 w-6 text-[#FF9933]" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-base text-slate-800">{userProfile.travelPersona}</h4>
                      <p className="text-xs text-slate-400">Calculated on 3 journeys</p>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between items-center bg-slate-50 px-3 py-2 rounded-lg border border-slate-100">
                      <span className="text-slate-500">Culture Quotient</span>
                      <span className="font-bold text-slate-700">92%</span>
                    </div>
                    <div className="flex justify-between items-center bg-slate-50 px-3 py-2 rounded-lg border border-slate-100">
                      <span className="text-slate-500">Street-Food Bravery</span>
                      <span className="font-bold text-emerald-600">100% (Solid)</span>
                    </div>
                    <div className="flex justify-between items-center bg-slate-50 px-3 py-2 rounded-lg border border-slate-100">
                      <span className="text-slate-500">Tatkal Reflexes</span>
                      <span className="font-bold text-teal-650">Speedy</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Row 2: Secondary Dashboard grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* 🌟 USER REQUEST PLACEMENT: Budget Snapshot */}
                <div id="budget-snapshot" className="bg-white p-6 rounded-[20px] border border-dashed border-rose-400 relative shadow-sm">
                  <div className="absolute top-0 right-0 bg-rose-50 text-rose-500 font-semibold text-[10px] px-3 py-1 rounded-bl-xl tracking-wider">
                    DASHED: Budget Snapshot
                  </div>

                  <span className="text-slate-400 text-[10px] font-bold tracking-wider uppercase">FINANCIAL HEALTH</span>
                  <h3 className="font-display font-bold text-xl text-slate-800 mt-1 mb-4">Ladakh Session Budget</h3>

                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-550">Spent ₹14,200</span>
                    <span className="text-slate-400">Limit: ₹40,000</span>
                  </div>
                  {/* Progress bar */}
                  <div className="w-full bg-slate-100 rounded-full h-2.5 mb-5 overflow-hidden">
                    <div className="bg-teal-500 h-2.5 rounded-full" style={{ width: '35.5%' }}></div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center space-x-1.5">
                        <div className="h-2 w-2 rounded-full bg-emerald-500"></div>
                        <span>Transport Booking</span>
                      </div>
                      <span className="font-semibold">₹8,500</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center space-x-1.5">
                        <div className="h-2 w-2 rounded-full bg-amber-500"></div>
                        <span>Chaat & Stalls</span>
                      </div>
                      <span className="font-semibold">₹1,200</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center space-x-1.5">
                        <div className="h-2 w-2 rounded-full bg-[#FF8E72]"></div>
                        <span>Homestays</span>
                      </div>
                      <span className="font-semibold">₹4,500</span>
                    </div>
                  </div>

                </div>

                {/* 🌟 USER REQUEST PLACEMENT: Visited Places Map */}
                <div id="visited-places-map" className="bg-white p-6 rounded-[20px] border border-dashed border-indigo-400 relative shadow-sm">
                  <div className="absolute top-0 right-0 bg-indigo-50 text-indigo-500 font-semibold text-[10px] px-3 py-1 rounded-bl-xl tracking-wider">
                    DASHED: Visited Places Map
                  </div>

                  <span className="text-slate-400 text-[10px] font-bold tracking-wider uppercase">MAP LOGS</span>
                  <h3 className="font-display font-bold text-xl text-slate-800 mt-1 mb-4">India Travel Coverage</h3>

                  {/* Mock Graphic Map area */}
                  <div className="relative bg-[#F0F2F5] h-32 rounded-xl border border-slate-200/50 flex flex-col items-center justify-center p-4 text-center overflow-hidden">
                    <Compass className="absolute text-indigo-600/5 h-24 w-24 animate-pulse" />
                    
                    {/* Glowing pinned states */}
                    <div className="absolute top-1/4 left-1/3 animate-bounce">
                      <MapPin className="h-4.5 w-4.5 text-rose-500 fill-rose-100" />
                    </div>
                    <div className="absolute top-1/2 left-2/3 animate-bounce" style={{ animationDelay: '0.4s' }}>
                      <MapPin className="h-4.5 w-4.5 text-teal-500 fill-teal-100" />
                    </div>
                    <div className="absolute bottom-1/4 left-1/2 animate-bounce" style={{ animationDelay: '0.8s' }}>
                      <MapPin className="h-4.5 w-4.5 text-[#FF9933] fill-amber-100" />
                    </div>

                    <p className="text-xs font-semibold text-slate-700 relative z-10">North-to-South Coverage</p>
                    <p className="text-[10px] text-slate-400 relative z-10">6 States Visited • 14 Cities logged</p>
                  </div>

                  <button className="w-full text-center text-xs text-indigo-600 font-bold mt-4 hover:underline flex items-center justify-center space-x-1 cursor-pointer">
                    <span>Manage My Travel Map</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* 🌟 USER REQUEST PLACEMENT: Festival Alerts */}
                <div id="festival-alerts" className="bg-white p-6 rounded-[20px] border border-dashed border-amber-500 relative shadow-sm">
                  <div className="absolute top-0 right-0 bg-[#FF9933]/15 text-[#FF9933] font-semibold text-[10px] px-3 py-1 rounded-bl-xl tracking-wider">
                    DASHED: Festival Alerts
                  </div>

                  <span className="text-slate-400 text-[10px] font-bold tracking-wider uppercase">CROWD FORECAST</span>
                  <h3 className="font-display font-bold text-xl text-slate-800 mt-1 mb-4">Local Festival Alerts</h3>

                  <div className="space-y-3">
                    <div className="flex items-start space-x-3 bg-[#FF9933]/5 border border-[#FF9933]/20 p-3 rounded-xl">
                      <AlertTriangle className="h-4.5 w-4.5 text-[#FF9933] flex-shrink-0 mt-0.5" />
                      <div>
                        <h5 className="text-xs font-semibold text-slate-800">Ladakh Hemis Festival</h5>
                        <p className="text-[10px] text-slate-500">June 25-26. High hotel crowd alert. Secure stays with local verified hosts now.</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3 bg-teal-50 border border-teal-100 p-3 rounded-xl">
                      <CheckCircle2 className="h-4.5 w-4.5 text-teal-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <h5 className="text-xs font-semibold text-slate-800">Durga Puja Advance Slots</h5>
                        <p className="text-[10px] text-slate-500">October. Flights ticketing queue opens next week. Globi alerts active.</p>
                      </div>
                    </div>
                  </div>

                </div>

              </div>
              
              {/* Desi quote block */}
              <div className="bg-[#1A1A2E] p-6 rounded-3xl border border-slate-800 text-white flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h4 className="font-display font-medium text-lg text-teal-400">“Safar ka sathi, sabse pyaara” ✨</h4>
                  <p className="text-xs text-slate-400 mt-1">Our advice of the day: Travel light. Indian streets hate heavy trolley wheels. Go for durable backpacks!</p>
                </div>
                <button 
                  onClick={() => setActiveTab('explore')}
                  className="bg-teal-500 hover:bg-teal-400 text-white font-medium text-xs px-5 py-2.5 rounded-xl cursor-pointer animate-in fade-in"
                >
                  Explore Top Spots
                </button>
              </div>

            </div>
          )}

          {/* TAB 2: TRIPS */}
          {activeTab === 'trips' && (
            <TripsPlanner userProfile={userProfile} setUserProfile={setUserProfile} />
          )}

          {/* TAB 3: EXPLORE */}
          {activeTab === 'explore' && (
            <div className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* 🌟 USER REQUEST PLACEMENT: Today's Itinerary Slots */}
                <div id="today-itinerary-slots" className="bg-white p-6 rounded-[20px] border border-dashed border-teal-500 relative shadow-sm">
                  <div className="absolute top-0 right-0 bg-teal-500/10 text-teal-600 font-semibold text-[10px] px-3 py-1 rounded-bl-xl tracking-wider">
                    DASHED: Today's Itinerary Slots
                  </div>

                  <span className="text-slate-400 text-[10px] font-bold tracking-wider uppercase">ACTIVE TIMELINE</span>
                  <h3 className="font-display font-bold text-xl text-slate-800 mt-1 mb-4">Today's Itinerary Slots</h3>

                  <div className="space-y-3.5">
                    
                    {/* Slot 1 */}
                    <div className="flex space-x-3.5">
                      <div className="w-16 flex-shrink-0 text-right">
                        <p className="text-xs font-mono font-bold text-slate-400">08:30 AM</p>
                        <span className="text-[9px] text-[#FF9933] font-bold">Breakfast</span>
                      </div>
                      <div className="w-[2px] bg-teal-500/30 relative flex items-center justify-center">
                        <div className="absolute h-2.5 w-2.5 rounded-full bg-teal-500"></div>
                      </div>
                      <div className="flex-1 bg-slate-50 border border-slate-100 p-3 rounded-xl">
                        <h5 className="text-xs font-semibold text-slate-800">Breakfast at Laxmi Kachori Bhandar</h5>
                        <p className="text-[10px] text-slate-550 mt-0.5">₹120/person budget. Get hot aloo kachori and ginger chai. Certified clean spot!</p>
                      </div>
                    </div>

                    {/* Slot 2 */}
                    <div className="flex space-x-3.5">
                      <div className="w-16 flex-shrink-0 text-right">
                        <p className="text-xs font-mono font-bold text-slate-400">10:30 AM</p>
                        <span className="text-[9px] text-teal-500 font-bold">Heritage</span>
                      </div>
                      <div className="w-[2px] bg-teal-500/30 relative flex items-center justify-center">
                        <div className="absolute h-2.5 w-2.5 rounded-full bg-teal-500 animate-ping"></div>
                        <div className="absolute h-2 w-2 rounded-full bg-teal-500"></div>
                      </div>
                      <div className="flex-1 bg-teal-500/5 border border-teal-100 p-3 rounded-xl">
                        <h5 className="text-xs font-semibold text-slate-800">Assi Ghat Walk & Silk Loom Visit</h5>
                        <p className="text-[10px] text-slate-550 mt-0.5">Avoid any brokers offering 80% discount cards on silk. Always bargain directly with Loom weavers.</p>
                      </div>
                    </div>

                    {/* Slot 3 */}
                    <div className="flex space-x-3.5">
                      <div className="w-16 flex-shrink-0 text-right">
                        <p className="text-xs font-mono font-bold text-slate-400">06:00 PM</p>
                        <span className="text-[9px] text-indigo-500 font-bold">Evening Aarti</span>
                      </div>
                      <div className="w-[2px] bg-slate-350 relative flex items-center justify-center">
                        <div className="absolute h-2.5 w-2.5 rounded-full bg-slate-350"></div>
                      </div>
                      <div className="flex-1 bg-slate-50 border border-slate-100 p-3 rounded-xl">
                        <h5 className="text-xs font-semibold text-slate-800">Ganga Aarti Boat Ride Reservation</h5>
                        <p className="text-[10px] text-slate-550 mt-0.5">Vessel WW-12. Reporting point: Dashashwamedh Jetty. Price pre-arranged: ₹350.</p>
                      </div>
                    </div>

                  </div>

                </div>

                {/* 🌟 USER REQUEST PLACEMENT: Budget Ring */}
                <div id="budget-ring" className="bg-white p-6 rounded-[20px] border border-dashed border-[#FF9933] relative shadow-sm flex flex-col justify-between">
                  <div className="absolute top-0 right-0 bg-[#FF9933]/15 text-[#FF9933] font-semibold text-[10px] px-3 py-1 rounded-bl-xl tracking-wider">
                    DASHED: Budget Ring
                  </div>

                  <div>
                    <span className="text-slate-400 text-[10px] font-bold tracking-wider uppercase">MEMBER USAGE</span>
                    <h3 className="font-display font-bold text-xl text-slate-800 mt-1 mb-4">Budget Ring Metric</h3>
                  </div>

                  {/* 🌟 Dynamic Budget Ring Curated using CSS radially tapered border background gradient */}
                  <div className="flex items-center justify-around my-4">
                    <div className="relative h-28 w-28 rounded-full flex items-center justify-center border-8 border-teal-500/20 shadow-inner">
                      {/* Accent Ring slice overlaying with circular mask */}
                      <div className="absolute inset-0 rounded-full border-8 border-t-teal-500 border-r-[#FF9933] border-b-transparent border-l-transparent transform rotate-45"></div>
                      
                      <div className="text-center z-10">
                        <p className="text-xs text-slate-400">Paisa Free</p>
                        <p className="text-base font-bold text-slate-800 font-mono">64% Left</p>
                      </div>
                    </div>

                    <div className="space-y-1.5 text-xs">
                      <div>
                        <p className="font-semibold text-teal-600">₹25,600 Remaining</p>
                        <p className="text-[10px] text-slate-400">from total pocket balance</p>
                      </div>
                      <div>
                        <p className="font-semibold text-[#FF9933]">₹14,400 Consumed</p>
                        <p className="text-[10px] text-slate-400">transport combined</p>
                      </div>
                    </div>
                  </div>

                  <p className="text-[10px] text-slate-450 italic text-center mt-3">💡 Travel tip: If you swap to Bharat Mode, bargaining assists will unlock more local cash-saving tactics.</p>

                </div>

              </div>

              {/* Row 2: Search Grid & Facts */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* 🌟 USER REQUEST PLACEMENT: Places & Events Search */}
                <div id="places-events-search" className="bg-white p-6 rounded-[20px] border border-dashed border-[#FF8E72] relative shadow-sm md:col-span-2">
                  <div className="absolute top-0 right-0 bg-[#FF8E72]/15 text-[#FF8E72] font-semibold text-[10px] px-3 py-1 rounded-bl-xl tracking-wider">
                    DASHED: Places & Events Search
                  </div>

                  <span className="text-slate-400 text-[10px] font-bold tracking-wider uppercase">DESTINATION DATABASE</span>
                  <h3 className="font-display font-bold text-xl text-slate-800 mt-1 mb-4">Places & Events Search Portal</h3>

                  <div className="relative mb-5">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <input 
                      type="text"
                      placeholder="Search state, heritage spots or activities... (e.g. Kerala, Hampi, Sights)"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full border border-slate-200 bg-slate-50 rounded-xl pl-9 pr-4 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>

                  {filteredPlaces.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {filteredPlaces.map((place, idx) => (
                        <div key={idx} className="p-3 border border-slate-100 rounded-xl bg-slate-50 flex items-center justify-between text-xs hover:border-teal-500/20 transition-all">
                          <div>
                            <h5 className="font-bold text-slate-700">{place.name}</h5>
                            <p className="text-[10px] text-slate-400">{place.state} • <span className="text-teal-600">{place.category}</span></p>
                          </div>
                          <div>
                            <span className="bg-white px-2 py-0.5 rounded text-[10px] border border-slate-200 font-bold block text-center">⭐ {place.rating}</span>
                            <span className="text-[9px] text-slate-500 block text-right mt-0.5">{place.cost}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center p-6 text-slate-400 text-xs italic bg-slate-50 rounded-xl">
                      No matching spots found. Change search term.
                    </div>
                  )}

                </div>

                {/* 🌟 USER REQUEST PLACEMENT: Quick Facts Panel */}
                <div id="quick-facts-panel" className="bg-white p-6 rounded-[20px] border border-dashed border-indigo-400 relative shadow-sm">
                  <div className="absolute top-0 right-0 bg-indigo-50 text-indigo-500 font-semibold text-[10px] px-3 py-1 rounded-bl-xl tracking-wider">
                    DASHED: Quick Facts Panel
                  </div>

                  <span className="text-slate-400 text-[10px] font-bold tracking-wider uppercase">KNOW BEFORE YOU GO</span>
                  <h3 className="font-display font-bold text-xl text-slate-800 mt-1 mb-4">Quick Facts</h3>

                  <div className="space-y-2.5 text-xs">
                    <div className="border border-slate-100 p-2.5 rounded-xl bg-slate-50">
                      <p className="font-semibold text-slate-700">🔌 Electrical sockets</p>
                      <p className="text-[10px] text-slate-500">Standard Indian round-pin Type C, D & M sockets at 230V.</p>
                    </div>
                    <div className="border border-slate-100 p-2.5 rounded-xl bg-slate-50">
                      <p className="font-semibold text-slate-700">🚰 Water Quality Rules</p>
                      <p className="text-[10px] text-slate-550 text-rose-550">Stick back strictly to Bisleri or high-speed purified water jars. Bypass ice cubes!</p>
                    </div>
                    <div className="border border-slate-100 p-2.5 rounded-xl bg-slate-50">
                      <p className="font-semibold text-slate-700">🗣️ Local Salutation</p>
                      <p className="text-[10px] text-slate-500">Saying "Namaskaar" or "Vanakkam" establishes immediate trust!</p>
                    </div>
                  </div>

                </div>

              </div>

            </div>
          )}

          {/* TAB 4: AI CONCIERGE */}
          {activeTab === 'concierge' && (
            <div className="space-y-6">
              
              {/* 🌟 USER REQUEST PLACEMENT: Globi — Your Desi AI Travel Buddy (Coming Soon) */}
              <div id="ai-concierge-globi" className="bg-white rounded-3xl border border-dashed border-[#FF9933] shadow-sm overflow-hidden flex flex-col h-[520px] relative">
                
                {/* Dash indicator tag */}
                <div className="absolute top-3 right-3 bg-[#FF9933]/15 text-[#FF9933] font-semibold text-[10px] px-3 py-1 rounded-full z-10">
                  DASHED: Globi AI Concierge (Coming Soon)
                </div>

                {/* Agent chat header */}
                <div className="bg-[#1A1A2E] p-4 text-white flex items-center space-x-3 flex-shrink-0">
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#FF9933] to-teal-400 flex items-center justify-center shadow-lg">
                    <Smile className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base">Globi • Desi AI Companion</h3>
                    <p className="text-[10px] text-slate-450 flex items-center">
                      <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full mr-1.5 animate-pulse"></span>
                      {bharatMode ? 'Hinglish मोड चालू है' : 'Multi-regional assistance active'}
                    </p>
                  </div>
                </div>

                {/* Scrolling message pane */}
                <div className="flex-1 p-4 overflow-y-auto bg-slate-50 space-y-4">
                  {chatMessages.map((msg, idx) => (
                    <div 
                      key={idx}
                      className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-100`}
                    >
                      <div className={`max-w-[75%] rounded-2xl p-3.5 text-xs shadow-xs ${
                        msg.sender === 'user'
                          ? 'bg-teal-500 text-white rounded-tr-none'
                          : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none'
                      }`}>
                        <p className="leading-relaxed">{msg.text}</p>
                        <span className={`block text-[9px] text-right mt-1.5 ${msg.sender === 'user' ? 'text-teal-100' : 'text-slate-400'}`}>
                          {msg.time}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick Hint Suggestions */}
                <div className="px-4 py-2 bg-slate-100 border-t border-slate-150 flex items-center space-x-1.5 overflow-x-auto whitespace-nowrap text-[11px] text-slate-500">
                  <span className="font-bold text-[10px] uppercase text-slate-400">Hints:</span>
                  <button onClick={() => setChatInput("bargaining Pro tips tag?")} className="bg-white border border-slate-200 rounded-full px-2.5 py-0.5 hover:border-teal-500 cursor-pointer">Bargain Help</button>
                  <button onClick={() => setChatInput("delhi metro hack")} className="bg-white border border-slate-200 rounded-full px-2.5 py-0.5 hover:border-teal-500 cursor-pointer">Delhi Metro</button>
                  <button onClick={() => setChatInput("suggest me safe food spots")} className="bg-white border border-slate-200 rounded-full px-2.5 py-0.5 hover:border-teal-500 cursor-pointer">Clean Chaat</button>
                  <button onClick={() => setChatInput("ladakh altitude oxygen")} className="bg-white border border-slate-200 rounded-full px-2.5 py-0.5 hover:border-teal-500 cursor-pointer">Oxygen Guide</button>
                </div>

                {/* Input form */}
                <form onSubmit={handleChatSend} className="p-3 bg-white border-t border-slate-150 flex items-center space-x-2 flex-shrink-0">
                  <input 
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder={bharatMode ? "कुछ भी पूछिए... (जैसे: मोलभाव कैसे करें?)" : "Ask Globi anything...(e.g. bargain tricks, metro hacks)..."}
                    className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                  <button 
                    type="submit"
                    className="bg-teal-500 hover:bg-teal-400 text-white rounded-xl p-3 cursor-pointer transition-all active:scale-95 flex items-center justify-center flex-shrink-0"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>

              </div>

            </div>
          )}

          {/* TAB 5: PROFILE */}
          {activeTab === 'profile' && (
            <div className="max-w-2xl mx-auto space-y-6">
              
              {/* Profile Card Container (Requested content) */}
              <div id="profile-details-card" className="bg-white p-8 rounded-3xl border border-dashed border-teal-500 relative shadow-sm">
                
                {/* Dash marker */}
                <div className="absolute top-3 right-3 bg-teal-500/10 text-teal-600 font-semibold text-[10px] px-3 py-1 rounded-full">
                  DASHED: Profile Card & Persona Badge
                </div>

                <div className="flex flex-col sm:flex-row items-center space-x-0 sm:space-x-6 text-center sm:text-left gap-4">
                  <img 
                    src={userProfile.avatarUrl} 
                    alt={userProfile.name}
                    className="h-20 w-20 rounded-2xl object-cover ring-4 ring-teal-500/10"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h3 className="font-display font-bold text-2xl text-slate-800">{userProfile.name}</h3>
                    <p className="text-xs text-slate-400 font-light mt-0.5">Lives in {userProfile.hometown}</p>
                    
                    {/* Persona Badge */}
                    <span className="inline-block mt-3 bg-[#FF9933]/15 text-[#FF9933] border border-[#FF9933]/30 text-xs font-bold px-3 py-1 rounded-xl">
                      {userProfile.travelPersona}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 pt-6 border-t border-slate-100 text-xs">
                  
                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                    <p className="text-slate-400">Account Type</p>
                    <p className="font-bold text-slate-800 mt-0.5">Explorer Level Premium Yatri</p>
                  </div>

                  {/* 🌟 USER REQUEST PLACEMENT: Bharat Mode Status & Log Out Button */}
                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between">
                    <div>
                      <p className="text-slate-400">Bharat Mode Status</p>
                      <p className="font-bold text-slate-800 mt-0.5">{bharatMode ? '💡 ACTIVATED' : '🌐 DEACTIVATED'}</p>
                    </div>
                    
                    {/* Toggle action button */}
                    <button 
                      onClick={handleProfileToggleBharat}
                      className={`text-[10px] font-mono font-bold px-2 py-1 rounded cursor-pointer ${
                        bharatMode ? 'bg-[#FF9933] text-white' : 'bg-slate-300 text-slate-800'
                      }`}
                    >
                      Swap
                    </button>
                  </div>

                </div>

                <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
                  <button 
                    onClick={onLogOut}
                    className="w-full sm:w-auto bg-rose-500 hover:bg-rose-400 text-white font-semibold text-xs px-6 py-3 rounded-xl flex items-center justify-center space-x-1 cursor-pointer transition-all active:scale-95 shadow-md shadow-rose-500/15"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Log Out from WanderWise</span>
                  </button>
                  <button className="w-full sm:w-auto bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs px-6 py-3 rounded-xl cursor-pointer">
                    Edit Home Secrets
                  </button>
                </div>

              </div>

              {/* Safety Disclaimers */}
              <div className="bg-slate-900 text-slate-350 p-6 rounded-2xl border border-slate-800 text-[11px] space-y-2 leading-relaxed">
                <p className="text-slate-200 font-semibold flex items-center"><ShieldAlert className="h-4 w-4 text-[#FF9933] mr-1.5" /> Indian Travel Family Safety Warning</p>
                <p>Mummy alert integration: When travelling, if you choose the automated SOS configuration, WanderWise will automatically release SMS pings of trains passing Jhansi or Kerala stations directly to home contacts.</p>
              </div>

            </div>
          )}

        </div>

        {/* 4. PERSISTENT BOTTOM TAB BAR (Collapses on small device screens) */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-[#1A1A2E]/95 backdrop-blur-md border-t border-slate-800 z-50 flex items-center justify-around px-2 py-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-lg text-[10px] transition-all cursor-pointer ${
                  isActive ? 'text-teal-400 transform scale-105' : 'text-slate-400'
                }`}
              >
                <Icon className={`h-5 w-5 ${isActive ? 'text-teal-400 animate-pulse' : 'text-slate-400'}`} />
                <span className="mt-0.5 text-[9px] font-medium tracking-tight truncate max-w-[65px]">{item.label}</span>
              </button>
            );
          })}
        </div>

      </main>

    </div>
  );
};
