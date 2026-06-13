import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, MapPin, Train, Calendar, Star, CheckCircle, ChevronRight, 
  ChevronLeft, ArrowLeft, Plus, Clock, Smile, Sparkles, AlertTriangle, 
  Trash2, Landmark, Waves, Mountain, Building2, HelpCircle, 
  TrendingUp, RefreshCw, Send, DollarSign, Award, ThumbsUp, Hotel
} from 'lucide-react';
import { UserProfile } from '../types';

export interface Destination {
  id: string;
  name: string;
  country: string;
  category: 'Beach' | 'Mountain' | 'City' | 'Cultural';
  bestSeason: string;
  avgDailyBudgetINR: number;
  avgDailyBudgetUSD: number;
  vibeTags: string[];
  topAttractions: string[];
  transport: string; // Train availability info for Ind, e.g. "Direct Express trains available"
  nearbyRailwayStation: string; // Train station name for Ind, "None" for Intl or none
  upcomingFestivals: Array<{
    name: string;
    date: string; // YYYY-MM-DD
    description: string;
  }>;
  language: string;
  currency: string;
  emoji: string;
  description: string;
}

const DESTINATIONS: Destination[] = [
  // INDIAN (18)
  {
    id: 'goa',
    name: 'Goa',
    country: 'India',
    category: 'Beach',
    bestSeason: 'November to February',
    avgDailyBudgetINR: 2200,
    avgDailyBudgetUSD: 27,
    vibeTags: ['Beaches', 'Nightlife', 'Seafood', 'Portuguese Heritage'],
    topAttractions: ['Calangute Beach', 'Fort Aguada', 'Basilica of Bom Jesus', 'Dudhsagar Falls', 'Anjuna Flea Market'],
    transport: 'Train is highly connected. Direct routes from Mumbai, Bengaluru, Delhi.',
    nearbyRailwayStation: 'Madgaon Junction (MAO) / Vasco da Gama (VSG)',
    upcomingFestivals: [
      { name: 'Sunburn Goa', date: '2026-12-28', description: 'Asias premier dance music festival on the shores of northern beaches.' },
      { name: 'Shigmo Festival', date: '2026-03-21', description: 'Goas colorful spring festival with massive street parades, drumming and folk dances.' }
    ],
    language: 'Konkani / English / Hindi',
    currency: 'INR (₹)',
    emoji: '🏖️',
    description: 'A vibrant coastal paradise blending scenic golden-sand beaches, 17th-century Portuguese churches, and delicious fish curry slurps.'
  },
  {
    id: 'manali',
    name: 'Manali',
    country: 'India',
    category: 'Mountain',
    bestSeason: 'October to May',
    avgDailyBudgetINR: 1900,
    avgDailyBudgetUSD: 23,
    vibeTags: ['Snow Peaks', 'Adventure Sports', 'Cafes', 'Solitude'],
    topAttractions: ['Solang Valley', 'Hadimba Temple', 'Rohtang Pass', 'Jogini Waterfall', 'Old Manali Cafes'],
    transport: 'Semi-sleeper buses from Delhi or Chandigarh. Train gets as far as Joginder Nagar.',
    nearbyRailwayStation: 'Joginder Nagar Railway Station (JDNX)',
    upcomingFestivals: [
      { name: 'Winter Carnival', date: '2026-01-02', description: 'Himachals grand cultural showcases, folk music contests, and ski events.' }
    ],
    language: 'Hindi / Pahari',
    currency: 'INR (₹)',
    emoji: '🏔️',
    description: 'Snuggled in the Beas River valley, Manali is India’s beloved mountain playground filled with paragliding, pine woods, and snow trails.'
  },
  {
    id: 'jaipur',
    name: 'Jaipur',
    country: 'India',
    category: 'Cultural',
    bestSeason: 'October to March',
    avgDailyBudgetINR: 1500,
    avgDailyBudgetUSD: 18,
    vibeTags: ['Forts & Palaces', 'Bazaar Shopping', 'Lassi', 'Heritage Walk'],
    topAttractions: ['Amer Fort', 'Hawa Mahal', 'City Palace', 'Jantar Mantar', 'Chokhi Dhani'],
    transport: 'Super-fast trains (Shatabdi/Double Decker) daily from Delhi & Mumbai.',
    nearbyRailwayStation: 'Jaipur Junction (JP)',
    upcomingFestivals: [
      { name: 'Teej Festival Jaipur', date: '2026-08-15', description: 'Grand royal parade of Goddess Parvati, colorful swings, traditional Ghewar sweets.' },
      { name: 'Gangaur Fair', date: '2026-03-31', description: 'Incredible colorful processions of women carrying wooden idols through the old Pink City.' }
    ],
    language: 'Hindi / Marwari',
    currency: 'INR (₹)',
    emoji: '🕌',
    description: 'The legendary Pink City of Rajasthan, hosting ancient bento-box-like fort structures, royal legacy, and bustling traditional gem bazaars.'
  },
  {
    id: 'kerala',
    name: 'Kerala (Munnar)',
    country: 'India',
    category: 'Mountain',
    bestSeason: 'September to May',
    avgDailyBudgetINR: 2300,
    avgDailyBudgetUSD: 28,
    vibeTags: ['Tea Gardens', 'Mist Valley', 'Waterfalls', 'Spices'],
    topAttractions: ['Eravikulam National Park', 'Mattupetty Dam', 'Tea Museum', 'Anamudi Peak', 'Attukad Waterfall'],
    transport: 'Train to Aluva or Ernakulam, then private taxi or state KSRTC buses.',
    nearbyRailwayStation: 'Aluva Railway Station (AWY) / Ernakulam Jn (ERS)',
    upcomingFestivals: [
      { name: 'Onam Celebration Munnar', date: '2026-09-04', description: 'State-wide harvesting festival featuring beautiful Pookalam flower designs and traditional Kerala Sadhya feasts.' }
    ],
    language: 'Malayalam / English / Tamil',
    currency: 'INR (₹)',
    emoji: '🍵',
    description: 'A breathtakingly lush hill station flanked by rolling tea estate carpets, cool mountain breeze, and therapeutic aroma spice gardens.'
  },
  {
    id: 'ladakh',
    name: 'Ladakh',
    country: 'India',
    category: 'Mountain',
    bestSeason: 'June to September',
    avgDailyBudgetINR: 3800,
    avgDailyBudgetUSD: 46,
    vibeTags: ['High Passes', 'Monasteries', 'Cold Desert', 'Lakes'],
    topAttractions: ['Pangong Tso Lake', 'Nubra Valley', 'Khardung La Pass', 'Thiksey Monastery', 'Magnetic Hill'],
    transport: 'Flight to Leh, or high road overland from Manali/Srinagar. Train gets close only to Jammu.',
    nearbyRailwayStation: 'Jammu Tawi (JAT) - then Scenic Overland Highway Ride',
    upcomingFestivals: [
      { name: 'Hemis Monastery Festival', date: '2026-06-25', description: 'Lamas perform dramatic mask dances (Cham) with traditional clashing cymbals and giant horns.' }
    ],
    language: 'Ladakhi / English / Hindi',
    currency: 'INR (₹)',
    emoji: '🏔️',
    description: 'A land of dramatic high-altitude cold deserts, crystal clear sapphire Lakes, and majestic Buddhist monasteries clinging onto mountain faces.'
  },
  {
    id: 'andaman',
    name: 'Andaman Islands',
    country: 'India',
    category: 'Beach',
    bestSeason: 'October to May',
    avgDailyBudgetINR: 4200,
    avgDailyBudgetUSD: 50,
    vibeTags: ['Coral Reefs', 'Scuba', 'Island Hopping', 'History'],
    topAttractions: ['Radhanagar Beach', 'Cellular Jail Port Blair', 'Ross Island', 'Elephant Beach Snorkeling', 'Baratang Limestones'],
    transport: 'Flights to Port Blair. Cruise boats from Chennai or Kolkata.',
    nearbyRailwayStation: 'None (Island Access via Direct Flights / Sea Cruises)',
    upcomingFestivals: [
      { name: 'Island Tourism Festival', date: '2026-01-08', description: 'A vibrant 10-day carnival of local tribes art, music performance, and handicraft exhibits.' }
    ],
    language: 'Bengali / Hindi / Tamil / English',
    currency: 'INR (₹)',
    emoji: '🌴',
    description: 'Archipelago of tropical sandy islands in the Bay of Bengal, safe turquoise waters, healthy coral reefs, and prime scuba dive drops.'
  },
  {
    id: 'rishikesh',
    name: 'Rishikesh',
    country: 'India',
    category: 'Mountain',
    bestSeason: 'September to June',
    avgDailyBudgetINR: 1200,
    avgDailyBudgetUSD: 14,
    vibeTags: ['Pilgrimage', 'River Rafting', 'Yoga', 'Ganga Aarti'],
    topAttractions: ['Laxman Jhula', 'Triveni Ghat Aarti', 'Beatles Ashram', 'Shivpuri River Rafting', 'Neer Garh Waterfall'],
    transport: 'Connected directly via new Broad Gauge railway terminal or regular Shatabdi buses.',
    nearbyRailwayStation: 'Yog Nagari Rishikesh (YNRK) / Haridwar (HW)',
    upcomingFestivals: [
      { name: 'Ganga Dussehra Rishikesh', date: '2026-06-24', description: 'Devotees gather for Holy dips and millions of floating earthen lamps down the Ganges.' },
      { name: 'International Yoga Festival', date: '2026-03-01', description: 'Thousands gather globally to practice spiritual wisdom and daily kriyas on sandy banks.' }
    ],
    language: 'Hindi / English',
    currency: 'INR (₹)',
    emoji: '🧘',
    description: 'The global Capital of Yoga where the emerald Ganges winds out of the foothills of the Himalayas, meeting intense spiritual seek and white water rafting thrills.'
  },
  {
    id: 'udaipur',
    name: 'Udaipur',
    country: 'India',
    category: 'Cultural',
    bestSeason: 'October to March',
    avgDailyBudgetINR: 1950,
    avgDailyBudgetUSD: 24,
    vibeTags: ['Romantic Lakes', 'Palaces', 'Puppet Shows', 'Sunset Spot'],
    topAttractions: ['Lake Pichola Boat Cruise', 'City Palace Udaipur', 'Sajjangarh Monsoon Palace', 'Jag Mandir', 'Saheliyon-ki-Bari'],
    transport: 'Direct express trains from Delhi, Jaipur, Ahmedabad, Mumbai.',
    nearbyRailwayStation: 'Udaipur City (UDZ)',
    upcomingFestivals: [
      { name: 'Mewar Traditional Fest', date: '25-06-2026', description: 'Grand welcoming ceremony for spring, traditional musical instruments and folk dances.' }
    ],
    language: 'Hindi / Mewari',
    currency: 'INR (₹)',
    emoji: '🏰',
    description: 'The Venetia of the East, famed for its breathtaking romantic Lakes, marble palace hotel islands, and sunset skyline ranges.'
  },
  {
    id: 'coorg',
    name: 'Coorg',
    country: 'India',
    category: 'Mountain',
    bestSeason: 'October to April',
    avgDailyBudgetINR: 2000,
    avgDailyBudgetUSD: 24,
    vibeTags: ['Coffee Farms', 'Trekking', 'Rainforest', 'Tibetan Temple'],
    topAttractions: ['Abbey Falls', 'Nagarhole National Park', 'Golden Temple Bylakuppe', 'Raja Seat Sunset', 'Talakaveri'],
    transport: 'Train to Mysuru or flight to Bengaluru, then a highly visual 3-hour road trip over hill curves.',
    nearbyRailwayStation: 'Mysuru Junction (MYS)',
    upcomingFestivals: [
      { name: 'Kailpodh Arms Festival', date: '2026-09-03', description: 'The unique local Kodava martial and weapon festival celebrating harvesting season.' }
    ],
    language: 'Kodava / Kannada / English',
    currency: 'INR (₹)',
    emoji: '☕',
    description: 'Often called the Scotland of India, characterized by misty aromatic coffee acres, lush river streams, and friendly Kodava homestays.'
  },
  {
    id: 'kashmir',
    name: 'Kashmir (Srinagar)',
    country: 'India',
    category: 'Mountain',
    bestSeason: 'March to October',
    avgDailyBudgetINR: 3200,
    avgDailyBudgetUSD: 38,
    vibeTags: ['Houseboats', 'Shikhara Ride', 'Tulips', 'Glaciers'],
    topAttractions: ['Dal Lake Houseboats', 'Shalimar Bagh', 'Gulmarg Cable Car', 'Sonamarg Glaciers', 'Pahalgam Valley'],
    transport: 'Fly directly into Srinagar. Train runs up to Udhampur / Jammu or partial Kashmir local line route.',
    nearbyRailwayStation: 'Udhampur Railway Station (UHP) / Jammu Tawi (JAT)',
    upcomingFestivals: [
      { name: 'Srinagar Tulip Festival', date: '2026-04-05', description: 'Scenic visual garden opening at the base of Zabarwan hills, featuring millions of colorful tulips.' }
    ],
    language: 'Kashmiri / Urdu / Hindi / English',
    currency: 'INR (₹)',
    emoji: '🌸',
    description: 'Earthly Paradise defined by quiet Shikharas cruising Dal Lake, wooden floating houseboats, and snow-laden fir valleys.'
  },
  {
    id: 'pondicherry',
    name: 'Pondicherry',
    country: 'India',
    category: 'Beach',
    bestSeason: 'October to March',
    avgDailyBudgetINR: 1700,
    avgDailyBudgetUSD: 20,
    vibeTags: ['French Quarter', 'Croissants', 'Quiet Beaches', 'Auroville'],
    topAttractions: ['Rock Beach Promenade', 'French White Town', 'Auroville Dome', 'Paradise Beach', 'Manakula Vinayagar Temple'],
    transport: 'Direct express train from Chennai, Hubli, and Puducherry main station.',
    nearbyRailwayStation: 'Puducherry (PDY)',
    upcomingFestivals: [
      { name: 'French Food Festival', date: '2026-08-14', description: 'Celebrates Pondys dual heritage with classic crepes, baguettes, and Tamil cuisine crossovers.' }
    ],
    language: 'Tamil / French / English',
    currency: 'INR (₹)',
    emoji: '🥐',
    description: 'A charming seaside French settlement with vibrant yellow-walled colonial villas, cobblestone alleys, artisan bakeries, and yoga ashrams.'
  },
  {
    id: 'hampi',
    name: 'Hampi',
    country: 'India',
    category: 'Cultural',
    bestSeason: 'October to February',
    avgDailyBudgetINR: 1100,
    avgDailyBudgetUSD: 13,
    vibeTags: ['Ruins', 'Boulder Climb', 'Coracle Ride', 'Temples'],
    topAttractions: ['Virupaksha Temple', 'Vittala Stone Chariot', 'Lotus Mahal', 'Hemakuta Hill Sunset', 'Monkey Temple Walk'],
    transport: 'Overnight sleepy trains from Bengaluru or Hyderabad. Alight at Hosapete terminal.',
    nearbyRailwayStation: 'Hosapete Junction (HPT)',
    upcomingFestivals: [
      { name: 'Hampi Utsav Celebration', date: '2026-11-03', description: 'Three days of light, sound, laser shows, puppet runs, and classical music amongst the glorious ruins.' }
    ],
    language: 'Kannada / English',
    currency: 'INR (₹)',
    emoji: '🗿',
    description: 'A vast, breathtaking UNESCO open-air museum consisting of ruined palaces, active rock-cut temples, and majestic riverside red boulder mountains.'
  },
  {
    id: 'spiti',
    name: 'Spiti Valley',
    country: 'India',
    category: 'Mountain',
    bestSeason: 'June to September',
    avgDailyBudgetINR: 2600,
    avgDailyBudgetUSD: 31,
    vibeTags: ['High Passes', 'Ancient Gompas', 'Stargazing', 'Fossil Hunting'],
    topAttractions: ['Key Monastery', 'Kibber Village', 'Chandratal Lake', 'Dhankar Fort', 'Kaza Market'],
    transport: 'Strenuous road trip by HRTC bus from Shimla or Manali. High caution level.',
    nearbyRailwayStation: 'Shimla Railway Station (SML) - Narrow Gauge Toy Train',
    upcomingFestivals: [
      { name: 'Ladarcha Fair', date: '2026-08-18', description: 'Ancient border trade fair uniting Spiti folk with barter markets, archery contests, and yak races.' }
    ],
    language: 'Smar / Hindi / English',
    currency: 'INR (₹)',
    emoji: '🌌',
    description: 'The cold mountain desert valley of Himachal, home to ancient cloisters, high-altitude pass ridges, and the cleanest starlit skies in Asia.'
  },
  {
    id: 'darjeeling',
    name: 'Darjeeling',
    country: 'India',
    category: 'Mountain',
    bestSeason: 'September to May',
    avgDailyBudgetINR: 1800,
    avgDailyBudgetUSD: 21,
    vibeTags: ['Toy Train', 'Tea Leaves', 'Kanchanjunga Sunrise', 'Monastery'],
    topAttractions: ['Tiger Hill Sunrise', 'Batasia Loop', 'Himalayan Mountaineering Inst', 'Peace Pagoda', 'Happy Valley Tea Estate'],
    transport: 'Train to New Jalpaiguri, then historic Toy Train or shared Sumo jeeps uphill.',
    nearbyRailwayStation: 'New Jalpaiguri Junction (NJP) / Darjeeling Toy Train Station',
    upcomingFestivals: [
      { name: 'Kanchenjunga Tourism Fest', date: '2026-11-12', description: 'Local cultural dances, ethnic Gorkha food stalls, traditional rock band concerts.' }
    ],
    language: 'Nepali / Bengali / English / Hindi',
    currency: 'INR (₹)',
    emoji: '🚂',
    description: 'Charming Gorkha town on a mountain ridge, look out at the third highest peak on earth, Kanchenjunga, while drinking genuine tea brews.'
  },
  {
    id: 'varanasi',
    name: 'Varanasi',
    country: 'India',
    category: 'Cultural',
    bestSeason: 'October to March',
    avgDailyBudgetINR: 950,
    avgDailyBudgetUSD: 11,
    vibeTags: ['Ganges', 'Lassi', 'Sarees', 'Morning Boat Ride'],
    topAttractions: ['Kashi Vishwanath Temple', 'Dashashwamedh Aarti', 'Assi Ghat Sunrise', 'Sarnath Ruins', 'Banaras Hindu University'],
    transport: 'Excellent rail grid. Superfast Vande Bharat daily from Delhi, Kolkata, Patna.',
    nearbyRailwayStation: 'Varanasi Junction (BSB) / Pt. Deen Dayal Upadhyaya Jn. (DDU)',
    upcomingFestivals: [
      { name: 'Dev Deepawali', date: '2026-11-23', description: 'Called the Diwali of Gods. All 84 ghats lined with over one million lit floating clay ghee cups.' }
    ],
    language: 'Hindi / Bhojpuri / English',
    currency: 'INR (₹)',
    emoji: '🪔',
    description: 'One of the oldest continuously inhabited cities on earth. Pulsating with holy Ganga Aarti ceremonies, busy alleys, incense, and deep spiritual energies.'
  },
  {
    id: 'kutch',
    name: 'Rann of Kutch',
    country: 'India',
    category: 'Cultural',
    bestSeason: 'November to February',
    avgDailyBudgetINR: 3105,
    avgDailyBudgetUSD: 37,
    vibeTags: ['Salt Desert', 'Craft Villages', 'Moonlight Camels', 'Folk Tunes'],
    topAttractions: ['White Desert Salt Flat', 'Kalo Dungar Peak', 'Bhuj Museum Palace', 'Mandvi Beach', 'Dhordo Tent City'],
    transport: 'Express trains directly to Bhuj, then local organized desert jeeps.',
    nearbyRailwayStation: 'Bhuj Railway Station (BHUJ)',
    upcomingFestivals: [
      { name: 'Rann Utsav Carnival', date: '2025-11-10', description: 'Extravagant desert festival under winter white moon, local Gujarati music and embroidery stalls.' }
    ],
    language: 'Kutchi / Gujarati / Hindi',
    currency: 'INR (₹)',
    emoji: '🐫',
    description: 'A spectacular salt waste marsh desert that turns into a luminous dazzling white floor under winter full moon nights.'
  },
  {
    id: 'meghalaya',
    name: 'Meghalaya (Shillong)',
    country: 'India',
    category: 'Mountain',
    bestSeason: 'October to May',
    avgDailyBudgetINR: 2400,
    avgDailyBudgetUSD: 29,
    vibeTags: ['Root Bridges', 'Heavy Rains', 'Waterfalls', 'Rock Music'],
    topAttractions: ['Double Decker Living Root Bridge', 'Cherrapunji waterfalls', 'Mawlynnong Cleanest Village', 'Dawki Crystal River', 'Umiam Lake'],
    transport: 'Train to Guwahati, then a scenic 3-hour hill road cruise in shared cabs.',
    nearbyRailwayStation: 'Guwahati Junction (GHY) - then Visual hill roads drive up',
    upcomingFestivals: [
      { name: 'Behdeinkhlam Festival', date: '2026-07-14', description: 'Overcoming evil spirits with giant decorated tall bamboo structures in muddy pools.' },
      { name: 'Wangala 100 Drums Festival', date: '2026-11-08', description: 'Garo tribe harvest dance accompanied by rhythmic beating of 100 flat long wooden drums.' }
    ],
    language: 'Khasi / Garo / English',
    currency: 'INR (₹)',
    emoji: '🌧️',
    description: 'The Abode of Clouds. Famous for ancient root bridges self-woven by tribal Khasi clans over generations, pristine rivers, and thunderous waterfalls.'
  },
  {
    id: 'ooty',
    name: 'Ooty',
    country: 'India',
    category: 'Mountain',
    bestSeason: 'September to May',
    avgDailyBudgetINR: 1900,
    avgDailyBudgetUSD: 23,
    vibeTags: ['Eucalyptus', 'Pine Forest', 'Botanical Gardens', 'Home Chocolates'],
    topAttractions: ['Ooty Lake Boating', 'Doddabetta Peak', 'Botanical Garden', 'Rose Garden', 'Pykara Lake & Falls'],
    transport: 'Broad train to Coimbatore, then mountain toy rail steam engine up or cabs.',
    nearbyRailwayStation: 'Udagamandalam Toy Train Station (UAM) / Coimbatore Junction (CBE)',
    upcomingFestivals: [
      { name: 'Ooty Annual Flower Show', date: '2026-05-18', description: 'Incredible colorful floral replicas, orchids, and carnation flower sheets.' }
    ],
    language: 'Tamil / Kannada / English',
    currency: 'INR (₹)',
    emoji: '🌲',
    description: 'A classic tranquil Nilgiri mountain retreat filled with rows of tall green pine woodlands, sprawling tea plantations, and eucalyptus oils.'
  },

  // INTERNATIONAL (12)
  {
    id: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    category: 'Beach',
    bestSeason: 'April to October',
    avgDailyBudgetINR: 3700,
    avgDailyBudgetUSD: 44,
    vibeTags: ['Temples', 'Surfing', 'Rice Terraces', 'Smoothie Bowls'],
    topAttractions: ['Ubud Monkey Forest', 'Uluwatu Sunset Temple', 'Tanah Lot Temple', 'Tegalalang Rice Terrace', 'Nusa Penida Boat Trip'],
    transport: 'Fly to Ngurah Rai International (DPS) in Denpasar. Local scooters recommended.',
    nearbyRailwayStation: 'None',
    upcomingFestivals: [
      { name: 'Nyepi Day of Silence', date: '2026-03-18', description: 'Balinese day of absolute fasting, complete silence, meditation, and total darkness across the island.' }
    ],
    language: 'Balinese / Indonesian / English',
    currency: 'IDR (Rp)',
    emoji: '🇮🇩',
    description: 'The Island of the Gods, blending vibrant Hindu temples, rolling waves, tranquil rice cliffs, and premium spiritual retreats.'
  },
  {
    id: 'bangkok',
    name: 'Bangkok',
    country: 'Thailand',
    category: 'City',
    bestSeason: 'November to February',
    avgDailyBudgetINR: 3300,
    avgDailyBudgetUSD: 40,
    vibeTags: ['Street Food', 'Temples', 'River Ferries', 'Nightlife'],
    topAttractions: ['The Grand Palace', 'Wat Arun Temple', 'Chatuchak Weekend Market', 'Khao San Road', 'Chinatown Street Eats'],
    transport: 'Fly to Suvarnabhumi Airport. Highly connected BTS Skytrain and MRT grid lines.',
    nearbyRailwayStation: 'None',
    upcomingFestivals: [
      { name: 'Songkran Water Festival', date: '2026-04-13', description: 'The massive statewide water fight festival celebrating traditional Thai New Year.' }
    ],
    language: 'Thai / English',
    currency: 'THB (฿)',
    emoji: '🇹🇭',
    description: 'A sensory hyper-drive city combining glittering golden temples, busy canal ferries, and the undisputed street food champion stalls on earth.'
  },
  {
    id: 'dubai',
    name: 'Dubai',
    country: 'UAE',
    category: 'City',
    bestSeason: 'November to March',
    avgDailyBudgetINR: 9000,
    avgDailyBudgetUSD: 108,
    vibeTags: ['Skyscrapers', 'Desert Safari', 'Gold Souk', 'Malls'],
    topAttractions: ['Burj Khalifa Observation Deck', 'Dubai Mall Fountain', 'Palm Jumeirah', 'Desert Dune Bashing', 'Old Dubai Gold Souk'],
    transport: 'Fly to Dubai International (DXB). Clean fast Driverless Dubai Metro system.',
    nearbyRailwayStation: 'None',
    upcomingFestivals: [
      { name: 'Dubai Shopping Festival', date: '2026-01-01', description: 'A massive month of discount shopping, sweepstakes, high-octane fireworks and live shows.' }
    ],
    language: 'Arabic / English / Hindi',
    currency: 'AED',
    emoji: '🇦🇪',
    description: 'An oasis of ultra-modern futuristic buildings, artificial palm islands, and sprawling dessert safaris.'
  },
  {
    id: 'singapore',
    name: 'Singapore',
    country: 'Singapore',
    category: 'City',
    bestSeason: 'Year-round',
    avgDailyBudgetINR: 9800,
    avgDailyBudgetUSD: 118,
    vibeTags: ['Gardens', 'Skylines', 'Hawker Centres', 'Theme Parks'],
    topAttractions: ['Gardens by the Bay', 'Marina Bay Sands Deck', 'Universal Studios', 'Sentosa Island Cable Car', 'Chinatown Hawkers'],
    transport: 'Fly to Changi Airport (SIN). The hyper-precise local MRT rail network covers every street.',
    nearbyRailwayStation: 'None',
    upcomingFestivals: [
      { name: 'Singapore Food Festival', date: '2026-08-21', description: 'A massive celebrating spotlight of Michelin Hawkers, street food masters, and craft cuisines.' }
    ],
    language: 'English / Mandarin / Malay / Tamil',
    currency: 'SGD ($)',
    emoji: '🇸🇬',
    description: 'The Garden City of the future. Safe, spotless, hosting magnificent steel glass forests and cheap savory Michelin-starred hawker centers.'
  },
  {
    id: 'maldives',
    name: 'Maldives',
    country: 'Maldives',
    category: 'Beach',
    bestSeason: 'December to April',
    avgDailyBudgetINR: 12500,
    avgDailyBudgetUSD: 150,
    vibeTags: ['Overwater Villas', 'Crystal Sea', 'Snorkeling', 'Romantic'],
    topAttractions: ['Male Fish Market', 'Maafushi Local Beach', 'Banana Reef Snorkel', 'Ari Atoll Mantas', 'Veligandu Resort Island'],
    transport: 'Fly to Velana Airport in Male, then speedboats or private seaplanes to islands.',
    nearbyRailwayStation: 'None',
    upcomingFestivals: [
      { name: 'National Island Day', date: '2026-10-18', description: 'Local cultural dances (Bodu Beru), boat parades, and street food setups in Male.' }
    ],
    language: 'Dhivehi / English',
    currency: 'MVR / USD',
    emoji: '🇲🇻',
    description: 'The ultimate beach getaway boasting pristine sand banks, incredibly clear glass ocean water, and luxury wooden overwater bungalow suites.'
  },
  {
    id: 'switzerland',
    name: 'Switzerland (Interlaken)',
    country: 'Switzerland',
    category: 'Mountain',
    bestSeason: 'June to August / December to March',
    avgDailyBudgetINR: 14900,
    avgDailyBudgetUSD: 180,
    vibeTags: ['Snow Peaks', 'Alpine Lakes', 'Swiss Cheese', 'Precise Trains'],
    topAttractions: ['Jungfraujoch Peak', 'Lake Thun Ferry', 'Lauterbrunnen Waterfalls', 'Harder Kulm Skyline', 'Schilthorn Cable Car'],
    transport: 'Fly to Zurich, then standard precise Swiss Federal Railways (SBB) scenic routes.',
    nearbyRailwayStation: 'Interlaken Ost SBB station',
    upcomingFestivals: [
      { name: 'Yodeling Alpine Fest', date: '2026-07-03', description: 'Traditional mountain horns, beautiful yodeling choirs, and artisanal Swiss cow bell marches.' }
    ],
    language: 'German / French / Italian / English',
    currency: 'CHF',
    emoji: '🇨🇭',
    description: 'The fairy-tale Alpine paradise. Sound of music meadows, gushing glacier waterfalls, and precise trains carving through mountains.'
  },
  {
    id: 'paris',
    name: 'Paris',
    country: 'France',
    category: 'City',
    bestSeason: 'April to October',
    avgDailyBudgetINR: 11600,
    avgDailyBudgetUSD: 140,
    vibeTags: ['Art Museums', 'Bakeries', 'Romantic Cruises', 'Architecture'],
    topAttractions: ['Eiffel Tower', 'Louvre Museum', 'Cathédrale Notre-Dame', 'Champs-Élysées Alleys', 'Seine River Cruise'],
    transport: 'Fly to Charles de Gaulle (CDG). Excellent local Paris Métro train grid covers every corner.',
    nearbyRailwayStation: 'Gare du Nord Paris Terminal',
    upcomingFestivals: [
      { name: 'Fête de la Musique', date: '2026-06-21', description: 'The absolute city-wide musical explosion with free live concerts on every sidewalk and park.' }
    ],
    language: 'French / English',
    currency: 'EUR (€)',
    emoji: '🇫🇷',
    description: 'The global epicenter of fine arts, fashion, philosophy and gastronomy, situated on the winding banks of the romantic Seine River.'
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    country: 'Japan',
    category: 'City',
    bestSeason: 'March to May / October to November',
    avgDailyBudgetINR: 10800,
    avgDailyBudgetUSD: 130,
    vibeTags: ['Sushi', 'Anime Culture', 'Bullet Trains', 'Arcades'],
    topAttractions: ['Shibuya Crossing', 'Senso-ji Temple', 'Meiji Shrine Park', 'Akihabara Electronics district', 'TeamLab Borderless Digital Art'],
    transport: 'Fly to Haneda or Narita. The standard-setting Tokyo Subway and JR Shinkansen trains run hyper-punctually.',
    nearbyRailwayStation: 'Tokyo Station Shinkansen Terminal',
    upcomingFestivals: [
      { name: 'Hanami Cherry Blossom Festival', date: '2026-03-25', description: 'Massive picnics and lanterns hung under glowing pink cherry blossom canopies.' }
    ],
    language: 'Japanese / English',
    currency: 'JPY (¥)',
    emoji: '🇯🇵',
    description: 'A spectacular neon-lit metropolis where ancient stone shrines exist in absolute harmony with giant automated tech skyscrapers.'
  },
  {
    id: 'vietnam',
    name: 'Vietnam (Hanoi)',
    country: 'Vietnam',
    category: 'Cultural',
    bestSeason: 'September to April',
    avgDailyBudgetINR: 2900,
    avgDailyBudgetUSD: 35,
    vibeTags: ['Old Quarter', 'Egg Coffee', 'Ha Long Bay', 'Cycling'],
    topAttractions: ['Hanoi Old Quarter', 'Hoan Kiem Lake', 'Ha Long Bay Cruise', 'Temple of Literature', 'Train Street'],
    transport: 'Fly to Noi Bai Airport (HAN). Sleeper buses and reunified express trains run north-to-south.',
    nearbyRailwayStation: 'Hanoi Railway Station',
    upcomingFestivals: [
      { name: 'Tet New Year Festival', date: '2026-02-17', description: 'Vietnam’s biggest festival: peach blossoms, family dinners, incense, and fireworks on lakes.' }
    ],
    language: 'Vietnamese / English',
    currency: 'VND (₫)',
    emoji: '🇻🇳',
    description: 'A captivating blend of deep historical heritage, French-colonial yellow architecture, serene emerald waters, and incredible egg coffees.'
  },
  {
    id: 'santorini',
    name: 'Santorini',
    country: 'Greece',
    category: 'Beach',
    bestSeason: 'May to October',
    avgDailyBudgetINR: 13200,
    avgDailyBudgetUSD: 160,
    vibeTags: ['Sunsets', 'Caldera Views', 'Cliff Houses', 'Seafood'],
    topAttractions: ['Oia Sunset Paths', 'Fira Cliff Walks', 'Red Beach Sands', 'Ancient Akrotiri', 'Volcanic Hot Springs boat ride'],
    transport: 'Fly to Thira or take scenic ferry liners from Athens Piraeus Port.',
    nearbyRailwayStation: 'None',
    upcomingFestivals: [
      { name: 'Ifestia Volcano Festival', date: '2026-09-11', description: 'Amazing firework representations of historic volcanic eruptions over the caldera seas.' }
    ],
    language: 'Greek / English',
    currency: 'EUR (€)',
    emoji: '🇬🇷',
    description: 'Postcard perfection. Dazzling white cliffside cave houses with bright blue domes overlooking a submerged volcanic caldera sea.'
  },
  {
    id: 'iceland',
    name: 'Iceland (Reykjavik)',
    country: 'Iceland',
    category: 'Mountain',
    bestSeason: 'June to August / September to March (Aurora)',
    avgDailyBudgetINR: 15800,
    avgDailyBudgetUSD: 190,
    vibeTags: ['Northern Lights', 'Geysers', 'Hot Springs', 'Waterfalls'],
    topAttractions: ['The Blue Lagoon Thermal Spa', 'Gullfoss Waterfall', 'Strokkur Geyser', 'Hallgrimskirkja spire', 'Vik Black Sand Beach'],
    transport: 'Fly to Keflavik Airport (KEF). Hire individual 4x4 camper vans for ring-road tracking.',
    nearbyRailwayStation: 'None',
    upcomingFestivals: [
      { name: 'Winter Lights Festival', date: '2026-02-05', description: 'Incredible neon animations and light installations projected on historic city landmarks.' }
    ],
    language: 'Icelandic / English',
    currency: 'ISK (kr)',
    emoji: '🇮🇸',
    description: 'The dramatic land of fire and ice: steam geysers, thermal outdoor blue basins, massive volcanic cliffs, and green dancing Auroras.'
  },
  {
    id: 'lisbon',
    name: 'Lisbon',
    country: 'Portugal',
    category: 'City',
    bestSeason: 'March to October',
    avgDailyBudgetINR: 6605,
    avgDailyBudgetUSD: 80,
    vibeTags: ['Tram Rides', 'Pastel de Nata', 'Fado Music', 'Castles'],
    topAttractions: ['Tram 28 ride', 'Belém Tower', 'Sintra Palace Excursion', 'Alfama historical alleys', 'Jerónimos Monastery'],
    transport: 'Fly to Lisbon Humberto Delgado Airport. Direct light rail trams and modern subway networks.',
    nearbyRailwayStation: 'Lisboa Santa Apolónia Station',
    upcomingFestivals: [
      { name: 'Santo António Festivals', date: '2026-06-12', description: 'The absolute highlight night of Lisbon: grilled sardines, street pop music, parades, and basil pots.' }
    ],
    language: 'Portuguese / English / Spanish',
    currency: 'EUR (€)',
    emoji: '🇵🇹',
    description: 'A beautiful sunny coastal capital characterized by vintage yellow tramcars, pastel custard tarts, and melancholic Fado songwriting.'
  }
];

