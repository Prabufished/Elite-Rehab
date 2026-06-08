/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { QuizQuestion, TherapyType } from '../types';
import { QUIZ_QUESTIONS, THERAPIES } from '../data';
import { ArrowRight, ArrowLeft, CheckCircle2, RefreshCw, Sparkles, MessageSquare, HeartHandshake } from 'lucide-react';

interface AssessmentQuizProps {
  onRecommendationApplied: (recommended: TherapyType[]) => void;
}

export default function AssessmentQuiz({ onRecommendationApplied }: AssessmentQuizProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [isCompleted, setIsCompleted] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIdx];

  const handleSelectOption = (value: number) => {
    setScores(prev => ({
      ...prev,
      [currentQuestion.id]: value
    }));

    if (currentIdx < QUIZ_QUESTIONS.length - 1) {
      setCurrentIdx(curr => curr + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(curr => curr - 1);
    }
  };

  const handleRestart = () => {
    setScores({});
    setCurrentIdx(0);
    setIsCompleted(false);
  };

  // Compile totals per category
  const calculateResultCategories = () => {
    const categories: Record<TherapyType, { score: number; count: number }> = {
      speech: { score: 0, count: 0 },
      occupational: { score: 0, count: 0 },
      behavioural: { score: 0, count: 0 }
    };

    QUIZ_QUESTIONS.forEach(q => {
      const value = scores[q.id] || 0;
      categories[q.category].score += value;
      categories[q.category].count += 1;
    });

    const recommendations: TherapyType[] = [];
    const breakdown = Object.entries(categories).map(([key, data]) => {
      const average = data.score / data.count; // max score is 2 per question
      const level = average >= 1.2 ? 'High Support Recommended' : average >= 0.5 ? 'Moderate Support' : 'Good Milestones';
      const percentage = Math.round((data.score / (data.count * 2)) * 100);
      
      if (average >= 0.5) {
        recommendations.push(key as TherapyType);
      }

      return {
        id: key as TherapyType,
        name: THERAPIES.find(t => t.id === key)?.name || key,
        average,
        percentage,
        level,
        raw: data.score
      };
    });

    return { recommendations, breakdown };
  };

  const { recommendations, breakdown } = calculateResultCategories();

  // Progress Bar percentage
  const progressPercent = Math.round(((currentIdx) / QUIZ_QUESTIONS.length) * 100);

  const getCategoryIcon = (cat: TherapyType) => {
    switch (cat) {
      case 'speech':
        return <MessageSquare className="w-5 h-5 text-[#4A5D48]" id="icon-cat-speech" />;
      case 'occupational':
        return <Sparkles className="w-5 h-5 text-[#8BA888]" id="icon-cat-occupational" />;
      case 'behavioural':
        return <HeartHandshake className="w-5 h-5 text-[#D4A373]" id="icon-cat-behavioural" />;
    }
  };

  return (
    <div className="bg-white rounded-[32px] border border-[#E8E6D9] shadow-sm p-6 md:p-10" id="milestone-assessment-card">
      <div className="mb-6">
        <span className="bg-[#E8E6D9] text-[#747264] text-[10px] uppercase tracking-widest font-bold px-3.5 py-1.5 rounded-sm border border-[#8BA888]/10 block w-max">
          Clinically Informed Quiz
        </span>
        <h3 className="text-3xl font-serif font-semibold text-[#2C2B26] mt-4">
          Milestone Assessment Tool
        </h3>
        <p className="text-sm font-sans text-[#6B695E] mt-2 leading-relaxed">
          A gentle questionnaire to observe developmental indicators and identify specific rehabilitation scopes.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {!isCompleted ? (
          <motion.div
            key={currentIdx}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            id="quiz-active-step"
          >
            {/* Progress indicator */}
            <div className="mb-6">
              <div className="flex justify-between items-center text-xs font-mono text-[#7A7870] mb-2">
                <span>INDICATOR {currentIdx + 1} OF {QUIZ_QUESTIONS.length}</span>
                <span>{progressPercent}% Complete</span>
              </div>
              <div className="w-full bg-[#E8E6D9] h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-[#8BA888] h-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Question Card */}
            <div className="bg-[#F2F1E8] rounded-2xl p-6 border border-[#E8E6D9] mb-6">
              <div className="flex items-center gap-2 mb-3">
                {getCategoryIcon(currentQuestion.category)}
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A7870] font-sans">
                  {currentQuestion.category} domain • {currentQuestion.symptomSign}
                </span>
              </div>
              <h4 className="text-xl font-serif text-[#2C2B26] font-semibold leading-relaxed mt-1">
                &ldquo;{currentQuestion.text}&rdquo;
              </h4>
            </div>

            {/* Answers Selection */}
            <div className="grid grid-cols-1 gap-3 mb-6">
              <button
                id="quiz-option-never"
                onClick={() => handleSelectOption(0)}
                className="w-full text-left p-5 rounded-2xl border border-[#E8E6D9] hover:border-[#8BA888] hover:bg-[#F9F8F3]/50 transition-all font-sans flex justify-between items-center group cursor-pointer"
              >
                <div>
                  <div className="font-semibold text-[#3E3D39] group-hover:text-[#2C2B26]">Almost Never</div>
                  <div className="text-xs text-[#7A7870] mt-0.5">Development is typical / Age-appropriate behavior</div>
                </div>
                <div className="w-8 h-8 rounded-full border border-[#E8E6D9] group-hover:border-[#8BA888] flex items-center justify-center text-xs text-[#7A7870] group-hover:bg-[#E8E6D9]/40 font-mono">A</div>
              </button>

              <button
                id="quiz-option-sometimes"
                onClick={() => handleSelectOption(1)}
                className="w-full text-left p-5 rounded-2xl border border-[#E8E6D9] hover:border-[#8BA888] hover:bg-[#F9F8F3]/50 transition-all font-sans flex justify-between items-center group cursor-pointer"
              >
                <div>
                  <div className="font-semibold text-[#3E3D39] group-hover:text-[#2C2B26]">Sometimes Observed</div>
                  <div className="text-xs text-[#7A7870] mt-0.5">Occasional struggle relative to peers</div>
                </div>
                <div className="w-8 h-8 rounded-full border border-[#E8E6D9] group-hover:border-[#8BA888] flex items-center justify-center text-xs text-[#7A7870] group-hover:bg-[#E8E6D9]/40 font-mono">B</div>
              </button>

              <button
                id="quiz-option-frequently"
                onClick={() => handleSelectOption(2)}
                className="w-full text-left p-5 rounded-2xl border border-[#E8E6D9] hover:border-[#8BA888] hover:bg-[#F9F8F3]/50 transition-all font-sans flex justify-between items-center group cursor-pointer"
              >
                <div>
                  <div className="font-semibold text-[#3E3D39] group-hover:text-[#2C2B26]">Frequently / Significant Intervention Needed</div>
                  <div className="text-xs text-[#7A7870] mt-0.5">Noticeable challenges affecting independence or play</div>
                </div>
                <div className="w-8 h-8 rounded-full border border-[#E8E6D9] group-hover:border-[#8BA888] flex items-center justify-center text-xs text-[#7A7870] group-hover:bg-[#E8E6D9]/40 font-mono">C</div>
              </button>
            </div>

            {/* Navigation buttons */}
            <div className="flex justify-between items-center border-t border-[#F2F1E8] pt-5">
              <button
                id="quiz-btn-back"
                disabled={currentIdx === 0}
                onClick={handlePrev}
                className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#A3A194] hover:text-[#4A5D48] disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer uppercase font-sans"
              >
                <ArrowLeft className="w-4 h-4" /> PREVIOUS STEP
              </button>
              <div className="text-[10px] font-bold uppercase tracking-widest text-[#A3A194] font-mono">
                ELITE REHAB CLINICAL ADVISORY
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="results"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
            id="quiz-results"
          >
            <div className="text-center p-6 bg-[#F2F1E8] rounded-2xl border border-[#E8E6D9]">
              <div className="w-12 h-12 bg-[#8BA888] rounded-full flex items-center justify-center text-white mx-auto mb-3 shadow-sm">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-serif text-[#2C2B26] font-semibold">Observation Completed</h4>
              <p className="text-xs text-[#6B695E] max-w-md mx-auto mt-1">
                Based on your logged scores, we have compiled the indicator profile below indicating specific recommended therapeutic activities.
              </p>
            </div>

            {/* Scoring breakdown cards */}
            <div className="space-y-4">
              <h5 className="text-[10px] font-bold uppercase tracking-widest text-[#A3A194] mb-2 font-mono">Domain Analysis Scorecards</h5>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {breakdown.map(item => (
                  <div 
                    key={item.id} 
                    className="p-5 rounded-3xl border border-[#E8E6D9] bg-white flex flex-col justify-between shadow-sm"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-1.5 font-semibold font-serif text-sm text-[#2C2B26]">
                          {getCategoryIcon(item.id)}
                          <span>{item.name}</span>
                        </div>
                        <span className="text-xs font-mono font-bold text-[#4A5D48] bg-[#F2F1E8] px-2.5 py-0.5 rounded-full">
                          {item.raw}/6
                        </span>
                      </div>
                      
                      <div className="w-full bg-[#E8E6D9] h-2 rounded-full overflow-hidden my-3">
                        <div 
                          className={`h-full ${
                            item.raw >= 4 ? 'bg-[#4A5D48]' : item.raw >= 2 ? 'bg-[#8BA888]' : 'bg-[#D4A373]'
                          }`}
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-2 pt-2 border-t border-[#F4F3ED] flex items-center justify-between">
                      <span className="text-[9px] font-bold tracking-wider text-[#A3A194] font-mono">BAROMETER:</span>
                      <span className={`text-[10px] font-semibold uppercase ${
                        item.raw >= 4 ? 'text-[#4A5D48]' : item.raw >= 2 ? 'text-[#8BA888]' : 'text-[#D4A373]'
                      }`}>
                        {item.level}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommendations section */}
            <div className="bg-[#F2F1E8] rounded-3xl p-6 border border-[#E8E6D9]">
              <h5 className="text-[10px] font-bold uppercase tracking-widest text-[#4A5D48] mb-2 font-mono">Expert Clinician Panel Advice</h5>
              
              {recommendations.length > 0 ? (
                <div>
                  <p className="text-sm font-sans text-[#6B695E] leading-relaxed mb-4">
                    Based on your observations, standard therapeutic support is recommended inside: {' '}
                    <strong className="text-[#2C2B26] font-serif font-bold inline">
                      {recommendations.map(r => THERAPIES.find(t => t.id === r)?.name).join(' & ')}
                    </strong>
                    . Structured playground sessions and guided social challenges can improve self-reliance.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      id="quiz-btn-apply-recommendation"
                      onClick={() => onRecommendationApplied(recommendations)}
                      className="flex-1 bg-[#4A5D48] hover:bg-[#3d4f3b] text-[#F9F8F3] font-sans text-xs font-bold px-6 py-3.5 rounded-full shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
                    >
                      <Sparkles className="w-4 h-4 text-[#8BA888]" /> Load Recommends into Session Planner
                    </button>
                    
                    <button
                      id="quiz-btn-restart-from-recommendations"
                      onClick={handleRestart}
                      className="sm:w-auto bg-white border border-[#E8E6D9] hover:bg-[#F9F8F3] text-[#4A5D48] font-sans text-xs font-bold px-5 py-3.5 rounded-full transition-all flex items-center justify-center gap-1.5 cursor-pointer uppercase tracking-wider"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> RE-EVALUATE
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <p className="text-sm font-[#6B695E] leading-relaxed mb-4">
                    Exceptional news! Your child is meeting expected developmental milestones beautifully in these categories. If you are experiencing minor behavioral resistance, parents may select custom preventive consultation modules instead.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      id="quiz-btn-continue-anyway"
                      onClick={() => onRecommendationApplied(['speech', 'occupational'])}
                      className="flex-1 bg-[#4A5D48] hover:bg-[#3d4f3b] text-[#F9F8F3] font-sans text-xs font-bold px-6 py-3.5 rounded-full shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
                    >
                      Open Planner with Standard Speech & OT
                    </button>
                    <button
                      id="quiz-btn-restart-from-healthy"
                      onClick={handleRestart}
                      className="sm:w-auto bg-white border border-[#E8E6D9] hover:bg-[#F9F8F3] text-[#4A5D48] font-sans text-xs font-bold px-5 py-3.5 rounded-full transition-all flex items-center justify-center gap-1.5 cursor-pointer uppercase tracking-wider"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> RE-EVALUATE
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
