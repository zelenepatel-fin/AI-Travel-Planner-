import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Compass, Mail, Lock, User, Eye, EyeOff, AlertCircle } from 'lucide-react';

interface LoginScreenProps {
  onLoginSuccess: (name: string, email: string) => void;
  onContinueAsGuest: () => void;
  bharatMode: boolean;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  onLoginSuccess,
  onContinueAsGuest,
  bharatMode,
}) => {
  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>('signin');
  
  // Sign Up State
  const [fullName, setFullName] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // Sign In State
  const [signInEmail, setSignInEmail] = useState('');
  const [signInPassword, setSignInPassword] = useState('');
  
  // Misc State
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Helper: Retrieve users list from LocalStorage
  const getUsers = (): any[] => {
    try {
      const usersStr = localStorage.getItem('wanderwise_users');
      return usersStr ? JSON.parse(usersStr) : [];
    } catch {
      return [];
    }
  };

  // Helper: Save user profile to LocalStorage
  const saveUser = (user: { name: string; email: string; pass: string }) => {
    try {
      const users = getUsers();
      users.push(user);
      localStorage.setItem('wanderwise_users', JSON.stringify(users));
    } catch (e) {
      console.error('Could not save user to space', e);
    }
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!fullName.trim() || !signUpEmail.trim() || !signUpPassword || !confirmPassword) {
      setErrorMsg(bharatMode ? 'कृपया सभी फ़ील्ड भरें।' : 'Please fill out all fields.');
      return;
    }

    if (signUpPassword.length < 6) {
      setErrorMsg(bharatMode ? 'पासवर्ड कम से कम ६ अक्षरों का होना चाहिए।' : 'Password must be at least 6 characters long.');
      return;
    }

    if (signUpPassword !== confirmPassword) {
      setErrorMsg(bharatMode ? 'पासवर्ड मेल नहीं खाते हैं!' : 'Passwords do not match!');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(signUpEmail)) {
      setErrorMsg(bharatMode ? 'कृपया एक वैध ईमेल दर्ज करें।' : 'Please enter a valid email address.');
      return;
    }

    const users = getUsers();
    const userExists = users.some((u) => u.email.toLowerCase() === signUpEmail.toLowerCase());
    if (userExists) {
      setErrorMsg(bharatMode ? 'यह ईमेल पहले से पंजीकृत है।' : 'This email is already registered.');
      return;
    }

    // Save and log in
    const newUser = {
      name: fullName.trim(),
      email: signUpEmail.trim().toLowerCase(),
      pass: signUpPassword,
    };
    saveUser(newUser);

    setSuccessMsg(bharatMode ? 'पंजीकरण सफल! लॉग इन हो रहा है...' : 'Registration successful! Logging in...');
    setTimeout(() => {
      onLoginSuccess(newUser.name, newUser.email);
    }, 1000);
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!signInEmail.trim() || !signInPassword) {
      setErrorMsg(bharatMode ? 'कृपया ईमेल और पासवर्ड दोनों दर्ज करें।' : 'Please enter both email and password.');
      return;
    }

    const users = getUsers();
    const foundUser = users.find(
      (u) =>
        u.email.toLowerCase() === signInEmail.trim().toLowerCase() &&
        u.pass === signInPassword
    );

    if (!foundUser) {
      // Friendly toast or highlight mismatch
      setErrorMsg(
        bharatMode
          ? 'अरे! ईमेल या पासवर्ड सही नहीं है। कृपया पुनः प्रयास करें।'
          : 'Oops! Email or password does not match. Please try again.'
      );
      return;
    }

    setSuccessMsg(bharatMode ? 'लॉग इन सफल!' : 'Logged in successfully!');
    setTimeout(() => {
      onLoginSuccess(foundUser.name, foundUser.email);
    }, 1000);
  };

  return (
    <div className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-[#1A1A2E] via-[#115E59] to-[#FF9933]/40 py-12 px-4 sm:px-6 lg:px-8">
      {/* Dynamic Background Mesh Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(20,184,166,0.1)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 z-10"
      >
        <div className="px-8 pt-8 pb-6 text-center">
          {/* Logo WanderWise with multi-gradient representation */}
          <div className="inline-flex h-12 w-12 rounded-2xl bg-gradient-to-br from-[#14B8A6] to-[#FF9933] items-center justify-center shadow-md mb-3">
            <Compass className="h-7 w-7 text-white animate-spin" style={{ animationDuration: '40s' }} />
          </div>
          <h2 className="text-3xl font-display font-black text-[#1A1A2E] tracking-tight">
            WanderWise
          </h2>
          <p className="text-sm font-semibold text-[#14B8A6] mt-1 font-display tracking-wide">
            {bharatMode ? "🇮🇳 इंडिया का AI ट्रैवल कंपैनियन" : "🚀 India ka AI Travel Companion"}
          </p>
        </div>

        {/* Tab Selectors */}
        <div className="flex border-b border-gray-100 px-8">
          <button
            onClick={() => {
              setActiveTab('signin');
              setErrorMsg(null);
            }}
            className={`flex-1 pb-3 text-sm font-bold border-b-2 transition-all ${
              activeTab === 'signin'
                ? 'border-[#14B8A6] text-[#1A1A2E]'
                : 'border-transparent text-gray-400 hover:text-gray-600'
            }`}
          >
            {bharatMode ? 'लॉग इन (Sign In)' : 'Sign In'}
          </button>
          <button
            onClick={() => {
              setActiveTab('signup');
              setErrorMsg(null);
            }}
            className={`flex-1 pb-3 text-sm font-bold border-b-2 transition-all ${
              activeTab === 'signup'
                ? 'border-[#14B8A6] text-[#1A1A2E]'
                : 'border-transparent text-gray-400 hover:text-gray-600'
            }`}
          >
            {bharatMode ? 'रजिस्टर (Sign Up)' : 'Sign Up'}
          </button>
        </div>

        <div className="p-8">
          {/* Status Message Banners */}
          {errorMsg && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="mb-5 p-3.5 bg-rose-50 border border-rose-100 rounded-xl flex items-start space-x-2 text-rose-700 text-xs font-semibold"
            >
              <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
              <span>{errorMsg}</span>
            </motion.div>
          )}

          {successMsg && (
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              className="mb-5 p-3.5 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-700 text-xs font-semibold text-center"
            >
              {successMsg}
            </motion.div>
          )}

          {activeTab === 'signin' ? (
            /* Sign In form */
            <form onSubmit={handleSignIn} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  {bharatMode ? 'ईमेल एड्रेस' : 'Email Address'}
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 h-4 w-4 text-gray-400 pointer-events-none" />
                  <input
                    type="email"
                    value={signInEmail}
                    onChange={(e) => setSignInEmail(e.target.value)}
                    placeholder="name@example.com"
                    required
                    className="w-full bg-gray-50 border border-gray-150 rounded-2xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  {bharatMode ? 'पासवर्ड' : 'Password'}
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3.5 h-4 w-4 text-gray-400 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={signInPassword}
                    onChange={(e) => setSignInPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full bg-gray-50 border border-gray-150 rounded-2xl pl-10 pr-10 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/50"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 focus:outline-none"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-4 bg-[#1A1A2E] hover:bg-[#115E59] text-white rounded-2xl font-bold transition-all shadow-md mt-6 active:scale-98 cursor-pointer text-sm"
              >
                {bharatMode ? 'साइन इन करें' : 'Sign In'}
              </button>
            </form>
          ) : (
            /* Sign Up form */
            <form onSubmit={handleSignUp} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  {bharatMode ? 'आपका पूरा नाम' : 'Full Name'}
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-3.5 h-4 w-4 text-gray-400 pointer-events-none" />
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Rajesh Kumar"
                    required
                    className="w-full bg-gray-50 border border-gray-150 rounded-2xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  {bharatMode ? 'ईमेल एड्रेस' : 'Email Address'}
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 h-4 w-4 text-gray-400 pointer-events-none" />
                  <input
                    type="email"
                    value={signUpEmail}
                    onChange={(e) => setSignUpEmail(e.target.value)}
                    placeholder="rajesh@india.com"
                    required
                    className="w-full bg-gray-50 border border-gray-150 rounded-2xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  {bharatMode ? 'पासवर्ड' : 'Password'}
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3.5 h-4 w-4 text-gray-400 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={signUpPassword}
                    onChange={(e) => setSignUpPassword(e.target.value)}
                    placeholder="Min 6 characters"
                    required
                    className="w-full bg-gray-50 border border-gray-150 rounded-2xl pl-10 pr-10 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/50"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 focus:outline-none"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  {bharatMode ? 'पासवर्ड की पुष्टि करें' : 'Confirm Password'}
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3.5 h-4 w-4 text-gray-400 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full bg-gray-50 border border-gray-150 rounded-2xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#14B8A6]/50"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-4 bg-[#14B8A6] hover:bg-[#0D9488] text-white rounded-2xl font-bold transition-all shadow-md mt-6 active:scale-98 cursor-pointer text-sm"
              >
                {bharatMode ? 'अकाउंट बनाएं' : 'Create Account'}
              </button>
            </form>
          )}

          {/* Divider "or" */}
          <div className="relative my-6 text-center">
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-t border-gray-100"></div>
            <span className="relative bg-white px-3 text-xs text-gray-400 uppercase tracking-wider font-bold">
              {bharatMode ? 'या फिर' : 'or'}
            </span>
          </div>

          {/* Continue as Guest */}
          <button
            onClick={onContinueAsGuest}
            className="w-full py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-2xl font-bold transition-all active:scale-98 cursor-pointer text-sm flex items-center justify-center space-x-2"
          >
            <span>✨ {bharatMode ? 'गेस्ट बनकर आगे बढ़ें' : 'Continue as Guest'}</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};
