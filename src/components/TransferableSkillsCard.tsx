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
    <div className="bg-white border border-orange-100 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-orange-600 flex items-center justify-center text-white shadow-xs">
            <Lightbulb className="w-4 h-4" />
          </div>
          <div>
            <span className="block text-[10px] font-bold text-orange-600 uppercase tracking-widest">
              Strategic Repositioning Analysis
            </span>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
              Why Your Experience Fits {targetRole}
            </h3>
          </div>
        </div>

        {matchScore && (
          <div className="flex items-center gap-2 bg-slate-50 px-3.5 py-1.5 rounded-full border border-slate-200 self-start sm:self-auto">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-bold text-slate-800">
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
            className="bg-slate-50/70 hover:bg-white p-4 rounded-xl border border-orange-100 hover:border-orange-200 transition-all space-y-2.5 shadow-2xs"
          >
            {/* Bridge Header: Skill A -> Skill B */}
            <div className="flex items-center flex-wrap gap-2 text-xs font-bold">
              <span className="px-2.5 py-1 rounded-md bg-white text-slate-800 border border-slate-200">
                {item.fromSkillOrExperience}
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-orange-600 shrink-0" />
              <span className="px-2.5 py-1 rounded-md bg-orange-600 text-white shadow-2xs">
                {item.toTargetSkill}
              </span>
            </div>

            {/* Concise Explanation */}
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              {item.explanation}
            </p>
          </div>
        ))}
      </div>

      {/* Strategic Highlights if present */}
      {alignmentHighlights && alignmentHighlights.length > 0 && (
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-2">
          <h4 className="text-[10px] font-bold uppercase tracking-widest text-orange-600 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            How This Resume Was Strategically Repositioned:
          </h4>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
            {alignmentHighlights.map((highlight, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-orange-600 shrink-0 mt-0.5" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
