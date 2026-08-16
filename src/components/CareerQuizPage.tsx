import React, { useState } from 'react';
import {
  Compass,
  Sparkles,
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  RefreshCw,
  Target,
  Briefcase,
  Layers,
  HeartHandshake,
  Cpu,
  GraduationCap,
  ChevronRight,
  Award,
} from 'lucide-react';
import { ROLE_PROFILES } from '../data/roleProfiles';

interface CareerQuizPageProps {
  onSelectRoleAndTailor: (roleTitle: string) => void;
  onGoToUpskilling: () => void;
}

interface QuizQuestion {
  id: number;
  question: string;
  subtitle: string;
  options: {
    label: string;
    description: string;
    category: string;
    suggestedRole: string;
    icon: string;
  }[];
}

const SAMPLE_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'When you reflect on your favorite workdays, what were you doing?',
    subtitle: 'Choose what gives you the most natural energy and satisfaction.',
    options: [
      {
        label: 'Troubleshooting & Fixing Broken Things',
        description: 'Diagnosing system issues, finding bugs, organizing software, or configuring tech tools.',
        category: 'Technology & IT Support',
        suggestedRole: 'IT Support Specialist',
        icon: 'Cpu',
      },
      {
        label: 'Organizing Chaos & Running Workflows',
        description: 'Creating spreadsheets, coordinating schedules, tracking checklists, and managing logistics.',
        category: 'Business & Management',
        suggestedRole: 'Operations Coordinator',
        icon: 'Layers',
      },
      {
        label: 'Solving Customer Problems & Building Relationships',
        description: 'Helping clients de-escalate tension, coaching users, and driving positive outcomes.',
        category: 'Client Success & People',
        suggestedRole: 'Customer Success Specialist',
        icon: 'HeartHandshake',
      },
      {
        label: 'Analyzing Numbers & Spotting Patterns',
        description: 'Digging into metrics, creating reports, and finding insights to back up decisions.',
        category: 'Data & Analytics',
        suggestedRole: 'Data Analyst',
        icon: 'Target',
      },
    ],
  },
  {
    id: 2,
    question: 'What is your top priority in your next career chapter?',
    subtitle: 'Understanding your pivot goal helps align the best career trajectory.',
    options: [
      {
        label: 'Clear Upward Mobility & Technical Skill Growth',
        description: 'I want a high-demand ladder with recognized industry certifications.',
        category: 'Technology & IT Support',
        suggestedRole: 'Junior Cybersecurity Analyst',
        icon: 'Award',
      },
      {
        label: 'Stability, Structure & Predictable Project Ownership',
        description: 'I want reliable team operations, defined milestones, and cross-functional leadership.',
        category: 'Business & Management',
        suggestedRole: 'Project Coordinator',
        icon: 'Layers',
      },
      {
        label: 'Impact, Human Connection & Collaboration',
        description: 'I want to work closely with people, onboard new hires or clients, and advocate for users.',
        category: 'Client Success & People',
        suggestedRole: 'Talent Acquisition Coordinator',
        icon: 'HeartHandshake',
      },
      {
        label: 'Creative Strategy, Storytelling & Brand Growth',
        description: 'I want to write content, manage campaigns, and engage digital audiences.',
        category: 'Marketing & Digital Strategy',
        suggestedRole: 'Digital Marketing Specialist',
        icon: 'Sparkles',
      },
    ],
  },
  {
    id: 3,
    question: 'How do you prefer to handle complex challenges?',
    subtitle: 'Your natural problem-solving instinct translates directly into in-demand roles.',
    options: [
      {
        label: 'Hands-on experimentation and step-by-step root-cause diagnostics.',
        description: 'Isolate variables, test theories, and verify the fix works reliably.',
        category: 'Technology & IT Support',
        suggestedRole: 'Help Desk Technician',
        icon: 'Cpu',
      },
      {
        label: 'Building a system or standard operating procedure so it never happens again.',
        description: 'Document instructions, streamline templates, and train team members.',
        category: 'Business & Management',
        suggestedRole: 'Business Operations Analyst',
        icon: 'Layers',
      },
      {
        label: 'Active listening, empathy, and clear empathetic negotiation.',
        description: 'Understand everyone’s perspective and negotiate an agreeable solution.',
        category: 'Client Success & People',
        suggestedRole: 'Account Manager',
        icon: 'HeartHandshake',
      },
      {
        label: 'Building dashboards or data models to quantify the impact.',
        description: 'Translate raw numbers into visual charts and strategic recommendations.',
        category: 'Data & Analytics',
        suggestedRole: 'Junior Data Scientist',
        icon: 'Target',
      },
    ],
  },
];

