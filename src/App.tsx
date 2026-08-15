import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Header } from './components/Header';
import { StepIndicator } from './components/StepIndicator';
import { PresetBar } from './components/PresetBar';
import { Step1Experience } from './components/Step1Experience';
import { Step2Role } from './components/Step2Role';
import { ResumePreview } from './components/ResumePreview';
import { LoadingOverlay } from './components/LoadingOverlay';
import { UserInputData, TailoredResumeResult, SamplePreset } from './types';
import { SAMPLE_PRESETS } from './data/presets';
import { Sparkles, HelpCircle, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function App() {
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

  const handleGenerateResume = async () => {
    if (!formData.workExperience || formData.workExperience.trim().length < 15) {
      setErrorMessage('Please provide your work experience.');
      setCurrentStep(1);
      return;
    }

    if (!formData.targetRole) {
      setErrorMessage('Please select your target job role.');
      return;
    }

    setErrorMessage(null);
    setIsGenerating(true);

    try {
      const response = await fetch('/api/tailor-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          contactInfo: formData.contactInfo,
          workExperience: formData.workExperience,
          skills: formData.skills,
          education: formData.education,
          targetRole: formData.targetRole,
        }),
      });

      const json = await response.json();

      if (!response.ok || !json.success) {
        throw new Error(json.error || 'Failed to generate tailored resume. Please check your inputs.');
      }

      setGeneratedResume(json.data);
      setCurrentStep(3);
      window.scrollTo({ top: 0, behavior: 'smooth' });

      // Trigger light confetti celebration on successful generation
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 },
          colors: ['#ea580c', '#f97316', '#0f172a', '#fb923c'],
        });
      } catch {
        // silent fail if canvas not available
      }
    } catch (err: any) {
      console.error('Generation error:', err);
      setErrorMessage(err.message || 'An unexpected error occurred while communicating with Gemini.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleStartOver = () => {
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
  };

  const handleEditExperience = () => {
    setCurrentStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStepNavigation = (targetStep: number) => {
    if (targetStep === 1) {
      setCurrentStep(1);
      setErrorMessage(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (targetStep === 2) {
      if (!formData.workExperience || formData.workExperience.trim().length < 15) {
        setErrorMessage('Please enter your work history or load a sample pivot before choosing a target role.');
        setCurrentStep(1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      setErrorMessage(null);
      setCurrentStep(2);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (targetStep === 3) {
      if (!generatedResume) {
        if (!formData.targetRole) {
          setErrorMessage('Please select a target job role in Step 2 to tailor your resume.');
          setCurrentStep(2);
        } else {
          setErrorMessage('Click "Tailor My Resume" in Step 2 to generate your ATS resume.');
          setCurrentStep(2);
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      setErrorMessage(null);
      setCurrentStep(3);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FDF4F0] text-slate-900 flex flex-col font-sans selection:bg-orange-500 selection:text-white">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl border border-orange-500/40 text-xs sm:text-sm font-semibold flex items-center gap-2 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Loading Overlay */}
      {isGenerating && <LoadingOverlay targetRole={formData.targetRole} />}

      {/* Header */}
      <Header
        onLoadPresetClick={() => {
          if (currentStep !== 1) {
            setCurrentStep(1);
            setShowPresetsBar(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
            setShowPresetsBar((prev) => !prev);
          }
        }}
        onLogoClick={() => handleStepNavigation(1)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8">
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
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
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
          />
        )}
      </main>

      {/* Footer */}
      <footer className="no-print border-t border-orange-100 bg-white py-6 mt-12 text-center text-xs text-slate-500">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-orange-600 rounded-md flex items-center justify-center text-white font-bold text-xs">
              R
            </div>
            <span className="font-bold text-slate-900 font-sans">
              NYC<span className="text-orange-600">REVIVE</span>
            </span>
            <span>•</span>
            <span>Transferable Career Transition Platform</span>
          </div>

          <div className="flex items-center gap-4 text-slate-400">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              Anti-Hallucination Verified
            </span>
            <span>•</span>
            <span>ATS Friendly Format</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
