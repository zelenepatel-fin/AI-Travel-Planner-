import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, Train, UtensilsCrossed, MessageSquare, CalendarDays, MailCheck,
  ArrowRight, Check, Globe, Menu, X, Landmark, Star, Moon, Compass, MapPin
} from 'lucide-react';
import { FEATURE_CARDS, TIMELINE_STEPS, PRICING_PLANS, TESTIMONIALS } from '../data';

interface LandingPageProps {
  onStartPlanning: () => void;
  bharatMode: boolean;
  setBharatMode: (value: boolean) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onStartPlanning,
  bharatMode,
  setBharatMode
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Helper for rendering feature icons
  const renderFeatureIcon = (iconName: string, colorClass: string) => {
    const props = { className: `h-6 w-6 ${colorClass}` };
    switch (iconName) {
      case 'Sparkles': return <Sparkles {...props} />;
      case 'Train': return <Train {...props} />;
      case 'UtensilsCrossed': return <UtensilsCrossed {...props} />;
      case 'MessageSquare': return <MessageSquare {...props} />;
      case 'CalendarDays': return <CalendarDays {...props} />;
      case 'MailCheck': return <MailCheck {...props} />;
      default: return <Compass {...props} />;
    }
  };

  const handleNavClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-slate-800 font-sans overflow-x-hidden selection:bg-teal-500 selection:text-white">
      
      {/* 1. STICKY NAVBAR */}
      <header className="sticky top-0 z-50 bg-[#1A1A2E]/90 backdrop-blur-md border-b border-slate-800/50 py-3.5 px-4 md:px-8 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo + Tagline */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="relative flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-br from-teal-400 via-[#FF9933] to-teal-600 shadow-md">
              <Compass className="h-6 w-6 text-white animate-pulse" />
              <div className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-[#FF9933]"></div>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-display font-bold text-xl tracking-tight text-white">WanderWise</span>
                {bharatMode && (
                  <span className="bg-[#FF9933]/20 text-[#FF9933] border border-[#FF9933]/30 text-[10px] font-semibold px-1 rounded">PRO</span>
                )}
              </div>
              <p className="text-[10px] text-slate-300 font-medium tracking-wide">
                {bharatMode ? "भारत का AI Travel Companion 🇮🇳" : "India's AI Travel Companion 🇮🇳"}
              </p>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => handleNavClick('features')} className="text-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer">Features</button>
            <button onClick={() => handleNavClick('timeline')} className="text-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer">How It Works</button>
            <button onClick={() => handleNavClick('pricing')} className="text-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer">Pricing</button>
            <button onClick={() => handleNavClick('testimonials')} className="text-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer">Reviews</button>
          </nav>

          {/* Actions & Bharat Mode Toggle */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Bharat Mode Toggle Pill */}
            <button 
              id="desktop-bharat-btn"
              onClick={() => setBharatMode(!bharatMode)}
              className={`relative flex items-center h-8 rounded-full p-1 cursor-pointer transition-all duration-300 ${
                bharatMode ? 'bg-[#FF9933] w-24' : 'bg-slate-700 w-22'
              }`}
            >
              <span className={`text-[10px] font-semibold absolute ${bharatMode ? 'left-2 text-white' : 'right-2 text-slate-300'}`}>
                {bharatMode ? 'BHARAT' : 'GLOBAL'}
              </span>
              <div className={`h-6 w-6 rounded-full bg-white flex items-center justify-center font-bold text-[10px] transition-transform shadow-sm transform ${
                bharatMode ? 'translate-x-16 text-[#FF9933]' : 'translate-x-0 text-slate-600'
              }`}>
                {bharatMode ? '🇮🇳' : '🌐'}
              </div>
            </button>

            {/* Teal Get Started CTA */}
            <button 
              id="desktop-get-started"
              onClick={onStartPlanning}
              className="bg-teal-500 hover:bg-teal-400 text-white font-semibold text-sm px-5 py-2 rounded-xl transition-all shadow-lg shadow-teal-500/20 active:scale-95 cursor-pointer flex items-center space-x-1"
            >
              <span>{bharatMode ? "शुरू करें" : "Get Started"}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Mobile hamburger menu button */}
          <div className="md:hidden flex items-center space-x-2">
            {/* Bharat Toggle on Mobile */}
            <button 
              id="mobile-bharat-btn"
              onClick={() => setBharatMode(!bharatMode)}
              className={`flex items-center px-2 py-1 rounded-lg border text-xs font-semibold cursor-pointer ${
                bharatMode ? 'bg-[#FF9933]/20 text-[#FF9933] border-[#FF9933]/30' : 'bg-slate-800 text-slate-300 border-slate-700'
              }`}
            >
              {bharatMode ? '🇮🇳 Bharat' : '🌐 Global'}
            </button>

