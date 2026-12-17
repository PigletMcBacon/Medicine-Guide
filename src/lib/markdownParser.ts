import matter from 'gray-matter';
import {
  ChecklistItem,
  GuidelineFrontmatterSchema,
  GuidelineSection,
  type LabPriority,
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
  if (/red\s*flag/i.test(heading)) {
    return { tier: 'ward', kind: 'red-flags' };
  }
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

function detectLabPriority(heading: string): LabPriority | undefined {
  if (/stat|immediate|ทำทันที|ฉุกเฉิน|priority\s*1|\b1\./i.test(heading)) return 'stat';
  if (/diagnostic|confirm|ยืนยัน|วินิจฉัย|priority\s*2|\b2\./i.test(heading)) return 'diagnostic';
  if (/baseline|supportive|follow|หาสาเหตุ|ติดตาม|priority\s*3|\b3\./i.test(heading)) return 'baseline';
  return undefined;
}

function extractChecklistItems(sectionId: string, markdown: string): {
  items: ChecklistItem[];
  cleanedMarkdown: string;
} {
  const lines = markdown.split(/\r?\n/);
  const items: ChecklistItem[] = [];
  const keptLines: string[] = [];

  let currentGroupLabel: string | undefined;
  let currentPriority: LabPriority | undefined;
  let pendingHeadingLine: string | null = null;
  let pendingHeadingUsedForChecklist = false;

  const flushPendingHeading = () => {
    if (pendingHeadingLine !== null && !pendingHeadingUsedForChecklist) {
      keptLines.push(pendingHeadingLine);
    }
    pendingHeadingLine = null;
    pendingHeadingUsedForChecklist = false;
  };

  for (const line of lines) {
    const h3Match = line.match(/^\s*###\s+(.+)$/);
    if (h3Match) {
      flushPendingHeading();
      const label = h3Match[1].trim();
      currentGroupLabel = label;
      currentPriority = detectLabPriority(label);
      pendingHeadingLine = line;
      pendingHeadingUsedForChecklist = false;
      continue;
    }

    const taskMatch = line.match(/^\s*-\s+\[\s*\]\s+(.+)$/);
    if (taskMatch) {
      pendingHeadingUsedForChecklist = true;
      const fullText = taskMatch[1].trim();
      const splitIdx = fullText.indexOf(' — ');
      if (splitIdx !== -1) {
        items.push({
          id: `${sectionId}-item-${items.length}`,
          text: fullText.slice(0, splitIdx).replace(/\*\*/g, '').trim(),
          subtext: fullText.slice(splitIdx + 3).trim(),
          priority: currentPriority,
          groupLabel: currentGroupLabel,
        });
      } else {
        items.push({
          id: `${sectionId}-item-${items.length}`,
          text: fullText.replace(/\*\*/g, '').trim(),
          priority: currentPriority,
          groupLabel: currentGroupLabel,
        });
      }
    } else {
      if (line.trim() !== '') {
        flushPendingHeading();
      }
      keptLines.push(line);
    }
  }
  flushPendingHeading();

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

export interface MermaidLintIssue {
  lineNumber: number;
  message: string;
}

export function lintMermaidBlocks(markdown: string): MermaidLintIssue[] {
  const issues: MermaidLintIssue[] = [];
  const lines = markdown.split(/\r?\n/);
  let inMermaid = false;
  let blockStart = 0;
  let blockLines: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (!inMermaid && /^```mermaid\s*$/i.test(trimmed)) {
      inMermaid = true;
      blockStart = i + 1;
      blockLines = [];
      continue;
    }
    if (inMermaid && /^```\s*$/.test(trimmed)) {
      inMermaid = false;
      const nonEmpty = blockLines.map((l) => l.trim()).filter(Boolean);
      if (nonEmpty.length === 0) {
        issues.push({ lineNumber: blockStart, message: `Line ${blockStart}: Empty mermaid block.` });
      } else if (!/^(flowchart|graph|sequenceDiagram|stateDiagram)/i.test(nonEmpty[0])) {
        issues.push({
          lineNumber: blockStart,
          message: `Line ${blockStart}: Mermaid diagram must start with flowchart/graph/sequenceDiagram/stateDiagram.`,
        });
      }
      // Check for unquoted parentheses inside square brackets A[Foo (Bar)] which break Mermaid
      blockLines.forEach((rawLine, idx) => {
        const unquotedParen = rawLine.match(/[A-Za-z0-9_]+\[[^"\]]*[()][^"\]]*\]/);
        if (unquotedParen) {
          issues.push({
            lineNumber: blockStart + idx + 1,
            message: `Line ${blockStart + idx + 1}: Quote Mermaid node label containing parentheses: ${unquotedParen[0]} -> wrap in ["..."]`,
          });
        }
      });
      continue;
    }
    if (inMermaid) {
      blockLines.push(lines[i]);
    }
  }

  if (inMermaid) {
    issues.push({ lineNumber: blockStart, message: `Line ${blockStart}: Unclosed mermaid code fence.` });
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
