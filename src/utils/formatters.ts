import { TailoredResumeResult } from '../types';

export function formatResumeAsMarkdown(resume: TailoredResumeResult): string {
  const contactParts: string[] = [];
  if (resume.contactHeader?.email) contactParts.push(resume.contactHeader.email);
  if (resume.contactHeader?.phone) contactParts.push(resume.contactHeader.phone);
  if (resume.contactHeader?.location) contactParts.push(resume.contactHeader.location);
  if (resume.contactHeader?.links && resume.contactHeader.links.length > 0) {
    contactParts.push(...resume.contactHeader.links);
  }

  let md = `# ${resume.candidateName}\n`;
  md += `**Target Role:** ${resume.targetRole}\n`;
  if (contactParts.length > 0) {
    md += `${contactParts.join(' | ')}\n\n`;
  } else {
    md += '\n';
  }

  md += `## Professional Summary\n${resume.professionalSummary}\n\n`;

  if (resume.coreSkills && resume.coreSkills.length > 0) {
    md += `## Core Competencies & Skills\n`;
    md += resume.coreSkills.map(s => `- ${s}`).join('\n') + '\n\n';
  }

  if (resume.workExperience && resume.workExperience.length > 0) {
    md += `## Professional Experience\n\n`;
    resume.workExperience.forEach((job) => {
      md += `### ${job.jobTitle} — ${job.company}\n`;
      md += `*${job.dates}${job.location ? ` | ${job.location}` : ''}*\n\n`;
      job.bulletPoints.forEach((bp) => {
        md += `- ${bp}\n`;
      });
      md += '\n';
    });
  }

  if (resume.education && resume.education.length > 0) {
    md += `## Education\n\n`;
    resume.education.forEach((edu) => {
      md += `- **${edu.degree}** — ${edu.institution}${edu.year ? ` (${edu.year})` : ''}${edu.details ? ` | ${edu.details}` : ''}\n`;
    });
    md += '\n';
  }

  if (resume.certifications && resume.certifications.length > 0) {
    md += `## Certifications & Training\n\n`;
    resume.certifications.forEach((cert) => {
      md += `- **${cert.name}**${cert.issuer ? ` — ${cert.issuer}` : ''}${cert.year ? ` (${cert.year})` : ''}\n`;
    });
    md += '\n';
  }

  if (resume.transferableSkills && resume.transferableSkills.length > 0) {
    md += `## Why Your Experience Fits This Role (Transferable Skills Analysis)\n\n`;
    resume.transferableSkills.forEach((item) => {
      md += `### ${item.fromSkillOrExperience} → ${item.toTargetSkill}\n`;
      md += `${item.explanation}\n\n`;
    });
  }

  return md;
}

export function formatResumeAsPlainText(resume: TailoredResumeResult): string {
  const contactParts: string[] = [];
  if (resume.contactHeader?.email) contactParts.push(resume.contactHeader.email);
  if (resume.contactHeader?.phone) contactParts.push(resume.contactHeader.phone);
  if (resume.contactHeader?.location) contactParts.push(resume.contactHeader.location);
  if (resume.contactHeader?.links && resume.contactHeader.links.length > 0) {
    contactParts.push(...resume.contactHeader.links);
  }

  const divider = '------------------------------------------------------------';
  let txt = `${resume.candidateName.toUpperCase()}\n`;
  txt += `Target Role: ${resume.targetRole}\n`;
  if (contactParts.length > 0) {
    txt += `${contactParts.join('  |  ')}\n`;
  }
  txt += `${divider}\n\n`;

  txt += `PROFESSIONAL SUMMARY\n`;
  txt += `${resume.professionalSummary}\n\n`;

  if (resume.coreSkills && resume.coreSkills.length > 0) {
    txt += `CORE COMPETENCIES & SKILLS\n`;
    txt += `${resume.coreSkills.join('  •  ')}\n\n`;
  }

  if (resume.workExperience && resume.workExperience.length > 0) {
    txt += `PROFESSIONAL EXPERIENCE\n\n`;
    resume.workExperience.forEach((job) => {
      txt += `${job.jobTitle.toUpperCase()} | ${job.company}\n`;
      txt += `${job.dates}${job.location ? ` | ${job.location}` : ''}\n`;
      job.bulletPoints.forEach((bp) => {
        txt += `  • ${bp}\n`;
      });
      txt += '\n';
    });
  }

  if (resume.education && resume.education.length > 0) {
    txt += `EDUCATION\n`;
    resume.education.forEach((edu) => {
      txt += `  • ${edu.degree} - ${edu.institution}${edu.year ? ` (${edu.year})` : ''}\n`;
    });
    txt += '\n';
  }

  if (resume.certifications && resume.certifications.length > 0) {
    txt += `CERTIFICATIONS\n`;
    resume.certifications.forEach((cert) => {
      txt += `  • ${cert.name}${cert.issuer ? ` - ${cert.issuer}` : ''}${cert.year ? ` (${cert.year})` : ''}\n`;
    });
    txt += '\n';
  }

  return txt;
}
