import Fuse from 'fuse.js';
import { ParsedGuideline, SPECIALTY_MAP } from '../types/guideline';

export interface SearchableGuideline {
  guideline: ParsedGuideline;
  title: string;
  titleTh: string;
  aliases: string;
  specialtyName: string;
  drugs: string;
  labs: string;
  symptoms: string;
  summary: string;
  body: string;
}

export function createGuidelineSearch(guidelines: ParsedGuideline[]) {
  const records: SearchableGuideline[] = guidelines.map((g) => {
    const spec = SPECIALTY_MAP[g.meta.specialty];
    return {
      guideline: g,
      title: g.meta.title,
      titleTh: g.meta.titleTh,
      aliases: g.meta.aliases.join(' '),
      specialtyName: `${spec.nameEn} ${spec.nameTh} ${spec.shortName}`,
      drugs: g.meta.drugs.join(' '),
      labs: g.meta.labs.join(' '),
      symptoms: g.meta.symptoms.join(' '),
      summary: g.meta.summary,
      body: g.plainText,
    };
  });

  const fuse = new Fuse(records, {
    includeScore: true,
    threshold: 0.38,
    ignoreLocation: true,
    minMatchCharLength: 2,
    keys: [
      { name: 'title', weight: 3.2 },
      { name: 'titleTh', weight: 3.2 },
      { name: 'aliases', weight: 3.0 },
      { name: 'drugs', weight: 2.2 },
      { name: 'labs', weight: 2.0 },
      { name: 'symptoms', weight: 1.8 },
      { name: 'specialtyName', weight: 1.5 },
      { name: 'summary', weight: 1.5 },
      { name: 'body', weight: 0.7 },
    ],
  });

  return {
    search(query: string): ParsedGuideline[] {
      const q = query.trim();
      if (!q) return guidelines;

      // Tiered matching: 1) Exact alias / word-boundary title match, 2) Direct substring match, 3) Fuse fuzzy match
      const qLower = q.toLowerCase();
      const escaped = qLower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const wordBoundaryRe = /^[a-z0-9-]+$/.test(qLower)
        ? new RegExp(`(^|[^a-z0-9])${escaped}($|[^a-z0-9])`, 'i')
        : null;

      const topMatches: ParsedGuideline[] = [];
      const subMatches: ParsedGuideline[] = [];
      const seen = new Set<string>();

      for (const rec of records) {
        const aliasExact = rec.guideline.meta.aliases.some((a) => a.toLowerCase() === qLower);
        const titleTarget = `${rec.title} ${rec.titleTh} ${rec.aliases}`;
        if (aliasExact || (wordBoundaryRe && wordBoundaryRe.test(titleTarget))) {
          topMatches.push(rec.guideline);
          seen.add(rec.guideline.meta.id);
        }
      }

      for (const rec of records) {
        if (seen.has(rec.guideline.meta.id)) continue;
        const hay =
          `${rec.title} ${rec.titleTh} ${rec.aliases} ${rec.drugs} ${rec.labs} ${rec.symptoms} ${rec.specialtyName}`.toLowerCase();
        if (hay.includes(qLower)) {
          subMatches.push(rec.guideline);
          seen.add(rec.guideline.meta.id);
        }
      }

      const fuzzyMatches = fuse
        .search(q)
        .map((r) => r.item.guideline)
        .filter((g) => !seen.has(g.meta.id));

      return [...topMatches, ...subMatches, ...fuzzyMatches];
    },
  };
}
