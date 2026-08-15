import React from 'react';
import { Briefcase, Wrench, GraduationCap, User, ArrowRight, Info, AlertCircle } from 'lucide-react';
import { UserInputData } from '../types';

interface Step1ExperienceProps {
  data: UserInputData;
  onChange: (field: keyof UserInputData, value: string) => void;
  onNext: () => void;
  errorMessage?: string | null;
}

export const Step1Experience: React.FC<Step1ExperienceProps> = ({
  data,
  onChange,
  onNext,
  errorMessage,
}) => {
  const isWorkExperienceProvided = data.workExperience.trim().length >= 15;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Intro Guidance Card */}
      <div className="bg-white text-slate-900 p-5 sm:p-6 rounded-2xl border border-orange-100 shadow-sm flex items-start gap-4">
        <div className="p-2.5 bg-orange-50 text-orange-600 rounded-xl shrink-0 mt-0.5 border border-orange-200">
          <Info className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <span className="block text-[10px] font-bold text-orange-600 uppercase tracking-widest">
            Step 1 of 3
          </span>
          <h2 className="font-bold text-slate-900 text-base sm:text-lg">
            Share Your Real Background & Accomplishments
          </h2>
          <p className="text-slate-600 leading-relaxed text-xs sm:text-sm">
            Paste your raw job descriptions, bullets, or everyday tasks. Don't worry if they aren't formatted or if they seem unrelated to your new goal — NYC Revive will uncover and highlight your transferable capabilities.
          </p>
        </div>
      </div>

      {errorMessage && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Candidate Name & Contact Info Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white p-5 sm:p-6 rounded-2xl border border-orange-100 shadow-sm">
        <div>
          <label htmlFor="candidate-name" className="block text-[10px] font-bold text-orange-600 uppercase tracking-widest mb-2 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-orange-600" />
            Your Full Name (Optional)
          </label>
          <input
            id="candidate-name"
            type="text"
            value={data.name}
            onChange={(e) => onChange('name', e.target.value)}
            placeholder="e.g. Jordan Rivera"
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition"
          />
        </div>

        <div>
          <label htmlFor="candidate-contact" className="block text-[10px] font-bold text-orange-600 uppercase tracking-widest mb-2">
            Contact Details (Email, Phone, City, Links)
          </label>
          <input
            id="candidate-contact"
            type="text"
            value={data.contactInfo}
            onChange={(e) => onChange('contactInfo', e.target.value)}
            placeholder="e.g. j.rivera@email.com | 555-0123 | New York, NY"
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition"
          />
        </div>
      </div>

      {/* Form Field 1: Work Experience (Mandatory) */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-orange-100 shadow-sm space-y-2.5">
        <div className="flex items-center justify-between">
          <label htmlFor="work-experience-textarea" className="text-[10px] font-bold text-orange-600 uppercase tracking-widest flex items-center gap-2">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Work Experience <span className="text-red-500">*</span></span>
          </label>
          <span className="text-xs text-slate-400 font-mono">
            {data.workExperience.length} chars
          </span>
        </div>
        <p className="text-xs text-slate-500">
          Include companies, job titles, approximate dates, and responsibilities. The more detail you provide, the better NYC Revive can translate your accomplishments.
        </p>
        <textarea
          id="work-experience-textarea"
          rows={7}
          required
          value={data.workExperience}
          onChange={(e) => onChange('workExperience', e.target.value)}
          placeholder="Paste your work experience, previous resume, or describe your previous jobs..."
          className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition leading-relaxed font-mono text-xs sm:text-sm resize-y"
        />
        {!isWorkExperienceProvided && (
          <p className="text-xs text-orange-600 flex items-center gap-1 font-medium pt-1">
            <Info className="w-3.5 h-3.5" /> Please add your work experience to continue.
          </p>
        )}
      </div>

      {/* Form Field 2: Skills */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-orange-100 shadow-sm space-y-2.5">
        <div className="flex items-center justify-between">
          <label htmlFor="skills-textarea" className="text-[10px] font-bold text-orange-600 uppercase tracking-widest flex items-center gap-2">
            <Wrench className="w-3.5 h-3.5" />
            <span>Key Skills & Proficiencies</span>
          </label>
          <span className="text-xs text-slate-400 font-mono">
            {data.skills.length} chars
          </span>
        </div>
        <p className="text-xs text-slate-500">
          List your tools, technical proficiencies, management strengths, or interpersonal skills.
        </p>
        <textarea
          id="skills-textarea"
          rows={4}
          value={data.skills}
          onChange={(e) => onChange('skills', e.target.value)}
          placeholder="List any of your technical, professional, and transferable skills (e.g. Vendor management, CRM, Excel, Staff training, Conflict resolution)..."
          className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition leading-relaxed font-mono text-xs sm:text-sm resize-y"
        />
      </div>

      {/* Form Field 3: Education & Certifications */}
      <div className="bg-white p-5 sm:p-6 rounded-2xl border border-orange-100 shadow-sm space-y-2.5">
        <div className="flex items-center justify-between">
          <label htmlFor="education-textarea" className="text-[10px] font-bold text-orange-600 uppercase tracking-widest flex items-center gap-2">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Education & Certifications</span>
          </label>
          <span className="text-xs text-slate-400 font-mono">
            {data.education.length} chars
          </span>
        </div>
        <p className="text-xs text-slate-500">
          Degrees, universities, trade schools, licenses (e.g. OSHA, EPA, CompTIA), or online bootcamps.
        </p>
        <textarea
          id="education-textarea"
          rows={4}
          value={data.education}
          onChange={(e) => onChange('education', e.target.value)}
          placeholder="Add your degrees, schools, certifications, or relevant training..."
          className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition leading-relaxed font-mono text-xs sm:text-sm resize-y"
        />
      </div>

      {/* Bottom Action */}
      <div className="flex items-center justify-end pt-2">
        <button
          type="submit"
          disabled={!isWorkExperienceProvided}
          className={`py-4 px-8 bg-orange-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-orange-200 hover:bg-orange-700 active:scale-95 transition-all cursor-pointer ${
            !isWorkExperienceProvided ? 'opacity-50 cursor-not-allowed shadow-none' : ''
          }`}
        >
          <span>Continue to Step 2: Choose Target Role</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
};
