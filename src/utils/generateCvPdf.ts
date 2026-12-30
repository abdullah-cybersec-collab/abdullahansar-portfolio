import { jsPDF } from 'jspdf';
import { ACHIEVEMENTS, CERTIFICATES, EDUCATION, PROFILE, PROJECTS } from '../data/portfolioData';

/**
 * Generates and downloads a one-page vector PDF CV styled in the exact
 * Crimson Obsidian (#0b0506 / #ff2e4d) theme of the portfolio.
 * Eliminates broken static PDF links and guarantees instant downloads.
 */
export function downloadThemedCvPdf(): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageW = 210;
  const pageH = 297;
  const margin = 15;
  const contentW = pageW - margin * 2;

  // Color palette matching portfolio theme
  const BG: [number, number, number] = [11, 5, 6];
  const SURFACE: [number, number, number] = [24, 10, 13];
  const PRIMARY: [number, number, number] = [255, 46, 77];
  const SOFT_RED: [number, number, number] = [255, 118, 138];
  const WHITE: [number, number, number] = [248, 239, 241];
  const MUTED: [number, number, number] = [184, 156, 162];
  const BORDER: [number, number, number] = [74, 28, 38];

  // Full dark obsidian canvas
  doc.setFillColor(...BG);
  doc.rect(0, 0, pageW, pageH, 'F');

  // Top header panel
  doc.setFillColor(...SURFACE);
  doc.rect(0, 0, pageW, 40, 'F');

  // Crimson accent bar at bottom of header
  doc.setFillColor(...PRIMARY);
  doc.rect(0, 40, pageW, 1.5, 'F');

  // Subtle decorative crimson corner stripe
  doc.setFillColor(...PRIMARY);
  doc.rect(0, 0, 4, 40, 'F');

  // Header name & tagline
  doc.setTextColor(...WHITE);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(23);
  doc.text(PROFILE.fullName, margin, 17);

  doc.setTextColor(...SOFT_RED);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text('CYBERSECURITY STUDENT  |  SOC & THREAT INTELLIGENCE', margin, 23.5);

  doc.setTextColor(...MUTED);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.text(
    `${PROFILE.location}   |   ${PROFILE.email}   |   ${PROFILE.universityEmail}`,
    margin,
    30
  );
  doc.text(
    `${PROFILE.phone}   |   ${PROFILE.linkedinHandle}   |   ${PROFILE.githubHandle}`,
    margin,
    35
  );

  // Small right-aligned theme mark
  doc.setDrawColor(...PRIMARY);
  doc.setLineWidth(0.5);
  doc.roundedRect(pageW - margin - 28, 10, 28, 12, 2, 2, 'S');
  doc.setTextColor(...PRIMARY);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text('BLUE TEAM', pageW - margin - 14, 17.5, { align: 'center' });

  let y = 46.5;

  const drawSectionTitle = (title: string) => {
    doc.setTextColor(...SOFT_RED);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.text(title.toUpperCase(), margin, y);
    doc.setDrawColor(...PRIMARY);
    doc.setLineWidth(0.45);
    doc.line(margin, y + 1.4, pageW - margin, y + 1.4);
    y += 5.5;
  };

  // Career Objective
  drawSectionTitle('Career Objective');
  doc.setTextColor(...WHITE);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.1);
  const objLines = doc.splitTextToSize(PROFILE.objective, contentW);
  doc.text(objLines, margin, y);
  y += objLines.length * 3.5 + 3.2;

  // Education
  drawSectionTitle('Education');
  EDUCATION.slice(0, 2).forEach((edu) => {
    doc.setTextColor(...WHITE);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.6);
    doc.text(`${edu.title} — ${edu.institution}`, margin, y);

    doc.setTextColor(...SOFT_RED);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.7);
    doc.text(`${edu.location}  |  ${edu.years}`, pageW - margin, y, { align: 'right' });
    y += 3.6;

    doc.setTextColor(...MUTED);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.6);
    const eduDesc = doc.splitTextToSize(edu.description, contentW);
    doc.text(eduDesc, margin, y);
    y += eduDesc.length * 3.2 + 2.6;
  });
  y += 1.2;

  // Certifications
  drawSectionTitle('Certifications');
  CERTIFICATES.forEach((cert) => {
    doc.setTextColor(...PRIMARY);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.6);
    doc.text(cert.date, margin, y);

    doc.setTextColor(...WHITE);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text(cert.title, margin + 18, y);

    doc.setTextColor(...MUTED);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.6);
    doc.text(cert.org, pageW - margin, y, { align: 'right' });
    y += 3.85;
  });
  y += 2.6;

  // Skills Grid (2 columns inside subtle dark box)
  drawSectionTitle('Technical Skills');
  const skillCols = [
    { label: 'Cybersecurity', text: 'SOC Monitoring, Threat Hunting, CTI, MITRE ATT&CK, IAM, Defensive Tactics' },
    { label: 'Programming', text: 'Python, C++, HTML, CSS, JavaScript' },
    { label: 'Security Tools', text: 'Kali Linux, WebSploit, Sysmon, Auditd, SIEM Basics' },
    { label: 'Cloud & Platforms', text: 'Google Cloud, Azure, Microsoft 365, GitHub, VS Code' },
  ];
  const boxH = 22;
  doc.setFillColor(...SURFACE);
  doc.setDrawColor(...BORDER);
  doc.setLineWidth(0.35);
  doc.roundedRect(margin, y - 1.8, contentW, boxH, 2, 2, 'FD');

  skillCols.forEach((item, idx) => {
    const colX = idx % 2 === 0 ? margin + 4 : margin + contentW / 2 + 3;
    const rowY = y + 2.8 + Math.floor(idx / 2) * 9.8;
    doc.setTextColor(...SOFT_RED);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.text(item.label, colX, rowY);

    doc.setTextColor(...WHITE);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.4);
    const wrapped = doc.splitTextToSize(item.text, contentW / 2 - 8);
    doc.text(wrapped, colX, rowY + 3.2);
  });
  y += boxH + 4.8;

  // Academic Projects
  drawSectionTitle('Experience — Academic Projects');
  PROJECTS.forEach((proj) => {
    doc.setTextColor(...WHITE);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.6);
    doc.text(proj.title, margin, y);

    doc.setTextColor(...SOFT_RED);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.6);
    doc.text(proj.period, pageW - margin, y, { align: 'right' });
    y += 3.4;

    doc.setTextColor(...MUTED);
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(7.4);
    doc.text(`${proj.subtitle}  ·  ${proj.url.replace('https://', '')}`, margin, y);
    y += 3.6;

    proj.highlights.forEach((bullet) => {
      doc.setFillColor(...PRIMARY);
      doc.circle(margin + 1.5, y - 0.85, 0.6, 'F');
      doc.setTextColor(...WHITE);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      const bLines = doc.splitTextToSize(bullet, contentW - 6);
      doc.text(bLines, margin + 4.5, y);
      y += bLines.length * 3.15 + 0.45;
    });
    y += 2.2;
  });

  // Achievements & Workshops
  drawSectionTitle('Achievements & Workshops');
  ACHIEVEMENTS.forEach((ach) => {
    doc.setFillColor(...PRIMARY);
    doc.circle(margin + 1.5, y - 0.85, 0.6, 'F');

    doc.setTextColor(...WHITE);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.7);
    doc.text(ach.title, margin + 4.5, y);

    doc.setTextColor(...SOFT_RED);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.1);
    doc.text(ach.org, pageW - margin, y, { align: 'right' });
    y += 3.1;

    doc.setTextColor(...MUTED);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.25);
    const fullLines = doc.splitTextToSize(ach.description, contentW - 6);
    doc.text(fullLines, margin + 4.5, y);
    y += fullLines.length * 3.0 + 1.6;
  });

  // Footer
  doc.setDrawColor(...BORDER);
  doc.setLineWidth(0.3);
  doc.line(margin, pageH - 13, pageW - margin, pageH - 13);
  doc.setTextColor(...MUTED);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.4);
  doc.text('Abdullah Ansar  ·  Cybersecurity Portfolio CV  ·  Islamabad, Pakistan', margin, pageH - 8.5);
  doc.setTextColor(...SOFT_RED);
  doc.text('github.com/abdullah-cybersec-collab', pageW - margin, pageH - 8.5, { align: 'right' });

  doc.save('Abdullah_Ansar_CV.pdf');
}
