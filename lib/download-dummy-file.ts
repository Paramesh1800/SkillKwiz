/**
 * Generates a valid minimal PDF (%PDF-1.4) in the browser and triggers download.
 * Uses standard Type1 Helvetica fonts with no external dependencies so downloads
 * always work offline and in any hosted static/SSR environment.
 */
function escapePdfText(text: string): string {
  return text
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    if (!current) {
      current = word;
    } else if ((current + " " + word).length <= maxChars) {
      current += " " + word;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export interface PdfDownloadOptions {
  filename: string;
  title: string;
  subtitle?: string;
  sections: { heading?: string; body: string }[];
  footer?: string;
}

export function downloadDummyPdf({
  filename,
  title,
  subtitle,
  sections,
  footer = "SkillKwiz - Verified Skills, Simplified Hiring | info@skillkwiz.com",
}: PdfDownloadOptions) {
  const commands: string[] = [];
  let y = 760;

  // Brand header bar
  commands.push("0 0.255 0.553 rg"); // #00418d
  commands.push("0 745 612 47 re f");
  commands.push("1 1 1 rg");
  commands.push("BT /F2 18 Tf 48 762 Td (SkillKwiz) Tj ET");
  commands.push("BT /F1 10 Tf 140 764 Td (How much do you know?) Tj ET");

  y = 708;
  // Document title
  commands.push("0.412 0.133 0.435 rg"); // #69226F
  for (const line of wrapText(title, 48)) {
    commands.push(
      `BT /F2 20 Tf 48 ${y} Td (${escapePdfText(line)}) Tj ET`
    );
    y -= 26;
  }

  if (subtitle) {
    commands.push("0 0.255 0.553 rg");
    for (const line of wrapText(subtitle, 72)) {
      commands.push(
        `BT /F1 12 Tf 48 ${y} Td (${escapePdfText(line)}) Tj ET`
      );
      y -= 18;
    }
  }

  // Divider rule
  y -= 6;
  commands.push("0.765 0.875 1 rg");
  commands.push(`48 ${y} 516 2 re f`);
  y -= 24;

  // Sections
  for (const section of sections) {
    if (y < 90) break;
    if (section.heading) {
      commands.push("0 0.255 0.553 rg");
      commands.push(
        `BT /F2 13 Tf 48 ${y} Td (${escapePdfText(section.heading)}) Tj ET`
      );
      y -= 18;
    }
    commands.push("0.15 0.15 0.15 rg");
    for (const line of wrapText(section.body, 82)) {
      if (y < 80) break;
      commands.push(
        `BT /F1 11 Tf 48 ${y} Td (${escapePdfText(line)}) Tj ET`
      );
      y -= 16;
    }
    y -= 14;
  }

  // Footer
  commands.push("0.4 0.4 0.4 rg");
  commands.push("48 56 516 0.75 re f");
  commands.push(
    `BT /F1 9 Tf 48 40 Td (${escapePdfText(footer)}) Tj ET`
  );

  const streamContent = commands.join("\n");
  const objects: string[] = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj",
    "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj",
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj",
    `6 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj + "\n";
  }

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${offsets[i].toString().padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  const blob = new Blob([pdf], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename.endsWith(".pdf") ? filename : `${filename}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
