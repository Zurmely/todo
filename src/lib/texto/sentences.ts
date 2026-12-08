function splitSentences(text: string): string[] {
  if (!text.trim()) return [];
  return (text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) ?? []).map((s) => s.trim()).filter(Boolean);
}

export type SentenceAnalysis = {
  count: number;
  averageWords: number;
  averageChars: number;
  readabilityLabel: string;
};

export function analyzeSentences(text: string): SentenceAnalysis {
  const sentences = splitSentences(text);
  const count = sentences.length;
  if (count === 0) {
    return { count: 0, averageWords: 0, averageChars: 0, readabilityLabel: "—" };
  }
  const wordCounts = sentences.map((s) => s.split(/\s+/).filter(Boolean).length);
  const averageWords = wordCounts.reduce((a, b) => a + b, 0) / count;
  const averageChars = sentences.reduce((a, s) => a + s.length, 0) / count;
  let readabilityLabel: string;
  if (averageWords <= 12) readabilityLabel = "Frases curtas (leitura fácil)";
  else if (averageWords <= 20) readabilityLabel = "Frases moderadas";
  else readabilityLabel = "Frases longas (leitura mais densa)";
  return { count, averageWords, averageChars, readabilityLabel };
}