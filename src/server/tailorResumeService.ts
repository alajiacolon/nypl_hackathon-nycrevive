import { GoogleGenAI, Type } from '@google/genai';
import { getRoleProfile } from '../data/roleProfiles';
import { RoleProfile, TailoredResumeResult } from '../types';
import { generateStructuredResume } from '../utils/resumeGenerator';

let geminiClient: GoogleGenAI | null = null;

export function getGemini(): GoogleGenAI {
  if (!geminiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is required');
    }
    geminiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return geminiClient;
}

export function cleanJsonString(raw: string): string {
  let text = raw.trim();
  if (text.startsWith('```json')) {
    text = text.slice(7);
  } else if (text.startsWith('```')) {
    text = text.slice(3);
  }
  if (text.endsWith('```')) {
    text = text.slice(0, -3);
  }
  return text.trim();
}

export function isTransientError(err: any): boolean {
  if (!err) return false;
  const errorObj = err?.error || err;
  const statusStr = String(err?.status ?? errorObj?.status ?? '').toLowerCase();
  const rawStr = typeof err === 'string' ? err : JSON.stringify(err);
  const msgStr = String(err?.message ?? errorObj?.message ?? rawStr).toLowerCase();
  const code = Number(err?.code || err?.statusCode || errorObj?.code || errorObj?.statusCode || 0);

  return (
    code === 503 ||
    code === 429 ||
    code === 500 ||
    code === 504 ||
    statusStr.includes('unavailable') ||
    statusStr.includes('resource_exhausted') ||
    statusStr.includes('503') ||
    statusStr.includes('429') ||
    msgStr.includes('503') ||
    msgStr.includes('429') ||
    msgStr.includes('high demand') ||
    msgStr.includes('unavailable') ||
    msgStr.includes('rate limit') ||
    msgStr.includes('overloaded') ||
    msgStr.includes('try again later') ||
    msgStr.includes('quota') ||
    msgStr.includes('capacity') ||
    msgStr.includes('econnreset') ||
    msgStr.includes('etimedout')
  );
}

export const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function generateFallbackResume(
  candidateName: string,
  contactInfo: string,
  workExperienceText: string,
  skillsText: string,
  educationText: string,
  roleProfile: RoleProfile
): TailoredResumeResult {
  return generateStructuredResume(
    candidateName,
    contactInfo,
    workExperienceText,
    skillsText,
    educationText,
    roleProfile.title
  );
}

