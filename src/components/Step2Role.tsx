import React, { useState, useMemo } from 'react';
import {
  Target,
  Sparkles,
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Briefcase,
  HelpCircle,
  Search,
  SlidersHorizontal,
  ChevronDown,
  Layers,
} from 'lucide-react';
import { ROLE_PROFILES } from '../data/roleProfiles';
import { RoleProfile } from '../types';

interface Step2RoleProps {
  selectedRole: string;
  onSelectRole: (roleTitle: string) => void;
  onBack: () => void;
  onGenerate: () => void;
  isGenerating: boolean;
  errorMessage?: string | null;
}

export const Step2Role: React.FC<Step2RoleProps> = ({
  selectedRole,
  onSelectRole,
  onBack,
  onGenerate,
  isGenerating,
  errorMessage,
}) => {
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isExpandedGrid, setIsExpandedGrid] = useState<boolean>(false);

  const categories = [
    'All',
    'Technology',
    'Business & Management',
    'Operations & Trades',
    'Sales & Real Estate',
  ];

  // Grouped roles by category for clean dropdown rendering
  const groupedRoles = useMemo<Record<string, RoleProfile[]>>(() => {
    const map: Record<string, RoleProfile[]> = {};
    ROLE_PROFILES.forEach((role) => {
      if (!map[role.category]) map[role.category] = [];
      map[role.category].push(role);
    });
    return map;
  }, []);

  // Filtered roles based on category & search query
  const filteredRoles = useMemo(() => {
    return ROLE_PROFILES.filter((r) => {
      const matchesCategory = filterCategory === 'All' || r.category === filterCategory;
      const matchesSearch =
        searchQuery.trim() === '' ||
        r.title.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
        r.description.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
        r.coreCompetencies.some((c) =>
          c.toLowerCase().includes(searchQuery.toLowerCase().trim())
        );
      return matchesCategory && matchesSearch;
    });
  }, [filterCategory, searchQuery]);

  const activeProfile: RoleProfile | undefined = ROLE_PROFILES.find(
    (r) => r.title.toLowerCase() === selectedRole.toLowerCase()
  );

  const getCategoryCount = (category: string) => {
    if (category === 'All') return ROLE_PROFILES.length;
    return ROLE_PROFILES.filter((r) => r.category === category).length;
  };

  return (
    <div className="space-y-6">
      {/* Step Header */}
      <div className="bg-white text-slate-900 p-5 sm:p-6 rounded-2xl border border-orange-100 shadow-sm flex items-start gap-4">
        <div className="p-2.5 bg-orange-50 text-orange-600 rounded-xl shrink-0 mt-0.5 border border-orange-200">
          <Target className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <span className="block text-[10px] font-bold text-orange-600 uppercase tracking-widest">
            Step 2 of 3
          </span>
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            Choose Your Target Role
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Select one of NYC Revive's 15 curated high-growth career tracks. Your past achievements will be framed to highlight genuine transferable strengths for this specific position.
          </p>
        </div>
      </div>

      {errorMessage && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm flex items-center gap-2">
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Role Selection Container */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-orange-100 shadow-sm space-y-5">
        {/* Dropdown Selector */}
        <div>
          <label
            htmlFor="role-select-dropdown"
            className="block text-[10px] font-bold text-orange-600 uppercase tracking-widest mb-2 flex items-center justify-between"
          >
            <span>Target Role Dropdown <span className="text-red-500">*</span></span>
            <span className="text-slate-400 font-normal normal-case text-xs">
              All 15 Predefined Roles Available
            </span>
          </label>

          <div className="relative">
            <select
              id="role-select-dropdown"
              value={selectedRole}
              onChange={(e) => onSelectRole(e.target.value)}
              className="w-full p-3.5 pr-10 bg-slate-50 border-2 border-slate-200 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition cursor-pointer appearance-none"
            >
              <option value="" disabled>
                -- Select a Target Job Role (15 Options) --
              </option>
              {categories.filter((cat) => cat !== 'All' && groupedRoles[cat]).map((category) => (
                <optgroup key={category} label={`━━━ ${category.toUpperCase()} ━━━`}>
                  {(groupedRoles[category] || []).map((role) => (
                    <option key={role.id} value={role.title}>
                      {role.title} — ({category})
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
              <ChevronDown className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Visual Role Browser with Search and Categories */}
        <div className="space-y-3 pt-3 border-t border-slate-100">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-orange-600" />
              Or Browse & Click Any Role Below
            </span>
            <span className="text-[11px] text-orange-600 font-semibold">
              Showing {filteredRoles.length} of {ROLE_PROFILES.length} career tracks
            </span>
          </div>

          {/* Quick Search & Filter Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
            <div className="sm:col-span-12 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search roles (e.g. Recruiter, Project Manager, HVAC, DevOps, Sales)..."
                className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition"
              />
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-1">
            {categories.map((cat) => {
              const count = getCategoryCount(cat);
              const isSelected = filterCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilterCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-orange-600 text-white shadow-xs shadow-orange-200'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      isSelected ? 'bg-orange-700 text-white' : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Visual Cards Grid with Expand/Collapse Option */}
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 transition-all duration-300 pr-1 ${
              isExpandedGrid
                ? 'max-h-none'
                : 'max-h-[380px] overflow-y-auto'
            }`}
          >
            {filteredRoles.map((role) => {
              const isSelected = selectedRole.toLowerCase() === role.title.toLowerCase();
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => onSelectRole(role.title)}
                  className={`flex flex-col text-left p-3.5 rounded-xl border text-xs transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-orange-50/90 border-orange-500 ring-2 ring-orange-400/30 shadow-xs'
                      : 'bg-slate-50/70 hover:bg-white border-slate-200 text-slate-800 hover:border-orange-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-slate-900 text-xs sm:text-sm truncate">
                      {role.title}
                    </span>
                    {isSelected ? (
                      <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 ml-1" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0 ml-1" />
                    )}
                  </div>
                  <span className="text-[10px] font-bold text-orange-600 uppercase tracking-wider">
                    {role.category}
                  </span>
                  <p className="text-[11px] text-slate-500 line-clamp-2 mt-1">
                    {role.description}
                  </p>
                </button>
              );
            })}

            {filteredRoles.length === 0 && (
              <div className="col-span-full py-8 text-center text-slate-400 text-xs bg-slate-50 rounded-xl border border-dashed border-slate-200">
                No job roles matched "{searchQuery}". Try selecting "All" or clearing the search.
              </div>
            )}
          </div>

          {/* Toggle to expand full grid without scrolling */}
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => setIsExpandedGrid((prev) => !prev)}
              className="text-xs text-slate-600 hover:text-orange-600 font-semibold flex items-center gap-1 cursor-pointer transition py-1 px-3 rounded-lg hover:bg-slate-50 border border-slate-200"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-orange-600" />
              <span>{isExpandedGrid ? 'Collapse Role List' : `View All ${filteredRoles.length} Roles Expanded`}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Active Role Profile & Targeting Preview */}
      {activeProfile && (
        <div className="bg-white border border-orange-100 p-5 sm:p-6 rounded-2xl shadow-sm space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-orange-50 text-orange-600 border border-orange-200 mb-1.5">
                <Briefcase className="w-3 h-3 text-orange-600" />
                Target Role Profile Blueprint
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                {activeProfile.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                {activeProfile.description}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-3 border-t border-slate-100">
            <div>
              <h4 className="text-[10px] font-bold text-orange-600 uppercase tracking-widest mb-2">
                Core Competencies AI Will Prioritize:
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {activeProfile.coreCompetencies.slice(0, 8).map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 bg-slate-50 border border-slate-200 text-slate-800 rounded-lg font-medium text-[11px]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-[10px] font-bold text-orange-600 uppercase tracking-widest mb-2">
                Transferable Strengths We Emphasize:
              </h4>
              <ul className="space-y-1.5 text-slate-600">
                {activeProfile.transferableStrengthsToHighlight.slice(0, 3).map((strength, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-orange-600 font-bold">•</span>
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 flex items-center gap-2 text-xs text-slate-700">
            <HelpCircle className="w-4 h-4 text-orange-600 shrink-0" />
            <span>
              <strong>Guaranteed Anti-Hallucination:</strong> If you don't possess a specific technology (e.g. AWS or Jira), Gemini will <em>never</em> invent it. It will instead frame your actual diagnostic, procedural, or communication experience to match this role.
            </span>
          </div>
        </div>
      )}

      {/* Bottom Navigation & CTA */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
        <button
          type="button"
          onClick={onBack}
          className="w-full sm:w-auto px-5 py-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 font-bold text-sm text-slate-700 transition cursor-pointer flex items-center justify-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Experience</span>
        </button>

        <button
          type="button"
          disabled={!selectedRole || isGenerating}
          onClick={onGenerate}
          className={`w-full sm:w-auto py-4 px-8 bg-orange-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-orange-200 hover:bg-orange-700 active:scale-95 transition-all cursor-pointer ${
            !selectedRole || isGenerating ? 'opacity-50 cursor-not-allowed shadow-none' : ''
          }`}
        >
          <Sparkles className="w-4 h-4 text-white" />
          <span>✨ Tailor My Resume</span>
        </button>
      </div>
    </div>
  );
};