            <button 
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#1A1A2E] border-t border-slate-800 mt-2 rounded-2xl p-4 space-y-4 animate-in fade-in slide-in-from-top-4 duration-200">
            <div className="grid grid-cols-2 gap-3 pb-3 border-b border-slate-800">
              <button onClick={() => handleNavClick('features')} className="text-left py-2 px-3 hover:bg-slate-800 rounded-lg text-slate-300 hover:text-white text-sm font-medium">Features</button>
              <button onClick={() => handleNavClick('timeline')} className="text-left py-2 px-3 hover:bg-slate-800 rounded-lg text-slate-300 hover:text-white text-sm font-medium">How It Works</button>
              <button onClick={() => handleNavClick('pricing')} className="text-left py-2 px-3 hover:bg-slate-800 rounded-lg text-slate-300 hover:text-white text-sm font-medium">Pricing</button>
              <button onClick={() => handleNavClick('testimonials')} className="text-left py-2 px-3 hover:bg-slate-800 rounded-lg text-slate-300 hover:text-white text-sm font-medium">Reviews</button>
            </div>
            <div className="flex flex-col space-y-3">
              <button 
                id="mobile-drawer-get-started"
                onClick={onStartPlanning}
                className="w-full bg-teal-500 hover:bg-teal-400 text-white font-semibold py-3 px-4 rounded-xl text-center text-sm shadow-md cursor-pointer flex items-center justify-center space-x-2"
              >
                <span>{bharatMode ? "अभी यात्रा प्लान करें" : "Start Planning Now"}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </header>

      {/* 2. FULL-VIEWPORT HERO */}
      <section className="relative min-h-[85vh] flex items-center justify-center bg-[#F8F9FA] py-16 px-4 md:px-8 text-center overflow-hidden">
        
