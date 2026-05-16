'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { ChevronRight, CheckCircle } from 'lucide-react';
import { useCreateStore } from '@/store/useCreateStore';
import { FESTIVALS } from '@/lib/constants';
import StepFestival from './StepFestival';
import StepBusiness from './StepBusiness';
import StepContent from './StepContent';
import StepGenerate from './StepGenerate';

const STEPS = [
  { label: 'Festival', emoji: '🎪' },
  { label: 'Business', emoji: '🏢' },
  { label: 'Content', emoji: '✍️' },
  { label: 'Generate', emoji: '✨' },
];

export default function CreateWizard() {
  const { currentStep, selectedFestival, setFestival } = useCreateStore();
  const searchParams = useSearchParams();

  useEffect(() => {
    const festivalId = searchParams.get('festival');
    if (festivalId && !selectedFestival) {
      const festival = FESTIVALS.find((f) => f.id === festivalId);
      if (festival) {
        setFestival(festival);
        useCreateStore.getState().setStep(2);
      }
    }
  }, []);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress steps */}
      <div className="flex items-center justify-center mb-8">
        {STEPS.map((step, i) => {
          const stepNum = i + 1;
          const isDone = currentStep > stepNum;
          const isCurrent = currentStep === stepNum;

          return (
            <div key={step.label} className="flex items-center">
              <div className="flex flex-col items-center gap-1">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg transition-all ${
                    isDone
                      ? 'bg-green-500 text-white'
                      : isCurrent
                      ? 'bg-gradient-to-br from-saffron-500 to-yellow-400 text-white shadow-lg shadow-saffron-500/30 scale-110'
                      : 'bg-white/10 text-white/30'
                  }`}
                >
                  {isDone ? <CheckCircle className="w-5 h-5" /> : step.emoji}
                </div>
                <span className={`text-xs font-medium hidden sm:block ${isCurrent ? 'text-saffron-400' : isDone ? 'text-green-400' : 'text-white/30'}`}>
                  {step.label}
                </span>
              </div>

              {i < STEPS.length - 1 && (
                <div className={`w-12 sm:w-20 h-0.5 mx-1 sm:mx-2 mb-4 sm:mb-5 transition-all ${isDone ? 'bg-green-500/50' : 'bg-white/10'}`} />
              )}
            </div>
          );
        })}
      </div>

      {/* Step content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.3 }}
        >
          {currentStep === 1 && <StepFestival />}
          {currentStep === 2 && <StepBusiness />}
          {currentStep === 3 && <StepContent />}
          {currentStep === 4 && <StepGenerate />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
