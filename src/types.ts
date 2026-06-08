/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type TherapyType = 'speech' | 'occupational' | 'behavioural';

export interface TherapyInfo {
  id: TherapyType;
  name: string;
  price: number; // in INR
  description: string;
  iconName: string;
  colorClass: string;
  badgeColorClass: string;
  typicalConcerns: string[];
  benefits: string[];
  recommendedAge: string;
}

export interface ChildProfile {
  name: string;
  age: number | '';
  primaryConcerns: string[];
  otherNotes: string;
}

export interface BookingDetails {
  id: string;
  childProfile: ChildProfile;
  parentName: string;
  parentPhone: string;
  parentEmail: string;
  selectedTherapies: TherapyType[];
  packageType: 'single' | 'starter' | 'transformation'; // single (full price), starter (10 sessions, 5% off), transformation (24 sessions, 10% off)
  sessionsPerWeek: number;
  startDate: string;
  timePreferences: string[]; // e.g., ['morning', 'evening']
  selectedSlots: ScheduledSlot[];
  totalCostOriginal: number;
  totalCostDiscounted: number;
  status: 'pending_confirmation' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface ScheduledSlot {
  therapyType: TherapyType;
  dayOfWeek: string; // e.g. "Monday", "Wednesday"
  time: string; // e.g. "10:00 AM"
  therapistId: string;
}

export interface Therapist {
  id: string;
  name: string;
  specialty: TherapyType;
  experience: string;
  bio: string;
  rating: number;
  avatarUrl: string;
}

export interface QuizQuestion {
  id: string;
  text: string;
  category: TherapyType;
  symptomSign: string;
}

export interface QuizResult {
  recommendedTherapies: TherapyType[];
  scoreSummary: Record<TherapyType, number>;
}
