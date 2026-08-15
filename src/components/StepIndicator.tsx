import React from 'react';
import { FileText, Target, Award, Check } from 'lucide-react';

interface StepIndicatorProps {
  currentStep: number; // 1, 2, or 3
  onStepClick: (step: number) => void;
  canNavigateToStep2: boolean;
  canNavigateToStep3: boolean;
}

export const StepIndicator: React.FC<StepIndicatorProps> = ({
  currentStep,
  onStepClick,
  canNavigateToStep2,
  canNavigateToStep3,
}) => {
  const steps = [
    {
      number: 1,
      title: '1. Enter Experience',
      subtitle: 'Work history, skills & credentials',
      icon: FileText,
      isAccessible: true, // Always accessible
    },
    {
      number: 2,
      title: '2. Choose Target Role',
      subtitle: 'Select from 15 curated careers',
      icon: Target,
      isAccessible: canNavigateToStep2,
    },
    {
      number: 3,
      title: '3. Tailor & Review',
      subtitle: 'ATS resume & transferable bridge',
      icon: Award,
      isAccessible: canNavigateToStep3,
    },
  ];

  return (
    <nav aria-label="Progress" className="w-full max-w-4xl mx-auto mb-8 px-2 sm:px-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        {steps.map((step) => {
          const Icon = step.icon;
          const isActive = currentStep === step.number;
          const isCompleted = currentStep > step.number;
          const isClickable = currentStep !== step.number;

          return (
            <button
              key={step.number}
              type="button"
              onClick={() => onStepClick(step.number)}
              aria-current={isActive ? 'step' : undefined}
              className={`flex items-center gap-3 p-3.5 rounded-2xl border text-left transition-all cursor-pointer select-none ${
                isActive
                  ? 'bg-white border-orange-500 shadow-md shadow-orange-200/50 ring-2 ring-orange-500/20'
                  : isCompleted
                  ? 'bg-white border-emerald-200 hover:border-emerald-400 hover:shadow-sm text-slate-800'
                  : step.isAccessible
                  ? 'bg-white border-slate-200 hover:border-orange-300 hover:shadow-sm text-slate-700'
                  : 'bg-slate-50/80 border-slate-200 hover:border-slate-300 text-slate-500 opacity-80'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 transition-colors ${
                  isActive
                    ? 'bg-orange-600 text-white shadow-md shadow-orange-200'
                    : isCompleted
                    ? 'bg-emerald-600 text-white shadow-2xs'
                    : step.isAccessible
                    ? 'bg-slate-100 text-slate-700'
                    : 'bg-slate-200 text-slate-500'
                }`}
              >
                {isCompleted ? <Check className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <p
                    className={`text-xs font-bold uppercase tracking-wider truncate ${
                      isActive
                        ? 'text-orange-600'
                        : isCompleted
                        ? 'text-emerald-700'
                        : 'text-slate-800'
                    }`}
                  >
                    {step.title}
                  </p>
                  {isClickable && (
                    <span className="text-[10px] text-slate-400 font-normal ml-1 hidden lg:inline">
                      {isCompleted ? 'Edit' : 'Go'}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-500 truncate">{step.subtitle}</p>
              </div>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
