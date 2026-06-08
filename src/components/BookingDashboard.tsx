/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookingDetails, ScheduledSlot, TherapyType } from '../types';
import { THERAPISTS, THERAPIES } from '../data';
import { Calendar, Clock, User, PhoneCall, MapPin, CheckCircle, RefreshCw, FileText, Activity, TrendingUp, AlertCircle, Sparkles, MessageSquare, HeartHandshake, X } from 'lucide-react';

interface BookingDashboardProps {
  bookings: BookingDetails[];
  onCancelBooking: (id: string) => void;
  onAddMoreBooking: () => void;
}

export default function BookingDashboard({ bookings, onCancelBooking, onAddMoreBooking }: BookingDashboardProps) {
  const [activeBookingIdx, setActiveBookingIdx] = useState(0);
  const [rescheduleSlotIndex, setRescheduleSlotIndex] = useState<number | null>(null);
  const [rescheduleDay, setRescheduleDay] = useState('Monday');
  const [rescheduleTime, setRescheduleTime] = useState('11:00 AM');
  const [showRescheduleModal, setShowRescheduleModal] = useState(false);
  
  // Custom states for local mock clinical journal additions
  const [clinicalNotes, setClinicalNotes] = useState<Array<{date: string, author: string, domain: string, observation: string}>>([
    { date: '2026-06-05', author: 'Dr. Priya Raman', domain: 'Speech Language', observation: 'Observed sound imitation. Aarav responded well to visual cards. Good articulation of bilabial words.' },
    { date: '2026-06-08', author: 'Mr. Rajesh Kumar', domain: 'Occupational Sensory', observation: 'Participated in sensory tactile path. Fine motor grasping shows progress while holding paintbrushes.' }
  ]);
  const [newNoteText, setNewNoteText] = useState('');
  
  const activeBooking = bookings[activeBookingIdx];

  if (!activeBooking) {
    return (
      <div className="text-center py-16 bg-white rounded-2xl border border-slate-100 p-8 shadow-sm max-w-lg mx-auto" id="dashboard-empty-state">
        <div className="w-16 h-16 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-teal-100">
          <Calendar className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold font-sans text-slate-800">No Active Session Packages</h3>
        <p className="text-xs text-slate-500 mt-2 leading-relaxed">
          Create child enrollment profiles and configure session slots to populate your personalized rehabilitation dashboard tracker.
        </p>
        <button
          id="btn-goto-planner-empty"
          onClick={onAddMoreBooking}
          className="bg-teal-600 hover:bg-teal-700 text-white font-sans text-sm font-semibold px-6 py-2.5 rounded-xl shadow-md transition-all mt-6 cursor-pointer"
        >
          Book Your First Session
        </button>
      </div>
    );
  }

  const handleOpenReschedule = (idx: number, slot: ScheduledSlot) => {
    setRescheduleSlotIndex(idx);
    setRescheduleDay(slot.dayOfWeek);
    setRescheduleTime(slot.time);
    setShowRescheduleModal(true);
  };

  const handleExecuteReschedule = () => {
    if (rescheduleSlotIndex !== null && activeBooking) {
      // Modify slot in-place for active state simulation
      activeBooking.selectedSlots[rescheduleSlotIndex].dayOfWeek = rescheduleDay;
      activeBooking.selectedSlots[rescheduleSlotIndex].time = rescheduleTime;
      
      // Add standard log
      const targetSlot = activeBooking.selectedSlots[rescheduleSlotIndex];
      const categoryLabel = THERAPIES.find(t => t.id === targetSlot.therapyType)?.name || targetSlot.therapyType;
      
      // Append a simulated reschedule confirmation note
      setClinicalNotes(prev => [
        {
          date: new Date().toISOString().split('T')[0],
          author: 'System Coordinator',
          domain: `${categoryLabel} Schedule`,
          observation: `Parent rescheduled therapy recurring slot to: ${rescheduleDay}s at ${rescheduleTime}. Approved automatically.`
        },
        ...prev
      ]);

      setShowRescheduleModal(false);
      setRescheduleSlotIndex(null);
    }
  };

  const handleAddCustomNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;

    setClinicalNotes(prev => [
      {
        date: new Date().toISOString().split('T')[0],
        author: 'Parent Log (Self-Observation)',
        domain: 'Parental Notes',
        observation: newNoteText.trim()
      },
      ...prev
    ]);
    setNewNoteText('');
  };

  const getTherapyIcon = (id: TherapyType) => {
    switch (id) {
      case 'speech': return <MessageSquare className="w-4 h-4 text-indigo-600" />;
      case 'occupational': return <Sparkles className="w-4 h-4 text-emerald-600" />;
      case 'behavioural': return <HeartHandshake className="w-4 h-4 text-sky-600" />;
    }
  };

  const getTherapyLabel = (id: TherapyType) => {
    return THERAPIES.find(t => t.id === id)?.name || id;
  };

  const DAYS_OF_WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const SLOTS = ['09:30 AM', '11:00 AM', '12:30 PM', '02:30 PM', '04:00 PM', '05:30 PM'];

  return (
    <div className="space-y-8" id="dashboard-root">
      
      {/* Top Banner indicating status */}
      <div className="bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 text-white rounded-2xl p-6 border border-slate-800 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6" id="dashboard-header-banner">
        <div>
          <span className="bg-teal-400/20 text-teal-300 text-[10px] font-bold font-mono px-2.5 py-1 rounded-full uppercase tracking-widest border border-teal-500/20">
            Active Registration Dashboard
          </span>
          <h3 className="text-2xl font-bold text-white mt-3 font-sans">
            Welcome Back, Guardian of {activeBooking.childProfile.name}
          </h3>
          <p className="text-xs text-slate-300 mt-1 font-sans">
            Manage your scheduled speech and coordination slots, view reports, or connect with Valasaravakkam center specialists.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 shrink-0">
          <button
            id="dashboard-btn-add-sessions"
            onClick={onAddMoreBooking}
            className="bg-white hover:bg-slate-100 text-slate-900 border border-slate-200 text-xs font-semibold px-4 py-2.5 rounded-xl transition-all cursor-pointer shadow-sm font-sans flex items-center gap-1"
          >
            <span>+</span> BOOK ADDITIONAL PACKAGES
          </button>
          
          <button
            id="dashboard-btn-cancel-enroll"
            onClick={() => onCancelBooking(activeBooking.id)}
            className="bg-transparent hover:bg-red-950/20 text-slate-400 hover:text-red-400 border border-slate-800 text-xs font-semibold px-4 py-2.5 rounded-xl transition-all cursor-pointer font-sans"
          >
            CANCEL FULL ENROLLMENT
          </button>
        </div>
      </div>

      {/* Grid of details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left main columns */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Section: Your Slot Configurations */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm" id="dashboard-slots-grid">
            <h4 className="text-md font-bold text-slate-800 mb-4 font-sans flex items-center gap-1.5">
              <Calendar className="w-5 h-5 text-teal-600 shrink-0" />
              Your Recurrent Therapy Slots Reservation
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeBooking.selectedSlots.map((slot, index) => {
                const doc = THERAPISTS.find(t => t.id === slot.therapistId);
                return (
                  <div key={index} className="bg-slate-50/50 p-4 rounded-xl border border-slate-150 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5 font-bold text-sm text-slate-800 font-sans">
                          {getTherapyIcon(slot.therapyType)}
                          <span>{getTherapyLabel(slot.therapyType)}</span>
                        </div>
                        <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 text-[9px] font-bold font-mono px-2 py-0.5 rounded uppercase">
                          ACTIVE COUPON
                        </span>
                      </div>

                      <div className="space-y-1 text-slate-500 text-xs font-sans">
                        <div className="flex items-center gap-2">
                          <User className="w-3.5 h-3.5 text-slate-400" />
                          <span>Specialist: <strong className="text-slate-700 font-semibold">{doc?.name}</strong></span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          <span>Schedule: <strong className="text-slate-700 font-semibold">{slot.dayOfWeek}s at {slot.time}</strong></span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-150 flex gap-2 justify-end">
                      <button
                        id={`dashboard-btn-resched-slot-${index}`}
                        onClick={() => handleOpenReschedule(index, slot)}
                        className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 transition-all font-mono cursor-pointer flex items-center gap-1"
                      >
                        <RefreshCw className="w-3 h-3" /> RESCHEDULE TIME
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section: Clinical & Parental Progression Ledger */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm space-y-6 animate-fade-in" id="dashboard-progress-ledger">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h4 className="text-md font-bold text-slate-800 font-sans flex items-center gap-1.5">
                  <FileText className="w-5 h-5 text-teal-600 shrink-0" />
                  Clinical journal & Homework logs
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  Therapists submit evaluation summaries directly to this journal following each play session.
                </p>
              </div>

              {/* Progress visual sparkline stats bar */}
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center gap-4">
                <div className="text-center">
                  <div className="text-[9px] font-mono text-slate-400 uppercase">Credit pool</div>
                  <div className="text-sm font-bold font-mono text-indigo-700">
                    2/
                    <span className="text-[11px] font-normal text-slate-400">
                      {activeBooking.packageType === 'single' ? activeBooking.sessionsPerWeek * 4 : activeBooking.packageType === 'starter' ? 10 : 24}
                    </span>
                  </div>
                </div>
                <div className="text-center border-l border-slate-200 pl-4">
                  <div className="text-[9px] font-mono text-slate-400 uppercase font-bold text-emerald-600">Attendance</div>
                  <div className="text-sm font-bold font-mono text-emerald-600">100%</div>
                </div>
              </div>
            </div>

            {/* Simulated bar chart indicator of metric metrics */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3">
              <h5 className="text-xs font-bold text-slate-700 font-sans uppercase flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-500" /> Evaluated Development Milestones Curves
              </h5>
              
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-[11px] text-slate-600 font-sans mb-1">
                    <span>Receptive Communication clarity</span>
                    <span className="font-mono font-bold">55% (+15% gain)</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-teal-500 to-emerald-500 h-full rounded-full" style={{ width: '55%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-slate-600 font-sans mb-1">
                    <span>Sensory Self-Regulation index</span>
                    <span className="font-mono font-bold">45% (+10% gain)</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-teal-500 to-emerald-500 h-full rounded-full" style={{ width: '45%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-slate-600 font-sans mb-1">
                    <span>Interactive social collaboration</span>
                    <span className="font-mono font-bold">38% (First assessment)</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-teal-500 to-emerald-500 h-full rounded-full" style={{ width: '38%' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Notebook Form for parent submit */}
            <form onSubmit={handleAddCustomNote} className="flex gap-2" id="parent-log-subform">
              <input
                id="parent-note-text-input"
                type="text"
                placeholder="Log your child's behavior observations today... (e.g., Aarav spoke two complete words together)"
                value={newNoteText}
                onChange={(e) => setNewNoteText(e.target.value)}
                className="flex-1 bg-slate-50 hover:bg-slate-100/50 text-xs text-slate-800 border border-slate-200 focus:border-teal-500 focus:bg-white focus:outline-none rounded-xl py-2.5 px-4 font-sans transition-all"
              />
              <button
                id="parent-note-submit-btn"
                type="submit"
                className="bg-slate-900 hover:bg-slate-800 text-white font-sans text-xs font-semibold px-4 rounded-xl shrink-0 cursor-pointer"
              >
                Log Homework
              </button>
            </form>

            {/* List of notes */}
            <div className="space-y-4 border-t border-slate-100 pt-5">
              {clinicalNotes.map((note, index) => (
                <div key={index} className="flex gap-3 text-xs leading-relaxed font-sans pb-4 border-b border-slate-50 last:border-0 last:pb-0">
                  <div className="w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0 mt-1.5" />
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <strong className="text-slate-700">{note.author}</strong>
                      <span className="bg-slate-100 text-slate-500 font-mono text-[9px] px-1.5 py-0.5 rounded">
                        {note.date}
                      </span>
                      <span className="bg-teal-500/10 text-teal-700 text-[10px] font-semibold font-sans px-2 rounded-full">
                        {note.domain}
                      </span>
                    </div>
                    <p className="text-slate-600 italic">
                      &ldquo;{note.observation}&rdquo;
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right sidebars */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Active Enrollment Spec Sheet */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm space-y-4" id="dashboard-spec-sheet">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-700 pb-2 border-b border-slate-200 font-mono">
              Therapeutic Enrollment Card
            </h4>

            <div className="space-y-3 font-sans text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Enrolled Child:</span>
                <strong className="text-slate-800">{activeBooking.childProfile.name} ({activeBooking.childProfile.age} Yrs)</strong>
              </div>
              <div className="flex justify-between">
                <span>Lead Guardian:</span>
                <strong className="text-slate-800">{activeBooking.parentName}</strong>
              </div>
              <div className="flex justify-between">
                <span>Assigned Phone:</span>
                <strong className="text-slate-800">{activeBooking.parentPhone}</strong>
              </div>
              <div className="flex justify-between">
                <span>Start Schedule Date:</span>
                <strong className="text-slate-800">{activeBooking.startDate}</strong>
              </div>
              <div className="flex justify-between">
                <span>Package Type Selected:</span>
                <span className="bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded text-[10px] font-semibold font-mono uppercase">
                  {activeBooking.packageType} bundle
                </span>
              </div>
            </div>

            <div className="pt-2">
              <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block mb-1">Total Fee Ledger Status</span>
              <div className="flex justify-between items-center bg-slate-50 border border-slate-100 p-2.5 rounded-xl">
                <span className="text-[10px] font-mono font-bold text-emerald-700">PAID VIA PRE-REG</span>
                <span className="font-mono font-bold text-slate-800">₹{activeBooking.totalCostDiscounted}</span>
              </div>
            </div>
          </div>

          {/* Valasaravakkam Clinic Location metadata */}
          <div className="bg-slate-900 text-white rounded-2xl border border-slate-800 p-6 space-y-5" id="dashboard-clinic-location-card">
            <h4 className="text-sm font-bold uppercase tracking-wider text-teal-400 pb-2 border-b border-slate-800 font-mono">
              Elite Valasaravakkam Center
            </h4>

            <div className="space-y-4 font-sans text-xs">
              <div className="flex gap-2.5">
                <MapPin className="w-5 h-5 text-teal-400 shrink-0" />
                <div>
                  <strong className="text-white block font-medium">Chennai Valasaravakkam Centre</strong>
                  <span className="text-slate-400 text-[11px] mt-0.5 block leading-normal">
                    Elite Rehab Centre, Valasaravakkam, Chennai, Tamil Nadu, India.
                  </span>
                </div>
              </div>

              <div className="flex gap-2.5">
                <PhoneCall className="w-5 h-5 text-teal-400 shrink-0" />
                <div>
                  <strong className="text-white block font-medium">Active Hotline Support</strong>
                  <a href="tel:7305969724" className="text-teal-300 hover:underline font-mono text-[13px] mt-0.5 block">
                    73059 69724
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800">
              <p className="text-[10px] text-slate-500 italic leading-snug">
                Recovery is Possible. Renewal is Powerful. You are Not Alone. 💙
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Simulated Rescheduling modal */}
      <AnimatePresence>
        {showRescheduleModal && rescheduleSlotIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-sm p-4 font-sans" id="reschedule-modal-overlay">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white w-full max-w-md rounded-2xl border border-slate-100 p-6 shadow-xl relative"
            >
              <button 
                id="reschedule-modal-close"
                onClick={() => setShowRescheduleModal(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>

              <h4 className="text-lg font-bold text-slate-800 pr-8">
                Reschedule Recruitment Slot
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                Updating your recurring timing constraints for {getTherapyLabel(activeBooking.selectedSlots[rescheduleSlotIndex].therapyType)}.
              </p>

              <div className="space-y-4 my-5">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Preferred Recurrent Day</label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {DAYS_OF_WEEK.map(day => (
                      <button
                        id={`btn-reschedule-day-${day.toLowerCase()}`}
                        key={day}
                        onClick={() => setRescheduleDay(day)}
                        className={`py-1.5 text-xs rounded border text-center transition-all cursor-pointer ${
                          rescheduleDay === day
                            ? 'bg-slate-900 border-slate-900 text-white font-semibold'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {day.slice(0, 3)}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Preferred Hourly Slot</label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {SLOTS.map(slot => (
                      <button
                        id={`btn-reschedule-time-${slot.replace(/[^a-zA-Z0-9]/g, '')}`}
                        key={slot}
                        onClick={() => setRescheduleTime(slot)}
                        className={`py-2 text-xs rounded border text-center transition-all cursor-pointer ${
                          rescheduleTime === slot
                            ? 'bg-teal-600 border-teal-600 text-white font-semibold'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-2.5">
                <button
                  id="reschedule-btn-cancel"
                  onClick={() => setShowRescheduleModal(false)}
                  className="flex-1 border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold py-2.5 rounded-lg text-xs cursor-pointer"
                >
                  ABORT
                </button>
                <button
                  id="reschedule-btn-confirm"
                  onClick={handleExecuteReschedule}
                  className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2.5 rounded-lg text-xs cursor-pointer shadow-sm"
                >
                  SAVE & LOCK SLOTS
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
