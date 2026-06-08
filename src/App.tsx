/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeOverview from './components/HomeOverview';
import AssessmentQuiz from './components/AssessmentQuiz';
import SessionPlanner from './components/SessionPlanner';
import BookingCalendar from './components/BookingCalendar';
import BookingDashboard from './components/BookingDashboard';
import { TherapyType, BookingDetails, ScheduledSlot } from './types';
import { CheckCircle2, AlertCircle, X, ShieldAlert } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'quiz' | 'planner' | 'dashboard'>('home');
  const [recommendedTherapies, setRecommendedTherapies] = useState<TherapyType[]>([]);
  
  // Track programmatic scrolling to prevent header active state fights during transition animations
  const isScrollingProgrammatically = useRef(false);
  
  // App scheduling states
  const [plannerStep, setPlannerStep] = useState<'configure' | 'schedule'>('configure');
  const [partialBooking, setPartialBooking] = useState<Partial<BookingDetails> | null>(null);
  
  // Complete enrollments / bookings state
  const [bookings, setBookings] = useState<BookingDetails[]>([]);

  // Feedback notifications
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'alert' } | null>(null);

  // Smooth scroll helper
  const handleScrollTo = (tab: 'home' | 'quiz' | 'planner' | 'dashboard') => {
    setActiveTab(tab);
    isScrollingProgrammatically.current = true;
    const element = document.getElementById(`section-${tab}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setTimeout(() => {
      isScrollingProgrammatically.current = false;
    }, 1000);
  };

  // Auto detect active section based on child boundaries while scrolling
  useEffect(() => {
    const handleScroll = () => {
      if (isScrollingProgrammatically.current) return;
      
      const sections: Array<'home' | 'quiz' | 'planner' | 'dashboard'> = ['home', 'quiz', 'planner', 'dashboard'];
      let currentSection: 'home' | 'quiz' | 'planner' | 'dashboard' = 'home';
      
      for (const sect of sections) {
        const el = document.getElementById(`section-${sect}`);
        if (el) {
          const rect = el.getBoundingClientRect();
          // Offset with 160px to accommodate sticky header perfectly
          if (rect.top <= 160 && rect.bottom > 160) {
            currentSection = sect;
            break;
          }
        }
      }
      
      setActiveTab(currentSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Load bookings from local storage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('elite_rehab_bookings');
      if (stored) {
        setBookings(JSON.parse(stored));
      }
    } catch (e) {
      console.warn("Could not retrieve stored bookings from local storage", e);
    }
  }, []);

  // Save bookings to local storage
  const saveBookings = (updatedBookings: BookingDetails[]) => {
    setBookings(updatedBookings);
    try {
      localStorage.setItem('elite_rehab_bookings', JSON.stringify(updatedBookings));
    } catch (e) {
      console.warn("Could not write stored bookings to local storage", e);
    }
  };

  // Close notifications automatically after seconds
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        setNotification(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const triggerNotification = (message: string, type: 'success' | 'alert' = 'success') => {
    setNotification({ message, type });
  };

  // Callback when milestone recommendation is loaded
  const handleApplyRecommendation = (therapies: TherapyType[]) => {
    setRecommendedTherapies(therapies);
    setPlannerStep('configure');
    triggerNotification(`Observation completed! Pre-loaded ${therapies.length} suggested therapies directly inside your planner.`, 'success');
    setTimeout(() => {
      handleScrollTo('planner');
    }, 100);
  };

  // Callback from first planner screen (Child info and total config)
  const handleProceedToScheduling = (partial: Partial<BookingDetails>) => {
    setPartialBooking(partial);
    setPlannerStep('schedule');
    triggerNotification("Intake details locked successfully. Please align slot times & select specialists!");
    setTimeout(() => {
      handleScrollTo('planner');
    }, 100);
  };

  // Callback from slot scheduler screen (Confirms booking and registers)
  const handleConfirmBooking = (slots: ScheduledSlot[]) => {
    if (!partialBooking) return;

    const newBooking: BookingDetails = {
      id: `bkg-${Math.floor(100000 + Math.random() * 900000)}`,
      childProfile: partialBooking.childProfile as any,
      parentName: partialBooking.parentName || '',
      parentPhone: partialBooking.parentPhone || '',
      parentEmail: partialBooking.parentEmail || '',
      selectedTherapies: partialBooking.selectedTherapies || [],
      packageType: partialBooking.packageType || 'starter',
      sessionsPerWeek: partialBooking.sessionsPerWeek || 3,
      startDate: partialBooking.startDate || '',
      timePreferences: partialBooking.timePreferences || [],
      selectedSlots: slots,
      totalCostOriginal: partialBooking.totalCostOriginal || 0,
      totalCostDiscounted: partialBooking.totalCostDiscounted || 0,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };

    const updated = [newBooking, ...bookings];
    saveBookings(updated);

    // Reset temporary schedule states
    setPartialBooking(null);
    setPlannerStep('configure');
    setRecommendedTherapies([]);

    triggerNotification(`Congratulations! ${newBooking.childProfile.name}'s therapy sessions have been dynamically scheduled.`, 'success');

    setTimeout(() => {
      handleScrollTo('dashboard');
    }, 100);
  };

  // Callback when parent cancels a specific booking
  const handleCancelBooking = (id: string) => {
    const bkg = bookings.find(item => item.id === id);
    const childName = bkg?.childProfile.name || 'Student';
    
    if (confirm(`Are you sure you want to cancel the therapy session coupon registration for ${childName}?`)) {
      const updated = bookings.filter(item => item.id !== id);
      saveBookings(updated);
      triggerNotification(`Enrollment reservation for ${childName} canceled successfully.`, 'alert');
    }
  };

  const hasActiveBooking = bookings.length > 0;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/50" id="app-root-container">
      
      {/* 1. Brand Header */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={handleScrollTo} 
        hasActiveBooking={hasActiveBooking} 
      />

      {/* 2. Floating feedback alert */}
      <AnimatePresence>
        {notification && (
          <div className="fixed top-20 right-4 z-50 max-w-sm w-full font-sans" id="app-alert-popup">
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`p-4 rounded-xl shadow-lg border flex items-start gap-2.5 ${
                notification.type === 'success'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-indigo-50 border-indigo-200 text-indigo-800'
              }`}
            >
              {notification.type === 'success' ? (
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
              ) : (
                <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" />
              )}
              <div className="flex-1 text-xs font-medium">
                {notification.message}
              </div>
              <button 
                id="alert-btn-dismiss"
                onClick={() => setNotification(null)}
                className="text-slate-400 hover:text-slate-600 shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 3. Primary Content Section */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 space-y-24" id="primary-content-viewport">
        
        {/* Section 1: Brand/Home Overview */}
        <section id="section-home" className="scroll-mt-24">
          <HomeOverview 
            onStartQuiz={() => handleScrollTo('quiz')}
            onStartBooking={(therapies) => {
              setRecommendedTherapies(therapies);
              setPlannerStep('configure');
              handleScrollTo('planner');
            }}
          />
        </section>

        {/* Section 2: Milestone Quiz */}
        <section id="section-quiz" className="scroll-mt-28 border-t border-[#E8E6D9] pt-16">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <span className="text-[10px] font-bold font-mono tracking-widest text-[#D4A373] uppercase bg-[#E8E6D9]/50 px-3 py-1 rounded-full border border-[#D4A373]/10">Step A • Interactive Intake Observation</span>
            <h3 className="text-3xl font-serif font-semibold text-[#2C2B26] mt-3">Milestone Development Quiz</h3>
            <p className="text-sm text-[#7A7870] mt-2 max-w-xl mx-auto">Help our clinical team gather early focus benchmarks for speech, fine motor skills, and behavioral milestones.</p>
          </div>
          <AssessmentQuiz onRecommendationApplied={handleApplyRecommendation} />
        </section>

        {/* Section 3: Session Planner (Configure & Schedule) */}
        <section id="section-planner" className="scroll-mt-28 border-t border-[#E8E6D9] pt-16">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <span className="text-[10px] font-bold font-mono tracking-widest text-[#8BA888] uppercase bg-[#E8E6D9]/50 px-3 py-1 rounded-full border border-[#8BA888]/10">Step B • Pricing & Package Configuration</span>
            <h3 className="text-3xl font-serif font-semibold text-[#2C2B26] mt-3">Build Custom Treatment Session</h3>
            <p className="text-sm text-[#7A7870] mt-2 max-w-xl mx-auto">Input child intake metrics, pick rehabilitation combinations, choose credit volume discounts, and assign recurring appointment slots.</p>
          </div>
          {plannerStep === 'configure' ? (
            <SessionPlanner 
              initialSelectedTherapies={recommendedTherapies}
              onProceedToScheduling={handleProceedToScheduling} 
            />
          ) : (
            <BookingCalendar
              partialBooking={partialBooking}
              onBack={() => {
                setPlannerStep('configure');
                handleScrollTo('planner');
              }}
              onConfirmBooking={handleConfirmBooking}
            />
          )}
        </section>

        {/* Section 4: Portal Dashboard */}
        <section id="section-dashboard" className="scroll-mt-28 border-t border-[#E8E6D9] pt-16">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <span className="text-[10px] font-bold font-mono tracking-widest text-[#4A5D48] uppercase bg-[#E8E6D9]/50 px-3 py-1 rounded-full border border-[#4A5D48]/10">Step C • Progression Ledger</span>
            <h3 className="text-3xl font-serif font-semibold text-[#2C2B26] mt-3">Receptive Development Portal</h3>
            <p className="text-sm text-[#7A7870] mt-2 max-w-xl mx-auto">Your child's professional clinical journals, active coupon codes, self-treatment homework, and schedule rescheduling tools.</p>
          </div>
          <BookingDashboard 
            bookings={bookings} 
            onCancelBooking={handleCancelBooking}
            onAddMoreBooking={() => {
              setRecommendedTherapies([]);
              setPlannerStep('configure');
              handleScrollTo('planner');
            }}
          />
        </section>

      </main>

      {/* 4. Brand Footer with credentials */}
      <Footer />
    </div>
  );
}
