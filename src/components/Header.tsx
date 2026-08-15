import React from 'react';
import { Sparkles, ShieldCheck, ArrowRightLeft } from 'lucide-react';

interface HeaderProps {
  onLoadPresetClick?: () => void;
  onLogoClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onLoadPresetClick, onLogoClick }) => {
  return (
    <header className="bg-white border-b border-orange-100 shrink-0 shadow-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-4 sm:py-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Logo & Brand Identity */}
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={onLogoClick}
              className="flex items-center gap-3 text-left group cursor-pointer"
            >
              <div className="w-9 h-9 bg-orange-600 rounded-xl flex items-center justify-center shadow-md shadow-orange-200 group-hover:bg-orange-700 transition">
                <span className="text-white font-extrabold text-xl tracking-tighter">R</span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 group-hover:text-orange-600 transition">
                    NYC<span className="text-orange-600">REVIVE</span>
                  </h1>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-orange-50 text-orange-600 border border-orange-200">
                    <Sparkles className="w-3 h-3 mr-1 text-orange-600" />
                    AI ATS Tailor
                  </span>
                </div>
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                  Transferable Skills & Career Transition Engine
                </p>
              </div>
            </button>
          </div>

          {/* Core Philosophy & Quick Actions */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-slate-600 text-xs font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>100% Grounded — Zero Hallucinations</span>
            </div>

            <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-slate-600 text-xs font-medium">
              <ArrowRightLeft className="w-3.5 h-3.5 text-orange-600" />
              <span>Industry-Aligned Bridges</span>
            </div>

            {onLoadPresetClick && (
              <button
                type="button"
                onClick={onLoadPresetClick}
                className="px-3.5 py-1.5 bg-slate-900 text-white rounded-full text-xs font-bold tracking-wide uppercase hover:bg-slate-800 transition cursor-pointer flex items-center gap-1.5 shadow-sm"
              >
                <Sparkles className="w-3 h-3 text-orange-400" />
                <span>Sample Pivots</span>
              </button>
            )}
          </div>
        </div>

        {/* Sub-banner Value Proposition */}
        <div className="mt-3 pt-3 border-t border-orange-50 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600">
          <p className="leading-normal">
            <strong className="text-orange-600 font-bold">"Turn the experience you have into the career you want."</strong>{' '}
            We translate your real past achievements into a high-impact, ATS-optimized resume.
          </p>
          <span className="shrink-0 text-slate-400 text-[11px] font-medium hidden sm:inline">
            15 Curated NYC High-Demand Roles
          </span>
        </div>
      </div>
    </header>
  );
};
