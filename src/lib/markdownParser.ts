import matter from 'gray-matter';
import {
  ChecklistItem,
  GuidelineFrontmatterSchema,
  GuidelineSection,
  ParsedGuideline,
} from '../types/guideline';

const TIER2_KEYWORDS: Array<{ match: RegExp; kind: GuidelineSection['kind'] }> = [
  { match: /what'?s\s*new|changelog/i, kind: 'whats-new' },
  { match: /thai\s*cpg|local\s*context|บริบทไทย/i, kind: 'thai-cpg' },
  { match: /pearl|pitfall|exam|ข้อควรระวัง/i, kind: 'pearls' },
];

const TIER1_KEYWORDS: Array<{ match: RegExp; kind: GuidelineSection['kind'] }> = [
  { match: /red\s*flag|stabiliz|emergency|ฉุกเฉิน/i, kind: 'red-flags' },
  { match: /diagnos|criteria|differential|วินิจฉัย/i, kind: 'diagnosis' },
  { match: /lab|imaging|workup|ห้องปฏิบัติการ/i, kind: 'workup' },
  { match: /treat|order|manag|การรักษา|ยา/i, kind: 'treatment' },
  { match: /dispos|admission|discharge|follow/i, kind: 'disposition' },
];

function slugifyHeading(heading: string): string {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9\u0E00-\u0E7F]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function classifyHeading(heading: string): { tier: 'ward' | 'review'; kind: GuidelineSection['kind'] } {
  for (const rule of TIER2_KEYWORDS) {
    if (rule.match.test(heading)) {
      return { tier: 'review', kind: rule.kind };
    }
  }
  for (const rule of TIER1_KEYWORDS) {
    if (rule.match.test(heading)) {
      return { tier: 'ward', kind: rule.kind };
    }
  }
  return { tier: 'ward', kind: 'other' };
}

function extractChecklistItems(sectionId: string, markdown: string): {
  items: ChecklistItem[];
  cleanedMarkdown: string;
} {
  const lines = markdown.split(/\r?\n/);
  const items: ChecklistItem[] = [];
  const keptLines: string[] = [];

  for (const line of lines) {
    const taskMatch = line.match(/^\s*-\s+\[\s*\]\s+(.+)$/);
    if (taskMatch) {
      const fullText = taskMatch[1].trim();
      // Split bold title and detail if separated by " — " or " : "
      const splitIdx = fullText.indexOf(' — ');
      if (splitIdx !== -1) {
        items.push({
          id: `${sectionId}-item-${items.length}`,
          text: fullText.slice(0, splitIdx).replace(/\*\*/g, '').trim(),
          subtext: fullText.slice(splitIdx + 3).trim(),
        });
      } else {
        items.push({
          id: `${sectionId}-item-${items.length}`,
          text: fullText.replace(/\*\*/g, '').trim(),
        });
      }
    } else {
      keptLines.push(line);
    }
  }

  return {
    items,
    cleanedMarkdown: keptLines.join('\n').trim(),
  };
}

function stripMarkdownForSearch(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[#*_>|~-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function parseGuidelineMarkdown(rawContent: string, filePath: string): ParsedGuideline {
  const { data, content } = matter(rawContent);
  const meta = GuidelineFrontmatterSchema.parse(data);

  const lines = content.split(/\r?\n/);
  const rawSections: Array<{ heading: string; lines: string[] }> = [];
  let current: { heading: string; lines: string[] } | null = null;

  for (const line of lines) {
    const h2 = line.match(/^##\s+(.+)$/);
    if (h2) {
      if (current) {
        rawSections.push(current);
      }
      current = { heading: h2[1].trim(), lines: [] };
    } else if (current) {
      current.lines.push(line);
    }
  }
  if (current) {
    rawSections.push(current);
  }

  const sections: GuidelineSection[] = rawSections.map((sec, idx) => {
    const { tier, kind } = classifyHeading(sec.heading);
    const id = slugifyHeading(sec.heading) || `section-${idx}`;
    const body = sec.lines.join('\n').trim();
    const { items, cleanedMarkdown } = extractChecklistItems(id, body);
    return {
      id,
      heading: sec.heading,
      tier,
      kind,
      markdown: items.length > 0 ? cleanedMarkdown : body,
      checklistItems: items,
    };
  });

  return {
    meta,
    sections,
    rawBody: content.trim(),
    plainText: stripMarkdownForSearch(content),
    filePath,
  };
}
