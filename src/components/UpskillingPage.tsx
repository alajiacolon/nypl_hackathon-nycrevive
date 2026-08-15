import React from 'react';
import {
  GraduationCap,
  ExternalLink,
  Laptop,
  Hammer,
  CheckCircle2,
  Sparkles,
  Building2,
  ArrowRight,
  ShieldCheck,
  Award,
  BookOpen,
  MapPin,
  Clock,
  DollarSign,
  FileText
} from 'lucide-react';

interface UpskillingPageProps {
  onGoToResumeTailor: () => void;
}

export const UpskillingPage: React.FC<UpskillingPageProps> = ({ onGoToResumeTailor }) => {
  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Top Banner / Explanation */}
      <div className="bg-[#FFFDF9] text-stone-900 p-6 sm:p-8 rounded-3xl border border-[#C75A14]/20 shadow-md space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#FFF2E8] text-[#C75A14] border border-[#F2B994]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Career Growth & Education Resources</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-stone-900">
              Free & Low-Cost Upskilling Programs
            </h2>
          </div>
          <button
            type="button"
            onClick={onGoToResumeTailor}
            className="self-start sm:self-center px-4 py-2.5 bg-[#C75A14] hover:bg-[#A84708] text-white rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 shadow-sm transition cursor-pointer shrink-0"
          >
            <FileText className="w-4 h-4" />
            <span>Go to Resume Tailor</span>
          </button>
        </div>

        <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
          Looking to pivot your career or expand your toolkit? This is a curated list of{' '}
          <strong className="text-stone-900 font-bold">free or low-cost options</strong> for those
          wishing to gain new marketable skills, earn industry-recognized credentials, or complete a
          degree in New York.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div className="bg-stone-50 p-3 rounded-xl border border-stone-200 flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 font-bold">
              <DollarSign className="w-4 h-4" />
            </div>
            <div className="text-xs">
              <span className="font-bold text-stone-900 block">$0 Tuition Options</span>
              <span className="text-stone-500">Fully funded programs</span>
            </div>
          </div>

          <div className="bg-stone-50 p-3 rounded-xl border border-stone-200 flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-900 flex items-center justify-center shrink-0 font-bold">
              <Award className="w-4 h-4" />
            </div>
            <div className="text-xs">
              <span className="font-bold text-stone-900 block">Accredited & Certified</span>
              <span className="text-stone-500">Degrees & industry credentials</span>
            </div>
          </div>

          <div className="bg-stone-50 p-3 rounded-xl border border-stone-200 flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-sky-100 text-sky-900 flex items-center justify-center shrink-0 font-bold">
              <Building2 className="w-4 h-4" />
            </div>
            <div className="text-xs">
              <span className="font-bold text-stone-900 block">Employer Pipelines</span>
              <span className="text-stone-500">Direct hiring pathways in NYC</span>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 1: CUNY Reconnect Program */}
      <section
        id="cuny-reconnect"
        className="bg-[#FFFDF9] border border-[#C75A14]/20 rounded-3xl p-6 sm:p-8 shadow-md space-y-6"
      >
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 border-b border-stone-200 pb-5">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#C75A14] flex items-center justify-center text-white shrink-0 shadow-md shadow-[#C75A14]/20">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#FFF2E8] text-[#C75A14] border border-[#F2B994]">
                  Higher Education & Degrees
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                  100% Tuition, Books & Fees Covered
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight">
                CUNY Reconnect Program
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 font-medium mt-0.5">
                City University of New York (CUNY) Degree Completion & Upskilling Initiative
              </p>
            </div>
          </div>

          <a
            href="https://www.cuny.edu/reconnect/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#C75A14] hover:bg-[#A84708] text-white rounded-xl text-xs sm:text-sm font-bold shadow-sm transition cursor-pointer self-start md:self-center shrink-0"
          >
            <span>Visit CUNY Reconnect</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Highlighted Callout Box */}
        <div className="bg-[#FFF2E8] border-2 border-[#F2B994] p-4 sm:p-5 rounded-2xl space-y-2">
          <div className="flex items-center gap-2 text-[#C75A14] font-bold text-xs uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-[#C75A14]" />
            <span>Eligibility & Full Coverage Notice</span>
          </div>
          <p className="text-sm sm:text-base text-stone-900 font-semibold leading-relaxed">
            New York State residents aged 25–55 are eligible to enroll in one of 120+ high-demand
            associate degree programs for free, with tuition, books, and fees fully covered.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm text-stone-700">
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#C75A14] uppercase tracking-wider">
              What The Program Offers
            </h4>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>
                  <strong>120+ High-Demand Associate Degrees:</strong> Healthcare, Technology, Business,
                  Engineering, Social Work, and Applied Sciences.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>
                  <strong>Comprehensive Financial Support:</strong> Zero out-of-pocket costs for tuition,
                  mandatory student fees, and essential textbooks.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>
                  <strong>Personalized Reconnect Navigators:</strong> Dedicated one-on-one advisors to help
                  evaluate prior college credits, navigate admissions, and build flexible schedules.
                </span>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#C75A14] uppercase tracking-wider">
              Who Is Eligible & How To Start
            </h4>
            <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 space-y-2 text-xs text-stone-700">
              <div className="flex items-center gap-2 text-stone-900 font-bold">
                <Clock className="w-3.5 h-3.5 text-[#C75A14]" />
                <span>Target Age: 25 to 55 Years Old</span>
              </div>
              <div className="flex items-center gap-2 text-stone-900 font-bold">
                <MapPin className="w-3.5 h-3.5 text-[#C75A14]" />
                <span>Location: New York State Resident</span>
              </div>
              <p className="text-stone-600 pt-1 leading-relaxed">
                Whether you earned college credits in the past and paused, or are looking to start
                your first college degree to access higher-paying careers, CUNY Reconnect is designed for
                working adults.
              </p>
              <div className="pt-2">
                <a
                  href="https://www.cuny.edu/reconnect/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#C75A14] hover:underline inline-flex items-center gap-1"
                >
                  Explore eligible programs on CUNY.edu <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Per Scholas for Tech Training */}
      <section
        id="per-scholas"
        className="bg-[#FFFDF9] border border-[#C75A14]/20 rounded-3xl p-6 sm:p-8 shadow-md space-y-6"
      >
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 border-b border-stone-200 pb-5">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-sky-700 flex items-center justify-center text-white shrink-0 shadow-md shadow-sky-700/20">
              <Laptop className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-50 text-sky-800 border border-sky-200">
                  Technology & IT Training
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                  Tuition-Free Bootcamps
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight">
                Per Scholas (New York)
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 font-medium mt-0.5">
                Tuition-Free Technology Training & Employer Placement
              </p>
            </div>
          </div>

          <a
            href="https://perscholas.org/locations/new-york/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-sky-700 hover:bg-sky-800 text-white rounded-xl text-xs sm:text-sm font-bold shadow-sm transition cursor-pointer self-start md:self-center shrink-0"
          >
            <span>Visit Per Scholas NY</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
          <strong className="text-stone-900 font-bold">Per Scholas</strong> offers tuition-free,
          rigorous technology training tracks designed to help individuals launch high-growth careers in IT,
          cybersecurity, software development, and cloud computing—paired with career coaching and direct
          connections to hiring employers across the NYC metropolitan area.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm text-stone-700">
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-sky-800 uppercase tracking-wider">
              Popular Training Tracks in NYC
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 font-semibold text-stone-800">
                • IT Support & CompTIA A+
              </div>
              <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 font-semibold text-stone-800">
                • Cybersecurity & CySA+
              </div>
              <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 font-semibold text-stone-800">
                • AWS Cloud & DevOps
              </div>
              <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 font-semibold text-stone-800">
                • Software Engineering
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold text-sky-800 uppercase tracking-wider">
              Key Program Advantages
            </h4>
            <ul className="space-y-2 text-xs text-stone-700">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>
                  <strong>Zero Tuition & Exam Costs:</strong> Training is 100% tuition-free, and industry
                  certification exam fees are covered.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>
                  <strong>NYC Campuses:</strong> In-person and hybrid cohorts available in the Bronx and
                  Brooklyn.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>
                  <strong>Career Placement Support:</strong> Direct interview pipelines with hundreds of
                  enterprise tech employers in New York.
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-sky-50/70 p-4 rounded-xl border border-sky-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-sky-900 font-medium">
            <BookOpen className="w-4 h-4 text-sky-700 shrink-0" />
            <span>Explore course schedules, prerequisite details, and upcoming cohort application deadlines.</span>
          </div>
          <a
            href="https://perscholas.org/locations/new-york/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-800 font-bold hover:underline inline-flex items-center gap-1 shrink-0"
          >
            Apply at Per Scholas NY <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </section>

      {/* SECTION 3: Brooklyn Workforce Innovations (BWI) for Trade Skills */}
      <section
        id="bwi-trade-skills"
        className="bg-[#FFFDF9] border border-[#C75A14]/20 rounded-3xl p-6 sm:p-8 shadow-md space-y-6"
      >
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 border-b border-stone-200 pb-5">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-800 flex items-center justify-center text-white shrink-0 shadow-md shadow-amber-800/20">
              <Hammer className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-900 border border-amber-200">
                  Trade & Skilled Workforce Training
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                  Free Hands-On Training
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight">
                Brooklyn Workforce Innovations (BWI)
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 font-medium mt-0.5">
                Skilled Trades, Transportation, Telecommunications, and Media Production
              </p>
            </div>
          </div>

          <a
            href="https://bwiny.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-amber-800 hover:bg-amber-900 text-white rounded-xl text-xs sm:text-sm font-bold shadow-sm transition cursor-pointer self-start md:self-center shrink-0"
          >
            <span>Visit BWI Official Website</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
          <strong className="text-stone-900 font-bold">Brooklyn Workforce Innovations (BWI)</strong> empowers
          unemployed and underemployed New Yorkers through free, sector-specific job training programs that
          lead to stable employment with opportunities for long-term career advancement across vital trades.
        </p>

        <div className="space-y-3">
          <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wider">
            Signature BWI Sector Training Programs
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200 space-y-1">
              <span className="font-bold text-stone-900 block">Brooklyn Networks</span>
              <p className="text-stone-600 text-[11px]">
                Low-voltage cabling, telecommunications wiring, and voice & data network infrastructure.
              </p>
            </div>

            <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200 space-y-1">
              <span className="font-bold text-stone-900 block">Red Hook on the Road</span>
              <p className="text-stone-600 text-[11px]">
                Commercial Driver's License (CDL Class B/B-PS) training for bus, truck, and transit careers.
              </p>
            </div>

            <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200 space-y-1">
              <span className="font-bold text-stone-900 block">Brooklyn Woods</span>
              <p className="text-stone-600 text-[11px]">
                Custom woodworking, architectural cabinetry fabrication, and sustainable wood finishes.
              </p>
            </div>

            <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200 space-y-1">
              <span className="font-bold text-stone-900 block">Made in NY Production</span>
              <p className="text-stone-600 text-[11px]">
                Production assistant training for television and feature film productions shooting in NYC.
              </p>
            </div>

            <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200 space-y-1">
              <span className="font-bold text-stone-900 block">Green Building & Maintenance</span>
              <p className="text-stone-600 text-[11px]">
                Building operations, electrical basics, plumbing, HVAC maintenance, and energy efficiency.
              </p>
            </div>

            <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200 space-y-1">
              <span className="font-bold text-stone-900 block">Job Placement & Retention</span>
              <p className="text-stone-600 text-[11px]">
                Ongoing alumni support, wage progression tracking, and direct union/employer hiring ties.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-amber-50/70 p-4 rounded-xl border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-amber-950 font-medium">
            <Award className="w-4 h-4 text-amber-800 shrink-0" />
            <span>Discover program eligibility, information session dates, and orientation details.</span>
          </div>
          <a
            href="https://bwiny.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-900 font-bold hover:underline inline-flex items-center gap-1 shrink-0"
          >
            Apply at bwiny.org <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </section>

      {/* Bottom CTA to Return to Resume Tailor */}
      <div className="bg-[#FFFDF9] border border-[#C75A14]/20 rounded-2xl p-6 shadow-md text-center space-y-3">
        <h4 className="text-base sm:text-lg font-bold text-stone-900">
          Already Have Skills or Ready to Reposition Your Resume?
        </h4>
        <p className="text-xs sm:text-sm text-stone-600 max-w-xl mx-auto">
          Use the NYC Revive AI engine to translate your past work experience into an ATS-optimized,
          targeted resume for 15 in-demand roles across tech, operations, trades, and business.
        </p>
        <div className="pt-1">
          <button
            type="button"
            onClick={onGoToResumeTailor}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#C75A14] hover:bg-[#A84708] text-white rounded-xl text-xs sm:text-sm font-bold shadow-md shadow-black/20 transition cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            <span>Open Resume Tailor Tool</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
