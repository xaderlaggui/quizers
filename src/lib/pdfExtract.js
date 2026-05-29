import * as pdfjsLib from "pdfjs-dist";

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.mjs",
  import.meta.url
).toString();

const ALLOWED_TYPES = ["application/pdf"];

export function validatePDF(file, maxSizeMB = 10) {
  const maxBytes = maxSizeMB * 1024 * 1024;

  if (!ALLOWED_TYPES.includes(file.type)) {
    throw new Error("Only PDF files are allowed.");
  }
  if (file.size > maxBytes) {
    throw new Error(`File too large. Maximum size: ${maxSizeMB}MB`);
  }
}

export async function extractTextFromPDF(file, options = {}) {
  const { startPage = 1, endPage = Infinity, onProgress } = options;

  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

  const totalPages = pdf.numPages;
  const actualEnd = Math.min(endPage, totalPages);
  const actualStart = Math.max(1, startPage);

  const textParts = [];

  for (let i = actualStart; i <= actualEnd; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const pageText = content.items.map((item) => item.str).join(" ");
    textParts.push(pageText);

    if (onProgress) {
      onProgress({
        current: i - actualStart + 1,
        total: actualEnd - actualStart + 1,
        percent: Math.round(((i - actualStart + 1) / (actualEnd - actualStart + 1)) * 100),
      });
    }
  }

  const fullText = textParts.join("\n\n");

  const isLikelyScanned = fullText.trim().length < 50 && totalPages > 0;

  return {
    text: fullText,
    totalPages,
    extractedPages: actualEnd - actualStart + 1,
    charCount: fullText.length,
    isLikelyScanned,
  };
}
