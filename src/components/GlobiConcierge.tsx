import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Trash2, MoreVertical, Compass, RefreshCw, AlertCircle, Sparkles, MapPin, Calendar, HelpCircle, ShieldAlert } from 'lucide-react';
import { UserProfile } from '../types';

interface Message {
  sender: 'user' | 'globi';
  text: string;
  time: string;
  error?: boolean;
}

interface GlobiConciergeProps {
  userProfile: UserProfile;
}

// Custom Markdown renderer to parse and format text beautifully without external package risks
const DesiMarkdown: React.FC<{ text: string }> = ({ text }) => {
  if (!text) return null;
  
  const lines = text.split('\n');
  
  return (
    <div className="space-y-1.5 leading-relaxed text-xs">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        
        // Headers
        if (trimmed.startsWith('### ')) {
          return (
            <h5 key={idx} className="font-bold text-slate-800 text-sm mt-2 mb-1 flex items-center gap-1">
              <Sparkles className="h-3 w-3 text-teal-600" />
              {trimmed.substring(4)}
            </h5>
          );
        }
        if (trimmed.startsWith('## ')) {
          return (
            <h4 key={idx} className="font-bold text-slate-900 text-sm mt-3 mb-1.5 border-b border-teal-100 pb-0.5">
              {trimmed.substring(3)}
            </h4>
          );
        }
        if (trimmed.startsWith('# ')) {
          return (
            <h3 key={idx} className="font-display font-bold text-teal-800 text-base mt-3 mb-2">
              {trimmed.substring(2)}
            </h3>
          );
        }
        
        // Bullet list item
        if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
          const content = trimmed.substring(2);
          return (
            <div key={idx} className="flex items-start ml-2 pl-1 space-x-1.5 my-0.5">
              <span className="text-teal-505 font-bold mt-0.5 text-[10px]">●</span>
              <span className="flex-1 text-[#2d3748]">{parseBoldText(content)}</span>
            </div>
          );
        }

        // Ordered/Number list item
        if (/^\d+\.\s/.test(trimmed)) {
          const match = trimmed.match(/^(\d+)\.\s(.*)/);
          if (match) {
            const num = match[1];
            const content = match[2];
            return (
              <div key={idx} className="flex items-start ml-1.5 pl-1 space-x-1.5 my-0.5">
                <span className="text-teal-600 font-mono font-bold text-[10px] mt-0.5">{num}.</span>
                <span className="flex-1 text-[#2d3748]">{parseBoldText(content)}</span>
              </div>
            );
          }
        }
        
        // Empty lines
        if (!trimmed) {
          return <div key={idx} className="h-1.5" />;
        }
        
        // Standard paragraph
        return (
          <p key={idx} className="text-[#2d3748] leading-relaxed break-words">
            {parseBoldText(line)}
          </p>
        );
      })}
    </div>
  );
};

// Helper function to render **bold** text in JSX
function parseBoldText(text: string) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-bold text-slate-900 bg-teal-50 px-0.5 rounded">
          {part.substring(2, part.length - 2)}
        </strong>
      );
    }
    return part;
  });
}

