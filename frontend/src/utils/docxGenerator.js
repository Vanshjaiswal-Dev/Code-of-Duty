import { Document, Packer, Paragraph, TextRun, AlignmentType, BorderStyle } from 'docx';

export async function generateDocx(text, jdData) {
  if (!text) return null;
  const lines = text.split('\n');
  const paragraphs = [];

  let isFirstSubstantialLine = true;

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const line = rawLine.trim();
    if (!line) continue;

    // Contact line (contains multiple separators like | or @ or phone number)
    if (isFirstSubstantialLine) {
      // Name
      paragraphs.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: line, bold: true, size: 32, font: "Arial" })],
          spacing: { after: 50 },
        })
      );
      isFirstSubstantialLine = false;
      continue;
    }

    if (/\||@|linkedin|github/.test(line.toLowerCase()) && !line.includes(':') && line.length < 150) {
      // Contact Info
      paragraphs.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: line, size: 18, color: "555555", font: "Arial" })],
          spacing: { after: 100 },
        })
      );
      continue;
    }

    // Section Heading (e.g. EXPERIENCE, SKILLS - all caps or standard keywords)
    const upperLine = line.toUpperCase();
    if (line === upperLine && line.length > 2 && line.length < 40 && !line.includes('|')) {
      paragraphs.push(
        new Paragraph({
          children: [new TextRun({ text: line, bold: true, size: 22, color: "333333", font: "Arial" })],
          spacing: { before: 100, after: 50 },
          border: { bottom: { color: "CCCCCC", space: 1, value: BorderStyle.SINGLE, size: 6 } }
        })
      );
      continue;
    }

    // Bullet point
    if (line.startsWith('-') || line.startsWith('•') || line.startsWith('*')) {
      const bulletText = line.replace(/^[-•*]\s*/, '');
      paragraphs.push(
        new Paragraph({
          children: [new TextRun({ text: bulletText, size: 20, font: "Arial" })],
          bullet: { level: 0 },
          spacing: { before: 20, after: 20 }
        })
      );
      continue;
    }

    // Experience/Education header with Date (contains |)
    if (line.includes('|') && (/\d{4}/.test(line) || /present|current/i.test(line))) {
      const parts = line.split('|');
      const leftPart = parts.slice(0, -1).join('|').trim();
      const rightPart = parts[parts.length - 1].trim();

      paragraphs.push(
        new Paragraph({
          children: [
            new TextRun({ text: leftPart + '  |  ', bold: true, size: 20, font: "Arial" }),
            new TextRun({ text: rightPart, italics: true, size: 20, font: "Arial" })
          ],
          spacing: { before: 60, after: 20 }
        })
      );
      continue;
    }

    // Skill line with colon e.g., "Languages: Python, Java"
    if (line.includes(':') && line.indexOf(':') < 25 && !line.startsWith('http')) {
      const colonIdx = line.indexOf(':');
      const label = line.substring(0, colonIdx).trim();
      const val = line.substring(colonIdx + 1).trim();
      paragraphs.push(
        new Paragraph({
          children: [
            new TextRun({ text: label + ': ', bold: true, size: 20, font: "Arial" }),
            new TextRun({ text: val, size: 20, font: "Arial" })
          ],
          spacing: { before: 20, after: 20 }
        })
      );
      continue;
    }

    // Default paragraph
    paragraphs.push(
      new Paragraph({
        children: [new TextRun({ text: line, size: 20, font: "Arial" })],
        spacing: { before: 30, after: 30 }
      })
    );
  }

  const doc = new Document({
    sections: [{
      properties: {
        page: {
          margin: {
            top: 720, // 0.5 inch
            right: 720,
            bottom: 720,
            left: 720,
          },
        },
      },
      children: paragraphs,
    }],
  });

  return Packer.toBlob(doc);
}
