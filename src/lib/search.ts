import Fuse from 'fuse.js';
import { ParsedGuideline, SPECIALTY_MAP } from '../types/guideline';
import { WARD_BASICS, type WardBasicModule } from '../data/wardBasics';

export interface SearchSnippet {
  before: string;
  match: string;
  after: string;
}

export interface SearchHit {
  uid: string;
  kind: 'guideline' | 'ward-basic';
  slug: string;
  route: string;
  title: string;
  titleTh: string;
  badge: string;
  badgeBg: string;
  badgeText: string;
  year?: number;
  summary: string;
  drugs: string[];
  matchedSourceId?: string;
  matchedSourceLabel?: string;
  matchedSectionId?: string;
  matchedSectionLabel?: string;
  snippet?: SearchSnippet;
  matchCount: number;
}

interface IndexedSection {
  sectionId: string;
  heading: string;
  sourceId?: string;
  sourceLabel?: string;
  cleanText: string;
}

interface SearchRecord {
  uid: string;
  kind: 'guideline' | 'ward-basic';
  guideline?: ParsedGuideline;
  wardModule?: WardBasicModule;
  slug: string;
  title: string;
  titleTh: string;
  aliases: string;
  aliasesList: string[];
  specialtyName: string;
  drugs: string;
  drugsList: string[];
  labs: string;
  symptoms: string;
  summary: string;
  badge: string;
  badgeBg: string;
  badgeText: string;
  year?: number;
  sections: IndexedSection[];
  body: string;
}

