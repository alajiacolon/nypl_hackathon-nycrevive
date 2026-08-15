export interface ContactInfo {
  name: string;
  email?: string;
  phone?: string;
  location?: string;
  linkedin?: string;
  website?: string;
}

export interface UserInputData {
  name: string;
  contactInfo: string;
  workExperience: string;
  skills: string;
  education: string;
  targetRole: string;
}

export interface RoleProfile {
  id: string;
  title: string;
  category: 'Technology' | 'Operations & Trades' | 'Business & Management' | 'Sales & Real Estate';
  description: string;
  coreCompetencies: string[];
  keyResponsibilities: string[];
  transferableStrengthsToHighlight: string[];
}

export interface WorkExperienceItem {
  company: string;
  jobTitle: string;
  dates: string;
  location?: string;
  bulletPoints: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  year?: string;
  details?: string;
}

export interface CertificationItem {
  name: string;
  issuer?: string;
  year?: string;
}

export interface TransferableSkillBridge {
  fromSkillOrExperience: string;
  toTargetSkill: string;
  explanation: string;
}

export interface TailoredResumeResult {
  candidateName: string;
  targetRole: string;
  contactHeader: {
    email?: string;
    phone?: string;
    location?: string;
    links?: string[];
  };
  professionalSummary: string;
  coreSkills: string[];
  workExperience: WorkExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  transferableSkills: TransferableSkillBridge[];
  alignmentHighlights?: string[];
  matchScore?: number;
}

export interface SamplePreset {
  id: string;
  label: string;
  currentRole: string;
  targetRole: string;
  tagline: string;
  name: string;
  contactInfo: string;
  workExperience: string;
  skills: string;
  education: string;
}