        {/* Artistic Flair Background Mesh Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1A1A2E] via-[#115E59] to-[#FF9933] opacity-10"></div>
        
        {/* Outer Grid lines for high craft aesthetic */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(20,184,166,0.06)_1px,transparent_1px)] bg-[size:32px_32px]"></div>

        <div className="relative max-w-4xl mx-auto z-10 flex flex-col items-center">
          
          {/* Saffron & Teal glowing top badge styled after Artistic Flair */}
          <div className="inline-flex items-center space-x-2 bg-white/95 border border-gray-150 backdrop-blur-md px-4 py-2 rounded-full mb-8 text-xs font-semibold tracking-wider text-gray-700 shadow-sm">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75 row-span-1"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#14B8A6]"></span>
            </span>
            <span className="text-[#1A1A2E] font-bold">
              {bharatMode ? "🇮🇳 देसी दिल, ग्लोबल दिमाग वाला एआई" : "🚀 POCKET AI FOR BHARAT & BEYOND"}
            </span>
          </div>

          {/* Majestic Hero Headline with Artistic Flair Gradient text pairing */}
          <h1 className="font-display font-extrabold text-5xl sm:text-6xl md:text-7xl text-[#1A1A2E] tracking-tight leading-[1.1] mb-6">
            {bharatMode ? (
              <>
                स्मार्ट सफर, पक्की बचत। <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#14B8A6] to-[#FF9933]">
                  भारत और पूरी दुनिया घूमें एआई के साथ!
                </span>
              </>
            ) : (
              <>
                Plan Smarter. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#14B8A6] to-[#FF9933]">
                  Travel Deeper.
                </span>
              </>
            )}
          </h1>

          {/* Hero Subtext - Charcoal gray color from Artistic Flair */}
          <p className="text-gray-600 text-lg sm:text-xl max-w-2xl font-medium mb-10 leading-relaxed">
            {bharatMode 
              ? "लद्दाख की बर्फीली वादियों से लिस्बन की गलियों तक। अपनी लोकल भाषा में बात करें, ट्रेन टिकट ट्रैक करें और सुरक्षित स्ट्रीट फूड बजट मैनेज करें।" 
              : "From Ladakh to Lisbon, your AI companion has your back. Tailored for the modern Indian explorer."}
          </p>

          {/* Hero CTAs matching the theme markup */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto px-4 sm:px-0">
            <button 
              id="hero-cta-start"
              onClick={onStartPlanning}
              className="w-full sm:w-auto px-8 py-4 bg-[#1A1A2E] text-white rounded-2xl font-bold hover:scale-105 transition-transform duration-200 shadow-xl shadow-slate-900/10 cursor-pointer flex items-center justify-center space-x-2 text-base"
            >
              <span>{bharatMode ? "शुरू करें - सफ़र का मज़ा लें" : "Start Planning"}</span>
              <ArrowRight className="h-5 w-5" />
            </button>
            <button 
              id="hero-cta-learn"
              onClick={() => handleNavClick('timeline')}
              className="w-full sm:w-auto px-8 py-4 bg-white border-2 border-gray-100 text-gray-700 rounded-2xl font-bold hover:bg-gray-50 transition-colors cursor-pointer text-base"
            >
              {bharatMode ? "देखें कैसे काम करता है" : "See How It Works"}
            </button>
          </div>

          {/* Social Proof Stats inside Artistic Flair Theme */}
          <div className="mt-14 pt-8 border-t border-gray-200/80 w-full grid grid-cols-3 gap-4 max-w-lg mx-auto">
            <div>
              <p className="text-2xl font-display font-black text-[#1A1A2E]">50K+</p>
              <p className="text-gray-505 text-[10px] md:text-xs tracking-wider uppercase mt-1 text-gray-500 font-bold">Yatris Planned</p>
            </div>
            <div className="border-x border-gray-200/80">
              <p className="text-2xl font-display font-black text-[#FF9933]">₹1.2Cr+</p>
              <p className="text-gray-505 text-[10px] md:text-xs tracking-wider uppercase mt-1 text-gray-500 font-bold font-display">Bargain Saved</p>
            </div>
            <div>
              <p className="text-2xl font-display font-black text-[#14B8A6]">4.9/5</p>
              <p className="text-gray-505 text-[10px] md:text-xs tracking-wider uppercase mt-1 text-gray-500 font-bold">Store Rating</p>
            </div>
          </div>

        </div>

        {/* 🌟 Subtle decorative glow band styled to blend elegantly */}
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#14B8A6] via-[#FF9933] to-[#14B8A6]"></div>
      </section>

      {/* 3. FEATURE CARDS */}
      <section id="features" className="py-20 px-4 md:px-8 max-w-7xl mx-auto scroll-mt-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-teal-600 tracking-wider uppercase bg-teal-500/10 px-3 py-1 rounded-full">
            {bharatMode ? "खासियतें" : "SUPERPOWERS"}
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-900 tracking-tight mt-3 mb-4">
            {bharatMode ? "सब कुछ है तैयार, ताकि घूमना हो आसान!" : "Uniquely Desi, Exceptionally Global"}
          </h2>
          <p className="text-slate-600 font-light text-sm sm:text-base">
            {bharatMode 
              ? "भारत के रंग-बिरंगे त्यौहार हों या ऑटो वाले से मोलभाव, हमारी स्मार्ट खासियतें आपके सफर को आसान बनाएंगी।"
              : "Crafted to bypass tourist traps, solve IRCTC headaches, track local food safety index, and unlock seamless global borders."}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURE_CARDS.map((feature, i) => (
            <div 
              key={feature.id}
              className="bg-white rounded-3xl p-7 border border-slate-100 hover:border-teal-500/20 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden"
            >
              {/* Highlight bar inside card */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF9933]/10 to-teal-500/20 group-hover:from-[#FF9933] group-hover:to-teal-500 transition-colors duration-300"></div>
              
              <div className="flex items-center justify-between mb-5">
                <div className="h-12 w-12 rounded-2xl bg-teal-500/10 flex items-center justify-center group-hover:bg-teal-500 transition-colors duration-300">
                  {renderFeatureIcon(feature.iconName, 'text-teal-600 group-hover:text-white')}
                </div>
                {feature.tag && (
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    feature.tag === 'Desi Fav' 
                      ? 'bg-[#FF9933]/10 text-[#FF9933]' 
                      : 'bg-emerald-50 text-emerald-600'
                  }`}>
                    {feature.tag}
                  </span>
                )}
              </div>

              <h4 className="font-display font-semibold text-lg text-slate-800">
                {feature.title}
                {bharatMode && feature.hindiTitle && (
                  <span className="block text-xs font-normal text-slate-400 mt-0.5">({feature.hindiTitle})</span>
                )}
              </h4>
              <p className="text-slate-600 text-sm leading-relaxed font-light mt-3">
                {feature.description}
              </p>

              {/* Mini Link to test */}
              <button 
                onClick={onStartPlanning}
                className="mt-6 inline-flex items-center text-xs font-semibold text-teal-600 hover:text-teal-500 transition-colors group/link cursor-pointer"
              >
                <span>Try Feature</span>
                <ArrowRight className="h-3 w-3 ml-1.5 transform group-hover/link:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 4. HOW IT WORKS TIMELINE */}
      <section id="timeline" className="py-20 bg-gradient-to-b from-white to-[#F8F9FA] px-4 md:px-8 overflow-hidden scroll-mt-10 border-y border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-[#FF9933] tracking-wider uppercase bg-[#FF9933]/10 px-3.5 py-1.5 rounded-full">
              {bharatMode ? "प्रक्रिया" : "EASY STEPS"}
            </span>
            <h2 className="font-display font-black text-3xl md:text-4xl text-[#1A1A2E] tracking-tight mt-4 mb-4">
              {bharatMode ? "१ मिनट में शरू करें अपनी यात्रा प्लान" : "Your Journey in 4 Simple Steps"}
            </h2>
            <p className="text-gray-500 font-medium text-sm sm:text-base">
              {bharatMode 
                ? "कोई झंझट नहीं! बस ४ कदम और आपका सफर सॉर्टेड है।"
                : "A seamless automation loop working tirelessly on your behalf: from train delays to personalized local guide maps."}
            </p>
          </div>

          <div className="relative pt-8">
            {/* Horizontal progress bar for desktop, vertical for mobile */}
            <div className="hidden lg:block absolute top-[5.25rem] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-[#14B8A6]/20 via-[#FF9933]/35 to-[#14B8A6]/20 opacity-40"></div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
              {TIMELINE_STEPS.map((step, idx) => (
                <div key={idx} className="relative flex flex-col items-start p-6 bg-white border border-gray-150 rounded-3xl group hover:border-[#14B8A6]/30 transition-all duration-300 shadow-sm hover:shadow-lg">
                  <div className="absolute top-4 right-4 text-xs font-mono font-bold text-gray-400 group-hover:text-[#FF9933] transition-colors">{step.badge}</div>
                  
                  {/* Step Cycle */}
                  <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-[#1A1A2E] font-display font-bold text-sm text-white mb-6 shadow-md group-hover:bg-[#FF9933] transition-colors">
                    {step.step}
                  </div>

                  <h4 className="font-display font-bold text-lg text-[#1A1A2E] group-hover:text-[#14B8A6] transition-colors">
                    {step.title}
                  </h4>
                  <p className="text-gray-500 text-sm leading-relaxed mt-3 font-medium">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. PRICING */}
      <section id="pricing" className="py-20 px-4 md:px-8 max-w-7xl mx-auto scroll-mt-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-teal-600 tracking-wider uppercase bg-teal-500/10 px-3.5 py-1.5 rounded-full">
            {bharatMode ? "मूल्य निर्धारण" : "PRICING OPTIONS"}
          </span>
          <h2 className="font-display font-black text-3xl md:text-4xl text-[#1A1A2E] tracking-tight mt-4 mb-4">
            {bharatMode ? "बिलकुल पैसा-वसूल प्लान्स!" : "Pocket-Friendly Itinerary Packages"}
          </h2>
          <p className="text-gray-600 font-medium text-sm sm:text-base">
            {bharatMode 
              ? "कोई छुपे हुए चार्जेस नहीं। शुरुआत अपनी पसंदीदा फ्री 'यात्री' प्लान से करें!"
              : "No contracts or hidden costs. Get localized premium benefits inside an affordable budget."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRICING_PLANS.map((plan, idx) => (
            <div 
              key={idx}
              className={`bg-white rounded-3xl p-8 border hover:shadow-xl hover:shadow-teal-100/10 transition-all duration-300 relative flex flex-col justify-between ${
                plan.isPopular ? 'border-2 border-[#14B8A6] shadow-md shadow-teal-100/20' : 'border-gray-150'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 right-10 transform -translate-y-1/2 bg-[#14B8A6] text-white text-[10px] font-bold tracking-wider uppercase px-4 py-1.5 rounded-full shadow-md">
                  Most Popular / बेस्ट चॉइस 🌟
                </div>
              )}

              <div>
                <span className="text-gray-400 text-xs font-bold tracking-wider uppercase">{plan.name}</span>
                <div className="flex items-baseline space-x-1.5 mt-2">
                  <span className="font-display font-black text-4xl text-[#1A1A2E]">{plan.price}</span>
                  <span className="text-sm text-gray-500 font-medium">/ {plan.billing}</span>
                </div>

                <ul className="mt-8 space-y-4">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-start space-x-3 text-sm text-gray-600">
                      <Check className="h-4.5 w-4.5 text-[#14B8A6] flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10">
                <button 
                  onClick={onStartPlanning}
                  className={`w-full font-bold py-3.5 px-4 rounded-xl text-center text-sm transition-all cursor-pointer ${
                    plan.isPopular 
                      ? 'bg-[#14B8A6] hover:bg-[#0D9488] text-white shadow-lg shadow-teal-150 active:scale-95' 
                      : 'bg-gray-100 hover:bg-gray-200 text-[#1A1A2E] active:scale-95'
                  }`}
                >
                  {plan.ctaText}
                </button>
                <p className="text-[10px] text-center text-gray-405 mt-2 text-gray-400">Cancel subscription anytime.</p>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* 6. TESTIMONIALS */}
      <section id="testimonials" className="py-20 bg-gradient-to-b from-[#F8F9FA] to-white border-y border-gray-100 px-4 md:px-8 scroll-mt-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-teal-600 tracking-wider uppercase bg-teal-500/10 px-3.5 py-1.5 rounded-full">
              {bharatMode ? "यात्रियों की बात" : "TESTIMONIALS"}
            </span>
            <h2 className="font-display font-black text-3xl md:text-4xl text-[#1A1A2E] tracking-tight mt-4 mb-4">
              {bharatMode ? "हमारे प्यारे यत्री क्या कहते हैं" : "Loved by Indian Globetrotters"}
            </h2>
            <p className="text-gray-650 font-medium text-sm sm:text-base text-gray-500">
              {bharatMode 
                ? "दिल्ली से बंगलुरु तक, 50,000+ यात्री कर रहे हैं एआई का इस्तेमाल!"
                : "Real, vetted travel logs from actual wanderers experiencing absolute safety and premium convenience."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, idx) => (
              <div key={idx} className="bg-white rounded-3xl p-7 border border-gray-150 shadow-sm relative flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300">
                <div>
                  {/* Rating Stars */}
                  <div className="flex items-center space-x-1.5 mb-5">
                    {[1, 2, 3, 4, 5].map((_, starIdx) => (
                      <Star key={starIdx} className="h-4 w-4 fill-[#FF9933] text-[#FF9933]" />
                    ))}
                  </div>

                  <p className="text-gray-600 text-sm leading-relaxed font-semibold italic">
                    "{t.text}"
                  </p>
                </div>

                <div className="flex items-center space-x-4.5 pt-6 mt-6 border-t border-gray-100">
                  <img 
                    src={t.avatarUrl} 
                    alt={t.name}
                    className="h-11 w-11 rounded-full object-cover ring-2 ring-teal-500/10"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h5 className="font-display font-bold text-sm text-[#1A1A2E]">{t.name}</h5>
                    <p className="text-xs text-gray-400 font-medium">{t.location} • <span className="text-[#14B8A6] font-semibold">{t.tag}</span></p>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CTA BANNER */}
      <section className="py-20 px-4 md:px-8 max-w-5xl mx-auto">
        <div className="relative bg-[#1A1A2E] rounded-[2.5rem] p-8 md:p-14 text-center overflow-hidden border border-gray-200 shadow-2xl">
          {/* Abstract glowing background blobs inspired by Artistic Flair */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF9933]/15 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#14B8A6]/20 rounded-full blur-[100px]"></div>

          <div className="relative z-10 max-w-2xl mx-auto">
            <h3 className="font-display font-black text-3xl md:text-4xl text-white tracking-tight mb-4">
              {bharatMode ? "चलो, भारत और दुनिया घूमते हैं!" : "Ready to Explore Bharat & Beyond?"}
            </h3>
            <p className="text-slate-300 font-medium text-sm md:text-base leading-relaxed mb-10">
              {bharatMode 
                ? "हजारों स्मार्ट यात्रियों की तरह आप भी WanderWise के जरिए अपनी यात्राओं को एआई की मदद से सुरक्षित, खूबसूरत और बजट-फ्रेंडली बनाएं।"
                : "Join thousands of smart yatris traveling with WanderWise today. Craft free itineraries, find safe budget street foods, and travel offline sans panic."}
            </p>

            <button 
              id="footer-cta-action"
              onClick={onStartPlanning}
              className="bg-[#14B8A6] hover:bg-[#0D9488] text-white font-bold text-sm px-8 py-4 rounded-xl transition-all shadow-lg shadow-teal-500/25 active:scale-95 cursor-pointer flex items-center justify-center space-x-2 mx-auto"
            >
              <span>{bharatMode ? "अभी यात्रा प्लान करना शुरू करें — मुफ़्त!" : "Plan Your Next Trip Free"}</span>
              <ArrowRight className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="bg-white border-t border-gray-100 text-[#1A1A2E]/70 pt-16 pb-8 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 pb-12 border-b border-gray-150">
          
          {/* Col 1 */}
          <div className="col-span-2 md:col-span-1 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#14B8A6] to-[#FF9933] flex items-center justify-center shadow-sm">
                <Compass className="h-5 w-5 text-white" />
              </div>
              <span className="font-display font-black text-base text-[#1A1A2E]">WanderWise</span>
            </div>
            <p className="text-xs text-gray-500 font-medium leading-relaxed max-w-xs">
              Built with ❤️ in India for the curious global traveler. Empowering seamless routes, localized experiences, and bulletproof rail safety.
            </p>
          </div>

          {/* Col 2 */}
          <div>
            <h6 className="text-[#1A1A2E] text-xs font-black tracking-wider uppercase mb-4">Product</h6>
            <ul className="space-y-2.5 text-xs text-gray-500 font-semibold">
              <li><button onClick={() => handleNavClick('features')} className="hover:text-[#14B8A6] transition-colors cursor-pointer text-left">AI Planner</button></li>
              <li><button onClick={() => handleNavClick('features')} className="hover:text-[#14B8A6] transition-colors cursor-pointer text-left">Train delays</button></li>
              <li><button onClick={() => handleNavClick('features')} className="hover:text-[#14B8A6] transition-colors cursor-pointer text-left">Food Budget Index</button></li>
              <li><button onClick={() => handleNavClick('pricing')} className="hover:text-[#14B8A6] transition-colors cursor-pointer text-left">Pricing Levels</button></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h6 className="text-[#1A1A2E] text-xs font-black tracking-wider uppercase mb-4">Desi Guides</h6>
            <ul className="space-y-2.5 text-xs text-gray-500 font-semibold text-left">
              <li><span className="hover:text-[#14B8A6] transition-colors cursor-pointer">Varanasi Ghat Guide</span></li>
              <li><span className="hover:text-[#14B8A6] transition-colors cursor-pointer">Goa Beach Escapes</span></li>
              <li><span className="hover:text-[#14B8A6] transition-colors cursor-pointer">Himalayan Homestays</span></li>
              <li><span className="hover:text-[#14B8A6] transition-colors cursor-pointer">Kochi Backwater Map</span></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h6 className="text-[#1A1A2E] text-xs font-black tracking-wider uppercase mb-4">Legal</h6>
            <ul className="space-y-2.5 text-xs text-gray-500 font-semibold text-left">
              <li><span className="hover:text-[#14B8A6] transition-colors cursor-pointer">Privacy Policy</span></li>
              <li><span className="hover:text-[#14B8A6] transition-colors cursor-pointer">Terms of Service</span></li>
              <li><span className="hover:text-[#14B8A6] transition-colors cursor-pointer">IRCTC Disclaimer</span></li>
              <li><span className="hover:text-[#14B8A6] transition-colors cursor-pointer">Contact Support</span></li>
            </ul>
          </div>

        </div>

        <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-gray-400 font-medium">
          <p>© 2026 WanderWise Travel Technologies Pvt. Ltd. All rights reserved.</p>
          <p className="flex items-center space-x-1 text-right">
            <span>Disclaimer: WanderWise is an independent AI assistant. Train predictions are for informational support only.</span>
          </p>
        </div>
      </footer>

    </div>
  );
};
