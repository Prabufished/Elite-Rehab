/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TherapyInfo, Therapist, QuizQuestion } from './types';

export const THERAPIES: TherapyInfo[] = [
  {
    id: 'speech',
    name: 'Speech Therapy',
    price: 350,
    description: 'Improving communication for a better tomorrow.',
    iconName: 'MessageSquare',
    colorClass: 'text-natural-forest bg-[var(--color-natural-cream-light)] border-[var(--color-natural-cream)] hover:border-natural-sage',
    badgeColorClass: 'bg-[var(--color-natural-cream)] text-natural-forest border-[var(--color-natural-cream)]',
    typicalConcerns: [
      'Stuttering or articulation challenges',
      'Delayed speech milestones (late talker)',
      'Difficulty expressing ideas or feelings verbally',
      'Difficulty understanding instructions or sentences',
      'Social communication or pragmatic speech struggles'
    ],
    benefits: [
      'Enhanced articulation and speech clarity',
      'Expanded vocabulary and sentence construction',
      'Increased confidence in social speaking scenarios',
      'Better comprehension of language and stories',
      'Improved alternative/augmentative communication usage'
    ],
    recommendedAge: '2 - 14 Years'
  },
  {
    id: 'occupational',
    name: 'Occupational Therapy',
    price: 450,
    description: 'Building skills for independence and confidence.',
    iconName: 'Sparkles',
    colorClass: 'text-natural-dark bg-[var(--color-natural-bg)] border-natural-sage hover:border-natural-forest',
    badgeColorClass: 'bg-natural-sage text-[var(--color-natural-bg)] border-natural-sage',
    typicalConcerns: [
      'Fine motor difficulties (writing, cutting, buttons)',
      'Sensory processing sensitivities (noises, textures, lights)',
      'Gross motor clumsiness, poor balance, or low tone',
      'Difficulty maintaining sitting attention or focus',
      'Struggling with self-care tasks (buttoning, feeding)'
    ],
    benefits: [
      'Improved handwriting comfort and motor dexterity',
      'Effective sensory self-regulation techniques',
      'Enhanced body coordination, postural control, and strength',
      'Improved patience, spatial orientation, and visual skills',
      'Durable independence in self-care and daily habits'
    ],
    recommendedAge: '3 - 16 Years'
  },
  {
    id: 'behavioural',
    name: 'Behavioural Therapy',
    price: 450,
    description: 'Positive behavior today, stronger future ahead.',
    iconName: 'HeartHandshake',
    colorClass: 'text-natural-text bg-white border-[var(--color-natural-cream)] hover:border-natural-tan',
    badgeColorClass: 'bg-natural-tan text-white border-natural-tan',
    typicalConcerns: [
      'Frequent tantrums or aggressive meltdowns',
      'Struggle adapting to environment changes or transitions',
      'Difficulty sharing, waiting turns, or playing collaboratively',
      'Hyperactivity, impulsivity, or disruptive classroom behaviors',
      'Difficulty forming relationships with peers'
    ],
    benefits: [
      'Positive adaptive emotional regulation strategies',
      'Reduced frequency of severe behavioral/verbal meltdowns',
      'Developed positive social play and cooperation skills',
      'Structured response systems that reinforce active focus',
      'Smoother adaptation to school and family routines'
    ],
    recommendedAge: '3 - 15 Years'
  }
];

