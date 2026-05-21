/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';
import AuthModal from './components/AuthModal';
import { UserAccount } from './types';

export default function App() {
  const [user, setUser] = useState<UserAccount | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [preSelectedPlan, setPreSelectedPlan] = useState<'Free' | 'Basic' | 'Pro'>('Free');

  // Check login state on load
  useEffect(() => {
    const loggedIn = localStorage.getItem('event_planner_logged_in_user');
    if (loggedIn) {
      try {
        setUser(JSON.parse(loggedIn));
      } catch (e) {
        localStorage.removeItem('event_planner_logged_in_user');
      }
    }
  }, []);

  const handleLoginSuccess = (loggedInUser: UserAccount) => {
    // If user clicked a pricing package previously, preserve and assign that plan!
    const savedAccounts = JSON.parse(localStorage.getItem('event_planner_accounts') || '[]');
    const userIndex = savedAccounts.findIndex((acc: any) => acc.email.toLowerCase() === loggedInUser.email.toLowerCase());
    
    let finalUser = { ...loggedInUser };
    if (preSelectedPlan !== 'Free' && userIndex !== -1) {
      savedAccounts[userIndex].plan = preSelectedPlan;
      localStorage.setItem('event_planner_accounts', JSON.stringify(savedAccounts));
      finalUser.plan = preSelectedPlan;
      localStorage.setItem('event_planner_logged_in_user', JSON.stringify(finalUser));
    }

    setUser(finalUser);
    setIsAuthOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('event_planner_logged_in_user');
    setUser(null);
  };

  const handleSelectPricingPlan = (plan: 'Free' | 'Basic' | 'Pro') => {
    setPreSelectedPlan(plan);
  };

  return (
    <div className="relative min-h-screen frosted-glass-bg bg-grid-pattern text-white selection:bg-pink-500 selection:text-white overflow-x-hidden">
      {user ? (
        <Dashboard user={user} onLogout={handleLogout} />
      ) : (
        <LandingPage 
          onOpenAuth={() => setIsAuthOpen(true)} 
          onSelectPlan={handleSelectPricingPlan}
        />
      )}

      {/* Persistent Authentication Popup */}
      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
}
