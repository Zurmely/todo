const LOREM_WORDS =
  "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua"
    .split(" ");

export function loremIpsum(paragraphs: number, wordsPerParagraph = 50): string {
  const pCount = Math.max(1, Math.min(paragraphs, 20));
  const wpp = Math.max(5, Math.min(wordsPerParagraph, 200));
  const parts: string[] = [];
  let wi = 0;
  for (let p = 0; p < pCount; p++) {
    const words: string[] = [];
    for (let w = 0; w < wpp; w++) {
      words.push(LOREM_WORDS[wi % LOREM_WORDS.length]!);
      wi++;
    }
    words[0] = words[0]!.charAt(0).toUpperCase() + words[0]!.slice(1);
    parts.push(`${words.join(" ")}.`);
  }
  return parts.join("\n\n");
}