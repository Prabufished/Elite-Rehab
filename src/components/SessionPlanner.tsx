/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { TherapyType, ChildProfile, BookingDetails } from '../types';
import { THERAPIES } from '../data';
import { MessageSquare, Sparkles, HeartHandshake, DollarSign, Calendar, Clock, Check, ChevronRight, User, AlertCircle } from 'lucide-react';

interface SessionPlannerProps {
  initialSelectedTherapies: TherapyType[];
  onProceedToScheduling: (partialBooking: Partial<BookingDetails>) => void;
}

export default function SessionPlanner({ initialSelectedTherapies, onProceedToScheduling }: SessionPlannerProps) {
  // Therapy selections
  const [selectedTherapies, setSelectedTherapies] = useState<TherapyType[]>([]);
  
  // Frequency settings
  const [sessionsPerWeek, setSessionsPerWeek] = useState<number>(3);
  
  // Package settings
  const [packageType, setPackageType] = useState<'single' | 'starter' | 'transformation'>('starter');

  // Time preferences
  const [timePreferences, setTimePreferences] = useState<string[]>(['morning']);

  // Child profile intake state
  const [profile, setProfile] = useState<ChildProfile>({
    name: '',
    age: '',
    primaryConcerns: [],
    otherNotes: ''
  });

  // Parent Information
  const [parentName, setParentName] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [parentEmail, setParentEmail] = useState('');

  // Form Validation Message
  const [errorMessage, setErrorMessage] = useState('');

  // Sync with recommended therapies from parent assessment
  useEffect(() => {
    if (initialSelectedTherapies && initialSelectedTherapies.length > 0) {
      setSelectedTherapies(initialSelectedTherapies);
    } else {
      setSelectedTherapies(['speech']); // Default selection
    }
  }, [initialSelectedTherapies]);

  const handleTherapyToggle = (id: TherapyType) => {
    if (selectedTherapies.includes(id)) {
      if (selectedTherapies.length > 1) {
        setSelectedTherapies(prev => prev.filter(t => t !== id));
      }
    } else {
      setSelectedTherapies(prev => [...prev, id]);
    }
  };

  const handleConcernToggle = (concern: string) => {
    setProfile(prev => {
      const concerns = prev.primaryConcerns.includes(concern)
        ? prev.primaryConcerns.filter(c => c !== concern)
        : [...prev.primaryConcerns, concern];
      return { ...prev, primaryConcerns: concerns };
    });
  };

  const handleTimePrefToggle = (pref: string) => {
    if (timePreferences.includes(pref)) {
      if (timePreferences.length > 1) {
        setTimePreferences(prev => prev.filter(p => p !== pref));
      }
    } else {
      setTimePreferences(prev => [...prev, pref]);
    }
  };

  // Pricing calculations
  // Average cost of selected therapies
  const getAveragePriceOfSelected = () => {
    if (selectedTherapies.length === 0) return 0;
    const total = selectedTherapies.reduce((sum, current) => {
      const therapy = THERAPIES.find(t => t.id === current);
      return sum + (therapy?.price || 0);
    }, 0);
    return Math.round(total / selectedTherapies.length);
  };

  const averageUnitPrice = getAveragePriceOfSelected();

  // Determine total sessions based on package
  const getTotalSessions = () => {
    switch (packageType) {
      case 'single':
        // Standard payload calculated for a 4-week program structure
        return sessionsPerWeek * 4;
      case 'starter':
        return 10;
      case 'transformation':
        return 24;
    }
  };

  const totalSessions = getTotalSessions();
  const rawSubtotal = averageUnitPrice * totalSessions;

  // Determine discounts
  const getDiscountPercent = () => {
    switch (packageType) {
      case 'single': return 0;
      case 'starter': return 5; // 5% discount
      case 'transformation': return 10; // 10% discount
    }
  };

  const discountPercent = getDiscountPercent();
  const discountAmount = Math.round((rawSubtotal * discountPercent) / 100);
  const finalTotalAmount = rawSubtotal - discountAmount;

  const handleProceed = () => {
    // Validate fields
    if (!profile.name.trim()) {
      setErrorMessage("Please input your child's name to personalize therapeutic exercises");
      return;
    }
    if (profile.age === '' || Number(profile.age) <= 0 || Number(profile.age) > 20) {
      setErrorMessage("Please input a valid age for proper peer group assessment");
      return;
    }
    if (!parentName.trim()) {
      setErrorMessage("Please input primary guardian's name");
      return;
    }
    if (!parentPhone.trim() || parentPhone.length < 8) {
      setErrorMessage("Please input a valid phone address for call scheduling");
      return;
    }
    if (!parentEmail.trim() || !parentEmail.includes('@')) {
      setErrorMessage("Please provide a valid parent email address");
      return;
    }

    setErrorMessage('');

    // Trigger parenting proceed event
    onProceedToScheduling({
      childProfile: {
        ...profile,
        age: Number(profile.age)
      },
      parentName,
      parentPhone,
      parentEmail,
      selectedTherapies,
      packageType,
      sessionsPerWeek,
      timePreferences,
      totalCostOriginal: rawSubtotal,
      totalCostDiscounted: finalTotalAmount,
      startDate: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0] // starts in 2 days
    });
  };

  const getTherapyLabelColor = (id: TherapyType) => {
    switch (id) {
      case 'speech':
        return { text: 'text-[#4A5D48]', bg: 'bg-[#F2F1E8] border-[#E8E6D9]', active: 'border-2 border-[#4A5D48] bg-[#F2F1E8]/50 text-[#2C2B26] shadow-sm' };
      case 'occupational':
        return { text: 'text-[#8BA888]', bg: 'bg-[#F2F1E8] border-[#E8E6D9]', active: 'border-2 border-[#8BA888] bg-[#F2F1E8]/50 text-[#2C2B26] shadow-sm' };
      case 'behavioural':
        return { text: 'text-[#D4A373]', bg: 'bg-[#F2F1E8] border-[#E8E6D9]', active: 'border-2 border-[#D4A373] bg-[#F2F1E8]/50 text-[#2C2B26] shadow-sm' };
    }
  };

  const getTherapyIcon = (id: TherapyType) => {
    switch (id) {
      case 'speech': return <MessageSquare className="w-5 h-5 text-[#4A5D48]" />;
      case 'occupational': return <Sparkles className="w-5 h-5 text-[#8BA888]" />;
      case 'behavioural': return <HeartHandshake className="w-5 h-5 text-[#D4A373]" />;
    }
  };

  const CONCERN_OPTIONS = [
    'Speech delay or articulation',
    'Sensory distress (textures / noise)',
    'Motor control or balancing issues',
    'Frequent tantrums & behavioral meltdowns',
    'Social play & relational skills',
    'Classroom attention & hyperactive spurts'
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="session-planner-container">
      {/* Configuration Column */}
      <div className="lg:col-span-8 space-y-8">
        
        {/* Step 1: Select Therapies */}
        <div className="bg-white rounded-[32px] border border-[#E8E6D9] shadow-sm p-8" id="planner-step-1">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-8 rounded-full bg-[#4A5D48] text-[#F9F8F3] text-xs font-bold flex items-center justify-center font-mono shadow-sm">1</span>
            <h4 className="text-xl font-serif font-semibold text-[#2C2B26]">Select Rehabilitation Therapies</h4>
          </div>
          <p className="text-xs text-[#7A7870] mb-6 font-sans font-medium">
            Choose one or more therapies to combine in your child's personalized curriculum (Prices directly from clinic rates):
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {THERAPIES.map(therapy => {
              const isSelected = selectedTherapies.includes(therapy.id);
              const colors = getTherapyLabelColor(therapy.id);
              
              return (
                <button
                  id={`therapy-select-card-${therapy.id}`}
                  key={therapy.id}
                  onClick={() => handleTherapyToggle(therapy.id)}
                  className={`text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                    isSelected 
                      ? `${colors.active}` 
                      : 'border-[#E8E6D9] hover:border-[#8BA888] bg-white'
                  }`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className={`p-2.5 rounded-xl ${isSelected ? colors.bg : 'bg-[#F2F1E8]'} ${colors.text}`}>
                      {getTherapyIcon(therapy.id)}
                    </div>
                    {isSelected && (
                      <span className="bg-[#4A5D48] text-[#F9F8F3] p-1 rounded-full shadow-sm">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>
                  <h5 className="font-serif font-bold text-[#2C2B26] text-base">{therapy.name}</h5>
                  <p className="text-xs text-[#6B695E] mt-2 line-clamp-2 leading-relaxed">
                    {therapy.description}
                  </p>
                  <div className="mt-4 pt-3 border-t border-[#F2F1E8] flex justify-between items-center bg-transparent">
                    <span className="text-[9px] font-mono tracking-wider text-[#A3A194] font-bold">SESSION PRICE</span>
                    <span className="text-sm font-bold text-[#2C2B26] font-mono">₹{therapy.price}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Choose Clinical Package */}
        <div className="bg-white rounded-[32px] border border-[#E8E6D9] shadow-sm p-8" id="planner-step-2">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-8 rounded-full bg-[#4A5D48] text-[#F9F8F3] text-xs font-bold flex items-center justify-center font-mono shadow-sm">2</span>
            <h4 className="text-xl font-serif font-semibold text-[#2C2B26]">Select Session Credits Package</h4>
          </div>
          <p className="text-xs text-[#7A7870] mb-6 font-sans font-medium">
            Regular consistent sessions ensure optimal pediatric developments. Starter and Transformation bundles offer discounted rates:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {/* Package Option A: Pay as you go */}
            <button
              id="package-select-single"
              onClick={() => setPackageType('single')}
              className={`text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                packageType === 'single'
                  ? 'border-[#4A5D48] bg-[#F2F1E8]/30 ring-1 ring-[#4A5D48]'
                  : 'border-[#E8E6D9] hover:border-[#8BA888] bg-white'
              }`}
            >
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] font-bold text-[#7A7870] font-mono uppercase tracking-wider">Pay-As-You-Go</span>
                {packageType === 'single' && <span className="w-2.5 h-2.5 rounded-full bg-[#4A5D48]" />}
              </div>
              <h5 className="font-serif font-bold text-[#2C2B26] text-sm">Continuous Program</h5>
              <p className="text-xs text-[#6B695E] mt-2">
                Calculated per 4-weeks period based on your active weekly attendance.
              </p>
              <div className="mt-4 text-[10px] font-bold uppercase tracking-wider text-[#4A5D48] bg-[#F2F1E8] px-2.5 py-1 rounded inline-block font-sans">
                Standard Rates
              </div>
            </button>

            {/* Package Option B: Starter Bundle */}
            <button
              id="package-select-starter"
              onClick={() => setPackageType('starter')}
              className={`text-left p-5 rounded-2xl border relative overflow-hidden transition-all cursor-pointer ${
                packageType === 'starter'
                  ? 'border-[#8BA888] bg-[#F2F1E8]/30 ring-1 ring-[#8BA888]'
                  : 'border-[#E8E6D9] hover:border-[#8BA888] bg-white'
              }`}
            >
              <div className="absolute top-0 right-0 bg-[#8BA888] text-[#F9F8F3] text-[9px] font-bold font-mono px-2 py-0.5 rounded-bl uppercase">
                POPULAR
              </div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] font-bold text-[#8BA888] font-mono uppercase tracking-wider">10 sessions</span>
                {packageType === 'starter' && <span className="w-2.5 h-2.5 rounded-full bg-[#8BA888]" />}
              </div>
              <h5 className="font-serif font-bold text-[#2C2B26] text-sm">Starter Bundle</h5>
              <p className="text-xs text-[#6B695E] mt-2">
                Combines 10 session coupons to use. Ideal for target goal settings.
              </p>
              <div className="mt-4 text-[10px] font-bold uppercase tracking-wider text-[#4A5D48] bg-[#F2F1E8] px-2.5 py-1 rounded inline-block font-sans">
                Save 5% Instantly
              </div>
            </button>

            {/* Package Option C: Transformation Bundle */}
            <button
              id="package-select-transformation"
              onClick={() => setPackageType('transformation')}
              className={`text-left p-5 rounded-2xl border relative overflow-hidden transition-all cursor-pointer ${
                packageType === 'transformation'
                  ? 'border-[#D4A373] bg-[#E8E6D9]/30 ring-1 ring-[#D4A373]'
                  : 'border-[#E8E6D9] hover:border-[#8BA888] bg-white'
              }`}
            >
              <div className="absolute top-0 right-0 bg-[#D4A373] text-[#F9F8F3] text-[9px] font-bold font-mono px-2 py-0.5 rounded-bl uppercase">
                COHORT MAX
              </div>
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] font-bold text-[#D4A373] font-mono uppercase tracking-wider">24 sessions</span>
                {packageType === 'transformation' && <span className="w-2.5 h-2.5 rounded-full bg-[#D4A373]" />}
              </div>
              <h5 className="font-serif font-bold text-[#2C2B26] text-sm">Transformation Package</h5>
              <p className="text-xs text-[#6B695E] mt-2">
                24 clinical session credits. Deep developmental support scheme.
              </p>
              <div className="mt-4 text-[10px] font-bold uppercase tracking-wider text-[#4A5D48] bg-[#F2F1E8] px-2.5 py-1 rounded inline-block font-sans">
                Save 10% Instantly
              </div>
            </button>
          </div>

          {/* Slider for Frequency */}
          <div className="pt-6 border-t border-[#F2F1E8]">
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-bold text-[#7A7870] uppercase tracking-wider font-sans">Intended Attendance Frequency:</span>
              <span className="bg-[#F2F1E8] text-[#4A5D48] text-xs font-mono font-bold px-3 py-1 rounded-full">
                {sessionsPerWeek} Sessions per week
              </span>
            </div>
            <input 
              id="sessions-per-week-slider"
              type="range" 
              min="1" 
              max="10" 
              value={sessionsPerWeek} 
              onChange={(e) => setSessionsPerWeek(Number(e.target.value))}
              className="w-full accent-[#4A5D48] h-1.5 bg-[#E8E6D9] rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-[9px] text-[#A3A194] font-mono font-bold uppercase mt-2">
              <span>1 SESSION / WEEK (GENTLE)</span>
              <span>5 SESSIONS / WEEK</span>
              <span>10 SESSIONS / WEEK (INTENSIVE)</span>
            </div>
          </div>
        </div>

        {/* Step 3: Intake Form Details */}
        <div className="bg-white rounded-[32px] border border-[#E8E6D9] shadow-sm p-8 space-y-6" id="planner-step-3">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-[#4A5D48] text-[#F9F8F3] text-xs font-bold flex items-center justify-center font-mono shadow-sm">3</span>
            <h4 className="text-xl font-serif font-semibold text-[#2C2B26]">Child intake & Guardian Details</h4>
          </div>
          <p className="text-xs text-[#7A7870] font-sans font-medium">
            Help our therapists align early developmental metrics from standard screening questions:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#7A7870] font-sans uppercase tracking-wider mb-1.5">Child Name *</label>
              <div className="relative">
                <User className="absolute left-3.5 top-3 w-4 h-4 text-[#7A7870]" />
                <input
                  id="child-name-input"
                  type="text"
                  placeholder="e.g., Kabir Raman"
                  value={profile.name}
                  onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full bg-[#F9F8F3]/20 text-[#2C2B26] placeholder-[#A3A194] border border-[#E8E6D9] hover:border-[#8BA888] focus:border-[#4A5D48] focus:bg-white focus:outline-none rounded-xl py-2.5 pl-10 pr-4 text-sm font-sans transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#7A7870] font-sans uppercase tracking-wider mb-1.5">Child Age (Years) *</label>
              <input
                id="child-age-input"
                type="number"
                placeholder="e.g., 5"
                value={profile.age}
                onChange={(e) => setProfile(prev => ({ ...prev, age: e.target.value === '' ? '' : Number(e.target.value) }))}
                className="w-full bg-[#F9F8F3]/20 text-[#2C2B26] placeholder-[#A3A194] border border-[#E8E6D9] hover:border-[#8BA888] focus:border-[#4A5D48] focus:bg-white focus:outline-none rounded-xl py-2.5 px-4 text-sm font-sans transition-all"
              />
            </div>
          </div>

          {/* Checklist of primary concerns */}
          <div>
            <label className="block text-xs font-bold text-[#7A7870] font-sans uppercase tracking-wider mb-3">Primary Development Concerns (Optional)</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {CONCERN_OPTIONS.map(concern => {
                const isChecked = profile.primaryConcerns.includes(concern);
                return (
                  <button
                    id={`concern-checkbox-${concern.replace(/\s+/g, '-').toLowerCase()}`}
                    key={concern}
                    type="button"
                    onClick={() => handleConcernToggle(concern)}
                    className={`flex items-center text-left gap-3 p-3 rounded-xl border text-xs font-sans transition-all cursor-pointer ${
                      isChecked
                        ? 'bg-[#F2F1E8] border-[#8BA888] text-[#2C2B26] font-medium shadow-sm'
                        : 'bg-white border-[#E8E6D9] text-[#6B695E] hover:bg-[#F9F8F3]/40'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded border flex items-center justify-center ${isChecked ? 'bg-[#4A5D48] border-[#4A5D48] text-white' : 'border-[#E8E6D9]'}`}>
                      {isChecked && <Check className="w-3 h-3" />}
                    </div>
                    {concern}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-[#F2F1E8] pt-6">
            <div>
              <label className="block text-xs font-bold text-[#7A7870] font-sans uppercase tracking-wider mb-1.5">Parent/Guardian Name *</label>
              <input
                id="parent-name-input"
                type="text"
                placeholder="e.g., Suresh Kumar"
                value={parentName}
                onChange={(e) => setParentName(e.target.value)}
                className="w-full bg-[#F9F8F3]/20 text-[#2C2B26] placeholder-[#A3A194] border border-[#E8E6D9] focus:border-[#4A5D48] focus:bg-white focus:outline-none rounded-xl py-2.5 px-4 text-sm font-sans transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#7A7870] font-sans uppercase tracking-wider mb-1.5">Parent Phone *</label>
              <input
                id="parent-phone-input"
                type="tel"
                placeholder="e.g., 73059 69724"
                value={parentPhone}
                onChange={(e) => setParentPhone(e.target.value)}
                className="w-full bg-[#F9F8F3]/20 text-[#2C2B26] placeholder-[#A3A194] border border-[#E8E6D9] focus:border-[#4A5D48] focus:bg-white focus:outline-none rounded-xl py-2.5 px-4 text-sm font-sans transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#7A7870] font-sans uppercase tracking-wider mb-1.5">Parent Email *</label>
              <input
                id="parent-email-input"
                type="email"
                placeholder="e.g., parent@gmail.com"
                value={parentEmail}
                onChange={(e) => setParentEmail(e.target.value)}
                className="w-full bg-[#F9F8F3]/20 text-[#2C2B26] placeholder-[#A3A194] border border-[#E8E6D9] focus:border-[#4A5D48] focus:bg-white focus:outline-none rounded-xl py-2.5 px-4 text-sm font-sans transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#7A7870] font-sans uppercase tracking-wider mb-1.5">Development history / notes (Optional)</label>
            <textarea
              id="clinical-history-input"
              rows={2}
              placeholder="e.g., Has minor speech delay since preschool, currently taking occupational evaluations."
              value={profile.otherNotes}
              onChange={(e) => setProfile(prev => ({ ...prev, otherNotes: e.target.value }))}
              className="w-full bg-[#F9F8F3]/20 text-[#2C2B26] placeholder-[#A3A194] border border-[#E8E6D9] focus:border-[#4A5D48] focus:bg-white focus:outline-none rounded-xl py-2.5 px-4 text-xs font-sans transition-all resize-none"
            />
          </div>
        </div>

        {/* Step 4: Schedule Prefs */}
        <div className="bg-white rounded-[32px] border border-[#E8E6D9] shadow-sm p-8" id="planner-step-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-8 rounded-full bg-[#4A5D48] text-[#F9F8F3] text-xs font-bold flex items-center justify-center font-mono shadow-sm">4</span>
            <h4 className="text-xl font-serif font-semibold text-[#2C2B26]">Schedule Time Preferences</h4>
          </div>
          <p className="text-xs text-[#7A7870] mb-6 font-sans font-medium">
            Indicate optimal time slots when your child is most attentive:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <button
              id="time-pref-morning"
              onClick={() => handleTimePrefToggle('morning')}
              className={`p-4 rounded-xl border text-left font-sans transition-all cursor-pointer ${
                timePreferences.includes('morning')
                  ? 'border-[#4A5D48] bg-[#F2F1E8]/40 ring-1 ring-[#4A5D48] font-semibold'
                  : 'border-[#E8E6D9] hover:border-[#8BA888] bg-white text-[#6B695E]'
              }`}
            >
              <div className="flex justify-between items-center mb-1">
                <span className="text-[9px] font-mono text-[#A3A194] tracking-wider font-bold uppercase">Early Session</span>
                <Clock className="w-4 h-4 text-[#4A5D48]" />
              </div>
              <h5 className="text-sm font-serif font-semibold text-[#2C2B26]">Morning Slot</h5>
              <p className="text-[10px] text-[#7A7870] mt-1 font-mono">9:00 AM - 12:00 PM</p>
            </button>

            <button
              id="time-pref-afternoon"
              onClick={() => handleTimePrefToggle('afternoon')}
              className={`p-4 rounded-xl border text-left font-sans transition-all cursor-pointer ${
                timePreferences.includes('afternoon')
                  ? 'border-[#8BA888] bg-[#F2F1E8]/40 ring-1 ring-[#8BA888] font-semibold'
                  : 'border-[#E8E6D9] hover:border-[#8BA888] bg-white text-[#6B695E]'
              }`}
            >
              <div className="flex justify-between items-center mb-1">
                <span className="text-[9px] font-mono text-[#A3A194] tracking-wider font-bold uppercase">Mid Day</span>
                <Clock className="w-4 h-4 text-[#8BA888]" />
              </div>
              <h5 className="text-sm font-serif font-semibold text-[#2C2B26]">Afternoon</h5>
              <p className="text-[10px] text-[#7A7870] mt-1 font-mono">12:00 PM - 3:00 PM</p>
            </button>

            <button
              id="time-pref-evening"
              onClick={() => handleTimePrefToggle('evening')}
              className={`p-4 rounded-xl border text-left font-sans transition-all cursor-pointer ${
                timePreferences.includes('evening')
                  ? 'border-[#D4A373] bg-[#E8E6D9]/40 ring-1 ring-[#D4A373] font-semibold'
                  : 'border-[#E8E6D9] hover:border-[#8BA888] bg-white text-[#6B695E]'
              }`}
            >
              <div className="flex justify-between items-center mb-1">
                <span className="text-[9px] font-mono text-[#A3A194] tracking-wider font-bold uppercase">End of Day</span>
                <Clock className="w-4 h-4 text-[#D4A373]" />
              </div>
              <h5 className="text-sm font-serif font-semibold text-[#2C2B26]">Evening</h5>
              <p className="text-[10px] text-[#7A7870] mt-1 font-mono">3:00 PM - 7:00 PM</p>
            </button>
          </div>
        </div>
      </div>

      {/* Summary / Price Column */}
      <div className="lg:col-span-4" id="planner-summary-column">
        <div className="sticky top-6 bg-[#2C2B26] text-[#F9F8F3] rounded-[32px] border border-[#3E3D39] p-8 shadow-md">
          <h4 className="text-xs font-bold font-mono tracking-widest uppercase text-[#D4A373] mb-5 pb-3 border-b border-[#3E3D39]">
            Intake Session Details
          </h4>

          {/* Subtotal metrics */}
          <div className="space-y-5">
            <div>
              <div className="text-[10px] font-bold tracking-wider font-mono text-[#A3A194] uppercase mb-2">SELECTED SPECIALISTS:</div>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {selectedTherapies.map(t => {
                  const labelItem = THERAPIES.find(item => item.id === t);
                  return (
                    <span key={t} className="bg-[#3E3D39] border border-[#4A5D48]/20 text-[#8BA888] text-[10px] px-3 py-1 rounded-full font-sans font-semibold uppercase tracking-wider">
                      {labelItem?.name}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 bg-[#3E3D39]/30 p-4 rounded-2xl border border-[#3E3D39]">
              <div>
                <div className="text-[9px] font-bold font-mono text-[#A3A194] tracking-wider uppercase">WEEK ATTENDANCE:</div>
                <div className="text-sm font-bold font-sans text-[#8BA888] mt-1">{sessionsPerWeek} p/week</div>
              </div>
              <div>
                <div className="text-[9px] font-bold font-mono text-[#A3A194] tracking-wider uppercase">CREDIT VOLUME:</div>
                <div className="text-sm font-bold font-sans text-[#8BA888] mt-1">{totalSessions} Sessions</div>
              </div>
            </div>

            <div className="space-y-3.5 text-xs pt-3">
              <div className="flex justify-between items-center text-[#A3A194] font-medium">
                <span>Average Price p/Session</span>
                <span className="font-mono font-bold text-[#F9F8F3]">₹{averageUnitPrice}</span>
              </div>
              <div className="flex justify-between items-center text-[#A3A194] font-medium">
                <span>Total Raw Subtotal</span>
                <span className="font-mono font-bold text-[#F9F8F3]">₹{rawSubtotal}</span>
              </div>
              {discountAmount > 0 ? (
                <div className="flex justify-between items-center text-[#8BA888] font-medium">
                  <span className="font-sans font-bold bg-[#4A5D48]/20 border border-[#4A5D48]/30 px-2.5 py-1 rounded-sm text-[9px] uppercase tracking-wider">
                    {discountPercent}% Bundle Saving Applied
                  </span>
                  <span className="font-mono font-bold">- ₹{discountAmount}</span>
                </div>
              ) : (
                <div className="flex justify-between items-center text-[#A3A194] font-medium">
                  <span>Package Discount</span>
                  <span className="font-mono">₹0</span>
                </div>
              )}
            </div>

            {/* Total Cost Display box */}
            <div className="bg-[#3E3D39]/10 border-t border-[#3E3D39] pt-5 pb-3">
              <div className="text-[10px] font-bold tracking-wider font-mono text-[#A3A194]">NET CONSOLATION AMOUNT:</div>
              <div className="font-mono text-3xl font-extrabold text-[#F9F8F3] mt-2 flex items-baseline gap-1.5">
                ₹{finalTotalAmount}
                <span className="text-[10px] text-[#A3A194] font-sans font-normal uppercase tracking-widest">
                  / net
                </span>
              </div>
              <p className="text-[10px] text-[#A3A194] font-sans mt-3 italic leading-relaxed">
                * Zero registration overheads. Rescheduling is available 2 hours prior to scheduled slots.
              </p>
            </div>

            {/* Error notifications */}
            {errorMessage && (
              <div className="bg-[#D4A373]/15 border border-[#D4A373]/30 rounded-xl p-4 flex items-start gap-2.5 text-[#F9F8F3] text-xs font-sans">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#D4A373]" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Proceed Action Button */}
            <button
              id="planner-btn-submit"
              onClick={handleProceed}
              className="w-full bg-[#4A5D48] hover:bg-[#3d4f3b] text-[#F9F8F3] font-sans font-bold py-4 px-4 rounded-2xl shadow-sm transition-all flex items-center justify-center gap-2 mt-6 cursor-pointer uppercase text-xs tracking-wider"
            >
              PROCEED TO SCHEDULING <ChevronRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