export const THERAPISTS: Therapist[] = [
  {
    id: 'tp-1',
    name: 'Dr. Priya Raman',
    specialty: 'speech',
    experience: '8+ Years',
    bio: 'Dedicated Speech-Language Pathologist specializing in early intervention, stuttering therapies, and pediatric receptive/expressive language delays.',
    rating: 4.9,
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200'
  },
  {
    id: 'tp-2',
    name: 'Mr. Rajesh Kumar',
    specialty: 'occupational',
    experience: '6+ Years',
    bio: 'Certified pediatric occupational therapist specializing under sensory integration framework, visual motor training, and pediatric physical developmental milestones.',
    rating: 4.8,
    avatarUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200&h=200'
  },
  {
    id: 'tp-3',
    name: 'Dr. Shalini Sen',
    specialty: 'behavioural',
    experience: '9+ Years',
    bio: 'Experienced Child Behavioral consultant specialized in positive behavior support schemes, emotional modulation training, and gentle ABA approaches.',
    rating: 5.0,
    avatarUrl: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=200&h=200'
  },
  {
    id: 'tp-4',
    name: 'Mrs. Deepa Balan',
    specialty: 'occupational',
    experience: '11+ Years',
    bio: 'Senior specialist in sensory modulation systems, therapeutic listening systems, and school-readiness physical integration curricula.',
    rating: 4.9,
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-s1',
    text: 'Struggles to clearly pronounce basic language sounds or construct contextually complete sentences.',
    category: 'speech',
    symptomSign: 'Articulation & Speech Clarity'
  },
  {
    id: 'q-s2',
    text: 'Often fails to comprehend everyday home and school spoken guidelines or multi-step directions.',
    category: 'speech',
    symptomSign: 'Receptive Comprehension'
  },
  {
    id: 'q-s3',
    text: 'Avoids using verbal communication to express primary physical needs, preferring gestures exclusively.',
    category: 'speech',
    symptomSign: 'Expressive Milestones'
  },
  {
    id: 'q-o1',
    text: 'Shows noticeable struggles with hand strength or target coordination (holding pencils, typing, cutting paper).',
    category: 'occupational',
    symptomSign: 'Fine Motor Control'
  },
  {
    id: 'q-o2',
    text: 'Becomes highly distressed or cover ears around sudden or loud everyday sounds, bright lights, or select fabric textures.',
    category: 'occupational',
    symptomSign: 'Sensory Processing'
  },
  {
    id: 'q-o3',
    text: 'Displays postural clumsiness, frequently bumps into wall edges, or encounters difficulty playing running games.',
    category: 'occupational',
    symptomSign: 'Gross Motor Coordination'
  },
  {
    id: 'q-b1',
    text: 'Demonstrates frequent, intense behavioural meltdowns or severe tantrums when facing minor obstacles.',
    category: 'behavioural',
    symptomSign: 'Emotional Modulation'
  },
  {
    id: 'q-b2',
    text: 'Finds it exceptionally challenging to transition to new settings, change everyday sequence, or adapt to new routines.',
    category: 'behavioural',
    symptomSign: 'Willingness to Adapt'
  },
  {
    id: 'q-b3',
    text: 'Exhibits difficulties with social inclusion, structured peer-sharing, or understanding age-appropriate social dynamics.',
    category: 'behavioural',
    symptomSign: 'Interactive Socialization'
  }
];

export const FAQS = [
  {
    question: 'How do I know which therapy is suitable for my child?',
    answer: 'You can use our clinical "Milestone Assessment" tool on this website. Based on gentle developmental observations, it highlights areas of need (such as communication patterns, motor control, or emotional regulation) and recommends suitable therapies.'
  },
  {
    question: 'What are the charges for individual rehabilitation sessions?',
    answer: 'Elite Rehab Centre offers competitive Indian Rupee pricing straight from our poster: Speech Therapy sessions are ₹350, while Occupational and Behavioural Therapy sessions are ₹450 each. We do not charge registration or layout overheads.'
  },
  {
    question: 'How do session bundles and package discounts work?',
    answer: 'To make therapy affordable for continuous progress, we offer Starter Bundles (10 sessions) with a 5% discount, and Transformation Packages (24 sessions) with a full 10% discount on total session costs, applied automatically at checkout!'
  },
  {
    question: 'Where is Elite Rehab Centre situated in Chennai?',
    answer: 'Our state-of-the-art center is operating at Chennai, Valasaravakkam. The clinic is equipped with children-friendly gyms, sensory tools, speech development equipment, and safe interaction therapy rooms.'
  },
  {
    question: 'How do I book a consultation or change schedules?',
    answer: 'You can design your plan directly via this website. Choose the needed therapies, pick preferred days/slots, fill in student details, and click "Submit Consultation". If schedule updates are needed, parent login lets you review/cancel.'
  }
];
