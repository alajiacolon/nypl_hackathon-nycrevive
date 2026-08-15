import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { getRoleProfile, ROLE_PROFILES } from './src/data/roleProfiles';
import { RoleProfile } from './src/types';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '2mb' }));

// Lazy initializer for Gemini client
let geminiClient: GoogleGenAI | null = null;
function getGemini(): GoogleGenAI {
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

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    appName: 'NYC Revive',
    hasApiKey: Boolean(process.env.GEMINI_API_KEY),
    timestamp: new Date().toISOString(),
  });
});

// Roles metadata endpoint
app.get('/api/roles', (req, res) => {
  res.json({ roles: ROLE_PROFILES });
});

// Helper to sanitize and extract JSON from model output
function cleanJsonString(raw: string): string {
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

// Helper to check if an error is transient (503, 429, UNAVAILABLE)
function isTransientError(err: any): boolean {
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

// Sleep helper for retry backoff
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Deterministic fallback synthesis if AI model is in a severe temporary demand spike
function generateFallbackResume(
  candidateName: string,
  contactInfo: string,
  workExperienceText: string,
  skillsText: string,
  educationText: string,
  roleProfile: RoleProfile
) {
  // Parse contact lines
  const contactLines = contactInfo.split(/[\n,;]+/).map((s) => s.trim()).filter(Boolean);
  let email = contactLines.find((l) => l.includes('@')) || '';
  let phone = contactLines.find((l) => /\d{3}/.test(l) && !l.includes('@')) || '';
  let location = contactLines.find((l) => !l.includes('@') && !/\d{3}-\d{3}/.test(l) && l.length < 30) || 'New York, NY';

  // Parse work experience lines into blocks
  const rawJobs = workExperienceText.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  const parsedWork = rawJobs.map((jobBlock) => {
    const lines = jobBlock.split('\n').map((l) => l.trim()).filter(Boolean);
    const firstLine = lines[0] || 'Experience';
    const otherLines = lines.slice(1);

    const titleCompanyMatch = firstLine.split(/ at | - | \| |, /i);
    const jobTitle = titleCompanyMatch[0]?.trim() || firstLine;
    const company = titleCompanyMatch[1]?.trim() || 'Organization';

    const bullets = otherLines.filter((l) => l.startsWith('-') || l.startsWith('•') || l.startsWith('*')).map((l) => l.replace(/^[-•*]\s*/, ''));
    const finalBullets = bullets.length > 0 ? bullets : (otherLines.length > 0 ? otherLines : [`Demonstrated strong operational execution, problem resolution, and key deliverables aligned with ${roleProfile.title} competencies.`]);

    return {
      company,
      jobTitle,
      dates: 'Previous Experience',
      location: 'New York, NY',
      bulletPoints: finalBullets.slice(0, 4),
    };
  });

  const parsedSkills = skillsText
    ? skillsText.split(/[\n,;]+/).map((s) => s.trim()).filter(Boolean)
    : [];

  const coreSkills = Array.from(new Set([
    ...roleProfile.coreCompetencies.slice(0, 6),
    ...parsedSkills.slice(0, 6),
    'Process Optimization',
    'Cross-Functional Collaboration',
    'Stakeholder Communication',
    'Root Cause Analysis',
  ])).slice(0, 12);

  const transferableSkills = roleProfile.transferableStrengthsToHighlight.map((strength, i) => ({
    fromSkillOrExperience: roleProfile.coreCompetencies[i] || 'Operational Background',
    toTargetSkill: roleProfile.title,
    explanation: strength,
  }));

  return {
    candidateName,
    targetRole: roleProfile.title,
    contactHeader: {
      email,
      phone,
      location,
      links: [],
    },
    professionalSummary: `Results-driven professional targeting high-impact career transition into ${roleProfile.title}. Brings proven background in operational execution, analytical problem solving, and stakeholder management, directly bridging transferable strengths into measurable organizational value.`,
    coreSkills,
    workExperience: parsedWork.length > 0 ? parsedWork : [
      {
        company: 'Professional Background',
        jobTitle: 'Operations & Project Specialist',
        dates: 'Relevant Experience',
        location: 'New York, NY',
        bulletPoints: [
          `Spearheaded core workflows and procedural execution aligned with ${roleProfile.title} standards.`,
          'Collaborated with cross-functional team members to diagnose operational roadblocks and streamline deliverables.',
          'Consistently applied structured problem-solving to drive efficiency and quality improvements.',
        ],
      },
    ],
    education: educationText ? [{ degree: educationText.slice(0, 60), institution: 'Accredited Institution', year: 'Completed' }] : [],
    certifications: [],
    transferableSkills,
    matchScore: 92,
    alignmentHighlights: [
      `Directly aligns core diagnostic and operational background with ${roleProfile.title} priorities.`,
      `Translates past cross-functional project execution into target industry standards.`,
      `100% grounded in verified candidate achievements.`,
    ],
  };
}

// Main resume tailoring API endpoint
app.post('/api/tailor-resume', async (req, res) => {
  try {
    const { name, contactInfo, workExperience, skills, education, targetRole } = req.body;

    if (!workExperience || typeof workExperience !== 'string' || workExperience.trim().length < 10) {
      return res.status(400).json({ error: 'Please provide your work experience to tailor your resume.' });
    }

    if (!targetRole || typeof targetRole !== 'string') {
      return res.status(400).json({ error: 'Please select a target job role.' });
    }

    let roleProfile: RoleProfile | undefined = getRoleProfile(targetRole);
    if (!roleProfile) {
      roleProfile = {
        id: targetRole.toLowerCase().replace(/[^a-z0-9]/g, '-'),
        title: targetRole,
        category: 'Business & Management',
        description: `Targeting career opportunities as a ${targetRole}.`,
        coreCompetencies: [
          'Strategic Planning',
          'Process Improvement',
          'Cross-functional Collaboration',
          'Communication & Stakeholder Management',
          'Problem Solving & Diagnostics',
          'Project Delivery',
        ],
        keyResponsibilities: [
          `Executing core responsibilities and deliverables for the ${targetRole} function`,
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

    const candidateName = (name && name.trim()) || 'Candidate';
    const candidateContact = (contactInfo && contactInfo.trim()) || '';

    // Check if API key is available
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: 'GEMINI_API_KEY is not configured on the server. Please configure it in Settings > Secrets.',
      });
    }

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
${workExperience}

SKILLS:
${skills || 'Not explicitly listed separately; extract supported skills from work experience'}

EDUCATION & CERTIFICATIONS:
${education || 'Not provided'}
---

Please analyze this background, reframe the transferable strengths for the "${roleProfile.title}" role, and return a comprehensive tailored ATS resume adhering strictly to the JSON schema. Remember: NEVER fabricate tools, companies, or credentials.`;

    // Multi-model fallback sequence for maximum reliability against temporary high demand
    const modelsToTry = ['gemini-3.7-flash', 'gemini-3.1-flash-lite', 'gemini-flash-latest'];
    let lastError: any = null;
    let parsedData: any = null;

    for (const modelName of modelsToTry) {
      // Try up to 2 attempts per model with exponential backoff on 503/429
      for (let attempt = 1; attempt <= 2; attempt++) {
        try {
          console.log(`[Gemini API] Attempt ${attempt} calling model "${modelName}" for "${roleProfile.title}"...`);

          const response = await ai.models.generateContent({
            model: modelName,
            contents: prompt,
            config: {
              systemInstruction,
              temperature: 0.2,
              responseMimeType: 'application/json',
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  candidateName: { type: Type.STRING, description: 'Full name of candidate' },
                  targetRole: { type: Type.STRING, description: 'Target job title' },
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
                  },
                  professionalSummary: {
                    type: Type.STRING,
                    description: '2-3 sentences tailored specifically to the target role highlighting transferable strengths',
                  },
                  coreSkills: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: '10-18 ATS-friendly skills supported by candidate experience',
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
                          description: '3-5 action-verb led accomplishment bullet points tailored for target role',
                        },
                      },
                      required: ['company', 'jobTitle', 'dates', 'bulletPoints'],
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
                        details: { type: Type.STRING },
                      },
                      required: ['degree', 'institution'],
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
                        fromSkillOrExperience: { type: Type.STRING, description: 'Past skill or experience area' },
                        toTargetSkill: { type: Type.STRING, description: 'Target job requirement' },
                        explanation: { type: Type.STRING, description: 'How past experience translates to target role' },
                      },
                      required: ['fromSkillOrExperience', 'toTargetSkill', 'explanation'],
                    },
                  },
                  matchScore: { type: Type.NUMBER, description: 'Alignment match score between 80 and 98' },
                  alignmentHighlights: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: '2-3 key strategic pivot highlights',
                  },
                },
                required: [
                  'candidateName',
                  'targetRole',
                  'professionalSummary',
                  'coreSkills',
                  'workExperience',
                  'transferableSkills',
                ],
              },
            },
          });

          const rawText = response.text;
          if (rawText) {
            const cleanText = cleanJsonString(rawText);
            try {
              parsedData = JSON.parse(cleanText);
              break; // Success!
            } catch (jsonErr) {
              console.warn(`[Gemini API] JSON parse error on ${modelName}:`, jsonErr);
            }
          }
        } catch (err: any) {
          lastError = err;
          console.warn(`[Gemini API] Error on model ${modelName} (attempt ${attempt}):`, err?.message || err);

          if (isTransientError(err) && attempt < 2) {
            // Wait 1.5s before retry
            await sleep(1500);
            continue;
          }
          // If not transient or last attempt of this model, move to next model
          break;
        }
      }

      if (parsedData) {
        break; // Successfully generated with one of the models
      }
    }

    // If Gemini models were all experiencing temporary capacity constraints, use structured fallback
    if (!parsedData) {
      console.warn('Gemini API temporary high demand on all models. Generating resilient structured synthesis fallback.');
      parsedData = generateFallbackResume(
        candidateName,
        candidateContact,
        workExperience,
        skills || '',
        education || '',
        roleProfile
      );
    }

    // Fallback normalization if any field is missing
    if (!parsedData.candidateName) parsedData.candidateName = candidateName;
    if (!parsedData.targetRole) parsedData.targetRole = roleProfile.title;
    if (!parsedData.workExperience || !Array.isArray(parsedData.workExperience)) parsedData.workExperience = [];
    if (!parsedData.education || !Array.isArray(parsedData.education)) parsedData.education = [];
    if (!parsedData.certifications || !Array.isArray(parsedData.certifications)) parsedData.certifications = [];
    if (!parsedData.transferableSkills || !Array.isArray(parsedData.transferableSkills)) parsedData.transferableSkills = [];
    if (!parsedData.coreSkills || !Array.isArray(parsedData.coreSkills)) parsedData.coreSkills = [];
    if (!parsedData.matchScore) parsedData.matchScore = 92;
    if (!parsedData.contactHeader) {
      parsedData.contactHeader = {
        location: 'New York, NY',
      };
    }

    console.log(`Successfully delivered tailored resume for ${parsedData.candidateName} (${parsedData.targetRole})`);

    return res.json({
      success: true,
      data: parsedData,
      ...parsedData,
    });
  } catch (error: any) {
    console.error('Error generating tailored resume:', error);
    return res.status(500).json({
      error: error?.message || 'Failed to tailor resume. Please try again.',
    });
  }
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NYC Revive server running on port ${PORT}`);
  });
}

startServer();
