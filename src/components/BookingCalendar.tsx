/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { BookingDetails, TherapyType, ScheduledSlot, Therapist } from '../types';
import { THERAPISTS, THERAPIES } from '../data';
import { Calendar, Clock, User, ChevronLeft, Plus, Check, Star, CheckCircle, AlertTriangle, Play } from 'lucide-react';

interface BookingCalendarProps {
  partialBooking: Partial<BookingDetails> | null;
  onBack: () => void;
  onConfirmBooking: (slots: ScheduledSlot[]) => void;
}

export default function BookingCalendar({ partialBooking, onBack, onConfirmBooking }: BookingCalendarProps) {
  // If no partial booking exists, we shouldn't show this
  const selectedTherapies = partialBooking?.selectedTherapies || [];
  
  // Weekly Days & slots
  const DAYS_OF_WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const SLOTS = ['09:30 AM', '11:00 AM', '12:30 PM', '02:30 PM', '04:00 PM', '05:30 PM'];

  // Current selections for each therapy type
  const [selections, setSelections] = useState<Record<TherapyType, {
    therapistId: string;
    day: string;
    timeSlot: string;
  }>>(() => {
    // Initialize default states for selected therapies
    const initial: any = {};
    selectedTherapies.forEach(therapy => {
      const preferredTherapist = THERAPISTS.find(t => t.specialty === therapy);
      initial[therapy] = {
        therapistId: preferredTherapist?.id || '',
        day: 'Monday',
        timeSlot: '11:00 AM'
      };
    });
    return initial;
  });

  // Compiled slots array
  const [scheduledSlots, setScheduledSlots] = useState<ScheduledSlot[]>([]);

  // Automatically pre-populate default scheduled slots once for each selected therapy
  useEffect(() => {
    const defaults: ScheduledSlot[] = selectedTherapies.map(therapy => {
      const selection = selections[therapy];
      return {
        therapyType: therapy,
        dayOfWeek: selection?.day || 'Monday',
        time: selection?.timeSlot || '11:00 AM',
        therapistId: selection?.therapistId || ''
      };
    });
    setScheduledSlots(defaults);
  }, []);

  const updateTherapySelection = (therapy: TherapyType, field: 'therapistId' | 'day' | 'timeSlot', value: string) => {
    setSelections(prev => {
      const updatedSelection = {
        ...prev[therapy],
        [field]: value
      };

      // update scheduledSlots array as well
      setScheduledSlots(curr => {
        const filtered = curr.filter(s => s.therapyType !== therapy);
        return [
          ...filtered,
          {
            therapyType: therapy,
            dayOfWeek: field === 'day' ? value : (updatedSelection.day || 'Monday'),
            time: field === 'timeSlot' ? value : (updatedSelection.timeSlot || '11:00 AM'),
            therapistId: field === 'therapistId' ? value : (updatedSelection.therapistId || '')
          }
        ];
      });

      return {
        ...prev,
        [therapy]: updatedSelection
      };
    });
  };

  const getTherapistsForSpecialty = (specialty: TherapyType): Therapist[] => {
    return THERAPISTS.filter(t => t.specialty === specialty);
  };

  const getTherapyName = (id: TherapyType): string => {
    return THERAPIES.find(t => t.id === id)?.name || id;
  };

  const handleSubmit = () => {
    onConfirmBooking(scheduledSlots);
  };

  return (
    <div className="space-y-8" id="booking-calendar-root">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
        <div>
          <button
            id="calendar-btn-back"
            onClick={onBack}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-all cursor-pointer mb-2"
          >
            <ChevronLeft className="w-4 h-4" /> CHANGE INTAKE DETAILS
          </button>
          <h3 className="text-xl font-bold font-sans text-slate-800">Assign Specialists & Schedules</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Plan preferred days and select expert therapists for {partialBooking?.childProfile?.name}&rsquo;s programs.
          </p>
        </div>
        <div className="bg-slate-50 border border-slate-100 px-4 py-2.5 rounded-xl text-right">
          <div className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Total Consultation Estimate</div>
          <div className="text-md font-bold font-mono text-teal-800">
            ₹{partialBooking?.totalCostDiscounted} <span className="text-xs text-slate-400 font-normal">INR</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Configurations column */}
        <div className="xl:col-span-8 space-y-6">
          {selectedTherapies.map(therapy => {
            const currentSelection = selections[therapy] || { therapistId: '', day: 'Monday', timeSlot: '11:00 AM' };
            const therapyTherapists = getTherapistsForSpecialty(therapy);
            const therapyDetails = THERAPIES.find(t => t.id === therapy);

            return (
              <div 
                key={therapy} 
                className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm space-y-6"
                id={`calendar-config-row-${therapy}`}
              >
                {/* Therapy Row Title */}
                <div className="pb-4 border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-teal-500" />
                    <h4 className="text-md font-bold text-slate-800 font-sans uppercase tracking-wider">{getTherapyName(therapy)}</h4>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full border border-slate-200 uppercase">
                    ₹{therapyDetails?.price}/session
                  </span>
                </div>

                {/* Therapist picker cards */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 font-sans uppercase mb-3">
                    Choose Specialist Therapist *
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {therapyTherapists.map(therapist => {
                      const isSelected = currentSelection.therapistId === therapist.id;
                      return (
                        <button
                          id={`therapist-card-${therapist.id}`}
                          key={therapist.id}
                          onClick={() => updateTherapySelection(therapy, 'therapistId', therapist.id)}
                          className={`text-left p-4 rounded-xl border transition-all flex gap-3 relative cursor-pointer ${
                            isSelected
                              ? 'border-teal-500 ring-2 ring-teal-500/10 bg-teal-50/15'
                              : 'border-slate-150 hover:border-slate-200 bg-white'
                          }`}
                        >
                          <img 
                            referrerPolicy="no-referrer"
                            src={therapist.avatarUrl} 
                            alt={therapist.name} 
                            className="w-12 h-12 rounded-full object-cover shrink-0 border border-slate-150"
                          />
                          <div className="space-y-0.5 flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <h5 className="font-bold text-slate-800 text-sm truncate font-sans">{therapist.name}</h5>
                              <div className="flex items-center gap-0.5 text-amber-500 text-xs font-semibold">
                                <Star className="w-3 h-3 fill-amber-500" />
                                <span>{therapist.rating}</span>
                              </div>
                            </div>
                            <div className="text-[10px] font-semibold text-teal-600 font-mono">
                              EXPERIENCE: {therapist.experience}
                            </div>
                            <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed h-7">
                              {therapist.bio}
                            </p>
                          </div>
                          {isSelected && (
                            <span className="absolute top-2 right-2 bg-teal-600 text-white p-0.5 rounded-full ring-2 ring-teal-100">
                              <Check className="w-3 h-3" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Day selector */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 font-sans uppercase mb-2">
                    Attending Day Preference *
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {DAYS_OF_WEEK.map(day => {
                      const isSelected = currentSelection.day === day;
                      return (
                        <button
                          id={`btn-day-${therapy}-${day.toLowerCase()}`}
                          key={day}
                          onClick={() => updateTherapySelection(therapy, 'day', day)}
                          className={`px-3 py-1.5 rounded-lg border text-xs font-sans font-medium transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                              : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:border-slate-300'
                          }`}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Hour picker */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 font-sans uppercase mb-2">
                    Preferred Time Slot *
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {SLOTS.map(slot => {
                      const isSelected = currentSelection.timeSlot === slot;
                      return (
                        <button
                          id={`btn-slot-${therapy}-${slot.replace(/[^a-zA-Z0-9]/g, '')}`}
                          key={slot}
                          onClick={() => updateTherapySelection(therapy, 'timeSlot', slot)}
                          className={`py-2 rounded-lg border text-center font-mono text-xs transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-gradient-to-r from-teal-600 to-emerald-600 border-teal-600 text-white'
                              : 'border-slate-150 text-slate-600 hover:bg-slate-50 hover:border-slate-200'
                          }`}
                        >
                          <Clock className="w-3.5 h-3.5 inline mr-1" />
                          {slot.split(' ')[0]}
                          <span className="text-[8px] opacity-70 ml-0.5">{slot.split(' ')[1]}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Schedule Summary sidebar */}
        <div className="xl:col-span-4" id="calendar-summary-sidebar">
          <div className="bg-slate-50 rounded-2xl border border-slate-100 p-6 space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-600 pb-2 border-b border-slate-200 font-mono">
              Consolidated Agenda
            </h4>

            {/* List of configured cards */}
            <div className="space-y-3">
              {scheduledSlots.map(slot => {
                const doc = THERAPISTS.find(t => t.id === slot.therapistId);
                const therapyName = getTherapyName(slot.therapyType);

                return (
                  <div key={slot.therapyType} className="bg-white p-3.5 rounded-xl border border-slate-150 space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold font-sans">
                      <span className="text-slate-800">{therapyName}</span>
                      <span className="text-teal-600 font-mono text-[10px] uppercase">READY</span>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center text-[11px] text-slate-500 font-sans gap-1.5">
                        <User className="w-3.5 h-3.5 text-slate-400" />
                        <span>With: <strong className="text-slate-700 font-medium">{doc?.name}</strong></span>
                      </div>
                      <div className="flex items-center text-[11px] text-slate-500 font-sans gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        <span>Schedule: <strong className="text-slate-700 font-medium">{slot.dayOfWeek}s</strong></span>
                      </div>
                      <div className="flex items-center text-[11px] text-slate-500 font-mono gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span>Timings: <strong className="text-slate-700 font-medium">{slot.time}</strong></span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-3 bg-teal-50/50 border border-teal-100 rounded-lg text-[10px] leading-relaxed text-teal-800 font-sans">
              <span className="font-bold">Valasaravakkam Center Info:</span> The slots selected represent recurrent weekly bookings reserved for your student. Therapy begins following physical evaluation during consultation.
            </div>

            {/* Confirm booking action */}
            <button
              id="calendar-btn-confirm"
              onClick={handleSubmit}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold py-3 px-4 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer font-sans"
            >
              <CheckCircle className="w-4 h-4" /> CONFIRM BOOKINGS & SLOT COUPONS
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
