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
import { CityExplorer } from './CityExplorer';
import { SmartDashboard } from './SmartDashboard';
import { GlobiConcierge } from './GlobiConcierge';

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
            <SmartDashboard userProfile={userProfile} setUserProfile={setUserProfile} onNavigateTab={setActiveTab} />
          )}

          {/* TAB 2: TRIPS */}
          {activeTab === 'trips' && (
            <TripsPlanner userProfile={userProfile} setUserProfile={setUserProfile} />
          )}

          {/* TAB 3: EXPLORE */}
          {activeTab === 'explore' && (
            <CityExplorer userProfile={userProfile} setUserProfile={setUserProfile} />
          )}

          {/* TAB 4: AI CONCIERGE */}
          {activeTab === 'concierge' && (
            <GlobiConcierge userProfile={userProfile} />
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
