export type ParagraphAnalysis = {
  count: number;
  wordsPerParagraph: number[];
  averageWords: number;
};

export function analyzeParagraphs(text: string): ParagraphAnalysis {
  if (!text.trim()) {
    return { count: 0, wordsPerParagraph: [], averageWords: 0 };
  }
  const paragraphs = text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  const wordsPerParagraph = paragraphs.map((p) => (p.trim() ? p.trim().split(/\s+/).length : 0));
  const count = paragraphs.length;
  const total = wordsPerParagraph.reduce((sum, n) => sum + n, 0);
  const averageWords = count > 0 ? total / count : 0;
  return { count, wordsPerParagraph, averageWords };
}