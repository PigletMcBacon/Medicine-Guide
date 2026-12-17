import type { GuidelineSection, SectionKind } from '../types/guideline';

export const SECTION_DISPLAY_ORDER: Record<SectionKind, number> = {
  diagnosis: 1,
  workup: 2,
  treatment: 3,
  disposition: 4,
  'red-flags': 5,
  'whats-new': 6,
  'thai-cpg': 7,
  pearls: 8,
  comparison: 9,
  other: 10,
};

export function sortGuidelineSections(sections: GuidelineSection[]): GuidelineSection[] {
  return sections
    .map((sec, index) => ({ sec, index }))
    .sort((a, b) => {
      const orderDiff =
        (SECTION_DISPLAY_ORDER[a.sec.kind] ?? 99) -
        (SECTION_DISPLAY_ORDER[b.sec.kind] ?? 99);
      return orderDiff !== 0 ? orderDiff : a.index - b.index;
    })
    .map((entry) => entry.sec);
}
