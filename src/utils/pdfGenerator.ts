import { jsPDF } from 'jspdf';
import { TailoredResumeResult } from '../types';

export function generateResumePdf(resume: TailoredResumeResult): void {
  const doc = new jsPDF({
    unit: 'pt',
    format: 'letter',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 40;
  const contentWidth = pageWidth - margin * 2;
  let y = 45;

  const checkPageBreak = (neededHeight: number) => {
    if (y + neededHeight > doc.internal.pageSize.getHeight() - 40) {
      doc.addPage();
      y = 45;
    }
  };

  // Header: Candidate Name
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(20, 20, 20);
  doc.text(resume.candidateName.toUpperCase(), pageWidth / 2, y, { align: 'center' });
  y += 18;

  // Target Job Title Subheading
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(194, 65, 12); // Terracotta accent color #c2410c
  doc.text(resume.targetRole.toUpperCase(), pageWidth / 2, y, { align: 'center' });
  y += 14;

  // Contact Info Line
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(70, 70, 70);

  const contactParts: string[] = [];
  if (resume.contactHeader?.email) contactParts.push(resume.contactHeader.email);
  if (resume.contactHeader?.phone) contactParts.push(resume.contactHeader.phone);
  if (resume.contactHeader?.location) contactParts.push(resume.contactHeader.location);
  if (resume.contactHeader?.links && resume.contactHeader.links.length > 0) {
    contactParts.push(...resume.contactHeader.links);
  }

  const contactLine = contactParts.join('  •  ');
  if (contactLine) {
    doc.text(contactLine, pageWidth / 2, y, { align: 'center' });
    y += 12;
  }

  // Horizontal separator line
  y += 4;
  doc.setDrawColor(200, 200, 200);
  doc.setLineWidth(0.75);
  doc.line(margin, y, pageWidth - margin, y);
  y += 16;

  // Section Header Helper
  const drawSectionHeader = (title: string) => {
    checkPageBreak(30);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42); // slate-900
    doc.text(title.toUpperCase(), margin, y);
    y += 4;
    doc.setDrawColor(194, 65, 12); // accent underline
    doc.setLineWidth(1);
    doc.line(margin, y, margin + 70, y);
    doc.setDrawColor(220, 220, 220);
    doc.setLineWidth(0.5);
    doc.line(margin + 70, y, pageWidth - margin, y);
    y += 12;
  };

  // 1. PROFESSIONAL SUMMARY
  if (resume.professionalSummary) {
    drawSectionHeader('Professional Summary');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(40, 40, 40);
    const summaryLines = doc.splitTextToSize(resume.professionalSummary, contentWidth);
    checkPageBreak(summaryLines.length * 12);
    doc.text(summaryLines, margin, y);
    y += summaryLines.length * 12 + 10;
  }

  // 2. CORE SKILLS
  if (resume.coreSkills && resume.coreSkills.length > 0) {
    drawSectionHeader('Core Competencies & Skills');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(30, 30, 30);

    const skillsText = resume.coreSkills.join('   |   ');
    const skillsLines = doc.splitTextToSize(skillsText, contentWidth);
    checkPageBreak(skillsLines.length * 12);
    doc.text(skillsLines, margin, y);
    y += skillsLines.length * 12 + 10;
  }

  // 3. PROFESSIONAL EXPERIENCE
  if (resume.workExperience && resume.workExperience.length > 0) {
    drawSectionHeader('Professional Experience');

    resume.workExperience.forEach((job) => {
      checkPageBreak(40);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(15, 23, 42);
      doc.text(job.jobTitle, margin, y);

      // Company & Dates (right-aligned or secondary line)
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(100, 100, 100);
      doc.text(job.dates || '', pageWidth - margin, y, { align: 'right' });
      y += 11;

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(194, 65, 12);
      const companyLocation = job.location ? `${job.company} — ${job.location}` : job.company;
      doc.text(companyLocation, margin, y);
      y += 10;

      // Bullet points
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(45, 45, 45);

      job.bulletPoints.forEach((bullet) => {
        const bulletText = `•  ${bullet}`;
        const bulletLines = doc.splitTextToSize(bulletText, contentWidth - 10);
        checkPageBreak(bulletLines.length * 11 + 3);
        doc.text(bulletLines, margin + 5, y);
        y += bulletLines.length * 11 + 3;
      });

      y += 6;
    });
  }

  // 4. EDUCATION
  if (resume.education && resume.education.length > 0) {
    drawSectionHeader('Education');
    resume.education.forEach((edu) => {
      checkPageBreak(25);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(20, 20, 20);
      doc.text(edu.degree, margin, y);

      if (edu.year) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(100, 100, 100);
        doc.text(edu.year, pageWidth - margin, y, { align: 'right' });
      }
      y += 11;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(60, 60, 60);
      doc.text(edu.institution + (edu.details ? ` (${edu.details})` : ''), margin, y);
      y += 12;
    });
  }

  // 5. CERTIFICATIONS
  if (resume.certifications && resume.certifications.length > 0) {
    drawSectionHeader('Certifications & Training');
    resume.certifications.forEach((cert) => {
      checkPageBreak(20);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(20, 20, 20);
      const certLine = cert.issuer ? `${cert.name} — ${cert.issuer}` : cert.name;
      doc.text(`•  ${certLine}`, margin + 5, y);

      if (cert.year) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.5);
        doc.setTextColor(100, 100, 100);
        doc.text(cert.year, pageWidth - margin, y, { align: 'right' });
      }
      y += 11;
    });
  }

  const safeFilename = `${resume.candidateName.replace(/[^a-zA-Z0-9]/g, '_')}_${resume.targetRole.replace(/[^a-zA-Z0-9]/g, '_')}_Resume.pdf`;
  doc.save(safeFilename);
}
