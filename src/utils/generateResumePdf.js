import {
  CONTACT,
  EDUCATION_TIMELINE,
  PROFILE,
  SKILLS_DATA,
} from '../data/portfolioData';
import { PROJECTS_DATA } from '../data/projectsData';

export const generateResumePdf = async () => {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = 210;
  const margin = 15;
  const contentWidth = pageWidth - margin * 2;
  let y = 16;

  // Palette: clean dark slate + steel blue (no red anywhere)
  const slate900 = [15, 23, 42];
  const slate600 = [71, 85, 105];
  const steelBlue = [37, 99, 235];
  const dividerColor = [203, 213, 225];

  const drawSectionHeading = (title) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...steelBlue);
    doc.text(title.toUpperCase(), margin, y);
    y += 1.8;
    doc.setDrawColor(...dividerColor);
    doc.setLineWidth(0.35);
    doc.line(margin, y, pageWidth - margin, y);
    y += 4.5;
  };

  const writeWrappedText = (text, fontSize = 9.2, color = slate900, style = 'normal', indent = 0) => {
    doc.setFont('helvetica', style);
    doc.setFontSize(fontSize);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(text, contentWidth - indent);
    doc.text(lines, margin + indent, y);
    y += lines.length * (fontSize * 0.43);
  };

  // Header Accent Bar
  doc.setFillColor(...steelBlue);
  doc.rect(0, 0, pageWidth, 3.5, 'F');

  // Name & Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(...slate900);
  doc.text(PROFILE.name.toUpperCase(), margin, y);
  y += 6;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...steelBlue);
  doc.text(PROFILE.subtitle, margin, y);
  y += 5;

  // Contact & Location Line
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...slate600);
  const contactLine = `Home: ${PROFILE.homeLocation}  |  University: Mohan Babu University, Tirupati`;
  doc.text(contactLine, margin, y);
  y += 4.2;

  const linksLine = `Email: ${CONTACT.email}  |  Phone: ${CONTACT.phone}`;
  doc.text(linksLine, margin, y);
  y += 4.2;

  const socialLine = `LinkedIn: ${CONTACT.linkedinHandle}  |  GitHub: ${CONTACT.githubHandle}`;
  doc.text(socialLine, margin, y);
  y += 6.5;

  // Professional Summary & Career Objective
  drawSectionHeading('Professional Summary & Career Objective');
  writeWrappedText(PROFILE.summary, 9, slate900);
  y += 1.5;
  writeWrappedText(`Career Objective: ${PROFILE.careerObjective}`, 8.8, slate600);
  y += 4.5;

  // Education Timeline
  drawSectionHeading('Education');
  EDUCATION_TIMELINE.forEach((edu) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...slate900);
    doc.text(edu.degree, margin, y);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...steelBlue);
    doc.text(edu.period, pageWidth - margin, y, { align: 'right' });
    y += 4;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.6);
    doc.setTextColor(...slate600);
    doc.text(edu.institution, margin, y);
    y += 4.6;
  });
  y += 2;

  // Skills Matrix
  drawSectionHeading('Engineering & Professional Skills');
  const technicalSkills = SKILLS_DATA.filter((s) => s.categories.includes('Technical'))
    .map((s) => s.name)
    .join(' • ');
  const softwareSkills = SKILLS_DATA.filter((s) => s.categories.includes('Software'))
    .map((s) => s.name)
    .join(' • ');
  const coCurricularSkills = SKILLS_DATA.filter((s) => s.categories.includes('Co-Curricular'))
    .map((s) => s.name)
    .join(' • ');

  writeWrappedText(`Technical Skills: ${technicalSkills}`, 8.9, slate900);
  y += 1;
  writeWrappedText(`Software Tools: ${softwareSkills}`, 8.9, slate900);
  y += 1;
  writeWrappedText(`Co-Curricular Skills: ${coCurricularSkills}`, 8.9, slate900);
  y += 4.5;

  // Academic Projects
  drawSectionHeading('Academic Projects');
  PROJECTS_DATA.forEach((project) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.4);
    doc.setTextColor(...slate900);
    const titleLines = doc.splitTextToSize(project.title, contentWidth);
    doc.text(titleLines, margin, y);
    y += titleLines.length * 4.1;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...steelBlue);
    doc.text(project.category, margin, y);
    y += 4;

    writeWrappedText(project.description, 8.8, slate600);
    y += 0.8;
    writeWrappedText(`Key Areas: ${project.technologies.join(', ')}`, 8.4, slate900, 'normal');
    y += 4;
  });

  // Areas of Interest & Availability
  drawSectionHeading('Areas of Interest & Availability');
  writeWrappedText(
    `Core Interests: ${PROFILE.interests.join(' • ')}`,
    8.8,
    slate900
  );
  y += 1;
  writeWrappedText(
    'Status: Undergraduate Mechanical Engineering student (Batch of 2027) open to core mechanical design internships, CAD projects, and R&D collaborations.',
    8.6,
    slate600
  );

  doc.save(PROFILE.resumeFileName);
};
