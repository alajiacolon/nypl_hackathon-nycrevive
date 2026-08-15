import React from 'react';
import { ArrowRight, Lightbulb, CheckCircle, ShieldCheck } from 'lucide-react';
import { TransferableSkillBridge } from '../types';

interface TransferableSkillsCardProps {
  transferableSkills: TransferableSkillBridge[];
  targetRole: string;
  matchScore?: number;
  alignmentHighlights?: string[];
}

export const TransferableSkillsCard: React.FC<TransferableSkillsCardProps> = ({
  transferableSkills,
  targetRole,
  matchScore,
  alignmentHighlights,
}) => {
  if (!transferableSkills || transferableSkills.length === 0) {
    return null;
  }

  return (
    <div className="bg-[#FFFDF9] border border-[#C75A14]/20 rounded-2xl p-6 sm:p-8 shadow-md space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-200 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#C75A14] flex items-center justify-center text-white shadow-xs">
            <Lightbulb className="w-4 h-4" />
          </div>
          <div>
            <span className="block text-[10px] font-bold text-[#C75A14] uppercase tracking-widest">
              Strategic Repositioning Analysis
            </span>
            <h3 className="text-base sm:text-lg font-bold text-stone-900 leading-tight">
              Why Your Experience Fits {targetRole}
            </h3>
          </div>
        </div>

        {matchScore && (
          <div className="flex items-center gap-2 bg-stone-100 px-3.5 py-1.5 rounded-full border border-stone-300 self-start sm:self-auto">
            <div className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span className="text-xs font-bold text-stone-800">
              {matchScore}% Transferable Alignment
            </span>
          </div>
        )}
      </div>

      {/* 3-5 Transferable Bridges */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {transferableSkills.map((item, index) => (
          <div
            key={index}
            className="bg-stone-50/80 hover:bg-white p-4 rounded-xl border border-stone-200 hover:border-[#C75A14]/40 transition-all space-y-2.5 shadow-2xs"
          >
            {/* Bridge Header: Skill A -> Skill B */}
            <div className="flex items-center flex-wrap gap-2 text-xs font-bold">
              <span className="px-2.5 py-1 rounded-md bg-white text-stone-800 border border-stone-300 shadow-2xs">
                {item.fromSkillOrExperience}
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-[#C75A14] shrink-0" />
              <span className="px-2.5 py-1 rounded-md bg-[#C75A14] text-white shadow-2xs">
                {item.toTargetSkill}
              </span>
            </div>

            {/* Concise Explanation */}
            <p className="text-xs text-stone-700 leading-relaxed font-normal">
              {item.explanation}
            </p>
          </div>
        ))}
      </div>

      {/* Strategic Highlights if present */}
      {alignmentHighlights && alignmentHighlights.length > 0 && (
        <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 space-y-2">
          <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#C75A14] flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
            How This Resume Was Strategically Repositioned:
          </h4>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-stone-700">
            {alignmentHighlights.map((highlight, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-[#C75A14] shrink-0 mt-0.5" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