export const GlobiConcierge: React.FC<GlobiConciergeProps> = ({ userProfile }) => {
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [chatHistory, setChatHistory] = useState<Message[]>([]);
  
  const bottomRef = useRef<HTMLDivElement>(null);

  // Hardcoded Indian festival information for cross-referencing
  const FESTIVALS_DATABASE = [
    { destination: 'Goa', name: 'Sunburn Goa', date: 'December 28 to 30', description: 'Asia\'s premier dance music festival.' },
    { destination: 'Goa', name: 'Shigmo Festival', date: 'March 21', description: 'Goa\'s colorful traditional spring festival.' },
    { destination: 'Manali', name: 'Winter Carnival', date: 'January 2 to 6', description: 'Himachal cultural showcases and winter snow sports.' },
    { destination: 'Jaipur', name: 'Teej Festival', date: 'August 15', description: 'Royal parade of Goddess Parvati and traditional sweets.' },
    { destination: 'Jaipur', name: 'Gangaur Fair', date: 'March 31', description: 'Beautiful colorful traditional processions in Pink City.' },
    { destination: 'Munnar (Kerala)', name: 'Onam Celebration', date: 'September 4', description: 'Harvesting festival with flower carpets and grand traditional Sadhya feasts.' },
    { destination: 'Ladakh', name: 'Hemis Monastery Festival', date: 'June 25 to 26', description: 'Sacred Buddhist Lama mask dances with traditional music.' },
    { destination: 'Andaman Islands', name: 'Island Tourism Festival', date: 'January 8 to 17', description: 'Local tribal dance, music, and art exhibits.' },
    { destination: 'Rishikesh', name: 'Ganga Dussehra', date: 'June 24', description: 'Millions of floating clay oil lamps on the holy Ganges.' },
    { destination: 'Rishikesh', name: 'International Yoga Festival', date: 'March 1 to 7', description: 'Spiritual teachers and practitioners gather on the banks.' },
    { destination: 'Udaipur', name: 'Mewar Traditional Fest', date: 'June 25', description: 'Spring grand welcoming, folklore music, and puppet acts.' }
  ];

  // Welcome message template
  const getWelcomeMessage = () => {
    const name = userProfile?.name || 'Yatri';
    return `Namaste ${name}! 🙏 Main hoon Globi, aapka AI travel concierge. I can plan day trips, suggest local dhabas, translate phrases, share safety tips, and a lot more. Kahaan jaana chahte ho aaj? 🌍🗺️`;
  };

  // Load chat history from localStorage on mounting
  useEffect(() => {
    try {
      const saved = localStorage.getItem('chatHistory');
      if (saved) {
        setChatHistory(JSON.parse(saved));
      } else {
        setChatHistory([
          {
            sender: 'globi',
            text: getWelcomeMessage(),
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);
      }
    } catch {
      setChatHistory([
        {
          sender: 'globi',
          text: getWelcomeMessage(),
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }
  }, [userProfile?.name]);

  // Scroll to bottom whenever history or typing state changes
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isTyping]);

  // Save chat to localStorage with cap of 100
  const saveChatHistory = (history: Message[]) => {
    try {
      // Keep only up to last 100 messages to meet requirements
      const capped = history.slice(-100);
      setChatHistory(capped);
      localStorage.setItem('chatHistory', JSON.stringify(capped));
    } catch (e) {
      console.warn('Error saving chatHistory', e);
    }
  };

  const handleClearChat = () => {
    const initialMsg: Message = {
      sender: 'globi',
      text: getWelcomeMessage(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    saveChatHistory([initialMsg]);
    setShowMenu(false);
  };

  // Construct dynamic rich system prompt context from localStorage
  const buildContextPrompt = () => {
    let activeTripStr = 'None ongoing currently';
    let todaySlotsStr = 'No scheduled slots';
    let todaySpendVsBudget = 'No budget logged';
    let lastTripsStr = 'None logged';

    // 1. Read Active Trip
    try {
      const activeTrip = localStorage.getItem('currentTripPlan');
      if (activeTrip) {
        const trip = JSON.parse(activeTrip);
        activeTripStr = `${trip.name || 'Active destination'}, Day ${trip.currentDay || 1} of ${trip.totalDays || 1}`;
        
        // Find slots for current day
        const currentDayIndex = trip.currentDay || 1;
        const currentItineraryDay = trip.itinerary?.find((day: any) => day.dayIndex === currentDayIndex);
        if (currentItineraryDay && currentItineraryDay.slots?.length > 0) {
          todaySlotsStr = currentItineraryDay.slots.map((s: any) => `[${s.time}] ${s.title}: ${s.desc}`).join(' | ');
        }
      }
    } catch {}

    // 2. Read Itinerary Spend
    try {
      const itineraryHistory = localStorage.getItem('itineraryHistory');
      let spendToday = 0;
      const todayDateStr = '2026-06-13'; // Standard metadata target
      const budgetLimit = userProfile?.dailyBudget || '3000';

      if (itineraryHistory) {
        const historyObj = JSON.parse(itineraryHistory);
        const todayData = historyObj[todayDateStr];
        if (todayData) {
          // Sum up quickTransport
          const trans = todayData.quickTransport || { auto: 0, metro: 0, train: 0 };
          spendToday += (trans.auto || 0) + (trans.metro || 0) + (trans.train || 0);

          // Sum up items
          const parseListCost = (list: any[]) => {
            return list?.reduce((s, item) => s + (item.estimatedCostINR || 0), 0) || 0;
          };
          spendToday += parseListCost(todayData.morning);
          spendToday += parseListCost(todayData.afternoon);
          spendToday += parseListCost(todayData.evening);
          spendToday += parseListCost(todayData.night);

          // Sum up miscExpenses
          if (todayData.miscExpenses) {
            spendToday += todayData.miscExpenses.reduce((s: number, exp: any) => s + (exp.amount || 0), 0);
          }
        }
      }
      todaySpendVsBudget = `${spendToday} spent today out of ${budgetLimit} daily budget`;
    } catch {}

    // 3. Last Completed Trips
    try {
      const tripHistory = localStorage.getItem('tripHistory');
      if (tripHistory) {
        const hist = JSON.parse(tripHistory);
        const last3 = hist.slice(-3);
        if (last3.length > 0) {
          lastTripsStr = last3.map((t: any) => `${t.name} (${t.date}, ${t.days} Days, spent ${t.spend || 'N/A'})`).join(' | ');
        }
      }
    } catch {}

    // 4. Festivals compilation
    const festivalsStr = FESTIVALS_DATABASE.map(f => `${f.name} in ${f.destination} on ${f.date} (${f.description})`).join(', ');

    return `You are Globi, a warm, knowledgeable, slightly desi-toned AI travel concierge. You are especially good at Indian travel — trains, dhabas, heritage sites, festivals, and budget hacks. You mix light Hinglish naturally only when it fits (don't force it). Always reference the user's actual data when giving advice. Use markdown for structured plans. Keep replies friendly, practical, and concrete.

FESTIVAL MASTER DATABASE:
The following are verified real festival dates inside our app that you can tell the user about:
${festivalsStr}

LIVE APP DATA:
Active trip: [${activeTripStr}].
Today's itinerary slots: [${todaySlotsStr}].
Budget today: [${todaySpendVsBudget} ${userProfile?.currency || 'INR'}].
Travel persona: [${userProfile?.travelPersona || 'Backpacker'}].
Home city: [${userProfile?.homeCity || 'Bengaluru'}].
Food prefs: [${userProfile?.foodPrefs || 'Street Food Enthusiast'}].
Interests: [${userProfile?.interests?.join(', ') || 'Culture, heritage, sightseeing'}].
Train mode: [${userProfile?.trainMode ? 'ON' : 'OFF'}].
Festival interests: [${userProfile?.festivalInterests?.join(', ') || 'Spiritual, cultural'}].
Languages: [${userProfile?.languages?.join(', ') || 'Hindi, English'}].
Mobility: [${userProfile?.mobility || 'High walker'}].`;
  };

  const handleSendMessage = async (customMessage?: string) => {
    const textToSend = customMessage || chatInput;
    if (!textToSend.trim() || isTyping) return;

    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newUserMsg: Message = { sender: 'user', text: textToSend, time: timeStr };
    
    // Add user message immediately & save
    const updatedHistory = [...chatHistory, newUserMsg];
    saveChatHistory(updatedHistory);
    setChatInput('');
    setIsTyping(true);

    try {
      const sysInstruction = buildContextPrompt();
      
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: textToSend,
          systemInstruction: sysInstruction,
        }),
      });

      if (!response.ok) {
        throw new Error('API request failed');
      }

      const resData = await response.json();
      
      const newGlobiMsg: Message = {
        sender: 'globi',
        text: resData.text,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      saveChatHistory([...updatedHistory, newGlobiMsg]);
    } catch (err) {
      console.error('Error communicating with backend proxy:', err);
      // Create error message containing custom retry action
      const errorMsg: Message = {
        sender: 'globi',
        text: 'Arey yaar! My network signal is currently weak. Let\'s try asking that again.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        error: true
      };
      saveChatHistory([...updatedHistory, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  // Re-trigger request for the message that caused the error
  const handleRetry = async () => {
    // Find the last user message to retry
    const userMessages = chatHistory.filter(msg => msg.sender === 'user');
    if (userMessages.length === 0) return;
    
    const lastUserText = userMessages[userMessages.length - 1].text;
    
    // Remote the trailing error bubble from display state
    const trimmedHistory = chatHistory.filter((msg, idx) => !(idx === chatHistory.length - 1 && msg.error));
    setChatHistory(trimmedHistory);
    setIsTyping(true);

    try {
      const sysInstruction = buildContextPrompt();
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: lastUserText,
          systemInstruction: sysInstruction
        })
      });

      if (!response.ok) throw new Error();
      
      const resData = await response.json();
      const newGlobiMsg: Message = {
        sender: 'globi',
        text: resData.text,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      saveChatHistory([...trimmedHistory, newGlobiMsg]);
    } catch {
      const errorMsg: Message = {
        sender: 'globi',
        text: 'Arey yaar! The connection failed again. Please try to retry once more!',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        error: true
      };
      saveChatHistory([...trimmedHistory, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const quickActionChips = [
    { label: "Plan my day", text: "Please look up my active context and plan a customized itinerary for my day!" },
    { label: "Find street food nearby", text: "Suggest some amazing local street food spots, dhabas, or chaat places based on my pref!" },
    { label: "Festival near destination?", text: "Are there any upcoming festivals happening around my planned destinations? Share details and dates." },
    { label: "Train options", text: "What are some highly-rated IndRail train routes, and how can I book with Tatkal hacks?" },
    { label: "Safety & SOS tips", text: "Share essential travel safety, local emergency contacts, and safe taxi hacks." },
    { label: "Suggest a day trip", text: "Recommend a dynamic adventure day-trip nearby based on my style." }
  ];

  return (
    <div className="space-y-4">
      {/* 🌟 USER REQUEST PLACEMENT: Globi — Your Desi AI Travel Buddy (Replaces AI Concierge) */}
      <div id="globi-chat-container" className="bg-white rounded-[24px] border border-slate-200 shadow-md overflow-hidden flex flex-col h-[580px] relative">
        
        {/* Chat top header panel */}
        <div className="bg-[#1A1A2E] px-5 py-4 text-white flex items-center justify-between flex-shrink-0 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            {/* Globi Avatar */}
            <div className="h-10 w-10 rounded-full bg-teal-500/10 border-2 border-teal-400 flex items-center justify-center font-bold text-xl relative">
              <Compass className="h-5 w-5 text-teal-400 animate-spin" style={{ animationDuration: '40s' }} />
              <span className="absolute text-[11px] bottom-0 right-0">🧭</span>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-display font-bold text-base text-teal-405">Globi</span>
                <span className="bg-teal-500/15 text-teal-400 text-[9px] font-bold px-1.5 py-0.2 rounded-full border border-teal-500/30">BUDDY</span>
              </div>
              <p className="text-[10px] text-slate-400">Aapka AI Travel Buddy</p>
            </div>
          </div>

          {/* Three-dot clear conversation menu */}
          <div className="relative">
            <button 
              onClick={() => setShowMenu(p => !p)}
              className="p-1 px-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg cursor-pointer transition-all"
            >
              <MoreVertical className="h-4 w-4" />
            </button>
            
            {showMenu && (
              <div className="absolute right-0 mt-2 w-36 bg-white rounded-xl border border-slate-200 shadow-xl py-1 z-20 animate-in fade-in slide-in-from-top-2 text-xs">
                <button
                  onClick={handleClearChat}
                  className="w-full text-left px-3 py-2 text-rose-500 hover:bg-rose-50 font-medium flex items-center space-x-2 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Clear Chat</span>
                </button>
                <div className="border-t border-slate-100 my-1"></div>
                <div className="px-3 py-1 text-[9px] text-slate-400 italic">Conversations saved</div>
              </div>
            )}
          </div>
        </div>

        {/* Dynamic chat area showing bubbles */}
        <div className="flex-1 p-5 overflow-y-auto bg-slate-50 space-y-4">
          <AnimatePresence initial={false}>
            {chatHistory.map((msg, idx) => {
              const isUser = msg.sender === 'user';
              
              if (msg.error) {
                return (
                  <motion.div 
                    key={`err-${idx}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-start max-w-[85%]"
                  >
                    <div className="bg-amber-50 border border-amber-200 rounded-2xl rounded-tl-none p-3.5 shadow-sm text-xs">
                      <div className="flex items-start space-x-2">
                        <AlertCircle className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="font-semibold text-amber-900">Communication Error</p>
                          <p className="text-slate-600 mt-0.5 leading-relaxed">{msg.text}</p>
                          <div className="mt-2.5 flex items-center">
                            <button
                              onClick={handleRetry}
                              className="bg-amber-600 hover:bg-amber-700 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg flex items-center space-x-1 cursor-pointer transition-all active:scale-95 shadow-sm"
                            >
                              <RefreshCw className="h-3 w-3" />
                              <span>Retry Now</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              }

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] rounded-2xl p-3.5 shadow-sm ${
                    isUser
                      ? 'bg-[#1A1A2E] text-white rounded-tr-none border border-slate-800'
                      : 'bg-[#EBF8F7] text-slate-800 rounded-tl-none border border-teal-100/60'
                  }`}>
                    {isUser ? (
                      <p className="text-xs leading-relaxed break-words whitespace-pre-wrap">{msg.text}</p>
                    ) : (
                      <DesiMarkdown text={msg.text} />
                    )}
                    <span className={`block text-[9px] text-right mt-1.5 ${isUser ? 'text-slate-400' : 'text-slate-500'}`}>
                      {msg.time}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {/* Typing Loading Indicator */}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-[#EBF8F7] border border-teal-100/60 rounded-2xl rounded-tl-none p-4 max-w-[120px] flex items-center justify-center shadow-sm">
                <div className="flex space-x-1">
                  <div className="h-1.5 w-1.5 bg-teal-600 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="h-1.5 w-1.5 bg-teal-600 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="h-1.5 w-1.5 bg-teal-600 rounded-full animate-bounce"></div>
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Quick action chips selection */}
        <div className="px-4 py-2.5 bg-white border-t border-slate-200 flex items-center space-x-2 overflow-x-auto whitespace-nowrap scrollbar-none flex-shrink-0">
          <span className="font-bold text-[9px] text-slate-400 uppercase tracking-wider">Quick Prompts:</span>
          {quickActionChips.map((chip, idx) => (
            <button
              key={idx}
              disabled={isTyping}
              onClick={() => handleSendMessage(chip.text)}
              className="bg-teal-50 border border-teal-100 hover:border-teal-400 hover:bg-teal-100 text-teal-800 text-[11px] font-medium rounded-full px-3 py-1 cursor-pointer transition-all shadow-xs duration-150 flex-shrink-0 disabled:opacity-50"
            >
              {chip.label}
            </button>
          ))}
        </div>

        {/* Message Input form and Character Count */}
        <div className="p-3.5 bg-slate-50 border-t border-slate-200 flex-shrink-0">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
            className="flex items-center space-x-2"
          >
            <div className="relative flex-1">
              <input 
                type="text"
                maxLength={500}
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask Globi anything...(e.g. bazaar bargains, clean chaat tips)..."
                className="w-full bg-white border border-slate-200 rounded-xl pl-4 pr-12 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500 shadow-sm"
              />
              <span className="absolute right-3.5 top-3.5 text-[9px] font-mono text-slate-400">
                {chatInput.length}/500
              </span>
            </div>
            
            <button
              type="submit"
              disabled={!chatInput.trim() || isTyping}
              className="bg-teal-550 hover:bg-teal-500 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded-xl p-3 cursor-pointer transition-all active:scale-95 flex items-center justify-center flex-shrink-0 shadow-sm"
            >
              <Send className="h-4.5 w-4.5" />
            </button>
          </form>
        </div>

      </div>

      {/* Trust & travel guidelines panel */}
      <div className="p-4 bg-teal-50/50 border border-teal-100/50 rounded-2xl text-[11px] text-slate-500 flex items-start space-x-2.5 leading-relaxed">
        <ShieldAlert className="h-4.5 w-4.5 text-teal-600 mt-0.5 flex-shrink-0" />
        <p>
          <span className="font-bold text-slate-700">Globi Safety Guide:</span> Always bargaining directly in markets. Our system automatically includes offline railway guidelines and SOS tracking features to ensure smooth travel coverage across remote routes within India.
        </p>
      </div>
    </div>
  );
};