function cleanTextForSnippet(md: string): string {
  return md
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/```mermaid[\s\S]*?```/gi, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\|/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[#*_>~]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function buildSnippet(text: string, qLower: string): SearchSnippet | undefined {
  const idx = text.toLowerCase().indexOf(qLower);
  if (idx === -1) return undefined;

  const radius = 58;
  const start = Math.max(0, idx - radius);
  const end = Math.min(text.length, idx + qLower.length + radius);

  const before = (start > 0 ? '…' : '') + text.slice(start, idx);
  const match = text.slice(idx, idx + qLower.length);
  const after = text.slice(idx + qLower.length, end) + (end < text.length ? '…' : '');

  return { before, match, after };
}

function buildRoute(
  record: SearchRecord,
  sourceId?: string,
  sectionId?: string,
): string {
  const base =
    record.kind === 'ward-basic'
      ? `/ward-basics/${record.slug}`
      : `/guideline/${record.slug}`;
  const params = new URLSearchParams();
  if (sourceId && record.kind === 'guideline') {
    params.set('source', sourceId);
  }
  if (sectionId) {
    params.set('section', sectionId);
  }
  const qs = params.toString();
  return qs ? `${base}?${qs}` : base;
}

function findDeepSectionMatches(
  record: SearchRecord,
  qLower: string,
): {
  matched?: IndexedSection;
  snippet?: SearchSnippet;
  matchCount: number;
} {
  let firstMatched: IndexedSection | undefined;
  let firstSnippet: SearchSnippet | undefined;
  let count = 0;

  for (const sec of record.sections) {
    const headingMatches = sec.heading.toLowerCase().includes(qLower);
    const bodyIdx = sec.cleanText.toLowerCase().indexOf(qLower);
    if (bodyIdx !== -1 || headingMatches) {
      count += 1;
      if (!firstMatched) {
        firstMatched = sec;
        firstSnippet =
          bodyIdx !== -1
            ? buildSnippet(sec.cleanText, qLower)
            : buildSnippet(`${sec.heading}: ${sec.cleanText}`, qLower);
      }
    }
  }

  return { matched: firstMatched, snippet: firstSnippet, matchCount: count };
}

function toSearchHit(
  record: SearchRecord,
  options?: {
    matched?: IndexedSection;
    snippet?: SearchSnippet;
    matchCount?: number;
  },
): SearchHit {
  const matched = options?.matched;
  return {
    uid: record.uid,
    kind: record.kind,
    slug: record.slug,
    route: buildRoute(record, matched?.sourceId, matched?.sectionId),
    title: record.title,
    titleTh: record.titleTh,
    badge: record.badge,
    badgeBg: record.badgeBg,
    badgeText: record.badgeText,
    year: record.year,
    summary: record.summary,
    drugs: record.drugsList,
    matchedSourceId: matched?.sourceId,
    matchedSourceLabel: matched?.sourceLabel,
    matchedSectionId: matched?.sectionId,
    matchedSectionLabel: matched?.heading,
    snippet: options?.snippet,
    matchCount: options?.matchCount ?? 0,
  };
}

export function createGuidelineSearch(guidelines: ParsedGuideline[]) {
  const guidelineRecords: SearchRecord[] = guidelines.map((g) => {
    const spec = SPECIALTY_MAP[g.meta.specialty];
    const sourceLabelMap = Object.fromEntries(
      g.meta.sources.map((s) => [s.id, s.label]),
    );
    const indexedSections: IndexedSection[] = g.sections.map((sec) => {
      const checklistText = sec.checklistItems
        .map((c) => `${c.text} ${c.subtext ?? ''}`)
        .join(' ');
      const cleanText = cleanTextForSnippet(`${checklistText} ${sec.markdown}`);
      return {
        sectionId: sec.id,
        heading: sec.heading,
        sourceId: sec.sourceId,
        sourceLabel:
          sec.sourceId === 'comparison'
            ? 'เทียบจุดต่าง'
            : sourceLabelMap[sec.sourceId] ?? sec.sourceId,
        cleanText,
      };
    });

    return {
      uid: `guideline-${g.meta.id}`,
      kind: 'guideline',
      guideline: g,
      slug: g.meta.slug,
      title: g.meta.title,
      titleTh: g.meta.titleTh,
      aliases: g.meta.aliases.join(' '),
      aliasesList: g.meta.aliases,
      specialtyName: `${spec.nameEn} ${spec.nameTh} ${spec.shortName}`,
      drugs: g.meta.drugs.join(' '),
      drugsList: g.meta.drugs,
      labs: g.meta.labs.join(' '),
      symptoms: g.meta.symptoms.join(' '),
      summary: g.meta.summary,
      badge: spec.shortName,
      badgeBg: spec.badgeBg,
      badgeText: spec.badgeText,
      year: g.meta.guidelineYear,
      sections: indexedSections,
      body: indexedSections.map((s) => `${s.heading} ${s.cleanText}`).join(' '),
    };
  });

  const wardRecords: SearchRecord[] = WARD_BASICS.map((mod) => {
    const indexedSections: IndexedSection[] = mod.sections.map((sec) => ({
      sectionId: sec.id,
      heading: sec.heading,
      cleanText: cleanTextForSnippet(sec.markdown),
    }));

    return {
      uid: `ward-${mod.id}`,
      kind: 'ward-basic',
      wardModule: mod,
      slug: mod.slug,
      title: mod.title,
      titleTh: mod.titleTh,
      aliases: `${mod.shortLabel} ${mod.aliases.join(' ')}`,
      aliasesList: mod.aliases,
      specialtyName: `Basic Ward Management ${mod.category}`,
      drugs: '',
      drugsList: [],
      labs: '',
      symptoms: '',
      summary: mod.summary,
      badge: 'Basic Ward',
      badgeBg: 'bg-teal-50 dark:bg-teal-950/60',
      badgeText: 'text-teal-800 dark:text-teal-300',
      sections: indexedSections,
      body: indexedSections.map((s) => `${s.heading} ${s.cleanText}`).join(' '),
    };
  });

  const allRecords: SearchRecord[] = [...wardRecords, ...guidelineRecords];

  const fuse = new Fuse(allRecords, {
    includeScore: true,
    threshold: 0.38,
    ignoreLocation: true,
    minMatchCharLength: 2,
    keys: [
      { name: 'title', weight: 3.4 },
      { name: 'titleTh', weight: 3.4 },
      { name: 'aliases', weight: 3.2 },
      { name: 'drugs', weight: 2.3 },
      { name: 'labs', weight: 2.0 },
      { name: 'symptoms', weight: 1.8 },
      { name: 'specialtyName', weight: 1.5 },
      { name: 'summary', weight: 1.5 },
      { name: 'body', weight: 1.1 },
    ],
  });

  return {
    search(query: string): SearchHit[] {
      const q = query.trim();
      if (!q) {
        return guidelineRecords.map((r) => toSearchHit(r));
      }

      const qLower = q.toLowerCase();
      const escaped = qLower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const wordBoundaryRe = /^[a-z0-9-]+$/.test(qLower)
        ? new RegExp(`(^|[^a-z0-9])${escaped}($|[^a-z0-9])`, 'i')
        : null;

      const tier1ExactTitle: SearchHit[] = [];
      const tier2MetaSubstring: SearchHit[] = [];
      const tier3DeepBody: SearchHit[] = [];
      const seen = new Set<string>();

      // Tier 1: Exact alias or word-boundary title/alias match (attach deep snippet if also present!)
      for (const rec of allRecords) {
        const aliasExact = rec.aliasesList.some((a) => a.toLowerCase() === qLower);
        const titleTarget = `${rec.title} ${rec.titleTh} ${rec.aliases}`;
        if (aliasExact || (wordBoundaryRe && wordBoundaryRe.test(titleTarget))) {
          const deep = findDeepSectionMatches(rec, qLower);
          tier1ExactTitle.push(toSearchHit(rec, deep));
          seen.add(rec.uid);
        }
      }

      // Tier 2: Direct substring match in metadata (title, Thai title, aliases, drugs, labs, symptoms, summary)
      for (const rec of allRecords) {
        if (seen.has(rec.uid)) continue;
        const metaHay =
          `${rec.title} ${rec.titleTh} ${rec.aliases} ${rec.drugs} ${rec.labs} ${rec.symptoms} ${rec.specialtyName} ${rec.summary}`.toLowerCase();
        if (metaHay.includes(qLower)) {
          const deep = findDeepSectionMatches(rec, qLower);
          tier2MetaSubstring.push(toSearchHit(rec, deep));
          seen.add(rec.uid);
        }
      }

      // Tier 3: Deep full-text substring match inside any section body / table / checklist!
      for (const rec of allRecords) {
        if (seen.has(rec.uid)) continue;
        const deep = findDeepSectionMatches(rec, qLower);
        if (deep.matchCount > 0) {
          tier3DeepBody.push(toSearchHit(rec, deep));
          seen.add(rec.uid);
        }
      }

      // Rank Tier 3 deep hits by number of matching sections (most comprehensive first)
      tier3DeepBody.sort((a, b) => b.matchCount - a.matchCount);

      // Tier 4: Fuzzy Fuse fallback for typos
      const fuzzyHits = fuse
        .search(q)
        .map((r) => r.item)
        .filter((rec) => !seen.has(rec.uid))
        .map((rec) => toSearchHit(rec));

      return [...tier1ExactTitle, ...tier2MetaSubstring, ...tier3DeepBody, ...fuzzyHits];
    },
  };
}
