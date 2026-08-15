import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Header } from './components/Header';
import { StepIndicator } from './components/StepIndicator';
import { PresetBar } from './components/PresetBar';
import { Step1Experience } from './components/Step1Experience';
import { Step2Role } from './components/Step2Role';
import { ResumePreview } from './components/ResumePreview';
import { LoadingOverlay } from './components/LoadingOverlay';
import { UpskillingPage } from './components/UpskillingPage';
import { UserInputData, TailoredResumeResult, SamplePreset } from './types';
import { SAMPLE_PRESETS } from './data/presets';
import { Sparkles, HelpCircle, CheckCircle2, ShieldCheck, Rocket } from 'lucide-react';

export default function App() {
  const [activePage, setActivePage] = useState<'resume' | 'upskilling'>('resume');
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [activePresetId, setActivePresetId] = useState<string | undefined>(undefined);
  const [showPresetsBar, setShowPresetsBar] = useState<boolean>(true);

  // Form input data
  const [formData, setFormData] = useState<UserInputData>({
    name: '',
    contactInfo: '',
    workExperience: '',
    skills: '',
    education: '',
    targetRole: '',
  });

  // Tailoring state
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generatedResume, setGeneratedResume] = useState<TailoredResumeResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleInputChange = (field: keyof UserInputData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errorMessage) setErrorMessage(null);
  };

  const handleSelectPreset = (preset: SamplePreset) => {
    setActivePresetId(preset.id);
    setFormData({
      name: preset.name,
      contactInfo: preset.contactInfo,
      workExperience: preset.workExperience,
      skills: preset.skills,
      education: preset.education,
      targetRole: preset.targetRole,
    });
    showToast(`Loaded sample: ${preset.currentRole} → ${preset.targetRole}`);
  };

  const handleStep1Next = () => {
    if (!formData.workExperience || formData.workExperience.trim().length < 15) {
      setErrorMessage('Please provide your work experience before proceeding to Step 2.');
      return;
    }
    setErrorMessage(null);
    setCurrentStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStep2SelectRole = (roleTitle: string) => {
    setFormData((prev) => ({ ...prev, targetRole: roleTitle }));
    if (errorMessage) setErrorMessage(null);
  };

  // Step Indicator navigation click handler
  const handleStepNavigation = (targetStepNumber: number) => {
    if (targetStepNumber === currentStep) return;

    if (targetStepNumber === 1) {
      setCurrentStep(1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (targetStepNumber === 2) {
      if (!formData.workExperience || formData.workExperience.trim().length < 15) {
        setErrorMessage('Please enter your work experience in Step 1 first.');
        return;
      }
      setErrorMessage(null);
      setCurrentStep(2);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (targetStepNumber === 3) {
      if (!generatedResume) {
        if (!formData.targetRole) {
          setErrorMessage('Please choose your target role and generate your resume first.');
        } else {
          setErrorMessage('Please click "Tailor My Resume" in Step 2 to generate your resume.');
        }
        return;
      }
      setErrorMessage(null);
      setCurrentStep(3);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
  };

  const handleGenerateResume = async () => {
    if (!formData.workExperience || formData.workExperience.trim().length < 15) {
      setErrorMessage('Please provide at least a brief work experience description.');
      setCurrentStep(1);
      return;
    }

    if (!formData.targetRole) {
      setErrorMessage('Please choose your target role from the list.');
      return;
    }

    setIsGenerating(true);
    setErrorMessage(null);

    try {
      const response = await fetch('/api/tailor-resume', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson.error || `Server responded with status ${response.status}`);
      }

      const json = await response.json();
      const result: TailoredResumeResult = json.data || json;
      setGeneratedResume(result);
      setCurrentStep(3);
      window.scrollTo({ top: 0, behavior: 'smooth' });

      // Trigger celebratory confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#C75A14', '#D97706', '#F59E0B', '#10B981'],
        });
      } catch (e) {
        // Confetti is optional
      }
    } catch (err: any) {
      console.error('Resume generation failed:', err);
      setErrorMessage(
        err.message || 'Failed to tailor resume. Please review your input and try again.'
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleStartOver = () => {
    if (
      window.confirm(
        'Start over with a fresh resume? All current inputs and generated content will be reset.'
      )
    ) {
      setFormData({
        name: '',
        contactInfo: '',
        workExperience: '',
        skills: '',
        education: '',
        targetRole: '',
      });
      setGeneratedResume(null);
      setActivePresetId(undefined);
      setErrorMessage(null);
      setCurrentStep(1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleEditExperience = () => {
    setCurrentStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#C75A14] text-stone-900 selection:bg-[#FFF2E8] selection:text-[#C75A14] font-sans antialiased overflow-x-hidden">
      {/* Loading Overlay with Progress during AI Tailoring */}
      {isGenerating && <LoadingOverlay targetRole={formData.targetRole} />}

      {/* Floating Notification Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-stone-900 text-white px-4 py-2.5 rounded-xl text-xs font-semibold shadow-2xl flex items-center gap-2 border border-stone-700 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <CheckCircle2 className="w-4 h-4 text-amber-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Navigation Header */}
      <Header
        activePage={activePage}
        onNavigate={(page) => {
          setActivePage(page);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onLoadPresetClick={() => {
          if (activePage !== 'resume') {
            setActivePage('resume');
            setCurrentStep(1);
            setShowPresetsBar(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else if (currentStep !== 1) {
            setCurrentStep(1);
            setShowPresetsBar(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
            setShowPresetsBar((prev) => !prev);
          }
        }}
        onLogoClick={() => {
          setActivePage('resume');
          handleStepNavigation(1);
        }}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8">
        {activePage === 'upskilling' ? (
          <UpskillingPage
            onGoToResumeTailor={() => {
              setActivePage('resume');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        ) : (
          <>
            {/* Step Indicator */}
            <StepIndicator
              currentStep={currentStep}
              onStepClick={handleStepNavigation}
              canNavigateToStep2={formData.workExperience.trim().length >= 15}
              canNavigateToStep3={Boolean(generatedResume)}
            />

            {/* Instant Demo Presets Bar (Only visible on Step 1: Enter Experience) */}
            {showPresetsBar && currentStep === 1 && (
              <PresetBar
                onSelectPreset={handleSelectPreset}
                activePresetId={activePresetId}
              />
            )}

            {/* Global Error Banner if any */}
            {errorMessage && (
              <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-red-500 mt-1.5 shrink-0" />
                  <div className="space-y-0.5">
                    <strong className="font-bold">Attention Needed:</strong>
                    <p className="text-red-700">{errorMessage}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  {currentStep === 2 && (
                    <button
                      type="button"
                      onClick={handleGenerateResume}
                      className="px-3 py-1.5 bg-red-700 hover:bg-red-800 text-white rounded-lg font-bold text-xs transition cursor-pointer"
                    >
                      Retry Generation
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setErrorMessage(null)}
                    className="px-2.5 py-1.5 bg-white border border-red-200 hover:bg-red-100/50 text-red-700 rounded-lg text-xs font-semibold transition cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            )}

            {/* STEP 1: Enter Experience */}
            {currentStep === 1 && (
              <Step1Experience
                data={formData}
                onChange={handleInputChange}
                onNext={handleStep1Next}
                errorMessage={errorMessage}
              />
            )}

            {/* STEP 2: Choose Target Role */}
            {currentStep === 2 && (
              <Step2Role
                selectedRole={formData.targetRole}
                onSelectRole={handleStep2SelectRole}
                onBack={() => setCurrentStep(1)}
                onGenerate={handleGenerateResume}
                isGenerating={isGenerating}
                errorMessage={errorMessage}
              />
            )}

            {/* STEP 3: Tailored Resume & Transferable Skills */}
            {currentStep === 3 && generatedResume && (
              <ResumePreview
                resume={generatedResume}
                onStartOver={handleStartOver}
                onEditExperience={handleEditExperience}
                onGoToUpskilling={() => {
                  setActivePage('upskilling');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="no-print border-t border-[#C75A14]/20 bg-[#FFFDF9] py-8 mt-12 text-xs text-stone-600 shadow-md">
        <div className="max-w-5xl mx-auto px-4 space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-[#C75A14] rounded-md flex items-center justify-center text-white font-bold text-xs shadow-xs">
                <Rocket className="w-3.5 h-3.5 -rotate-45" />
              </div>
              <span className="font-bold text-stone-900 font-sans">
                NYC<span className="text-[#C75A14]">REVIVE</span>
              </span>
              <span>•</span>
              <span>Transferable Career Transition Platform</span>
            </div>

            <div className="flex items-center gap-3 text-stone-500">
              <span className="flex items-center gap-1 text-[#C75A14] font-medium">
                <Sparkles className="w-3.5 h-3.5 text-[#C75A14]" />
                Powered by AI
              </span>
              <span>•</span>
              <span>ATS Compatible Formats</span>
            </div>
          </div>

          <div className="pt-3 border-t border-stone-200 text-stone-500 text-[11px] leading-relaxed text-center sm:text-left">
            <p>
              <strong>AI Disclaimer:</strong> NYC Revive is powered by generative artificial intelligence. While designed to help translate your transferable skills and draft resumes, AI models can make mistakes, hallucinate details, or produce inaccurate suggestions. Always review and verify all generated content before submitting job applications.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
