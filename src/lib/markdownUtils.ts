/**
 * Normalizes CommonMark bold spans that begin with comparison/math punctuation
 * followed by a space (e.g., `**< 24 ชม.**`, `**≥ 50%**`, `**> 6–8 mEq/L**`),
 * which strict CommonMark delimiter flanking rules fail to open as `<strong>`.
 */
export function normalizeClinicalBold(markdown: string): string {
  return markdown.replace(/\*\*([<>≤≥±]\s[^*\n]+?)\*\*/g, '<strong>$1</strong>');
}
