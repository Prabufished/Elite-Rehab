/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { THERAPIES, FAQS } from '../data';
import { TherapyType } from '../types';
import { MessageSquare, Sparkles, HeartHandshake, ArrowRight, CheckCircle2, Award, Users, ShieldCheck, Heart, ChevronDown, ChevronUp } from 'lucide-react';

interface HomeOverviewProps {
  onStartQuiz: () => void;
  onStartBooking: (recommended: TherapyType[]) => void;
}

export default function HomeOverview({ onStartQuiz, onStartBooking }: HomeOverviewProps) {
  const [expandedTherapy, setExpandedTherapy] = useState<TherapyType | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  const getTherapyIcon = (id: TherapyType) => {
    switch (id) {
      case 'speech': return <MessageSquare className="w-6 h-6 shrink-0" />;
      case 'occupational': return <Sparkles className="w-6 h-6 shrink-0" />;
      case 'behavioural': return <HeartHandshake className="w-6 h-6 shrink-0" />;
    }
  };

  const getTherapyThemeClasses = (id: TherapyType) => {
    switch (id) {
      case 'speech':
        return {
          banner: 'from-[#4A5D48] to-[#4A5D48]',
          badge: 'bg-[#E8E6D9] text-[#4A5D48]',
          border: 'border-[#E8E6D9]',
          hoverBg: 'hover:bg-[#F2F1E8]'
        };
      case 'occupational':
        return {
          banner: 'from-[#8BA888] to-[#8BA888]',
          badge: 'bg-[#8BA888] text-white',
          border: 'border-[#8BA888]',
          hoverBg: 'hover:bg-[#F2F1E8]'
        };
      case 'behavioural':
        return {
          banner: 'from-[#D4A373] to-[#D4A373]',
          badge: 'bg-[#D4A373]/10 text-[#D4A373] border-[#D4A373]/20',
          border: 'border-[#E8E6D9]',
          hoverBg: 'hover:bg-[#F4F3ED]'
        };
    }
  };

  return (
    <div className="space-y-16" id="home-overview-root">
      
      {/* 1. Hero Jumbotron */}
      <section className="bg-[#F2F1E8] text-[#3E3D39] rounded-[32px] overflow-hidden border border-[#E8E6D9] shadow-sm relative flex flex-col md:flex-row items-stretch justify-between" id="hero-section">
        <div className="flex-1 p-8 md:p-14 space-y-6 relative z-10 max-w-2xl">
          <span className="inline-block px-3 py-1 bg-[#E8E6D9] text-[#747264] text-[10px] uppercase tracking-widest font-bold rounded-sm border border-[#8BA888]/10">
            Chennai Valasaravakkam Clinic
          </span>

          <h2 className="text-4xl md:text-5xl font-serif leading-[1.1] text-[#2C2B26] font-semibold">
            Empowering Abilities.<br />
            <span className="text-[#4A5D48]">Enriching Lives.</span>
          </h2>

          <p className="text-sm md:text-base text-[#6B695E] leading-relaxed max-w-xl font-sans">
            Highly structured early development speech, fine sensory, and behavioral support for pediatric growth. Designed to help you discover and nurture your child's natural developmental rhythm.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
            <button
              id="hero-btn-quiz"
              onClick={onStartQuiz}
              className="w-full sm:w-auto bg-[#4A5D48] hover:bg-[#3d4f3b] text-[#F9F8F3] font-semibold font-sans text-xs px-6 py-3.5 rounded-full shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              Analyze Developmental Milestones <ArrowRight className="w-4 h-4" />
            </button>
            <button
              id="hero-btn-planner"
              onClick={() => onStartBooking(['speech'])}
              className="w-full sm:w-auto px-6 py-3.5 border-2 border-[#E8E6D9] text-[#4A5D48] rounded-full font-semibold hover:bg-[#F9F8F3] transition-colors text-xs cursor-pointer text-center"
            >
              Skip to Session Pricing Config
            </button>
          </div>
        </div>

        {/* Brand graphic to match the theme template */}
        <div className="hidden md:flex items-center justify-center p-8 shrink-0">
          <div className="relative w-[300px] h-[240px] bg-[#E8E6D9] rounded-[40px] flex items-center justify-center overflow-hidden border-8 border-white shadow-lg">
            <motion.div 
              animate={{ 
                scale: [1, 1.05, 1],
                rotate: [0, 4, 0]
              }}
              transition={{ 
                duration: 14, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="absolute inset-0 bg-gradient-to-tr from-[#8BA888]/20 via-[#E8E6D9]/40 to-[#D4A373]/15"
            />
            <motion.div 
              animate={{ 
                x: [-15, 20, -5, -15],
                y: [10, -15, 15, 10],
                scale: [1, 1.15, 0.9, 1],
                borderRadius: ["40% 60% 70% 30% / 40% 50% 60% 50%", "60% 40% 30% 70% / 50% 60% 40% 60%", "40% 60% 70% 30% / 40% 50% 60% 50%"]
              }}
              transition={{ 
                duration: 9, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="absolute w-36 h-36 bg-gradient-to-br from-[#D4A373] to-[#C89262] rounded-full mix-blend-multiply filter blur-2xl opacity-45"
            />
            <div className="relative text-center">
              <span className="text-6xl select-none filter drop-shadow">🌿</span>
              <div className="mt-2 text-[10px] font-bold uppercase tracking-widest text-[#4A5D48] font-mono">EUNOIA FLOW</div>
            </div>
          </div>
        </div>
      </section>

      {/* Poster highlights footer strip */}
      <div className="bg-[#F4F3ED] border border-[#E8E6D9] rounded-2xl p-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-xs -mt-10">
        <div className="space-y-1">
          <span className="text-[#7A7870] font-semibold block uppercase tracking-wider text-[9px] font-mono">SPEECH SLOTS Starting</span>
          <strong className="text-[#4A5D48] text-sm md:text-base font-bold font-mono">₹350 / session</strong>
        </div>
        <div className="space-y-1 border-l border-[#E8E6D9]">
          <span className="text-[#7A7870] font-semibold block uppercase tracking-wider text-[9px] font-mono">OT & BEHAVIOR Slots starting</span>
          <strong className="text-[#4A5D48] text-sm md:text-base font-bold font-mono">₹450 / session</strong>
        </div>
        <div className="space-y-1 border-l border-[#E8E6D9]">
          <span className="text-[#7A7870] font-semibold block uppercase tracking-wider text-[9px] font-mono">HOTLINE CONTACT</span>
          <strong className="text-[#2C2B26] text-sm md:text-base font-mono block">73059 69724</strong>
        </div>
        <div className="space-y-1 border-l border-[#E8E6D9]">
          <span className="text-[#7A7870] font-semibold block uppercase tracking-wider text-[9px] font-mono">LOCATION CENTRES</span>
          <strong className="text-[#4A5D48] text-sm md:text-base font-sans block font-semibold">Valasaravakkam, Chennai</strong>
        </div>
      </div>

      {/* 2. Interactive Specialization Grid */}
      <section className="space-y-8" id="specializations-grid-section">
        <div className="text-center">
          <h3 className="text-3xl font-serif font-semibold text-[#2C2B26] tracking-tight">Our Specialties & Therapy Scopes</h3>
          <p className="text-sm text-[#7A7870] max-w-lg mx-auto mt-2 font-sans font-medium">
            Discover focused indicators and developmental target plans designed to find your child's natural learning flow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {THERAPIES.map(therapy => {
            const isExpanded = expandedTherapy === therapy.id;
            const theme = getTherapyThemeClasses(therapy.id);

            return (
              <div
                id={`therapy-overview-card-${therapy.id}`}
                key={therapy.id}
                className={`bg-white rounded-[32px] border ${theme.border} p-8 flex flex-col justify-between transition-all ${
                  isExpanded ? 'shadow-md border-[#8BA888]' : 'shadow-none'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className={`text-xs font-mono font-bold px-3 py-1 rounded-full ${theme.badge} uppercase border border-transparent`}>
                      ₹{therapy.price} / slot
                    </span>
                    <span className="text-xs font-mono font-bold text-[#A3A194]">AGE: {therapy.recommendedAge}</span>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-2xl font-serif text-[#2C2B26] font-semibold">{therapy.name}</h4>
                    <p className="text-sm text-[#6B695E] font-sans leading-relaxed">
                      {therapy.description}
                    </p>
                  </div>
                </div>

                {/* Interactive expand area */}
                <div className="mt-4 pt-4 border-t border-[#F2F1E8]">
                  <button
                    id={`therapy-expand-trigger-${therapy.id}`}
                    onClick={() => setExpandedTherapy(isExpanded ? null : therapy.id)}
                    className="w-full flex justify-between items-center text-xs font-semibold text-[#7A7870] hover:text-[#4A5D48] transition-all font-sans py-1 cursor-pointer"
                  >
                    <span>{isExpanded ? 'Hide Core Focus Goals' : 'View Focus Goals & Benefits'}</span>
                    {isExpanded ? <ChevronUp className="w-4 h-4 text-[#4A5D48]" /> : <ChevronDown className="w-4 h-4 text-[#8BA888]" />}
                  </button>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden space-y-4 pt-4"
                        id={`therapy-expanded-info-${therapy.id}`}
                      >
                        {/* Typical concerns bulletpoints */}
                        <div>
                          <span className="text-[10px] font-bold text-[#4A5D48] uppercase tracking-wider block mb-2 font-mono">CONCERNS REHABILITATED:</span>
                          <ul className="space-y-1.5 text-xs text-[#6B695E] font-sans">
                            {therapy.typicalConcerns.map((tc, idx) => (
                              <li key={idx} className="flex gap-2 items-start">
                                <span className="text-[#8BA888] font-bold mt-0.5">•</span>
                                <span>{tc}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Benefits list */}
                        <div>
                          <span className="text-[10px] font-bold text-[#D4A373] uppercase tracking-wider block mb-2 font-mono">CORE OUTCOMES TARGETED:</span>
                          <ul className="space-y-1.5 text-xs text-[#6B695E] font-sans">
                            {therapy.benefits.map((b, idx) => (
                              <li key={idx} className="flex gap-2 items-start">
                                <CheckCircle2 className="w-4 h-4 text-[#8BA888] shrink-0 mt-0.5" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="mt-6">
                  <button
                    id={`therapy-btn-schedule-${therapy.id}`}
                    onClick={() => onStartBooking([therapy.id])}
                    className="w-full bg-[#4A5D48] hover:bg-[#3d4f3b] text-[#F9F8F3] font-semibold font-sans text-xs py-3.5 rounded-2xl transition-all cursor-pointer flex items-center justify-center gap-1 shadow-sm"
                  >
                    Select & Configure Timing
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Why Choose Us Section */}
      <section className="bg-[#F2F1E8] rounded-[32px] p-8 md:p-12 border border-[#E8E6D9] grid grid-cols-1 md:grid-cols-2 gap-8 items-center" id="why-choose-us-section">
        <div className="space-y-5">
          <span className="bg-[#E8E6D9] text-[#4A5D48] text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-sm border border-[#8BA888]/10">
            Clinical Values Standard
          </span>
          <h3 className="text-3xl font-serif font-semibold text-[#2C2B26] leading-tight">
            Why Trusted by Chennai Families?
          </h3>
          <p className="text-sm text-[#6B695E] leading-relaxed font-sans">
            At Elite Rehab, pediatric rehabilitation is formulated under collaborative frameworks. We continuously involve guardians dynamically in physical gym actions, language exercises, and focus reports.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
            <div className="flex gap-2.5 text-xs leading-normal font-sans">
              <Award className="w-5 h-5 text-[#8BA888] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#2C2B26] font-serif font-bold text-sm block">Experienced Advising</strong>
                <span className="text-[#6B695E]">Certified consultants overseeing session paths.</span>
              </div>
            </div>

            <div className="flex gap-2.5 text-xs leading-normal font-sans">
              <Users className="w-5 h-5 text-[#D4A373] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#2C2B26] font-serif font-bold text-sm block">Compassionate Care</strong>
                <span className="text-[#6B695E]">Play-driven tasks curated per pediatric profile.</span>
              </div>
            </div>

            <div className="flex gap-2.5 text-xs leading-normal font-sans">
              <ShieldCheck className="w-5 h-5 text-[#4A5D48] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#2C2B26] font-serif font-bold text-sm block">Personalized Plans</strong>
                <span className="text-[#6B695E]">Weekly custom target trackers updated directly.</span>
              </div>
            </div>

            <div className="flex gap-2.5 text-xs leading-normal font-sans">
              <Heart className="w-5 h-5 text-[#D4A373] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#2C2B26] font-serif font-bold text-sm block">Successful Outcomes</strong>
                <span className="text-[#6B695E]">Every step towards complete independence matters.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Brand visual card mockup */}
        <div className="bg-white rounded-[24px] border border-[#E8E6D9] p-6 shadow-sm flex flex-col justify-between space-y-4 h-64 relative overflow-hidden">
          <div className="absolute -bottom-8 -right-8 w-44 h-44 bg-[#8BA888]/5 rounded-full pointer-events-none" />
          
          <div className="space-y-2">
            <div className="w-8 h-8 rounded-full bg-[#F2F1E8] flex items-center justify-center text-[#4A5D48] text-xs font-bold font-mono">🌿</div>
            <h4 className="text-lg font-serif font-semibold text-[#2C2B26]">Valasaravakkam Center Admissions Active</h4>
            <p className="text-xs text-[#6B695E] leading-relaxed max-w-sm">
              Our clinical interactive spaces are operating to facilitate sensory inputs, communication devices development, and behavioral adaptations.
            </p>
          </div>

          <div className="pt-4 border-t border-[#F2F1E8] flex items-center justify-between text-xs font-sans">
            <div>
              <span className="text-[10px] uppercase font-mono tracking-wider text-[#A3A194] block">SUPPORT ADVISOR:</span>
              <a href="tel:7305969724" className="font-mono text-xs font-bold text-[#2C2B26] hover:underline">73059 69724</a>
            </div>
            <button
              id="cta-enroll-now"
              onClick={() => onStartBooking(['speech'])}
              className="bg-[#4A5D48] hover:bg-[#3d4f3b] text-[#F9F8F3] font-semibold px-5 py-2.5 rounded-full text-xs transition-all cursor-pointer shadow-sm"
            >
              Enroll Student Now
            </button>
          </div>
        </div>
      </section>

      {/* 4. Interactive Accordion FAQ */}
      <section className="space-y-6" id="faqs-accordion-section">
        <div className="text-center">
          <h3 className="text-3xl font-serif font-semibold text-[#2C2B26] tracking-tight">Frequently Asked Questions</h3>
          <p className="text-sm text-[#7A7870] max-w-sm mx-auto mt-2 font-sans font-medium">
            Have questions about clinical procedures, rates, or locations? Learn more:
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                id={`faq-item-${idx}`}
                key={idx}
                className="bg-white rounded-2xl border border-[#E8E6D9] overflow-hidden transition-all hover:bg-[#F9F8F3]/20"
              >
                <button
                  id={`faq-trigger-${idx}`}
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  className="w-full text-left p-5 flex justify-between items-center text-[#2C2B26] font-serif font-semibold text-sm cursor-pointer transition-all"
                >
                  <span className="pr-4">{faq.question}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-[#4A5D48]" /> : <ChevronDown className="w-4 h-4 text-[#8BA888]" />}
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.15 }}
                      className="overflow-hidden bg-[#F4F3ED]/40 border-t border-[#E8E6D9]"
                    >
                      <p className="p-5 text-sm text-[#6B695E] leading-relaxed font-sans">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
