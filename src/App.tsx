import { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { AppShell } from './components/AppShell';
import { LoginScreen } from './components/LoginScreen';
import { OnboardingWizard } from './components/OnboardingWizard';
import { View } from './types';

/**
 * WanderWise - India's AI Travel Companion
 * High-performing single page controller.
 */
export default function App() {
  const [view, setView] = useState<View>('landing');
  const [bharatMode, setBharatMode] = useState<boolean>(false);
  const [tempUser, setTempUser] = useState<{ name: string; email: string } | null>(null);

  // Load Bharat Mode flag from localStorage on initial boot
  useEffect(() => {
    try {
      const savedMode = localStorage.getItem('wanderwise_bharat_mode');
      if (savedMode === 'true') {
        setBharatMode(true);
      }
    } catch (e) {
      console.warn("localStorage not accessible in sandbox iframe", e);
    }
  }, []);

  // Update Bharat Mode flag in state & localStorage
  const handleSetBharatMode = (val: boolean) => {
    setBharatMode(val);
    try {
      localStorage.setItem('wanderwise_bharat_mode', String(val));
    } catch (e) {
      console.warn("Could not save to localStorage inside sandbox standard iframe", e);
    }
  };

  const handleStartPlanning = () => {
    try {
      const savedProfile = localStorage.getItem('userProfile');
      if (savedProfile) {
        setView('app');
      } else {
        setView('auth');
      }
    } catch {
      setView('auth');
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleLoginSuccess = (name: string, email: string) => {
    setTempUser({ name, email });
    try {
      const savedProfile = localStorage.getItem('userProfile');
      if (savedProfile) {
        setView('app');
      } else {
        setView('onboarding');
      }
    } catch {
      setView('onboarding');
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleContinueAsGuest = () => {
    setTempUser({ name: 'Yatri', email: 'guest@wanderwise.com' });
    try {
      localStorage.removeItem('userProfile');
    } catch {}
    setView('onboarding');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleOnboardingFinish = (profileData: any) => {
    try {
      localStorage.setItem('userProfile', JSON.stringify(profileData));
      if (profileData.bharatMode) {
        setBharatMode(true);
        localStorage.setItem('wanderwise_bharat_mode', 'true');
      }
    } catch (e) {
      console.warn("Could not save user profile details to localState", e);
    }
    setView('app');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleLogOut = () => {
    try {
      localStorage.removeItem('userProfile');
    } catch {}
    setTempUser(null);
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <main className="w-full h-full min-h-screen">
      {view === 'landing' && (
        <LandingPage 
          onStartPlanning={handleStartPlanning}
          bharatMode={bharatMode}
          setBharatMode={handleSetBharatMode}
        />
      )}
      {view === 'auth' && (
        <LoginScreen
          onLoginSuccess={handleLoginSuccess}
          onContinueAsGuest={handleContinueAsGuest}
          bharatMode={bharatMode}
        />
      )}
      {view === 'onboarding' && (
        <OnboardingWizard
          initialName={tempUser?.name || 'Yatri'}
          onFinish={handleOnboardingFinish}
          bharatMode={bharatMode}
        />
      )}
      {view === 'app' && (
        <AppShell 
          onLogOut={handleLogOut}
          bharatMode={bharatMode}
          setBharatMode={handleSetBharatMode}
        />
      )}
    </main>
  );
}