export const CareerQuizPage: React.FC<CareerQuizPageProps> = ({
  onSelectRoleAndTailor,
  onGoToUpskilling,
}) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [quizCompleted, setQuizCompleted] = useState<boolean>(false);

  const handleSelectOption = (questionId: number, optionIndex: number) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const isAllAnswered = SAMPLE_QUESTIONS.every((q) => selectedAnswers[q.id] !== undefined);

  const calculateResult = () => {
    // Tally selected categories
    const categoryCount: Record<string, number> = {};
    const roleCandidates: string[] = [];

    SAMPLE_QUESTIONS.forEach((q) => {
      const selectedIndex = selectedAnswers[q.id];
      if (selectedIndex !== undefined) {
        const option = q.options[selectedIndex];
        categoryCount[option.category] = (categoryCount[option.category] || 0) + 1;
        roleCandidates.push(option.suggestedRole);
      }
    });

    // Primary role suggestion
    const topRole = roleCandidates[0] || 'Operations Coordinator';
    const topRoleProfile = ROLE_PROFILES.find((r) => r.title === topRole) || ROLE_PROFILES[0];

    return {
      topRole,
      topRoleProfile,
      otherMatches: ROLE_PROFILES.filter((r) => r.title !== topRole).slice(0, 3),
    };
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setQuizCompleted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const result = quizCompleted ? calculateResult() : null;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Development Status Notice Banner */}
      <div className="bg-amber-50/90 border border-amber-200/90 rounded-2xl p-4 sm:p-5 text-stone-900 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-amber-100 border border-amber-200 text-amber-800 flex items-center justify-center shrink-0 mt-0.5">
            <AlertCircle className="w-5 h-5 text-amber-800" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wide bg-amber-100 text-amber-900 rounded-md border border-amber-300/80">
                In Active Development
              </span>
              <h3 className="text-sm font-bold text-stone-900">Career Explorer Quiz (Preview Beta)</h3>
            </div>
            <p className="text-xs text-stone-700 leading-relaxed max-w-2xl">
              Feeling lost or unsure of your next career move? This interactive discovery tool is being built to help pivoters uncover where their transferable strengths shine best. Test our prototype assessment below!
            </p>
          </div>
        </div>
        <div className="shrink-0 flex items-center gap-2">
          <button
            type="button"
            onClick={onGoToUpskilling}
            className="px-3 py-1.5 bg-white hover:bg-stone-50 border border-amber-200 text-stone-800 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <GraduationCap className="w-3.5 h-3.5 text-[#C75A14]" />
            <span>Browse Training</span>
          </button>
        </div>
      </div>

      {/* Hero Introduction Card */}
      <div className="bg-[#FFFDF9] rounded-3xl p-6 sm:p-8 border border-[#C75A14]/20 shadow-xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-stone-200">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF2E8] border border-[#F2B994] text-[#C75A14] text-xs font-bold">
              <Compass className="w-4 h-4 text-[#C75A14]" />
              <span>Career Pivot Discovery Engine</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Not Sure What You Want To Do Next?
            </h2>
            <p className="text-sm text-stone-700 leading-relaxed">
              Pivoting careers can feel overwhelming when you don't have a specific job title in mind. This explorer analyzes your problem-solving style, favorite workflows, and intrinsic motivations to match you with high-growth NYC roles where your past experience is an asset.
            </p>
          </div>

          <div className="bg-stone-100 p-4 rounded-2xl border border-stone-200 text-xs text-stone-700 space-y-2 shrink-0 md:w-64">
            <div className="flex items-center gap-2 font-bold text-stone-900">
              <Target className="w-4 h-4 text-[#C75A14]" />
              <span>How It Works</span>
            </div>
            <ul className="space-y-1.5 text-[11px] text-stone-600">
              <li className="flex items-start gap-1.5">
                <span className="text-[#C75A14] font-bold">1.</span> Answer 3 quick workstyle questions
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-[#C75A14] font-bold">2.</span> Discover aligned pivot archetypes
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-[#C75A14] font-bold">3.</span> Tailor your resume in 1 click
              </li>
            </ul>
          </div>
        </div>

        {/* Quiz Content or Results */}
        {!quizCompleted ? (
          <div className="space-y-8 pt-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#C75A14]">
                  Interactive Prototype
                </span>
                <span className="text-stone-400">•</span>
                <span className="text-xs text-stone-500 font-medium">
                  {Object.keys(selectedAnswers).length} of {SAMPLE_QUESTIONS.length} Answered
                </span>
              </div>
              {Object.keys(selectedAnswers).length > 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs font-semibold text-stone-500 hover:text-stone-800 flex items-center gap-1 transition cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Reset Answers</span>
                </button>
              )}
            </div>

            {/* Questions List */}
            <div className="space-y-6">
              {SAMPLE_QUESTIONS.map((q, qIndex) => {
                const selectedIdx = selectedAnswers[q.id];
                return (
                  <div
                    key={q.id}
                    className="p-5 sm:p-6 rounded-2xl bg-stone-50/80 border border-stone-200/90 space-y-4 hover:border-stone-300 transition"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-[#C75A14] text-white font-bold text-xs flex items-center justify-center">
                          {qIndex + 1}
                        </span>
                        <h4 className="text-base font-bold text-stone-900">{q.question}</h4>
                      </div>
                      <p className="text-xs text-stone-600 pl-8">{q.subtitle}</p>
                    </div>

                    {/* Options Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pl-0 sm:pl-8">
                      {q.options.map((option, optIdx) => {
                        const isSelected = selectedIdx === optIdx;
                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() => handleSelectOption(q.id, optIdx)}
                            className={`p-4 rounded-xl text-left border transition-all cursor-pointer flex flex-col justify-between gap-2 relative ${
                              isSelected
                                ? 'bg-[#FFF2E8] border-[#C75A14] ring-2 ring-[#C75A14]/20 shadow-sm'
                                : 'bg-white border-stone-200 hover:border-stone-300 hover:bg-stone-50/50'
                            }`}
                          >
                            <div className="space-y-1.5">
                              <div className="flex items-center justify-between gap-2">
                                <span
                                  className={`text-xs font-bold ${
                                    isSelected ? 'text-[#C75A14]' : 'text-stone-900'
                                  }`}
                                >
                                  {option.label}
                                </span>
                                {isSelected && (
                                  <CheckCircle2 className="w-4 h-4 text-[#C75A14] shrink-0" />
                                )}
                              </div>
                              <p className="text-[11px] text-stone-600 leading-relaxed">
                                {option.description}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Submission / Completion Action */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-stone-200">
              <div className="text-xs text-stone-600">
                {isAllAnswered ? (
                  <span className="text-emerald-700 font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    All questions answered! Click below to see your career match.
                  </span>
                ) : (
                  <span>Please answer all 3 questions to generate your recommended pivot paths.</span>
                )}
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  disabled={!isAllAnswered}
                  onClick={() => {
                    setQuizCompleted(true);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-xs tracking-wide flex items-center justify-center gap-2 transition cursor-pointer shadow-md ${
                    isAllAnswered
                      ? 'bg-[#C75A14] text-white hover:bg-[#A84708] shadow-[#C75A14]/30'
                      : 'bg-stone-200 text-stone-400 cursor-not-allowed'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Reveal My Recommended Roles</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* QUIZ RESULTS VIEW */
          result && (
            <div className="space-y-8 pt-2 animate-in fade-in duration-300">
              {/* Primary Recommended Match */}
              <div className="p-6 sm:p-8 rounded-2xl bg-linear-to-br from-[#FFF2E8] via-[#FFFDF9] to-amber-50 border-2 border-[#C75A14]/40 shadow-lg space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-[#C75A14] text-white shadow-xs">
                      <Award className="w-3.5 h-3.5" />
                      Top Recommended Match
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-slate-900">
                      {result.topRoleProfile.title}
                    </h3>
                    <p className="text-xs font-semibold text-stone-600">
                      Category: {result.topRoleProfile.category}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectRoleAndTailor(result.topRoleProfile.title)}
                    className="px-5 py-3 bg-[#C75A14] hover:bg-[#A84708] text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer shadow-md shadow-[#C75A14]/30 shrink-0"
                  >
                    <Briefcase className="w-4 h-4" />
                    <span>Tailor My Resume for This Role</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-sm text-stone-800 leading-relaxed">
                  {result.topRoleProfile.description}
                </p>

                {/* Core Competencies & Transferable Strengths */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#C75A14]/20">
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#C75A14]">
                      Core Competencies You Will Use:
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {result.topRoleProfile.coreCompetencies.map((comp, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-lg bg-white border border-[#C75A14]/20 text-[11px] font-semibold text-stone-800 shadow-xs"
                        >
                          {comp}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#C75A14]">
                      Why Your Experience Fits:
                    </h4>
                    <ul className="space-y-1 text-xs text-stone-700">
                      {result.topRoleProfile.transferableStrengthsToHighlight.map((strength, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#C75A14] mt-0.5 shrink-0" />
                          <span>{strength}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Other Strong Pivot Pathways */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-bold text-stone-900 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#C75A14]" />
                    <span>Other Strong Pivot Options to Explore</span>
                  </h4>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-xs font-semibold text-stone-600 hover:text-stone-900 flex items-center gap-1 cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Retake Quiz</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {result.otherMatches.map((role) => (
                    <div
                      key={role.id}
                      className="p-5 rounded-2xl bg-stone-50 border border-stone-200 flex flex-col justify-between gap-4 hover:border-stone-300 transition"
                    >
                      <div className="space-y-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500">
                          {role.category}
                        </span>
                        <h5 className="text-base font-bold text-stone-900">{role.title}</h5>
                        <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed">
                          {role.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-stone-200 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectRoleAndTailor(role.title)}
                          className="w-full py-2 bg-white hover:bg-[#FFF2E8] text-stone-800 hover:text-[#C75A14] border border-stone-300 hover:border-[#C75A14] rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <span>Select & Tailor</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Free Upskilling Next Step Card */}
              <div className="p-5 rounded-2xl bg-stone-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="space-y-1 text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-2">
                    <GraduationCap className="w-4 h-4 text-amber-400" />
                    <h4 className="text-sm font-bold text-white">Need formal certifications for this role?</h4>
                  </div>
                  <p className="text-xs text-stone-400">
                    Explore tuition-free NYC training pipelines (CUNY Tech Prep, Per Scholas, TechFinder) to gain fast credentials.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onGoToUpskilling}
                  className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-xs rounded-xl transition cursor-pointer shrink-0"
                >
                  View Upskilling Directory
                </button>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
};
