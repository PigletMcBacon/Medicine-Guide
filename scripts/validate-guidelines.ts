import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseGuidelineMarkdown } from '../src/lib/markdownParser';
import { computeStaleness } from '../src/types/guideline';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const guidelinesDir = path.join(rootDir, 'content', 'guidelines');

function collectMarkdownFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectMarkdownFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith('.md') && !entry.name.startsWith('_')) {
      results.push(fullPath);
    }
  }
  return results;
}

const REQUIRED_KINDS = ['red-flags', 'diagnosis', 'workup', 'treatment', 'disposition'] as const;

const files = collectMarkdownFiles(guidelinesDir);
if (files.length === 0) {
  console.error('❌ No guideline markdown files found in content/guidelines/');
  process.exit(1);
}

let hasError = false;
const seenIds = new Set<string>();
const seenSlugs = new Set<string>();
const summaryRows: Array<Record<string, string | number>> = [];

for (const file of files) {
  const rel = path.relative(rootDir, file).replace(/\\/g, '/');
  try {
    const raw = fs.readFileSync(file, 'utf-8');
    const parsed = parseGuidelineMarkdown(raw, rel);

    if (seenIds.has(parsed.meta.id)) {
      console.error(`❌ Duplicate id "${parsed.meta.id}" in ${rel}`);
      hasError = true;
    }
    seenIds.add(parsed.meta.id);

    if (seenSlugs.has(parsed.meta.slug)) {
      console.error(`❌ Duplicate slug "${parsed.meta.slug}" in ${rel}`);
      hasError = true;
    }
    seenSlugs.add(parsed.meta.slug);

    const presentKinds = new Set(parsed.sections.map((s) => s.kind));
    const missing = REQUIRED_KINDS.filter((k) => !presentKinds.has(k));
    if (missing.length > 0) {
      console.error(`❌ Missing required Tier-1 sections in ${rel}: ${missing.join(', ')}`);
      hasError = true;
    }

    const checklistCount = parsed.sections.reduce((acc, s) => acc + s.checklistItems.length, 0);
    if (checklistCount === 0) {
      console.warn(`⚠️  Warning: ${rel} has 0 interactive checklist items (- [ ] ...).`);
    }

    const staleness = computeStaleness(parsed.meta);
    summaryRows.push({
      specialty: parsed.meta.specialty,
      slug: parsed.meta.slug,
      year: parsed.meta.guidelineYear,
      org: parsed.meta.guidelineOrg,
      checklists: checklistCount,
      status: staleness.label,
      nextReview: parsed.meta.nextReviewDue,
    });
  } catch (err) {
    console.error(`❌ Validation failed for ${rel}:`);
    console.error(err instanceof Error ? err.message : err);
    hasError = true;
  }
}

console.log(`\n📋 Validated ${files.length} guideline file(s):`);
console.table(summaryRows);

if (hasError) {
  console.error('\n❌ Guideline validation FAILED. Please fix errors above.');
  process.exit(1);
}

console.log('✅ All clinical guidelines passed schema & structure validation!');
