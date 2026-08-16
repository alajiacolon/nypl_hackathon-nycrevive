import React from 'react';
import { Rocket, Sparkles, ShieldCheck, ArrowRightLeft, FileText, GraduationCap, Compass } from 'lucide-react';

interface HeaderProps {
  activePage: 'resume' | 'upskilling' | 'quiz';
  onNavigate: (page: 'resume' | 'upskilling' | 'quiz') => void;
  onLogoClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activePage,
  onNavigate,
  onLogoClick,
}) => {
  return (
    <header className="bg-[#FFFDF9] border-b border-[#C75A14]/20 shrink-0 shadow-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-4 sm:py-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Logo & Brand Identity */}
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={onLogoClick}
              className="flex items-center gap-3 text-left group cursor-pointer"
            >
              <div className="w-10 h-10 bg-[#C75A14] rounded-xl flex items-center justify-center shadow-md shadow-[#C75A14]/30 group-hover:bg-[#A84708] transition-all transform group-hover:scale-105">
                <Rocket className="w-5 h-5 text-white -rotate-45" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 group-hover:text-[#C75A14] transition">
                    NYC<span className="text-[#C75A14]">REVIVE</span>
                  </h1>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#FFF2E8] text-[#C75A14] border border-[#F2B994]">
                    <Sparkles className="w-3 h-3 mr-1 text-[#C75A14]" />
                    AI ATS Tailor
                  </span>
                </div>
                <p className="text-[11px] font-semibold text-stone-600 uppercase tracking-wider">
                  Transferable Skills & Career Transition Engine
                </p>
              </div>
            </button>
          </div>

          {/* Navigation Bar & Quick Actions */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {/* Primary Page Navigation Tabs */}
            <nav className="flex items-center bg-stone-100/90 p-1 rounded-2xl border border-stone-200 shadow-inner">
              <button
                type="button"
                id="nav-resume-tailor"
                onClick={() => onNavigate('resume')}
                className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activePage === 'resume'
                    ? 'bg-[#C75A14] text-white shadow-sm shadow-[#C75A14]/30'
                    : 'text-stone-700 hover:text-stone-900 hover:bg-stone-200/60'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Resume Tailor</span>
              </button>

              <button
                type="button"
                id="nav-upskilling-programs"
                onClick={() => onNavigate('upskilling')}
                className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activePage === 'upskilling'
                    ? 'bg-[#C75A14] text-white shadow-sm shadow-[#C75A14]/30'
                    : 'text-stone-700 hover:text-stone-900 hover:bg-stone-200/60'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                <span>Upskilling Options</span>
              </button>

              <button
                type="button"
                id="nav-career-quiz"
                onClick={() => onNavigate('quiz')}
                className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activePage === 'quiz'
                    ? 'bg-[#C75A14] text-white shadow-sm shadow-[#C75A14]/30'
                    : 'text-stone-700 hover:text-stone-900 hover:bg-stone-200/60'
                }`}
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Career Quiz</span>
              </button>
            </nav>

            <div className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-100/90 border border-stone-300 text-stone-700 text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5 text-[#C75A14]" />
              <span>AI-Powered • Review Outputs</span>
            </div>
          </div>
        </div>

        {/* Sub-banner Value Proposition */}
        <div className="mt-3 pt-3 border-t border-[#C75A14]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-stone-700">
          <p className="leading-normal">
            <strong className="text-[#C75A14] font-bold">"Turn the experience you have into the career you want."</strong>{' '}
            {activePage === 'resume'
              ? 'Translate your real past achievements into a high-impact, ATS-optimized resume.'
              : activePage === 'quiz'
              ? 'Uncover in-demand pivot paths matched to your work preferences and problem-solving instincts.'
              : 'Explore fully funded degrees, free IT bootcamps, and trade apprenticeships across NYC.'}
          </p>
          <div className="flex items-center gap-3 shrink-0 text-stone-500 text-[11px] font-medium hidden sm:flex">
            <span>15 Curated In-Demand Roles</span>
            <span>•</span>
            <span>Free NY Training Pipelines</span>
          </div>
        </div>
      </div>
    </header>
  );
};
