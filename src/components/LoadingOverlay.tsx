import React, { useEffect, useState } from 'react';
import { Rocket, Sparkles, ArrowRightLeft, ShieldCheck, FileCheck, CheckCircle2 } from 'lucide-react';

interface LoadingOverlayProps {
  targetRole: string;
}

export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ targetRole }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const loadingSteps = [
    {
      title: 'Analyzing work history & accomplishments...',
      detail: 'Scanning past positions, projects, and everyday responsibilities.',
      icon: Sparkles,
    },
    {
      title: 'Isolating transferable competencies...',
      detail: 'Extracting diagnostic, procedural, leadership, and operational strengths.',
      icon: ArrowRightLeft,
    },
    {
      title: `Mapping to ${targetRole || 'target role'} expectations...`,
      detail: 'Aligning past achievements with hiring manager terminology.',
      icon: ShieldCheck,
    },
    {
      title: 'Formulating ATS-optimized resume & bullet points...',
      detail: 'Formulating high-impact action verbs without inventing any facts.',
      icon: FileCheck,
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStepIndex((prev) => (prev < loadingSteps.length - 1 ? prev + 1 : prev));
    }, 1800);

    return () => clearInterval(interval);
  }, [loadingSteps.length]);

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#FFFDF9] border border-[#C75A14]/20 rounded-3xl p-6 sm:p-8 max-w-lg w-full text-stone-900 shadow-2xl text-center space-y-6">
        {/* Animated Brand Emblem */}
        <div className="relative mx-auto w-16 h-16 flex items-center justify-center">
          <div className="absolute inset-0 rounded-2xl bg-[#C75A14] animate-ping opacity-30" />
          <div className="relative w-14 h-14 rounded-2xl bg-[#C75A14] flex items-center justify-center shadow-lg shadow-[#C75A14]/40">
            <Rocket className="w-7 h-7 text-white -rotate-45" />
          </div>
        </div>

        {/* Header */}
        <div className="space-y-1">
          <span className="block text-[10px] font-bold text-[#C75A14] uppercase tracking-widest">
            NYC Revive Engine
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-stone-900 tracking-tight">
            Tailoring for {targetRole || 'Your Target Role'}
          </h3>
          <p className="text-xs text-stone-600">
            Translating your real background into an ATS-optimized pivot resume
          </p>
        </div>

        {/* Stepper progression */}
        <div className="space-y-3 text-left bg-stone-100/90 p-4 sm:p-5 rounded-2xl border border-stone-300">
          {loadingSteps.map((step, idx) => {
            const Icon = step.icon;
            const isPassed = idx < currentStepIndex;
            const isCurrent = idx === currentStepIndex;
            const isPending = idx > currentStepIndex;

            return (
              <div
                key={idx}
                className={`flex items-start gap-3 transition-opacity duration-500 ${
                  isPending ? 'opacity-40' : 'opacity-100'
                }`}
              >
                <div className="mt-0.5 shrink-0">
                  {isPassed ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                  ) : isCurrent ? (
                    <div className="w-5 h-5 rounded-full border-2 border-[#C75A14] border-t-transparent animate-spin" />
                  ) : (
                    <div className="w-5 h-5 rounded-full border border-stone-300 bg-white flex items-center justify-center">
                      <Icon className="w-3 h-3 text-stone-400" />
                    </div>
                  )}
                </div>

                <div className="min-w-0">
                  <p
                    className={`text-xs sm:text-sm font-bold ${
                      isCurrent ? 'text-[#C75A14]' : isPassed ? 'text-stone-900' : 'text-stone-400'
                    }`}
                  >
                    {step.title}
                  </p>
                  <p className="text-[11px] text-stone-600 leading-tight">
                    {step.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-xs text-stone-500 italic">
          "Turn the experience you already have into a resume for the job you want."
        </p>
      </div>
    </div>
  );
};
