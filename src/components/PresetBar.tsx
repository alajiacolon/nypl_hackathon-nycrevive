import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { SAMPLE_PRESETS } from '../data/presets';
import { SamplePreset } from '../types';

interface PresetBarProps {
  onSelectPreset: (preset: SamplePreset) => void;
  activePresetId?: string;
}

export const PresetBar: React.FC<PresetBarProps> = ({ onSelectPreset, activePresetId }) => {
  return (
    <div className="bg-white border border-orange-100 rounded-2xl p-5 mb-8 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-orange-600 flex items-center justify-center text-white shadow-xs">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <div>
            <span className="block text-[10px] font-bold text-orange-600 uppercase tracking-widest">
              Instant Demo Presets
            </span>
            <h3 className="text-sm font-bold text-slate-900 leading-tight">
              Test Real-World Career Pivots
            </h3>
          </div>
        </div>
        <p className="text-xs text-slate-500 max-w-sm sm:text-right">
          Click any preset to auto-populate experience and test the transferable skills engine.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {SAMPLE_PRESETS.map((preset) => {
          const isSelected = activePresetId === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => onSelectPreset(preset)}
              className={`flex flex-col text-left p-3.5 rounded-xl border text-xs transition-all cursor-pointer ${
                isSelected
                  ? 'bg-orange-50/80 border-orange-500 shadow-sm ring-1 ring-orange-400/40'
                  : 'bg-slate-50/70 hover:bg-white border-slate-200/80 hover:border-orange-300 hover:shadow-2xs text-slate-800'
              }`}
            >
              <div className="flex items-center justify-between font-bold text-slate-900 mb-1.5">
                <span className="truncate">{preset.currentRole}</span>
                <ArrowRight className="w-3.5 h-3.5 text-orange-600 shrink-0 mx-1.5" />
                <span className="font-bold text-orange-600 truncate">{preset.targetRole}</span>
              </div>
              <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                {preset.tagline}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
};
