// Generates a one-page PLACEHOLDER PDF at public/cv/Landscape-Engineer-CV.pdf
// so the "Download CV" buttons work before you add your real CV.
// Replace the file with your own CV (same name) — no need to run this again.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public", "cv", "Landscape-Engineer-CV.pdf");

const lines = [
  ["F2", 22, "Curriculum Vitae - Placeholder"],
  ["F1", 12, ""],
  ["F1", 12, "This is a placeholder file."],
  ["F1", 12, "Replace it with your real CV, keeping the same file name:"],
  ["F1", 12, "public/cv/Landscape-Engineer-CV.pdf"],
];
const esc = (s) => s.replace(/[\\()]/g, (c) => `\\${c}`);
let y = 760;
const stream = lines
  .map(([f, size, text]) => {
    const op = `BT /${f} ${size} Tf 72 ${y} Td (${esc(text)}) Tj ET`;
    y -= size + 14;
    return op;
  })
  .join("\n");

const objects = [
  "<< /Type /Catalog /Pages 2 0 R >>",
  "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
  "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
  `<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`,
];

let pdf = "%PDF-1.4\n";
const offsets = [];
objects.forEach((body, i) => {
  offsets.push(Buffer.byteLength(pdf));
  pdf += `${i + 1} 0 obj\n${body}\nendobj\n`;
});
const xref = Buffer.byteLength(pdf);
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
pdf += offsets.map((o) => `${String(o).padStart(10, "0")} 00000 n \n`).join("");
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, pdf, "latin1");
console.log("Wrote", out);