export async function processResumeTailoring(body: any): Promise<TailoredResumeResult> {
  const { name, contactInfo, workExperience, skills, education, targetRole } = body || {};

  const cleanExperience = (typeof workExperience === 'string' ? workExperience : '') || '';
  const cleanTargetRole = (typeof targetRole === 'string' ? targetRole : '') || 'Operations Specialist';
  const candidateName = (name && typeof name === 'string' && name.trim()) || 'Candidate';
  const candidateContact = (contactInfo && typeof contactInfo === 'string' && contactInfo.trim()) || '';

  let roleProfile: RoleProfile | undefined = getRoleProfile(cleanTargetRole);
  if (!roleProfile) {
    roleProfile = {
      id: cleanTargetRole.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      title: cleanTargetRole,
      category: 'Business & Management',
      description: `Targeting career opportunities as a ${cleanTargetRole}.`,
      coreCompetencies: [
        'Strategic Planning',
        'Process Improvement',
        'Cross-functional Collaboration',
        'Communication & Stakeholder Management',
        'Problem Solving & Diagnostics',
        'Project Delivery',
      ],
      keyResponsibilities: [
        `Executing core responsibilities and deliverables for the ${cleanTargetRole} function`,
        'Collaborating with stakeholders to drive organizational and operational excellence',
        'Leveraging domain competencies and diagnostic methodology to solve critical challenges',
      ],
      transferableStrengthsToHighlight: [
        'Demonstrated capability in operational execution and problem diagnosis',
        'Structured analytical and communication skills transferable to this target role',
        'Adaptability and rapid learning curve for industry tools and methodologies',
      ],
    };
  }

  let parsedData: any = null;

  if (!process.env.GEMINI_API_KEY) {
    console.warn('GEMINI_API_KEY is not configured in environment. Using structured transferable fallback resume.');
    parsedData = generateFallbackResume(
      candidateName,
      candidateContact,
      cleanExperience,
      skills || '',
      education || '',
      roleProfile
    );
    return parsedData;
  }

  try {
    const ai = getGemini();

    const systemInstruction = `You are an expert executive recruiter, hiring director, and professional resume writer specializing in career transitions for "NYC Revive".

MISSION & VALUE PROPOSITION:
"Turn the experience you already have into a resume for the job you want."
You analyze a candidate's existing work history, skills, and education, and tailor an ATS-friendly, high-impact resume targeted specifically to the requested target role.

ABSOLUTE ANTI-HALLUCINATION RULES (CRITICAL):
1. NEVER invent employers, job titles, companies, employment dates, projects, technologies, tools, degrees, schools, certifications, metrics, or accomplishments that the candidate did not provide.
2. If the candidate lacks a specific skill or tool commonly expected for the target role (e.g., they lack AWS or Jira), DO NOT fabricate or list it under their experience. Instead, emphasize their legitimate transferable skills (e.g., system troubleshooting, automation logic, stakeholder communication, organization).
3. Every single bullet point and skill MUST be grounded in the candidate's actual provided background.
4. Translate and reframe existing accomplishments into the terminology, priorities, and action verbs of the target role ONLY when it accurately reflects what they did.

TARGET ROLE INFORMATION:
- Target Job: ${roleProfile.title}
- Category: ${roleProfile.category}
- Core Competencies: ${roleProfile.coreCompetencies.join(', ')}
- Key Responsibilities: ${roleProfile.keyResponsibilities.join('; ')}
- Transferable Strengths to Emphasize: ${roleProfile.transferableStrengthsToHighlight.join('; ')}

RESUME STRUCTURE REQUIREMENTS:
1. Candidate Name & Contact Info: Cleanly format name and parsed contact header (email, phone, location, links).
2. Professional Summary: 2-3 powerful sentences targeted to the selected role, emphasizing transferable capabilities, core strengths, and value proposition.
3. Core Skills: Concise, organized list of 10-16 skills that are strictly supported by the candidate's actual experience, prioritizing those most valuable for the target role.
4. Professional Experience: For each position provided, list Company, Job Title, Dates, Location (if given), and 3-5 concise, punchy bullet points starting with strong action verbs (e.g., Spearheaded, Orchestrated, Streamlined, Diagnosed, Resolved, Architected, Facilitated) highlighting relevant accomplishments.
5. Education: Degrees, institutions, and graduation years provided by candidate.
6. Certifications: Only certifications provided by candidate.
7. Transferable Skills Breakdown ("Why Your Experience Fits This Role"): 3-5 clear bridges formatted as:
   - "fromSkillOrExperience" (their past skill/duty, e.g., "Azure & PowerShell Automation")
   - "toTargetSkill" (the target role requirement, e.g., "System Troubleshooting & Efficiency")
   - "explanation" (1-2 clear, punchy sentences explaining how this past experience directly proves capability in the target role).
8. Match Score: Estimated alignment percentage (number between 82 and 98) based on transferable strengths.
9. Tailoring Highlights: 2-3 brief bullet points explaining how the resume was optimized for this career pivot.`;

    const prompt = `Candidate Input Information:
---
CANDIDATE NAME: ${candidateName}
CONTACT INFO: ${candidateContact || 'Not provided'}
TARGET ROLE: ${roleProfile.title}

WORK EXPERIENCE:
${cleanExperience || 'General background with transferable operational and analytical skills'}

SKILLS:
${skills || 'Extract supported skills from work experience'}

EDUCATION & CERTIFICATIONS:
${education || 'Not provided'}
---

Please analyze this background, reframe the transferable strengths for the "${roleProfile.title}" role, and return a comprehensive tailored ATS resume adhering strictly to the JSON schema. Remember: NEVER fabricate tools, companies, or credentials.`;

    const modelsToTry = [
      'gemini-2.5-flash',
      'gemini-2.0-flash',
      'gemini-1.5-flash',
      'gemini-3.7-flash',
      'gemini-flash-latest',
    ];
    let lastError: any = null;

    for (const modelName of modelsToTry) {
      try {
        let modelResponse: any = null;
        let attempt = 0;
        const maxRetries = 1;

        while (attempt <= maxRetries) {
          try {
            const config: any = {
              systemInstruction,
              temperature: 0.2,
              responseMimeType: 'application/json',
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  candidateName: { type: Type.STRING },
                  targetRole: { type: Type.STRING },
                  contactHeader: {
                    type: Type.OBJECT,
                    properties: {
                      email: { type: Type.STRING },
                      phone: { type: Type.STRING },
                      location: { type: Type.STRING },
                      links: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING },
                      },
                    },
                    required: ['location'],
                  },
                  professionalSummary: { type: Type.STRING },
                  coreSkills: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  workExperience: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        company: { type: Type.STRING },
                        jobTitle: { type: Type.STRING },
                        dates: { type: Type.STRING },
                        location: { type: Type.STRING },
                        bulletPoints: {
                          type: Type.ARRAY,
                          items: { type: Type.STRING },
                        },
                      },
                      required: ['company', 'jobTitle', 'bulletPoints'],
                    },
                  },
                  education: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        degree: { type: Type.STRING },
                        institution: { type: Type.STRING },
                        year: { type: Type.STRING },
                      },
                      required: ['degree'],
                    },
                  },
                  certifications: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        name: { type: Type.STRING },
                        issuer: { type: Type.STRING },
                        year: { type: Type.STRING },
                      },
                      required: ['name'],
                    },
                  },
                  transferableSkills: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        fromSkillOrExperience: { type: Type.STRING },
                        toTargetSkill: { type: Type.STRING },
                        explanation: { type: Type.STRING },
                      },
                      required: ['fromSkillOrExperience', 'toTargetSkill', 'explanation'],
                    },
                  },
                  matchScore: { type: Type.NUMBER },
                  alignmentHighlights: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                },
                required: [
                  'candidateName',
                  'targetRole',
                  'professionalSummary',
                  'coreSkills',
                  'workExperience',
                  'transferableSkills',
                  'matchScore',
                  'alignmentHighlights',
                ],
              },
            };

            modelResponse = await ai.models.generateContent({
              model: modelName,
              contents: prompt,
              config,
            });
            break; // Success
          } catch (retryErr: any) {
            attempt++;
            if (isTransientError(retryErr) && attempt <= maxRetries) {
              await sleep(400 * Math.pow(2, attempt));
            } else {
              throw retryErr;
            }
          }
        }

        if (modelResponse && modelResponse.text) {
          const text = cleanJsonString(modelResponse.text);
          try {
            parsedData = JSON.parse(text);
            if (parsedData && typeof parsedData === 'object' && parsedData.candidateName) {
              break; // Successfully got and parsed JSON
            }
          } catch (jsonErr) {
            console.warn(`JSON parse error on response from ${modelName}:`, jsonErr);
          }
        }
      } catch (modelErr: any) {
        lastError = modelErr;
      }
    }

    if (!parsedData) {
      console.warn('Gemini API calls finished without valid output. Using structured transferable resume engine.');
      parsedData = generateFallbackResume(
        candidateName,
        candidateContact,
        cleanExperience,
        skills || '',
        education || '',
        roleProfile
      );
    }
  } catch (globalErr) {
    console.error('Error during AI generation, using resilient structured generator:', globalErr);
    parsedData = generateFallbackResume(
      candidateName,
      candidateContact,
      cleanExperience,
      skills || '',
      education || '',
      roleProfile
    );
  }

  if (!parsedData.candidateName || parsedData.candidateName === 'Candidate') {
    parsedData.candidateName = candidateName;
  }
  if (!parsedData.targetRole) {
    parsedData.targetRole = roleProfile.title;
  }
  if (!parsedData.contactHeader) {
    parsedData.contactHeader = {
      location: 'New York, NY',
    };
  }

  return parsedData;
}