interface TripsPlannerProps {
  userProfile: UserProfile;
  setUserProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
}

export const TripsPlanner: React.FC<TripsPlannerProps> = ({
  userProfile,
  setUserProfile
}) => {
  const [activeSubView, setActiveSubView] = useState<'home' | 'detail' | 'generator' | 'active_trip'>('home');
  const [selectedDestId, setSelectedDestId] = useState<string | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Itinerary generation temp state
  const [generatedItinerary, setGeneratedItinerary] = useState<any | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  // Saved bookmark list initialization from localState
  const [savedDests, setSavedDests] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('wanderwise_saved_destinations');
      return saved ? JSON.parse(saved) : ['goa', 'hampi'];
    } catch {
      return ['goa', 'hampi'];
    }
  });

  // Current active trip state
  const [activeTrip, setActiveTrip] = useState<any | null>(() => {
    try {
      const active = localStorage.getItem('currentTripPlan');
      return active ? JSON.parse(active) : null;
    } catch {
      return null;
    }
  });

  // Trip history state
  const [tripHistory, setTripHistory] = useState<any[]>(() => {
    try {
      const hist = localStorage.getItem('tripHistory');
      return hist ? JSON.parse(hist) : [
        {
          id: 'hist1',
          name: 'Darjeeling Hills',
          emoji: '🚂',
          date: 'May 12, 2026',
          days: 5,
          spend: '₹9,500',
          style: 'Adventure Mid-range',
          note: 'Best sunrises from Tiger Hill and outstanding tea garden brews!',
          rating: 5
        },
        {
          id: 'hist2',
          name: 'Varkala Shore',
          emoji: '🏖️',
          date: 'April 02, 2026',
          days: 4,
          spend: '₹5,200',
          style: 'Relaxation Budget',
          note: 'Pristine red clay cliffs, cheap local fish thalis and absolute calm!',
          rating: 4
        }
      ];
    } catch {
      return [];
    }
  });

  // Active Trip simulation note & rating and feedback
  const [endTripNote, setEndTripNote] = useState('');
  const [endTripRating, setEndTripRating] = useState(5);

  // Sync saved destinations to localStorage
  useEffect(() => {
    localStorage.setItem('wanderwise_saved_destinations', JSON.stringify(savedDests));
  }, [savedDests]);

  // Sync active trip to localStorage
  useEffect(() => {
    if (activeTrip) {
      localStorage.setItem('currentTripPlan', JSON.stringify(activeTrip));
    } else {
      localStorage.removeItem('currentTripPlan');
    }
  }, [activeTrip]);

  // Sync history
  useEffect(() => {
    localStorage.setItem('tripHistory', JSON.stringify(tripHistory));
  }, [tripHistory]);

  const handleToggleSave = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (savedDests.includes(id)) {
      setSavedDests(savedDests.filter(d => d !== id));
    } else {
      setSavedDests([...savedDests, id]);
    }
  };

  // 60-day Festival alert calculation
  const getFestivalAlerts60Days = () => {
    const today = new Date('2026-06-13'); // Fixed current context date
    const alerts: Array<{ destName: string; emoji: string; festName: string; date: string; daysLeft: number; desc: string }> = [];

    DESTINATIONS.forEach(dest => {
      dest.upcomingFestivals.forEach(fest => {
        const fDate = new Date(fest.date);
        const diffTime = fDate.getTime() - today.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        if (diffDays >= 0 && diffDays <= 60) {
          alerts.push({
            destName: dest.name,
            emoji: dest.emoji,
            festName: fest.name,
            date: fest.date,
            daysLeft: diffDays,
            desc: fest.description
          });
        }
      });
    });
    return alerts;
  };

  // AI Curation Logic based on profile tags
  const getAICuratedDestination = (): Destination => {
    // Score destinations matching profile lifestyle interests
    let bestDest = DESTINATIONS[0];
    let hiScore = -1;

    // Use default values if fields are missing in profile
    const profileStyle = userProfile.travelStyle || 'Cultural';
    const profileInterests = userProfile.interests || ['Heritage', 'Street Food'];
    const hasTrainChoice = userProfile.trainMode || false;

    DESTINATIONS.forEach(dest => {
      let score = 0;
      if (dest.category.toLowerCase() === profileStyle.toLowerCase()) {
        score += 8;
      }
      profileInterests.forEach(interest => {
        if (dest.vibeTags.some(tag => tag.toLowerCase().includes(interest.toLowerCase()))) {
          score += 3;
        }
      });
      if (hasTrainChoice && dest.nearbyRailwayStation !== 'None') {
        score += 5;
      }
      if (score > hiScore) {
        hiScore = score;
        bestDest = dest;
      }
    });
    return bestDest;
  };

  const festivalAlerts = getFestivalAlerts60Days();
  const curatedDest = getAICuratedDestination();

  // Convert budget to user profile's chosen currency
  const formatBudget = (inrVal: number) => {
    const curCode = userProfile.currency || 'INR';
    if (curCode === 'USD') return `$${Math.round(inrVal / 83)}`;
    if (curCode === 'EUR') return `€${Math.round(inrVal / 90)}`;
    if (curCode === 'GBP') return `£${Math.round(inrVal / 105)}`;
    return `₹${inrVal.toLocaleString('en-IN')}`;
  };

  // Rule-based Daily plan generator
  const triggerGeneratePlan = (dest: Destination) => {
    setIsGenerating(true);
    setTimeout(() => {
      const durLabel = userProfile.tripDuration || '4–5 Days';
      let daysCount = 5;
      if (durLabel.includes('Weekend')) daysCount = 2;
      if (durLabel.includes('1 Week')) daysCount = 7;
      if (durLabel.includes('2 Weeks')) daysCount = 14;
      if (durLabel.includes('Month')) daysCount = 30;

      const style = userProfile.travelStyle || 'Cultural';
      const isTrain = userProfile.trainMode || false;
      const homeCity = userProfile.homeCity || 'Bengaluru';
      const foodChoice = userProfile.foodPrefs || 'No Preference';

      const daysArr: any[] = [];
      
      for (let dayNum = 1; dayNum <= daysCount; dayNum++) {
        let items: { title: string; time: string; type: string; desc: string; spend: number }[] = [];

        if (dayNum === 1 && isTrain && dest.nearbyRailwayStation !== 'None') {
          // Special Train Arrival
          items.push({
            time: '08:00 AM',
            title: `Arrive at ${dest.nearbyRailwayStation} from ${homeCity}`,
            type: 'Transit',
            desc: `Catch the comfortable sleeper express. Train arrives on platform early. Standard station tea checkpoint. Check in at your accommodation.`,
            spend: Math.round(dest.avgDailyBudgetINR * 0.15)
          });
        }

        // Specific schedule matrices based on requested styles
        if (style === 'Adventure') {
          // 60% outdoor, 20% food, 20% rest
          items.push({
            time: '09:30 AM',
            title: `Thrilling Outdoor Route: ${dest.topAttractions[dayNum % dest.topAttractions.length]}`,
            type: 'Sightseeing',
            desc: `Epic trek loop around mountain lines or coastal cliff walks with experienced guides.`,
            spend: Math.round(dest.avgDailyBudgetINR * 0.35)
          });
          items.push({
            time: '01:30 PM',
            title: `Quick high-energy Local Lunch`,
            type: 'Food',
            desc: `Fueling up with fresh regional proteins. Highly rated clean local dhaba options.`,
            spend: Math.round(dest.avgDailyBudgetINR * 0.12)
          });
          items.push({
            time: '04:00 PM',
            title: `Intense sports activity tracker session`,
            type: 'Sightseeing',
            desc: `Paragliding or local water rafting. Live safely under professional gear certifications.`,
            spend: Math.round(dest.avgDailyBudgetINR * 0.25)
          });
          items.push({
            time: '08:00 PM',
            title: `Campfire barbecue & night sky monitoring`,
            type: 'Leisure',
            desc: `Unwind. Share traveler wisdom under starlit clear mountain or shore canvases.`,
            spend: Math.round(dest.avgDailyBudgetINR * 0.15)
          });
        } else if (style === 'Cultural') {
          // 60% sightseeing, 25% food, 15% leisure, including pilgrimages
          items.push({
            time: '07:30 AM',
            title: `Deep Heritage/Pilgrimage visit: ${dest.topAttractions[dayNum % dest.topAttractions.length]}`,
            type: 'Sightseeing',
            desc: `Morning devotional chant walks, river photowalks or temple exploration loop, safe of tourist guide scams.`,
            spend: Math.round(dest.avgDailyBudgetINR * 0.20)
          });
          items.push({
            time: '12:30 PM',
            title: `Authentic Cultural Lunch thali: ${foodChoice} focused`,
            type: 'Food',
            desc: `Local multi-item traditional thali servings cooked with authentic cold-pressed oils.`,
            spend: Math.round(dest.avgDailyBudgetINR * 0.18)
          });
          items.push({
            time: '03:00 PM',
            title: `Museum tour & Traditional weave center bazaar`,
            type: 'Sightseeing',
            desc: `Support local miniature toy craftsmen, pure saree weavers or vintage pottery makers.`,
            spend: Math.round(dest.avgDailyBudgetINR * 0.22)
          });
          items.push({
            time: '06:30 PM',
            title: `Sunset visual light spectacle or Ganga Aarti ritual`,
            type: 'Leisure',
            desc: `Peaceful observation from secure seating grids. Learn some local Sanskrit prayers.`,
            spend: Math.round(dest.avgDailyBudgetINR * 0.10)
          });
        } else if (style === 'Foodie') {
          // 50% food, 30% sight, 20% leisure (dhaba focus)
          items.push({
            time: '09:00 AM',
            title: `Local breakfast crawl: Kadhai sweets, kachoris or filter coffee`,
            type: 'Food',
            desc: `Gorge on age-old classic legacy stores. Safe, boiled mineral water usage verified by Globi.`,
            spend: Math.round(dest.avgDailyBudgetINR * 0.15)
          });
          items.push({
            time: '11:30 AM',
            title: `Culinary Market walk: ${dest.topAttractions[(dayNum + 1) % dest.topAttractions.length]}`,
            type: 'Sightseeing',
            desc: `Sightsee while smelling raw spices, cinnamon bark trees, or watching fresh mangoes.`,
            spend: Math.round(dest.avgDailyBudgetINR * 0.10)
          });
          items.push({
            time: '01:30 PM',
            title: `Grand regional thali or Dhaba feast`,
            type: 'Food',
            desc: `Authentic spices, clay pot cooking, bottomless parathas or regional coconut broths.`,
            spend: Math.round(dest.avgDailyBudgetINR * 0.30)
          });
          items.push({
            time: '05:00 PM',
            title: `Snack crawling: Hot samosas, chaat drops, or fresh hot jalebis`,
            type: 'Food',
            desc: `Sweet and tangy indices. Fully paisa-vasool hygienic guidelines.`,
            spend: Math.round(dest.avgDailyBudgetINR * 0.10)
          });
          items.push({
            time: '08:00 PM',
            title: `Michelin-star or fine-dining restaurant reservation`,
            type: 'Leisure',
            desc: `Elegant sit-down experience to round off a culinary epic day.`,
            spend: Math.round(dest.avgDailyBudgetINR * 0.25)
          });
        } else if (style === 'Backpacker') {
          // 50% sightseeing, 20% food, 30% transit (noting train and local public buses)
          items.push({
            time: '08:00 AM',
            title: `Hop local state bus or train connection ride`,
            type: 'Transit',
            desc: `Affordable, authentic commute utilizing standard public lines. Skip overpriced private lines as advised by Globi.`,
            spend: Math.round(dest.avgDailyBudgetINR * 0.08)
          });
          items.push({
            time: '10:00 AM',
            title: `Sightseeing hike: ${dest.topAttractions[dayNum % dest.topAttractions.length]}`,
            type: 'Sightseeing',
            desc: `Zero-entry fee scenic viewpoint loops, old forts, or mountain monastery pathways.`,
            spend: Math.round(dest.avgDailyBudgetINR * 0.15)
          });
          items.push({
            time: '01:30 PM',
            title: `Utmost savings local shared kitchen lunch`,
            type: 'Food',
            desc: `Simple, delicious home-cooked regional meals inside affordable local pricing limits.`,
            spend: Math.round(dest.avgDailyBudgetINR * 0.10)
          });
          items.push({
            time: '04:00 PM',
            title: `Hostel terrace community gathering & travel logs`,
            type: 'Leisure',
            desc: `Swap stories with fellow backpackers about cheap routes and secret spots.`,
            spend: Math.round(dest.avgDailyBudgetINR * 0.07)
          });
        } else {
          // Luxury/Relaxation defaults: 30% sightseeing, 30% dining, 40% wellness
          items.push({
            time: '09:30 AM',
            title: `Scenic slow sightseeing: ${dest.topAttractions[dayNum % dest.topAttractions.length]}`,
            type: 'Sightseeing',
            desc: `Relaxed exploration loop with private certified air-conditioned transfers.`,
            spend: Math.round(dest.avgDailyBudgetINR * 0.25)
          });
          items.push({
            time: '01:00 PM',
            title: `Fine-dining gourmet lunch booking`,
            type: 'Food',
            desc: `Superb atmosphere. Exquisite cuisine curation paired with local folk harp music.`,
            spend: Math.round(dest.avgDailyBudgetINR * 0.35)
          });
          items.push({
            time: '04:30 PM',
            title: `Spas, hot baths or local aromatic wellness therapies`,
            type: 'Wellness',
            desc: `Reinvigorating massage loops using pure local herbs, cardamom, or essential oils.`,
            spend: Math.round(dest.avgDailyBudgetINR * 0.30)
          });
        }

        if (dayNum === daysCount && isTrain && dest.nearbyRailwayStation !== 'None') {
          // Special Train Departure
          items.push({
            time: '06:00 PM',
            title: `Return Train Departs: ${dest.nearbyRailwayStation}`,
            type: 'Transit',
            desc: `Standard boarding checkpoint completed. Buy packing mango sweets or namkeen snacks for the scenic journey back to ${homeCity}.`,
            spend: Math.round(dest.avgDailyBudgetINR * 0.10)
          });
        }

        daysArr.push({
          dayIndex: dayNum,
          description: `Vibe checkpoint: ${style} curation with customized sights`,
          slots: items
        });
      }

      const countdownDays = 12; // Static realistic mock countdown
      const newPlan = {
        destinationId: dest.id,
        name: dest.name,
        emoji: dest.emoji,
        totalDays: daysCount,
        currentDay: 1,
        countdownDays,
        checkedDays: [],
        itinerary: daysArr,
        spendLogs: [],
        totalSpent: 0,
        avgDailyBudget: dest.avgDailyBudgetINR,
        dateStarted: new Date().toLocaleDateString()
      };

      setGeneratedItinerary(newPlan);
      setIsGenerating(false);
      setActiveSubView('generator');
    }, 1200);
  };

  const handleStartTrip = () => {
    if (generatedItinerary) {
      setActiveTrip(generatedItinerary);
      setActiveSubView('active_trip');
    }
  };

  const handleDeleteActiveTrip = () => {
    if (window.confirm('Are you sure you want to end this active trip and delete all your current progress?')) {
      setActiveTrip(null);
      setGeneratedItinerary(null);
      setActiveSubView('home');
    }
  };

  const handleDayCheck = (dayIdx: number) => {
    if (!activeTrip) return;
    const currentChecked = [...activeTrip.checkedDays];
    let nextChecked;
    if (currentChecked.includes(dayIdx)) {
      nextChecked = currentChecked.filter(d => d !== dayIdx);
    } else {
      nextChecked = [...currentChecked, dayIdx];
    }
    setActiveTrip({ ...activeTrip, checkedDays: nextChecked });
  };

  const handleLogSpend = (amount: number, category: string, reason: string) => {
    if (!activeTrip || isNaN(amount) || amount <= 0) return;
    const parsedAmount = Math.round(amount);
    const newLog = {
      id: `log-${Date.now()}`,
      amount: parsedAmount,
      currency: userProfile.currency || 'INR',
      category,
      reason,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const nextLogs = [newLog, ...(activeTrip.spendLogs || [])];
    const nextTotal = (activeTrip.totalSpent || 0) + parsedAmount;

    setActiveTrip({
      ...activeTrip,
      spendLogs: nextLogs,
      totalSpent: nextTotal
    });
  };

  const handleEndTripSaveToHistory = () => {
    if (!activeTrip) return;
    
    // Create new history log entry
    const newHistoryEntry = {
      id: `hist-${Date.now()}`,
      name: activeTrip.name,
      emoji: activeTrip.emoji,
      date: new Date().toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' }),
      days: activeTrip.totalDays,
      spend: `${userProfile.currency === 'INR' ? '₹' : userProfile.currency || '₹'}${activeTrip.totalSpent.toLocaleString()}`,
      style: `${userProfile.travelStyle || 'Cultural'} ${userProfile.budgetTier || 'Budget'}`,
      note: endTripNote.trim() || 'A truly unforgettable safe and beautiful trip designed customly by WanderWise!',
      rating: endTripRating
    };

    setTripHistory([newHistoryEntry, ...tripHistory]);
    setActiveTrip(null);
    setGeneratedItinerary(null);
    setEndTripNote('');
    setEndTripRating(5);
    setActiveSubView('home');
  };

  // Filtered destinations logic
  const filteredDestinations = DESTINATIONS.filter(dest => {
    // 1. Category Filter
    if (filterCategory === 'Train-Friendly') {
      if (dest.nearbyRailwayStation === 'None') return false;
    } else if (filterCategory !== 'All' && dest.category !== filterCategory) {
      return false;
    }
    // 2. Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        dest.name.toLowerCase().includes(q) ||
        dest.country.toLowerCase().includes(q) ||
        dest.vibeTags.some(tag => tag.toLowerCase().includes(q)) ||
        dest.bestSeason.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const selectedDestination = DESTINATIONS.find(d => d.id === selectedDestId);

  // Stats Counters
  const totalDaysHistory = tripHistory.reduce((sum, h) => sum + h.days, 0);
  const currentStreak = tripHistory.length * 3 + 2; // Simulated realistic streak metric

  // Multi select check to tell if saved
  const isSaved = (id: string) => savedDests.includes(id);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Header Info Block */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[#14B8A6] font-bold text-xs uppercase tracking-wider bg-teal-500/10 px-3.5 py-1.5 rounded-full inline-block">
            {userProfile.bharatMode ? 'भारतीय यात्रा मार्गदर्शक (AI Trips Planner)' : 'WANDER SECURELY & BUDGET-FRIENDLY'}
          </span>
          <h2 className="text-3xl font-display font-black text-[#1A1A2E] tracking-tight mt-2.5">
            {userProfile.bharatMode ? 'आपका अपना सफ़र प्लानर 🗺️' : 'Precision Trip Planner'}
          </h2>
          <p className="text-gray-500 font-medium text-xs sm:text-sm mt-1">
            {userProfile.bharatMode 
              ? 'बिना इंटरनेट के चलने वाले टूल्स और रेल सुरक्षा के साथ सही बजट में घूमने का आनंद लें।' 
              : 'Empowering seamless offline routes, localized festival alerts, and bulletproof rail safety.'}
          </p>
        </div>

        {activeTrip ? (
          <button
            onClick={() => setActiveSubView('active_trip')}
            className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-extrabold text-xs px-5 py-3 rounded-2xl hover:scale-103 transition-all active:scale-97 shadow"
          >
            <span className="animate-ping h-2 w-2 rounded-full bg-emerald-400"></span>
            <span>⚡ {userProfile.bharatMode ? 'सक्रिय यात्रा पर जाएँ' : 'Go to Active Trip'} ({activeTrip.name})</span>
          </button>
        ) : (
          <div className="flex items-center space-x-2 bg-amber-500/10 border border-amber-500/15 text-amber-800 text-xs font-bold px-4 py-2.5 rounded-xl">
            <span>🛡️ Curation level: Premium {userProfile.travelPersona} ready</span>
          </div>
        )}
      </div>

      {/* -------------------- MAIN NAVIGATION TABS CONTENT -------------------- */}

      {activeSubView === 'home' && (
        <div className="space-y-6">

          {/* DYNAMIC FESTIVAL ALERTS COMPONENT */}
          {festivalAlerts.length > 0 && (
            <div className="bg-amber-50/50 border border-amber-150 rounded-[20px] p-5 shadow-sm space-y-3 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none"></div>
              <div className="flex items-center space-x-2">
                <span className="text-xl">🎉</span>
                <h4 className="text-[#1A1A2E] font-display font-bold text-sm uppercase tracking-wide">60-Day Desi Festival Crowd Alarms</h4>
              </div>
              <p className="text-gray-500 text-xs font-semibold">
                WanderWise detected upcoming massive local cultural events. High travel crowds alerts:
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                {festivalAlerts.map((alert, i) => (
                  <div key={i} className="flex items-start space-x-3 bg-white p-3 rounded-xl border border-gray-100 shadow-sm text-xs">
                    <span className="text-xl flex-shrink-0 mt-0.5">{alert.emoji}</span>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <strong className="text-[#1A1A2E] font-bold">{alert.festName}</strong>
                        <span className="bg-[#FF9933]/15 text-[#FF9933] font-black text-[9px] px-2 py-0.5 rounded-md">In {alert.daysLeft} Days</span>
                      </div>
                      <p className="text-[10px] text-gray-500 leading-relaxed font-semibold">
                        📍 {alert.destName} • Date: {alert.date}. {alert.desc} Lock safe homestays early.
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* AI CURATED SUGGESTED TRIP CARD */}
          <div className="bg-[#1A1A2E] text-white rounded-[2rem] p-6 md:p-8 border border-slate-800 shadow-2xl relative overflow-hidden">
            {/* Ambient Background blobs */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#14B8A6]/20 rounded-full blur-[100px] pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#FF9933]/15 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-5 gap-6 items-center">
              <div className="md:col-span-3 space-y-4">
                <div className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-full text-[10px] font-black tracking-widest bg-[#14B8A6]/20 text-[#14B8A6] border border-[#14B8A6]/30 uppercase">
                  <Sparkles className="h-3.5 w-3.5 align-middle mr-1.5 text-[#14B8A6] animate-pulse" />
                  <span>AI RECOMMENDED BASED ON YOUR STYLE</span>
                </div>

                <div className="flex items-center space-x-3">
                  <span className="text-4xl">{curatedDest.emoji}</span>
                  <div>
                    <h3 className="font-display font-black text-2xl md:text-3xl text-white tracking-tight">
                      Curated {curatedDest.name} Journey
                    </h3>
                    <p className="text-[11px] text-[#14B8A6] font-bold">Category: {curatedDest.category} • Country: {curatedDest.country}</p>
                  </div>
                </div>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-medium">
                  {curatedDest.description} Hand-tailored around your interest tags: <strong className="text-white">{(userProfile.interests || []).join(', ')}</strong>.
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {curatedDest.vibeTags.map((tag, idx) => (
                    <span key={idx} className="bg-slate-800 border border-slate-700 text-slate-300 text-[10px] px-2.5 py-1 rounded-lg font-semibold">
                      ✨ {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Stat panel and quick action */}
              <div className="md:col-span-2 bg-slate-900/60 border border-slate-800/80 p-6 rounded-2xl space-y-4 shadow-inner">
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between items-center bg-slate-850 px-3 py-2 rounded-xl">
                    <span className="text-slate-450 font-bold">Best Season to Visit</span>
                    <strong className="text-amber-500 font-extrabold">{curatedDest.bestSeason}</strong>
                  </div>
                  <div className="flex justify-between items-center bg-slate-850 px-3 py-2 rounded-xl">
                    <span className="text-slate-450 font-bold">Avg Cost Curation</span>
                    <strong className="text-white font-extrabold">{formatBudget(curatedDest.avgDailyBudgetINR)} / day</strong>
                  </div>
                  {curatedDest.nearbyRailwayStation !== 'None' && (
                    <div className="flex justify-between items-center bg-blue-950/20 px-3 py-2 rounded-xl text-blue-300">
                      <span className="font-semibold flex items-center gap-1">🛤️ Train Access</span>
                      <strong className="font-bold">Available</strong>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => triggerGeneratePlan(curatedDest)}
                  className="w-full py-3.5 bg-gradient-to-r from-[#14B8A6] to-[#0D9488] text-white font-black hover:scale-101 active:scale-97 transition-all text-xs rounded-xl shadow cursor-pointer text-center"
                >
                  🚀 Generate AI Suggested Trip Plan
                </button>
              </div>

            </div>
          </div>

          {/* SYSTEM FILTER CONTROLS */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-gray-100">
            <div className="flex flex-wrap gap-1.5">
              {['All', 'Beach', 'Mountain', 'City', 'Cultural', 'Train-Friendly'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilterCategory(cat)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                    filterCategory === cat
                      ? 'bg-[#1A1A2E] text-white border-[#1A1A2E] shadow-sm font-black'
                      : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {cat === 'All' ? '🌐 All' : cat === 'Beach' ? '🏖️ Beach' : cat === 'Mountain' ? '🏔️ Mountain' : cat === 'City' ? '🏙️ City' : cat === 'Cultural' ? '🕌 Cultural' : '🛤️ Train-Friendly'}
                </button>
              ))}
            </div>

            {/* Simple Search Input box */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search spots, vibes or seasons..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-white border border-gray-150 rounded-xl px-4 py-2.5 text-xs w-full sm:w-60 focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/50 font-medium text-[#1A1A2E]"
              />
            </div>
          </div>

          {/* DESTINATIONS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDestinations.map((dest) => {
              const isDestSaved = isSaved(dest.id);
              const hasTrain = dest.nearbyRailwayStation !== 'None';
              const showTrainBadge = userProfile.trainMode && hasTrain;

              return (
                <div
                  key={dest.id}
                  onClick={() => {
                    setSelectedDestId(dest.id);
                    setActiveSubView('detail');
                  }}
                  className="bg-white rounded-3xl border border-gray-150 hover:shadow-xl hover:scale-[1.01] transition-all cursor-pointer overflow-hidden flex flex-col justify-between"
                >
                  <div className="p-6 space-y-4">
                    {/* Header Row */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-2.5">
                        <span className="text-3xl bg-gray-50 h-12 w-12 rounded-2xl flex items-center justify-center border border-gray-100 shadow-sm">{dest.emoji}</span>
                        <div>
                          <h4 className="font-display font-bold text-base text-[#1A1A2E]">{dest.name}</h4>
                          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{dest.category} • {dest.country}</p>
                        </div>
                      </div>

                      {/* Bookmark Icon button */}
                      <button
                        onClick={(e) => handleToggleSave(dest.id, e)}
                        className={`h-9 w-9 rounded-xl flex items-center justify-center transition-all bg-gray-50 border border-gray-100 hover:scale-105 active:scale-95 ${
                          isDestSaved ? 'text-amber-500 fill-amber-100' : 'text-gray-400 hover:text-gray-600'
                        }`}
                      >
                        <Star className="h-4.5 w-4.5" />
                      </button>
                    </div>

                    {/* Vibe description */}
                    <p className="text-gray-500 text-xs line-clamp-3 leading-relaxed font-semibold">
                      {dest.description}
                    </p>

                    {/* Tags row */}
                    <div className="flex flex-wrap gap-1">
                      {dest.vibeTags.slice(0, 3).map((tag, i) => (
                        <span key={i} className="bg-gray-100 text-gray-600 text-[9px] font-bold px-2.5 py-0.5 rounded-md">
                          #{tag.replace(/\s+/g, '')}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Foot stats bar */}
                  <div className="bg-gradient-to-br from-[#F8F9FA] to-white border-t border-gray-100 p-4 px-6 flex items-center justify-between text-xs">
                    <div>
                      <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider text-left">ESTIMATION</p>
                      <strong className="text-[#1A1A2E] font-black text-sm">{formatBudget(dest.avgDailyBudgetINR)}/day</strong>
                    </div>

                    {/* Quick indicator badges */}
                    <div className="flex items-center space-x-1.5">
                      {showTrainBadge && (
                        <span className="bg-blue-50 text-blue-700 p-1.5 rounded-lg border border-blue-100 flex items-center gap-1 text-[10px] font-semibold" title="Direct Train Connection Available">
                          <Train className="h-3 w-3" />
                          <span>Rail Direct</span>
                        </span>
                      )}
                      
                      <span className="bg-amber-50 text-amber-900 border border-amber-150 text-[10px] font-bold px-2 py-1 rounded-lg">
                        🍂 {dest.bestSeason.split(' to ')[0]}
                      </span>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

          {filteredDestinations.length === 0 && (
            <div className="text-center py-16 bg-white border border-gray-150 rounded-3xl space-y-3 p-8">
              <Compass className="h-10 w-10 text-gray-400 mx-auto animate-pulse" />
              <h4 className="font-bold text-[#1A1A2E] text-base">No Destinations Match Your Query</h4>
              <p className="text-sm text-gray-500">Try loosening your search filters or changing the tab selection.</p>
            </div>
          )}

          {/* TRIP HISTORY PANEL DISPLAYED newest first */}
          <div className="border-t border-gray-100 pt-8 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display font-black text-xl text-[#1A1A2E]">Your Trip History & Accomplishments</h3>
                <p className="text-xs text-gray-500 font-semibold mt-0.5">Track your travels, streak scores, and pocket metrics</p>
              </div>

              {/* Status display counts */}
              <div className="flex items-center space-x-4 text-xs font-bold text-gray-500">
                <span className="bg-[#14B8A6]/10 text-[#14B8A6] border border-[#14B8A6]/20 py-2 px-3 rounded-xl">{totalDaysHistory} Days Logged</span>
                <span className="bg-amber-500/10 text-amber-700 border border-amber-500/20 py-2 px-3 rounded-xl">🔥 {currentStreak} Day Streak</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {tripHistory.map((item) => (
                <div key={item.id} className="bg-white border border-gray-150 p-5 rounded-3xl shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl">{item.emoji}</span>
                        <div>
                          <h5 className="font-bold text-sm text-[#1A1A2E]">{item.name}</h5>
                          <p className="text-[10px] text-gray-400 font-medium">Completed on {item.date}</p>
                        </div>
                      </div>
                      
                      {/* Rating representation */}
                      <div className="flex items-center space-x-0.5 text-amber-400">
                        {Array.from({ length: item.rating }).map((_, rIdx) => (
                          <Star key={rIdx} className="h-3 w-3 fill-amber-400" />
                        ))}
                      </div>
                    </div>

                    <p className="text-gray-650 italic leading-relaxed font-medium bg-gray-50 p-3 rounded-xl border border-gray-100 text-gray-500">
                      "{item.note}"
                    </p>
                  </div>

                  <div className="flex justify-between items-center text-[10px] pt-4 mt-4 border-t border-gray-100 text-gray-400 font-bold">
                    <span>Style: {item.style}</span>
                    <span className="bg-[#1A1A2E] text-white text-[9px] px-2.5 py-1 rounded">SPEND: {item.spend}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* -------------------- DESTINATION DETAIL VIEW -------------------- */}

      {activeSubView === 'detail' && selectedDestination && (
        <div className="bg-white rounded-3xl border border-gray-150 shadow-xl overflow-hidden animate-in slide-in-from-right duration-300">
          
          {/* Custom Hero design banner with background grid mesh */}
          <div className="bg-gradient-to-r from-[#1A1A2E] via-[#115E59] to-[#FF9933]/10 h-64 p-8 flex flex-col justify-between relative text-white">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(20,184,166,0.1)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
            
            {/* Nav button row */}
            <button
              onClick={() => setActiveSubView('home')}
              className="self-start flex items-center space-x-1.5 bg-white/20 hover:bg-white/30 backdrop-blur text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all cursor-pointer"
            >
              <ArrowLeft className="h-4.5 w-4.5" />
              <span>Back to Library</span>
            </button>

            {/* Title and Badge row */}
            <div className="relative z-10 flex items-end justify-between">
              <div>
                <div className="flex items-center space-x-3.5">
                  <span className="text-4xl bg-white/10 h-14 w-14 rounded-2xl flex items-center justify-center backdrop-blur shadow">{selectedDestination.emoji}</span>
                  <div>
                    <h3 className="font-display font-black text-3xl tracking-tight">{selectedDestination.name}</h3>
                    <p className="text-xs text-teal-400 font-bold">Category: {selectedDestination.category} • Country: {selectedDestination.country}</p>
                  </div>
                </div>
              </div>

              <div className="text-right">
                <p className="text-[10px] text-slate-350 tracking-wider font-bold">TYPICAL DAILY BUDGET</p>
                <strong className="text-xl md:text-2xl font-black text-[#FF9933]">{formatBudget(selectedDestination.avgDailyBudgetINR)}</strong>
                <span className="text-[10px] text-slate-350 block">/ day custom fits</span>
              </div>
            </div>
          </div>

          <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Quick specifications side strip Column */}
            <div className="space-y-6 md:border-r md:border-gray-100 md:pr-8">
              
              <div className="space-y-4">
                <h4 className="text-xs font-black uppercase text-gray-400 tracking-wider">Spot Specifications</h4>
                
                <div className="space-y-2.5 text-xs text-gray-650">
                  <p className="flex justify-between border-b border-gray-50 pb-2">
                    <span className="text-gray-400 font-bold">🍂 Best Season</span>
                    <strong className="text-[#1A1A2E]">{selectedDestination.bestSeason}</strong>
                  </p>
                  <p className="flex justify-between border-b border-gray-50 pb-2">
                    <span className="text-gray-400 font-bold">🗣️ Major Language</span>
                    <strong className="text-[#1A1A2E]">{selectedDestination.language}</strong>
                  </p>
                  <p className="flex justify-between border-b border-gray-50 pb-2">
                    <span className="text-gray-400 font-bold">🪙 Local Currency</span>
                    <strong className="text-[#1A1A2E]">{selectedDestination.currency}</strong>
                  </p>
                </div>
              </div>

              {/* Nearest Train Station info for India */}
              {selectedDestination.nearbyRailwayStation !== 'None' ? (
                <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-150/40 space-y-2">
                  <div className="flex items-center space-x-2 text-blue-900 font-black text-xs uppercase tracking-wider">
                    <Train className="h-4.5 w-4.5 text-blue-600" />
                    <span>Railway Station Connected</span>
                  </div>
                  <p className="text-xs text-blue-800 font-bold">
                    📍 {selectedDestination.nearbyRailwayStation}
                  </p>
                  <p className="text-[10px] text-blue-700 leading-relaxed font-semibold">
                    {selectedDestination.transport} Safe, scenic transitions. Book direct online via IRCTC.
                  </p>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 text-xs">
                  <p className="text-gray-400 font-bold flex items-center gap-1">✈️ Destination Transit</p>
                  <p className="text-[#1A1A2E] font-semibold mt-1">Flights + Cruise boats recommended. Local transfers available.</p>
                </div>
              )}

              {/* Vibe Tags list */}
              <div>
                <span className="text-[10.5px] font-black uppercase tracking-wider text-gray-400 block mb-2.5">Vibe Checkpoints</span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedDestination.vibeTags.map((tag, idx) => (
                    <span key={idx} className="bg-gray-100 text-gray-700 text-xs font-bold px-3 py-1.5 rounded-xl border border-gray-200">
                      ✨ {tag}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Main Details and Attractions column */}
            <div className="md:col-span-2 space-y-6">
              
              <div className="space-y-2">
                <h4 className="text-xs font-black uppercase text-gray-400 tracking-wider">Overview</h4>
                <p className="text-gray-650 text-sm leading-relaxed font-semibold text-gray-500">
                  {selectedDestination.description} Curation is adapted to match your personal daily spending cap and comfort categories.
                </p>
              </div>

              {/* Top Attractions numbered list */}
              <div className="space-y-3">
                <h4 className="text-xs font-black uppercase text-gray-400 tracking-wider">Top 5 Sightseeing Attractions</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedDestination.topAttractions.map((attr, index) => (
                    <div key={index} className="flex items-center space-x-3.5 bg-gray-50 p-3 rounded-2xl border border-gray-100 shadow-inner">
                      <span className="h-7 w-7 rounded-lg bg-teal-500/10 text-teal-600 font-black text-xs flex items-center justify-center flex-shrink-0">
                        {index + 1}
                      </span>
                      <span className="text-xs font-bold text-[#1A1A2E]">{attr}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* WHY YOU LOVE IT BOX */}
              <div className="p-5 rounded-[20px] bg-teal-50/60 border border-teal-150/40 relative">
                <div className="absolute top-0 right-0 bg-[#14B8A6]/10 text-[#14B8A6] text-[9px] font-black px-2.5 py-1 rounded-bl-xl tracking-wider">
                  CRAFTED REASON
                </div>
                <h5 className="text-xs font-black text-teal-900 uppercase tracking-wider mb-2.5 flex items-center space-x-1.5">
                  <Sparkles className="h-4 w-4 text-[#14B8A6]" />
                  <span>Why You'd Love It</span>
                </h5>
                <p className="text-xs text-teal-850 font-medium leading-relaxed">
                  As someone with a <strong className="text-[#1A1A2E]">{userProfile.travelPersona}</strong> profile, visiting {selectedDestination.name} facilitates custom matching of stay options (your selected preferences: <strong>{userProfile.accommodation?.join(', ') || 'Homestays'}</strong>) and strict alignment to a food diet thali setup of (<strong>{userProfile.foodPrefs || 'No Preference'}</strong>). Zero guess-work, maximum safety indicators!
                </p>
              </div>

              {/* Local upoming festivals list inside 90 days */}
              {selectedDestination.upcomingFestivals.length > 0 && (
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-black uppercase text-gray-400 tracking-wider">Upcoming Cultural Events (90 Days Check)</h4>
                  <div className="space-y-2">
                    {selectedDestination.upcomingFestivals.map((fest, idx) => (
                      <div key={idx} className="p-4 bg-amber-50/30 border border-amber-100 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <h5 className="text-xs font-bold text-amber-900">🌟 {fest.name}</h5>
                            <span className="bg-amber-100 text-amber-800 text-[9px] font-black px-2 py-0.5 rounded-md">Expected Date: {fest.date}</span>
                          </div>
                          <p className="text-[10px] text-gray-500 leading-relaxed font-semibold">
                            {fest.description} Experience authentic local heritage safely with auto crowd-avoidance route shifts.
                          </p>
                        </div>

                        <button 
                          onClick={() => triggerGeneratePlan(selectedDestination)}
                          className="bg-amber-500 hover:bg-amber-600 text-white font-black text-[10px] px-3.5 py-2 rounded-xl transition-all flex-shrink-0 cursor-pointer self-start sm:self-center"
                        >
                          Plan around Festival
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Action items bottom strip */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-100 gap-4">
                <button
                  type="button"
                  onClick={() => handleToggleSave(selectedDestination.id)}
                  className={`flex items-center space-x-2 py-3.5 px-6 font-bold text-xs rounded-xl transition-all border cursor-pointer ${
                    isSaved(selectedDestination.id)
                      ? 'bg-amber-500 text-white border-amber-500'
                      : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <Star className="h-4.5 w-4.5" />
                  <span>{isSaved(selectedDestination.id) ? 'Saved to Wishlist' : 'Save for Later'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => triggerGeneratePlan(selectedDestination)}
                  className="flex-1 max-w-sm flex items-center justify-center space-x-2 py-3.5 bg-gradient-to-r from-[#14B8A6] to-[#0D9488] text-white rounded-xl text-xs font-black shadow-md hover:scale-101 active:scale-97 transition-all cursor-pointer"
                >
                  <Sparkles className="h-4.5 w-4.5" />
                  <span>Generate Custom Day Itinerary</span>
                </button>
              </div>

            </div>

          </div>

        </div>
      )}

      {/* -------------------- AI GENERATOR / PREVIEW STATE -------------------- */}

      {activeSubView === 'generator' && generatedItinerary && (
        <div className="bg-white rounded-3xl border border-gray-150 shadow-xl overflow-hidden animate-in fade-in duration-200">
          
          <div className="p-8 border-b border-gray-100 bg-[#F8F9FA] flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1">
              <span className="text-[#14B8A6] font-bold text-xs uppercase tracking-wider bg-teal-500/10 px-3.5 py-1.5 rounded-full inline-block">
                Tailored AI Plan generated
              </span>
              <h3 className="font-display font-black text-2xl text-[#1A1A2E] tracking-tight">
                {generatedItinerary.emoji} {generatedItinerary.totalDays}-Day custom itinerary in {generatedItinerary.name}
              </h3>
              <p className="text-gray-500 text-xs font-semibold">
                Designed around a <strong className="text-[#1A1A2E]">{userProfile.travelStyle}</strong> style and a thali budget tier of <strong className="text-teal-600 font-bold">{userProfile.budgetTier}</strong> ({formatBudget(generatedItinerary.avgDailyBudget)}/day).
              </p>
            </div>

            <div className="flex items-center space-x-2.5">
              <button
                onClick={() => triggerGeneratePlan(DESTINATIONS.find(d => d.id === generatedItinerary.destinationId)!)}
                className="flex items-center space-x-1.5 py-3 px-4.5 text-xs text-gray-600 bg-white border border-gray-200 font-bold rounded-xl hover:bg-gray-50 cursor-pointer"
              >
                <RefreshCw className="h-4 w-4 text-[#14B8A6]" />
                <span>Regenerate Plan</span>
              </button>

              <button
                onClick={handleStartTrip}
                className="flex items-center space-x-1.5 py-3 px-5 bg-gradient-to-r from-[#14B8A6] to-[#0D9488] text-white font-extrabold text-xs rounded-xl shadow cursor-pointer hover:scale-103 transition-all"
              >
                <span>Start This Trip</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="p-8 max-w-3xl mx-auto space-y-8">
            <h4 className="text-xs font-black uppercase text-gray-400 tracking-wider">Vertical Day Timeline</h4>
            
            <div className="relative border-l-2 border-gray-150 pl-6 ml-4 space-y-8">
              {generatedItinerary.itinerary.map((day: any, dIdx: number) => (
                <div key={dIdx} className="relative">
                  
                  {/* Circle Step icon */}
                  <span className="absolute -left-[35px] top-0.5 h-6.5 w-6.5 rounded-full bg-[#1A1A2E] border-4 border-white text-white font-extrabold text-[10px] flex items-center justify-center text-center shadow">
                    D{day.dayIndex}
                  </span>

                  <div className="space-y-3.5">
                    <div>
                      <h4 className="font-display font-black text-base text-[#1A1A2E]">Day {day.dayIndex} Checklist Plan</h4>
                      <p className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">{day.description}</p>
                    </div>

                    {/* Timeline items slots */}
                    <div className="grid grid-cols-1 gap-3.5">
                      {day.slots.map((slot: any, sIdx: number) => {
                        let badgeColor = "bg-gray-100 text-gray-700";
                        if (slot.type === "Food") badgeColor = "bg-amber-100 text-amber-800";
                        if (slot.type === "Transit") badgeColor = "bg-blue-105 text-blue-800";
                        if (slot.type === "Sightseeing") badgeColor = "bg-emerald-100 text-emerald-800";

                        return (
                          <div key={sIdx} className="bg-gray-50 border border-gray-100 p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-white transition-colors">
                            <div className="flex items-start space-x-3 text-xs leading-relaxed">
                              <span className="font-mono bg-[#1A1A2E] text-white font-bold px-2 py-1 rounded text-[9px] mt-0.5">{slot.time}</span>
                              <div className="space-y-0.5">
                                <h5 className="font-bold text-[#1A1A2E]">{slot.title}</h5>
                                <p className="text-gray-500 font-semibold text-[11px]">{slot.desc}</p>
                              </div>
                            </div>

                            <div className="flex items-center space-x-2 flex-shrink-0 self-end sm:self-center">
                              <span className={`text-[9px] font-black uppercase px-2.5 py-1 rounded-md ${badgeColor}`}>{slot.type}</span>
                              <span className="text-xs font-black text-[#1A1A2E]" title="Curated spend expectation">{formatBudget(slot.spend)}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>
              ))}
            </div>

            {/* Bottom Sticky Action box */}
            <div className="p-6 rounded-[22px] bg-gradient-to-r from-teal-50 to-emerald-50 border border-teal-150/40 text-center space-y-4">
              <h5 className="font-display font-black text-sm text-[#1A1A2E]">Ready to launch your journey?</h5>
              <p className="text-xs text-gray-500 font-medium max-w-md mx-auto">
                Once initialized, your progress counter launches. Daily logs will persist directly inside your private device LocalStorage.
              </p>
              <button
                onClick={handleStartTrip}
                className="bg-[#1A1A2E] hover:bg-teal-900 text-white px-8 py-3.5 text-xs font-black rounded-xl transition-all shadow cursor-pointer hover:scale-102 active:scale-97"
              >
                Start This Trip & Save as Active
              </button>
            </div>

          </div>

        </div>
      )}

      {/* -------------------- ACTIVE TRIP TRACKING PANEL -------------------- */}

      {activeSubView === 'active_trip' && activeTrip && (
        <div className="bg-white rounded-3xl border border-gray-150 shadow-xl overflow-hidden animate-in zoom-in-95 duration-200">
          
          {/* Header Progress panel */}
          <div className="bg-gradient-to-r from-[#115E59] to-[#1A1A2E] text-white p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 relative">
            <div className="space-y-2 relative z-10 text-left">
              <span className="text-xs font-bold text-[#FF9933] uppercase tracking-wider bg-[#FF9933]/15 border border-[#FF9933]/20 px-3 py-1 rounded-xl">
                ✈️ ACTIVE SAFAR IN PROGRESS
              </span>
              <h3 className="font-display font-black text-2xl md:text-3xl tracking-tight">
                {activeTrip.emoji} Exploring {activeTrip.name}
              </h3>
              <p className="text-[11px] text-teal-400 font-bold">
                Date Commenced: {activeTrip.dateStarted} • Countdown state: <strong className="text-white">{activeTrip.countdownDays} Days remaining</strong>
              </p>
            </div>

            {/* Live Counter Display metrics */}
            <div className="flex gap-4 relative z-10">
              <div className="bg-black/30 backdrop-blur p-4 rounded-2xl border border-white/5 text-center min-w-28">
                <span className="text-[9px] text-slate-350 font-bold uppercase tracking-widest block">DAYS BUDGET</span>
                <strong className="text-lg font-black text-[#FF9933]">{formatBudget(activeTrip.avgDailyBudget)}/day</strong>
              </div>
              <div className="bg-black/30 backdrop-blur p-4 rounded-2xl border border-white/5 text-center min-w-28">
                <span className="text-[9px] text-emerald-400 font-bold uppercase tracking-widest block">ACCUMULATED SPENT</span>
                <strong className="text-lg font-black text-white">{formatBudget(activeTrip.totalSpent || 0)}</strong>
              </div>
            </div>
          </div>

          <div className="p-6 md:p-8 space-y-6">

            {/* Horizontal Day checkmark strips */}
            <div className="space-y-2.5">
              <span className="text-xs font-black uppercase text-gray-400 tracking-wider">Day Checklist Selector</span>
              <div className="flex flex-wrap items-center gap-2">
                {Array.from({ length: activeTrip.totalDays }).map((_, index) => {
                  const dayNum = index + 1;
                  const isDayDone = activeTrip.checkedDays.includes(dayNum);
                  return (
                    <button
                      key={index}
                      onClick={() => handleDayCheck(dayNum)}
                      className={`h-11 w-11 rounded-2xl flex items-center justify-center text-xs font-black border transition-all cursor-pointer relative ${
                        isDayDone
                          ? 'bg-emerald-500 text-white border-emerald-500 shadow-md shadow-emerald-500/10'
                          : 'bg-white text-[#1A1A2E] border-gray-150 hover:bg-gray-50'
                      }`}
                    >
                      <span>Day {dayNum}</span>
                      {isDayDone && (
                        <CheckCircle className="h-3 w-3 text-white absolute -top-1 -right-1 bg-emerald-600 rounded-full" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* -------------------- ACTIVE LOGGING GRID -------------------- */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
              
              {/* Day details itinerary slots (shown index corresponding to current selected, or simply display all) */}
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-black uppercase text-gray-400 tracking-wider">Day-to-day Active Checklists</h4>
                  <span className="text-xs font-bold text-gray-500">{activeTrip.checkedDays.length} / {activeTrip.totalDays} Days completed</span>
                </div>

                <div className="space-y-6 max-h-[500px] overflow-y-auto pr-2 space-y-5">
                  {activeTrip.itinerary.map((day: any) => {
                    const isCompleted = activeTrip.checkedDays.includes(day.dayIndex);
                    return (
                      <div 
                        key={day.dayIndex} 
                        className={`p-5 rounded-[22px] border transition-all ${
                          isCompleted ? 'bg-emerald-500/5 border-emerald-500/20 opacity-80' : 'bg-white border-gray-150'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <span className="font-display font-black text-sm text-[#1A1A2E]">Day {day.dayIndex} Checklist Tracker</span>
                            <span className="text-[10px] text-gray-400 block font-bold">{day.description}</span>
                          </div>
                          <button
                            onClick={() => handleDayCheck(day.dayIndex)}
                            className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase transition-all ${
                              isCompleted
                                ? 'bg-emerald-500 text-white'
                                : 'bg-gray-150 text-gray-500 hover:bg-gray-250'
                            }`}
                          >
                            {isCompleted ? 'Done ✔' : 'Mark Complete'}
                          </button>
                        </div>

                        <div className="space-y-3.5">
                          {day.slots.map((slot: any, sIdx: number) => (
                            <div key={sIdx} className="flex item-center justify-between text-xs font-bold py-2 border-b border-gray-100 last:border-b-0">
                              <span className="text-slate-450 mr-4 font-normal">{slot.time} • <span className="font-semibold text-gray-800">{slot.title}</span></span>
                              <span className="text-[#1A1A2E] text-right font-black flex-shrink-0">{formatBudget(slot.spend)}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Dynamic Live Spend Logger panel */}
              <div className="space-y-6">
                
                <div className="bg-gray-50 p-5 rounded-3xl border border-gray-100 space-y-4 shadow-inner">
                  <h4 className="text-xs font-black uppercase text-slate-500 tracking-wider">Fast Live Spend Logger</h4>
                  
                  {/* Spend input form handler */}
                  <form onSubmit={(e) => {
                    e.preventDefault();
                    const amount = (e.currentTarget.elements.namedItem('spendAmount') as HTMLInputElement).value;
                    const cat = (e.currentTarget.elements.namedItem('spendCat') as HTMLSelectElement).value;
                    const reason = (e.currentTarget.elements.namedItem('spendReason') as HTMLInputElement).value;
                    handleLogSpend(Number(amount), cat, reason);
                    e.currentTarget.reset();
                  }} className="space-y-3">
                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Spend Amount ({userProfile.currency || 'INR'})</label>
                      <input 
                        name="spendAmount"
                        type="number" 
                        placeholder="e.g. 350"
                        required
                        className="w-full bg-white border border-gray-150 rounded-xl px-3.5 py-2.5 text-xs text-[#1A1A2E] font-bold focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/50"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Category</label>
                      <select 
                        name="spendCat"
                        className="w-full bg-white border border-gray-150 rounded-xl px-3.5 py-2.5 text-xs text-[#1A1A2E] font-bold focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/50"
                      >
                        <option value="Stay">🏠 Accommodation</option>
                        <option value="Food">🍲 Food / Snacks</option>
                        <option value="Transport">🚕 Transit Ticket</option>
                        <option value="Activities">🎯 Entry Guides</option>
                        <option value="Shopping">🛍️ Souvenirs</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Observation/Reason</label>
                      <input 
                        name="spendReason"
                        type="text" 
                        placeholder="e.g. Local kachori platter, train tea"
                        required
                        className="w-full bg-white border border-gray-150 rounded-xl px-3.5 py-2.5 text-xs text-gray-650 font-semibold focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/50"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-[#1A1A2E] text-white font-extrabold text-xs rounded-xl shadow cursor-pointer transition-all active:scale-95 text-center hover:bg-slate-800"
                    >
                      Save Log Spent
                    </button>
                  </form>
                </div>

                {/* List of current Spend Logs list */}
                <div className="space-y-3">
                  <span className="text-[10px] font-black uppercase text-gray-400 tracking-wider block">Live Budget Logs (Newest first)</span>
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {(activeTrip.spendLogs || []).map((log: any) => (
                      <div key={log.id} className="bg-white p-3 rounded-2xl border border-gray-100 flex items-center justify-between text-xs font-semibold shadow-sm animate-in fade-in">
                        <div>
                          <strong className="text-[#1A1A2E]">{log.reason}</strong>
                          <p className="text-[9px] text-gray-400 font-medium">Category: {log.category} • {log.time}</p>
                        </div>
                        <span className="text-amber-600 font-black">-{userProfile.currency === 'INR' ? '₹' : userProfile.currency || '₹'}{log.amount.toLocaleString()}</span>
                      </div>
                    ))}

                    {(!activeTrip.spendLogs || activeTrip.spendLogs.length === 0) && (
                      <p className="text-center text-[10px] text-gray-400 italic py-4">No spends logged yet. Keep logs for dynamic split counters.</p>
                    )}
                  </div>
                </div>

              </div>

            </div>

            {/* END TRIP CONTROL SECTIONS */}
            <div className="pt-6 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6">
              
              <div className="space-y-2 md:max-w-md">
                <span className="text-xs font-black uppercase text-gray-400 tracking-wider block text-left">Conclude your journey</span>
                {/* Simulated review writeups */}
                <span className="text-[11px] text-gray-450 block text-left font-medium">
                  End the trip to write logs, review memories, save metrics inside your local timeline, and boost your streak counters.
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleDeleteActiveTrip}
                  className="flex items-center space-x-1 py-3 px-4.5 text-xs text-rose-600 bg-rose-50 border border-rose-100 font-bold rounded-xl transition-all cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                  <span>Delete Trip Progress</span>
                </button>

                {/* Pop open beautiful Concluding assessment section */}
                <dialog id="conclude_trip_dialog" className="modal bg-black/50 fixed inset-0 z-50 flex items-center justify-center p-4">
                  <div className="bg-white rounded-3xl p-6 max-w-md w-full border border-gray-200 shadow-2xl space-y-5 animate-in zoom-in-95">
                    <div className="text-center">
                      <span className="text-3xl">🏆</span>
                      <h4 className="font-display font-black text-lg text-[#1A1A2E] mt-2">Rate & Log your {activeTrip.name} Journey</h4>
                      <p className="text-xs text-slate-400 mt-1">Select visual rating stars and log a personal travel memory note.</p>
                    </div>

                    <div className="space-y-4">
                      {/* Rating selection row */}
                      <div className="text-center">
                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5Selector">Stars Rating</label>
                        <div className="flex items-center justify-center space-x-2">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setEndTripRating(star)}
                              className="focus:outline-none transition-transform hover:scale-110"
                            >
                              <Star className={`h-8 w-8 ${endTripRating >= star ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`} />
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Memory Writeup */}
                      <div>
                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Personal Memory Note</label>
                        <textarea
                          placeholder="e.g. Met outstanding locals, ate hot dhabas safely, fell in love with local weavers..."
                          value={endTripNote}
                          onChange={(e) => setEndTripNote(e.target.value)}
                          className="w-full bg-gray-50 border border-gray-150 rounded-2xl p-4 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/50 min-h-24"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between space-x-3 pt-3">
                      <button
                        type="button"
                        onClick={() => {
                          const dlg = document.getElementById('conclude_trip_dialog') as HTMLDialogElement;
                          if (dlg) dlg.close();
                        }}
                        className="py-3 px-5 text-gray-500 font-bold text-xs bg-gray-100 rounded-xl hover:bg-gray-200 cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          handleEndTripSaveToHistory();
                          const dlg = document.getElementById('conclude_trip_dialog') as HTMLDialogElement;
                          if (dlg) dlg.close();
                        }}
                        className="flex-1 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-black text-xs rounded-xl shadow hover:scale-101 cursor-pointer text-center"
                      >
                        Log with Memories ✔
                      </button>
                    </div>

                  </div>
                </dialog>

                <button
                  type="button"
                  onClick={() => {
                    const dlg = document.getElementById('conclude_trip_dialog') as HTMLDialogElement;
                    if (dlg) dlg.showModal();
                  }}
                  className="flex items-center space-x-1 py-3 px-6 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-extrabold text-xs rounded-xl shadow cursor-pointer transition-all hover:scale-103 text-center"
                >
                  <CheckCircle className="h-4 w-4" />
                  <span>Conclude & End Trip</span>
                </button>

              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
};
