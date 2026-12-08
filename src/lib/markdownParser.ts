import matter from 'gray-matter';
import {
  ChecklistItem,
  GuidelineFrontmatterSchema,
  GuidelineSection,
  ParsedGuideline,
  type SectionKind,
} from '../types/guideline';

const TIER2_KEYWORDS: Array<{ match: RegExp; kind: SectionKind }> = [
  { match: /what'?s\s*new|changelog/i, kind: 'whats-new' },
  { match: /thai\s*cpg|local\s*context|บริบทไทย/i, kind: 'thai-cpg' },
  { match: /pearl|pitfall|exam|ข้อควรระวัง/i, kind: 'pearls' },
  { match: /comparison|key\s*differences|เทียบจุดต่าง/i, kind: 'comparison' },
];

const TIER1_KEYWORDS: Array<{ match: RegExp; kind: SectionKind }> = [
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

function classifyHeading(heading: string): { tier: 'ward' | 'review'; kind: SectionKind } {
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
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[#*_>|~-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export interface TableLintIssue {
  lineNumber: number;
  kind: 'br-in-table' | 'long-cell';
  message: string;
}

export function lintMarkdownTables(markdown: string): TableLintIssue[] {
  const issues: TableLintIssue[] = [];
  const lines = markdown.split(/\r?\n/);

  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (!trimmed.startsWith('|') || !trimmed.endsWith('|')) continue;
    // Skip separator rows like |---|---|
    if (/^\|[\s:-]+\|/.test(trimmed) && !/[a-zA-Z0-9\u0E00-\u0E7F]/.test(trimmed)) continue;

    if (/<br\s*\/?>/i.test(trimmed)) {
      issues.push({
        lineNumber: i + 1,
        kind: 'br-in-table',
        message: `Line ${i + 1}: Found <br> inside Markdown table row — split into separate rows (1 row = 1 drug/item).`,
      });
    }
  }

  return issues;
}

export function parseGuidelineMarkdown(rawContent: string, filePath: string): ParsedGuideline {
  const { data, content } = matter(rawContent);
  const meta = GuidelineFrontmatterSchema.parse(data);

  const defaultSourceId = meta.sources[0].id;
  const lines = content.split(/\r?\n/);

  const rawSections: Array<{ sourceId: string; heading: string; lines: string[] }> = [];
  let activeSourceId = defaultSourceId;
  let current: { sourceId: string; heading: string; lines: string[] } | null = null;

  for (const line of lines) {
    const sourceTag = line.match(/^\s*<!--\s*source:\s*([a-z0-9-]+)\s*-->\s*$/i);
    if (sourceTag) {
      if (current) {
        rawSections.push(current);
        current = null;
      }
      activeSourceId = sourceTag[1].toLowerCase();
      continue;
    }

    const h2 = line.match(/^##\s+(.+)$/);
    if (h2) {
      if (current) {
        rawSections.push(current);
      }
      current = { sourceId: activeSourceId, heading: h2[1].trim(), lines: [] };
    } else if (current) {
      current.lines.push(line);
    }
  }
  if (current) {
    rawSections.push(current);
  }

  const sections: GuidelineSection[] = rawSections.map((sec, idx) => {
    const { tier, kind } = classifyHeading(sec.heading);
    const id = `${sec.sourceId}-${slugifyHeading(sec.heading) || `section-${idx}`}`;
    const body = sec.lines.join('\n').trim();
    const { items, cleanedMarkdown } = extractChecklistItems(id, body);
    return {
      id,
      heading: sec.heading,
      sourceId: sec.sourceId,
      tier: sec.sourceId === 'comparison' ? 'review' : tier,
      kind: sec.sourceId === 'comparison' ? 'comparison' : kind,
      markdown: items.length > 0 ? cleanedMarkdown : body,
      checklistItems: items,
    };
  });

  const sourceBundles: Record<string, GuidelineSection[]> = {};
  for (const s of meta.sources) {
    sourceBundles[s.id] = [];
  }
  const comparisonSections: GuidelineSection[] = [];

  for (const sec of sections) {
    if (sec.sourceId === 'comparison') {
      comparisonSections.push(sec);
    } else {
      if (!sourceBundles[sec.sourceId]) {
        sourceBundles[sec.sourceId] = [];
      }
      sourceBundles[sec.sourceId].push(sec);
    }
  }

  return {
    meta,
    sections,
    sourceBundles,
    comparisonSections,
    rawBody: content.trim(),
    plainText: stripMarkdownForSearch(content),
    filePath,
  };
}
