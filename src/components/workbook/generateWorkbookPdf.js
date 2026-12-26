import jsPDF from 'jspdf';
import { checklistData } from '@/components/checklist/checklistData';
import {
  COVER_INTRO, HOW_TO_USE, PRIVACY_NOTE, GUIDE_PHASES,
} from './workbookContent';

// Brand tones, kept as RGB triples for jsPDF primitives.
const INK = [53, 45, 53];
const MUTED = [108, 101, 119];
const ACCENT = [128, 103, 126];
const RULE = [217, 211, 223];
const TINT = [240, 235, 241];

/**
 * Builds the printable Return-to-Work Workbook: the guide phases, then every
 * checklist item with a box to tick by hand, with notes space between phases.
 * `completedIds` pre-ticks the items the user has already marked in the app.
 */
export function generateWorkbookPdf({ completedIds = [] } = {}) {
  const doc = new jsPDF({ unit: 'pt', format: 'letter' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 54;
  const contentWidth = pageWidth - marginX * 2;
  const bottomLimit = pageHeight - 72;
  const done = new Set(completedIds);
  let y = 0;

  const ensureSpace = (needed) => {
    if (y + needed > bottomLimit) {
      doc.addPage();
      y = 64;
    }
  };

  const paragraph = (text, { size = 10.5, color = INK, gap = 6, font = 'normal' } = {}) => {
    doc.setFont('helvetica', font);
    doc.setFontSize(size);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(text, contentWidth);
    ensureSpace(lines.length * (size + 3) + gap);
    doc.text(lines, marginX, y);
    y += lines.length * (size + 3) + gap;
  };

  const phaseBand = (title) => {
    ensureSpace(48);
    y += 12;
    doc.setFillColor(...TINT);
    doc.roundedRect(marginX, y - 16, contentWidth, 32, 6, 6, 'F');
    doc.setFont('times', 'bold');
    doc.setFontSize(13.5);
    doc.setTextColor(...INK);
    doc.text(title, marginX + 12, y + 4);
    y += 34;
  };

  const sectionTitle = (title) => {
    ensureSpace(34);
    y += 6;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...ACCENT);
    doc.text(title.toUpperCase(), marginX, y);
    y += 7;
    doc.setDrawColor(...RULE);
    doc.setLineWidth(0.6);
    doc.line(marginX, y, marginX + contentWidth, y);
    y += 15;
  };

  const boxedItem = (text, isDone) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10.5);
    const lines = doc.splitTextToSize(text, contentWidth - 30);
    const rowHeight = Math.max(18, lines.length * 13 + 6);
    ensureSpace(rowHeight);
    doc.setDrawColor(...ACCENT);
    doc.setLineWidth(0.8);
    doc.rect(marginX, y - 1, 10, 10);
    if (isDone) {
      doc.setLineWidth(1.4);
      doc.line(marginX + 2, y + 4.5, marginX + 4.2, y + 7.4);
      doc.line(marginX + 4.2, y + 7.4, marginX + 8.4, y + 1.4);
    }
    doc.setTextColor(...INK);
    doc.text(lines, marginX + 20, y + 7);
    y += rowHeight;
  };

  const ruledLines = (label, count) => {
    ensureSpace(40);
    y += 4;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...MUTED);
    doc.text(label.toUpperCase(), marginX, y);
    y += 16;
    doc.setDrawColor(...RULE);
    doc.setLineWidth(0.6);
    for (let i = 0; i < count; i += 1) {
      ensureSpace(24);
      doc.line(marginX, y, marginX + contentWidth, y);
      y += 22;
    }
    y += 6;
  };

  // ---------- Cover ----------
  y = 92;
  doc.setFont('times', 'bold');
  doc.setFontSize(27);
  doc.setTextColor(...INK);
  doc.text('Return-to-Work Workbook', marginX, y);
  y += 24;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11.5);
  doc.setTextColor(...MUTED);
  doc.text(
    doc.splitTextToSize('A printable checklist and guide for cancer survivors going back to work', contentWidth),
    marginX,
    y,
  );
  y += 30;

  doc.setDrawColor(...ACCENT);
  doc.setLineWidth(1.2);
  doc.line(marginX, y, marginX + 64, y);
  y += 24;

  COVER_INTRO.forEach((text) => paragraph(text, { size: 11, gap: 10 }));

  y += 4;
  sectionTitle('How to use this workbook');
  HOW_TO_USE.forEach((item) => boxedItem(item, false));

  y += 14;
  const totalItems = checklistData.reduce(
    (total, phase) => total + phase.sections.reduce((sum, section) => sum + section.items.length, 0),
    0,
  );
  paragraph(
    `The checklist that follows has ${totalItems} items across ${checklistData.length} phases.${completedIds.length ? ` ${completedIds.length} of them are already ticked, from what you marked in the app.` : ''}`,
    { size: 10, color: MUTED, gap: 12 },
  );

  doc.setDrawColor(...RULE);
  doc.setLineWidth(0.6);
  doc.line(marginX, y, marginX + 200, y);
  doc.line(marginX + 250, y, marginX + contentWidth, y);
  doc.setFontSize(8.5);
  doc.setTextColor(...MUTED);
  doc.text('Name (optional)', marginX, y + 12);
  doc.text('Date', marginX + 250, y + 12);
  y += 34;

  paragraph(PRIVACY_NOTE, { size: 9, color: MUTED, gap: 4 });

  // ---------- Guide ----------
  doc.addPage();
  y = 64;
  doc.setFont('times', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(...INK);
  doc.text('Your return-to-work guide', marginX, y);
  y += 22;
  paragraph(
    'Four phases, from the paperwork before you go back to the work of settling in. Tick what you have done, and add your own notes underneath.',
    { size: 10.5, color: MUTED, gap: 8 },
  );

  GUIDE_PHASES.forEach((phase) => {
    phaseBand(phase.title);
    paragraph(phase.description, { size: 10, color: MUTED, gap: 10 });
    phase.prompts.forEach((prompt) => boxedItem(prompt, false));
    ruledLines('Notes', 2);
  });

  // ---------- Checklist ----------
  doc.addPage();
  y = 64;
  doc.setFont('times', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(...INK);
  doc.text('Your return-to-work checklist', marginX, y);
  y += 22;
  paragraph(
    'Work through these at your own pace. A box can stay empty for as long as it needs to.',
    { size: 10.5, color: MUTED, gap: 8 },
  );

  checklistData.forEach((phase) => {
    phaseBand(phase.phase);
    phase.sections.forEach((section) => {
      sectionTitle(section.title);
      section.items.forEach((item) => boxedItem(item.text, done.has(item.id)));
    });
    ruledLines('Notes for this phase', 4);
  });

  // ---------- Record keeping ----------
  doc.addPage();
  y = 64;
  doc.setFont('times', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(...INK);
  doc.text('Notes and key contacts', marginX, y);
  y += 22;
  paragraph(
    'Keep the details you will want to find quickly: who you spoke to, what was agreed, and when you follow up.',
    { size: 10.5, color: MUTED, gap: 10 },
  );

  sectionTitle('People to contact');
  [1, 2, 3, 4].forEach((row) => {
    ruledLines(`Contact ${row} — name, role, phone or email`, 2);
  });

  sectionTitle('Dates and follow-ups');
  ruledLines('Appointments, reviews, and check-ins', 6);

  sectionTitle('What I want to remember');
  ruledLines('Notes', 8);

  // ---------- Footers ----------
  const pageCount = doc.getNumberOfPages();
  for (let page = 1; page <= pageCount; page += 1) {
    doc.setPage(page);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...MUTED);
    doc.text('Navigator · return-to-work-navigator.org', marginX, pageHeight - 32);
    doc.text(`Page ${page} of ${pageCount}`, pageWidth - marginX, pageHeight - 32, { align: 'right' });
  }

  doc.save('Navigator-Return-to-Work-Workbook.pdf');
}