import React, { useState } from 'react';
import {
  Copy,
  Download,
  Printer,
  RotateCcw,
  Check,
  FileText,
  Sparkles,
  FileCode,
  SlidersHorizontal,
  GraduationCap,
  ArrowRight,
  Award,
  BookOpen,
  AlertTriangle,
} from 'lucide-react';
import { TailoredResumeResult } from '../types';
import { generateResumePdf } from '../utils/pdfGenerator';
import { formatResumeAsMarkdown, formatResumeAsPlainText } from '../utils/formatters';
import { TransferableSkillsCard } from './TransferableSkillsCard';

interface ResumePreviewProps {
  resume: TailoredResumeResult;
  onStartOver: () => void;
  onEditExperience: () => void;
  onGoToUpskilling?: () => void;
}

export const ResumePreview: React.FC<ResumePreviewProps> = ({
  resume,
  onStartOver,
  onEditExperience,
  onGoToUpskilling,
}) => {
  const [copiedType, setCopiedType] = useState<'text' | 'markdown' | null>(null);
  const [viewStyle, setViewStyle] = useState<'classic-ats' | 'modern-executive'>('classic-ats');

  const handleCopyText = async () => {
    const text = formatResumeAsPlainText(resume);
    await navigator.clipboard.writeText(text);
    setCopiedType('text');
    setTimeout(() => setCopiedType(null), 2500);
  };

  const handleCopyMarkdown = async () => {
    const md = formatResumeAsMarkdown(resume);
    await navigator.clipboard.writeText(md);
    setCopiedType('markdown');
    setTimeout(() => setCopiedType(null), 2500);
  };

  const handleDownloadPdf = () => {
    generateResumePdf(resume);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadTxt = () => {
    const text = formatResumeAsPlainText(resume);
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${resume.candidateName.replace(/[^a-zA-Z0-9]/g, '_')}_${resume.targetRole.replace(/[^a-zA-Z0-9]/g, '_')}_Resume.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const contactList: string[] = [];
  if (resume.contactHeader?.email) contactList.push(resume.contactHeader.email);
  if (resume.contactHeader?.phone) contactList.push(resume.contactHeader.phone);
  if (resume.contactHeader?.location) contactList.push(resume.contactHeader.location);
  if (resume.contactHeader?.links && resume.contactHeader.links.length > 0) {
    contactList.push(...resume.contactHeader.links);
  }

  return (
    <div className="space-y-6 sm:space-y-8 w-full overflow-y-visible print:m-0 print:p-0">
      {/* Top Banner & Quick Controls (Hidden in Print) */}
      <div className="no-print bg-[#FFFDF9] p-4 sm:p-6 rounded-2xl border border-[#C75A14]/20 shadow-md space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="text-xs font-semibold text-stone-500 uppercase tracking-[0.2em]">
                Preview
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#FFF2E8] text-[#C75A14] border border-[#F2B994]">
                <Sparkles className="w-3 h-3 mr-1 text-[#C75A14]" />
                ATS-Optimized
              </span>
            </div>
            <h2 className="text-lg sm:text-2xl font-bold text-stone-900 tracking-tight">
              {resume.candidateName} — {resume.targetRole}
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 mt-0.5">
              AI-assisted draft tailored to emphasize transferable strengths for hiring managers.
            </p>
          </div>

          {/* Action Buttons Toolbar */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Download PDF */}
            <button
              type="button"
              id="top-download-pdf-btn"
              onClick={handleDownloadPdf}
              className="px-4 sm:px-5 py-2.5 bg-white hover:bg-[#FFF2E8] text-[#C75A14] border-2 border-[#C75A14] rounded-xl text-xs sm:text-sm font-black flex items-center gap-2 shadow-md hover:shadow-lg transition cursor-pointer active:scale-95"
            >
              <Download className="w-4 h-4 text-[#C75A14]" />
              <span>Download PDF</span>
            </button>

            {/* Print / Save PDF */}
            <button
              type="button"
              onClick={handlePrint}
              className="px-3 sm:px-3.5 py-2.5 bg-white rounded-xl border border-stone-300 text-xs sm:text-sm font-bold text-stone-700 flex items-center gap-1.5 hover:bg-stone-50 transition cursor-pointer"
              title="Print directly or use browser Save as PDF"
            >
              <Printer className="w-4 h-4 text-stone-500" />
              <span>Print</span>
            </button>

            {/* Copy Plain Text */}
            <button
              type="button"
              onClick={handleCopyText}
              className="px-3 sm:px-3.5 py-2.5 bg-white rounded-xl border border-stone-300 text-xs sm:text-sm font-bold text-stone-700 flex items-center gap-1.5 hover:bg-stone-50 transition cursor-pointer"
            >
              {copiedType === 'text' ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span className="text-emerald-600">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-stone-500" />
                  <span>Copy Text</span>
                </>
              )}
            </button>

            {/* Copy Markdown */}
            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="px-3 sm:px-3.5 py-2.5 bg-white rounded-xl border border-stone-300 text-xs sm:text-sm font-bold text-stone-700 flex items-center gap-1.5 hover:bg-stone-50 transition cursor-pointer"
            >
              {copiedType === 'markdown' ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span className="text-emerald-600">Copied!</span>
                </>
              ) : (
                <>
                  <FileCode className="w-4 h-4 text-stone-500" />
                  <span>MD</span>
                </>
              )}
            </button>

            {/* Download TXT */}
            <button
              type="button"
              onClick={handleDownloadTxt}
              className="px-3 py-2.5 bg-white rounded-xl border border-stone-300 text-xs sm:text-sm font-bold text-stone-700 flex items-center gap-1.5 hover:bg-stone-50 transition cursor-pointer"
            >
              <FileText className="w-4 h-4 text-stone-500" />
              <span>TXT</span>
            </button>

            {/* Edit / Start Over */}
            <div className="flex items-center gap-1.5 pl-1 sm:pl-2 border-l border-stone-300">
              <button
                type="button"
                onClick={onEditExperience}
                className="px-2.5 sm:px-3 py-2 rounded-lg text-xs font-semibold text-stone-700 hover:text-stone-900 hover:bg-stone-100 transition cursor-pointer flex items-center gap-1"
                title="Adjust your input experience"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#C75A14]" />
                <span className="hidden sm:inline">Adjust</span>
              </button>
              <button
                type="button"
                onClick={onStartOver}
                className="px-2.5 sm:px-3 py-2 rounded-lg text-xs font-semibold text-stone-600 hover:text-[#C75A14] hover:bg-[#FFF2E8] transition cursor-pointer flex items-center gap-1"
                title="Start a new resume from scratch"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            </div>
          </div>
        </div>

        {/* View Style Switcher Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-3 border-t border-stone-200 text-xs">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-stone-500 font-medium">Layout Style:</span>
            <button
              type="button"
              onClick={() => setViewStyle('classic-ats')}
              className={`px-3 py-1 rounded-lg font-bold transition cursor-pointer ${
                viewStyle === 'classic-ats'
                  ? 'bg-[#C75A14] text-white shadow-xs'
                  : 'bg-stone-100 text-stone-700 hover:text-stone-900'
              }`}
            >
              ATS Standard (Recommended)
            </button>
            <button
              type="button"
              onClick={() => setViewStyle('modern-executive')}
              className={`px-3 py-1 rounded-lg font-bold transition cursor-pointer ${
                viewStyle === 'modern-executive'
                  ? 'bg-[#C75A14] text-white shadow-xs'
                  : 'bg-stone-100 text-stone-700 hover:text-stone-900'
              }`}
            >
              Executive Modern
            </button>
          </div>

          <div className="text-stone-500 text-xs">
            Single / Double Column Clean Standard
          </div>
        </div>
      </div>

      {/* AI Advisory Disclaimer */}
      <div className="no-print w-full max-w-4xl mx-auto bg-amber-50/90 border border-amber-300/80 rounded-2xl p-4 text-xs text-amber-950 flex items-start gap-3 shadow-xs">
        <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          <span className="font-bold text-amber-900 block">AI-Powered Draft Disclaimer</span>
          <p className="text-amber-900/90 leading-relaxed">
            This resume is generated with artificial intelligence to help translate your transferable skills. AI can make mistakes, misstate facts, or produce inaccuracies. Always review and verify all statements, skills, employment dates, and formatting before applying.
          </p>
        </div>
      </div>

      {/* ========================================================= */}
      {/* THE ACTUAL RESUME PREVIEW PAPER CARD                     */}
      {/* ========================================================= */}
      <div
        id="resume-printable-document"
        className={`resume-paper bg-white shadow-2xl rounded-2xl border-t-[6px] border-[#C75A14] flex flex-col p-5 sm:p-8 md:p-12 w-full max-w-4xl mx-auto font-sans leading-normal break-words print:shadow-none print:border-none print:p-0 ${
          viewStyle === 'modern-executive' ? 'border-l-8 border-l-[#C75A14]' : ''
        }`}
      >
        {/* RESUME HEADER */}
        <div className="border-b border-stone-200 pb-6 mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight uppercase">
            {resume.candidateName}
          </h1>

          <p className="text-[#C75A14] font-semibold mt-1 text-sm sm:text-base">
            {resume.targetRole} Candidate
          </p>

          {contactList.length > 0 && (
            <p className="text-stone-600 text-xs mt-2 italic flex flex-wrap items-center gap-x-3 gap-y-1">
              {contactList.map((item, idx) => (
                <span key={idx} className="flex items-center">
                  {idx > 0 && <span className="text-stone-300 mr-3">•</span>}
                  {item}
                </span>
              ))}
            </p>
          )}
        </div>

        {/* SECTION 1: PROFESSIONAL SUMMARY */}
        {resume.professionalSummary && (
          <section className="mb-6">
            <h2 className="text-xs font-bold text-stone-400 uppercase tracking-widest border-b border-stone-200 pb-1 mb-2">
              Professional Summary
            </h2>
            <p className="text-xs sm:text-sm text-stone-800 leading-relaxed font-normal">
              {resume.professionalSummary}
            </p>
          </section>
        )}

        {/* SECTION 2: CORE SKILLS */}
        {resume.coreSkills && resume.coreSkills.length > 0 && (
          <section className="mb-6">
            <h2 className="text-xs font-bold text-stone-400 uppercase tracking-widest border-b border-stone-200 pb-1 mb-2">
              Core Competencies & Skills
            </h2>
            <div className="flex flex-wrap gap-x-2 gap-y-1.5 text-xs text-stone-800 pt-0.5">
              {resume.coreSkills.map((skill, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center px-2.5 py-1 rounded-md bg-stone-100 border border-stone-300 font-medium text-stone-800"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* SECTION 3: PROFESSIONAL EXPERIENCE */}
        {resume.workExperience && resume.workExperience.length > 0 && (
          <section className="mb-6 space-y-4">
            <h2 className="text-xs font-bold text-stone-400 uppercase tracking-widest border-b border-stone-200 pb-1 mb-2">
              Relevant Experience
            </h2>

            {resume.workExperience.map((job, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
                  <span className="font-bold text-stone-900 text-xs sm:text-sm">
                    {job.jobTitle}
                  </span>
                  <span className="text-[11px] text-stone-500 font-medium">
                    {job.dates} {job.location ? `| ${job.location}` : ''}
                  </span>
                </div>
                <p className="text-xs text-[#C75A14] font-medium italic">
                  {job.company}
                </p>

                <ul className="list-disc pl-4 space-y-1.5 text-xs text-stone-700 leading-relaxed pt-1">
                  {job.bulletPoints.map((bullet, bIdx) => (
                    <li key={bIdx} className="pl-0.5">
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        )}

        {/* SECTION 4: EDUCATION */}
        {resume.education && resume.education.length > 0 && (
          <section className="mb-6">
            <h2 className="text-xs font-bold text-stone-400 uppercase tracking-widest border-b border-stone-200 pb-1 mb-2">
              Education
            </h2>
            <div className="space-y-2">
              {resume.education.map((edu, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between text-xs">
                  <div>
                    <span className="font-bold text-stone-900">{edu.degree}</span>
                    <span className="text-stone-700 ml-1.5">— {edu.institution}</span>
                    {edu.details && <span className="text-stone-500 italic ml-1">({edu.details})</span>}
                  </div>
                  {edu.year && <div className="text-stone-500 font-medium">{edu.year}</div>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* SECTION 5: CERTIFICATIONS */}
        {resume.certifications && resume.certifications.length > 0 && (
          <section className="mb-2">
            <h2 className="text-xs font-bold text-stone-400 uppercase tracking-widest border-b border-stone-200 pb-1 mb-2">
              Certifications & Training
            </h2>
            <div className="space-y-1.5 text-xs">
              {resume.certifications.map((cert, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <span className="font-bold text-stone-900">• {cert.name}</span>
                    {cert.issuer && <span className="text-stone-700 ml-1.5">— {cert.issuer}</span>}
                  </div>
                  {cert.year && <div className="text-stone-500 font-medium">{cert.year}</div>}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* ========================================================= */}
      {/* TRANSFERABLE SKILLS ANALYSIS SECTION ("Why Your Exp Fits") */}
      {/* ========================================================= */}
      <div className="no-print w-full max-w-4xl mx-auto">
        <TransferableSkillsCard
          transferableSkills={resume.transferableSkills}
          targetRole={resume.targetRole}
          matchScore={resume.matchScore}
          alignmentHighlights={resume.alignmentHighlights}
        />
      </div>

      {/* ========================================================= */}
      {/* PROMPT: FURTHER YOUR SKILLS & UPSKILLING OPTIONS */}
      {/* ========================================================= */}
      <div className="no-print w-full max-w-4xl mx-auto bg-[#FFFDF9] border-2 border-[#C75A14]/30 rounded-3xl p-6 sm:p-8 shadow-lg space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#FFF2E8] border border-[#F2B994] flex items-center justify-center text-[#C75A14] shrink-0 shadow-sm">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#FFF2E8] text-[#C75A14] border border-[#F2B994] mb-1">
                <Sparkles className="w-3 h-3" />
                <span>Next Career Step</span>
              </div>
              <h3 className="text-lg sm:text-xl font-black text-stone-900 leading-tight">
                Want to Further Your Marketable Skills?
              </h3>
            </div>
          </div>

          {onGoToUpskilling && (
            <button
              type="button"
              id="resume-view-upskilling-btn"
              onClick={onGoToUpskilling}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white hover:bg-[#FFF2E8] text-[#C75A14] border-2 border-[#C75A14] rounded-2xl font-black text-xs sm:text-sm shadow-md hover:shadow-lg transition cursor-pointer self-start sm:self-center shrink-0 active:scale-95"
            >
              <span>Explore Free Upskilling</span>
              <ArrowRight className="w-4 h-4 text-[#C75A14]" />
            </button>
          )}
        </div>

        <p className="text-sm text-stone-700 leading-relaxed">
          While your transferable resume highlights your existing strengths for <strong>{resume.targetRole}</strong>, you can also access 100% tuition-free degree completion (like <strong>CUNY Reconnect</strong> for NY residents aged 25–55), free tech training cohorts (<strong>Per Scholas</strong>), and certified trade programs (<strong>BWI</strong>).
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-xs">
            <strong className="text-stone-900 block font-bold">🎓 CUNY Reconnect</strong>
            <span className="text-stone-600 text-[11px]">120+ associate degrees with zero tuition, books, or fees.</span>
          </div>
          <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-xs">
            <strong className="text-stone-900 block font-bold">💻 Per Scholas Tech</strong>
            <span className="text-stone-600 text-[11px]">Free IT Support, Cloud & Cybersecurity bootcamps.</span>
          </div>
          <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-xs">
            <strong className="text-stone-900 block font-bold">🛠️ Brooklyn Workforce</strong>
            <span className="text-stone-600 text-[11px]">Hands-on trade skills, cabling, CDL driving & building ops.</span>
          </div>
        </div>
      </div>

      {/* Bottom Sticky Action Bar */}
      <div className="no-print flex flex-col sm:flex-row items-center justify-between gap-3 p-4 bg-[#FFFDF9] border border-[#C75A14]/20 rounded-2xl shadow-md w-full max-w-4xl mx-auto">
        <button
          type="button"
          onClick={onEditExperience}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-stone-700 hover:text-stone-900 transition cursor-pointer"
        >
          <SlidersHorizontal className="w-4 h-4 text-[#C75A14]" />
          <span>Adjust Background & Re-tailor</span>
        </button>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          <button
            type="button"
            onClick={onStartOver}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-stone-700 hover:text-[#C75A14] bg-stone-100 hover:bg-stone-200 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>New Resume</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadPdf}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-black text-xs sm:text-sm bg-white hover:bg-[#FFF2E8] text-[#C75A14] border-2 border-[#C75A14] shadow-md hover:shadow-lg transition cursor-pointer active:scale-95"
          >
            <Download className="w-4 h-4" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
};
