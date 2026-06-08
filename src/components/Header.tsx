/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HeartPulse, CheckSquare, Sparkles, LayoutDashboard } from 'lucide-react';

interface HeaderProps {
  activeTab: 'home' | 'quiz' | 'planner' | 'dashboard';
  setActiveTab: (tab: 'home' | 'quiz' | 'planner' | 'dashboard') => void;
  hasActiveBooking: boolean;
}

export default function Header({ activeTab, setActiveTab, hasActiveBooking }: HeaderProps) {
  return (
    <header className="bg-white border-b border-[#E8E6D9] sticky top-0 z-40 font-sans" id="app-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Logo and brand matching image typography */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#8BA888] flex items-center justify-center text-[#F9F8F3] shadow-sm">
            <HeartPulse className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif font-semibold text-xl tracking-tight text-[#4A5D48]">Elite Rehab Centre</span>
              <span className="bg-[#E8E6D9] text-[#747264] text-[9px] font-bold tracking-widest px-2 py-0.5 rounded-full border border-[#D4A373]/20">CHENNAI</span>
            </div>
            <div className="text-[10px] font-sans tracking-widest text-[#7A7870] font-medium uppercase shrink-0">
              Recovery • Restore • Renew
            </div>
          </div>
        </div>

        {/* Dynamic Desktop Navigation */}
        <nav className="flex items-center bg-[#F2F1E8] border border-[#E8E6D9] rounded-full p-1 text-[#3E3D39] text-xs font-semibold gap-1">
          <button
            id="nav-tab-home"
            onClick={() => setActiveTab('home')}
            className={`px-4 py-2 rounded-full transition-all cursor-pointer ${
              activeTab === 'home'
                ? 'bg-[#4A5D48] text-[#F9F8F3] shadow-sm'
                : 'hover:bg-[#E8E6D9] text-[#7A7870]'
            }`}
          >
            Overview
          </button>
          
          <button
            id="nav-tab-quiz"
            onClick={() => setActiveTab('quiz')}
            className={`px-4 py-2 rounded-full transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'quiz'
                ? 'bg-[#4A5D48] text-[#F9F8F3] shadow-sm'
                : 'hover:bg-[#E8E6D9] text-[#7A7870]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" /> Milestone Quiz
          </button>

          <button
            id="nav-tab-planner"
            onClick={() => setActiveTab('planner')}
            className={`px-4 py-2 rounded-full transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'planner'
                ? 'bg-[#4A5D48] text-[#F9F8F3] shadow-sm'
                : 'hover:bg-[#E8E6D9] text-[#7A7870]'
            }`}
          >
            <CheckSquare className="w-3.5 h-3.5" /> Build Session
          </button>

          <button
            id="nav-tab-dashboard"
            onClick={() => setActiveTab('dashboard')}
            className={`px-4 py-2 rounded-full transition-all cursor-pointer relative flex items-center gap-1.5 ${
              activeTab === 'dashboard'
                ? 'bg-[#4A5D48] text-[#F9F8F3] shadow-sm'
                : 'hover:bg-[#E8E6D9] text-[#7A7870]'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" /> My Portal
            {hasActiveBooking && (
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-[#D4A373] rounded-full border-2 border-white animate-pulse" />
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
