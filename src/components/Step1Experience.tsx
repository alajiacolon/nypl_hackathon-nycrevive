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
      <div className="bg-[#FFFDF9] text-stone-900 p-5 sm:p-6 rounded-2xl border border-[#C75A14]/20 shadow-md flex items-start gap-4">
        <div className="p-2.5 bg-[#FFF2E8] text-[#C75A14] rounded-xl shrink-0 mt-0.5 border border-[#F2B994]">
          <Info className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <span className="block text-[10px] font-bold text-[#C75A14] uppercase tracking-widest">
            Step 1 of 3
          </span>
          <h2 className="font-bold text-stone-900 text-base sm:text-lg">
            Share Your Real Background & Accomplishments
          </h2>
          <p className="text-stone-700 leading-relaxed text-xs sm:text-sm">
            Paste your raw job descriptions, bullets, or everyday tasks. Don't worry if they aren't formatted or if they seem unrelated to your new goal — NYC Revive will uncover and highlight your transferable capabilities.
          </p>
        </div>
      </div>

      {errorMessage && (
        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-xl text-sm flex items-center gap-2 shadow-xs">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Candidate Name & Contact Info Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#FFFDF9] p-5 sm:p-6 rounded-2xl border border-[#C75A14]/20 shadow-md">
        <div>
          <label htmlFor="candidate-name" className="block text-[10px] font-bold text-[#C75A14] uppercase tracking-widest mb-2 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-[#C75A14]" />
            Your Full Name (Optional)
          </label>
          <input
            id="candidate-name"
            type="text"
            value={data.name}
            onChange={(e) => onChange('name', e.target.value)}
            placeholder="e.g. Jordan Rivera"
            className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#C75A14] focus:bg-white transition"
          />
        </div>

        <div>
          <label htmlFor="candidate-contact" className="block text-[10px] font-bold text-[#C75A14] uppercase tracking-widest mb-2">
            Contact Details (Email, Phone, City, Links)
          </label>
          <input
            id="candidate-contact"
            type="text"
            value={data.contactInfo}
            onChange={(e) => onChange('contactInfo', e.target.value)}
            placeholder="e.g. j.rivera@email.com | 555-0123 | New York, NY"
            className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#C75A14] focus:bg-white transition"
          />
        </div>
      </div>

      {/* Form Field 1: Work Experience (Mandatory) */}
      <div className="bg-[#FFFDF9] p-5 sm:p-6 rounded-2xl border border-[#C75A14]/20 shadow-md space-y-2.5">
        <div className="flex items-center justify-between">
          <label htmlFor="work-experience-textarea" className="text-[10px] font-bold text-[#C75A14] uppercase tracking-widest flex items-center gap-2">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Work Experience <span className="text-red-500">*</span></span>
          </label>
          <span className="text-xs text-stone-400 font-mono">
            {data.workExperience.length} chars
          </span>
        </div>
        <p className="text-xs text-stone-600">
          Include companies, job titles, approximate dates, and responsibilities. The more detail you provide, the better NYC Revive can translate your accomplishments.
        </p>
        <textarea
          id="work-experience-textarea"
          rows={7}
          required
          value={data.workExperience}
          onChange={(e) => onChange('workExperience', e.target.value)}
          placeholder="Paste your work experience, previous resume, or describe your previous jobs..."
          className="w-full p-3.5 bg-stone-50 border border-stone-200 rounded-xl text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#C75A14] focus:bg-white transition leading-relaxed font-mono text-xs sm:text-sm resize-y"
        />
        {!isWorkExperienceProvided && (
          <p className="text-xs text-[#C75A14] flex items-center gap-1 font-semibold pt-1">
            <Info className="w-3.5 h-3.5" /> Please add your work experience to continue.
          </p>
        )}
      </div>

      {/* Form Field 2: Skills */}
      <div className="bg-[#FFFDF9] p-5 sm:p-6 rounded-2xl border border-[#C75A14]/20 shadow-md space-y-2.5">
        <div className="flex items-center justify-between">
          <label htmlFor="skills-textarea" className="text-[10px] font-bold text-[#C75A14] uppercase tracking-widest flex items-center gap-2">
            <Wrench className="w-3.5 h-3.5" />
            <span>Key Skills & Proficiencies</span>
          </label>
          <span className="text-xs text-stone-400 font-mono">
            {data.skills.length} chars
          </span>
        </div>
        <p className="text-xs text-stone-600">
          List your tools, technical proficiencies, management strengths, or interpersonal skills.
        </p>
        <textarea
          id="skills-textarea"
          rows={4}
          value={data.skills}
          onChange={(e) => onChange('skills', e.target.value)}
          placeholder="List any of your technical, professional, and transferable skills (e.g. Vendor management, CRM, Excel, Staff training, Conflict resolution)..."
          className="w-full p-3.5 bg-stone-50 border border-stone-200 rounded-xl text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#C75A14] focus:bg-white transition leading-relaxed font-mono text-xs sm:text-sm resize-y"
        />
      </div>

      {/* Form Field 3: Education & Certifications */}
      <div className="bg-[#FFFDF9] p-5 sm:p-6 rounded-2xl border border-[#C75A14]/20 shadow-md space-y-2.5">
        <div className="flex items-center justify-between">
          <label htmlFor="education-textarea" className="text-[10px] font-bold text-[#C75A14] uppercase tracking-widest flex items-center gap-2">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Education & Certifications</span>
          </label>
          <span className="text-xs text-stone-400 font-mono">
            {data.education.length} chars
          </span>
        </div>
        <p className="text-xs text-stone-600">
          Degrees, universities, trade schools, licenses (e.g. OSHA, EPA, CompTIA), or online bootcamps.
        </p>
        <textarea
          id="education-textarea"
          rows={4}
          value={data.education}
          onChange={(e) => onChange('education', e.target.value)}
          placeholder="Add your degrees, schools, certifications, or relevant training..."
          className="w-full p-3.5 bg-stone-50 border border-stone-200 rounded-xl text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#C75A14] focus:bg-white transition leading-relaxed font-mono text-xs sm:text-sm resize-y"
        />
      </div>

      {/* Bottom Action */}
      <div className="flex items-center justify-end pt-2">
        <button
          type="submit"
          id="step1-continue-button"
          disabled={!isWorkExperienceProvided}
          className={`py-3.5 sm:py-4 px-7 sm:px-9 bg-white hover:bg-[#FFF2E8] text-[#C75A14] border-2 border-[#C75A14] rounded-2xl font-black text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-xl hover:shadow-2xl active:scale-[0.98] transition-all cursor-pointer ${
            !isWorkExperienceProvided ? 'opacity-50 cursor-not-allowed shadow-none border-stone-300 text-stone-400 bg-stone-100' : ''
          }`}
        >
          <span>Continue to Step 2: Choose Target Role</span>
          <ArrowRight className="w-5 h-5 text-[#C75A14]" />
        </button>
      </div>
    </form>
  );
};
