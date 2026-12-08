import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { fileURLToPath } from 'node:url';
import { SPECIALTY_IDS, type SpecialtyId } from '../src/types/guideline';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function parseArgs(): Record<string, string> {
  const args: Record<string, string> = {};
  for (let i = 2; i < process.argv.length; i++) {
    const arg = process.argv[i];
    if (arg.startsWith('--')) {
      const [key, val] = arg.slice(2).split('=');
      args[key] = val ?? process.argv[++i] ?? '';
    }
  }
  return args;
}

async function main() {
  const args = parseArgs();
  const rl = readline.createInterface({ input, output });

  try {
    let specialty = args.specialty as SpecialtyId | undefined;
    if (!specialty || !SPECIALTY_IDS.includes(specialty)) {
      console.log('Available specialties:', SPECIALTY_IDS.join(', '));
      specialty = (await rl.question('Specialty ID (e.g. cardiology): ')).trim() as SpecialtyId;
      if (!SPECIALTY_IDS.includes(specialty)) {
        console.error(`Invalid specialty "${specialty}".`);
        process.exit(1);
      }
    }

    const slug = (args.slug || (await rl.question('Slug (kebab-case, e.g. heart-failure): ')))
      .trim()
      .toLowerCase();
    if (!/^[a-z0-9-]+$/.test(slug)) {
      console.error('Slug must contain only lowercase letters, numbers, and hyphens.');
      process.exit(1);
    }

    const title = (args.title || (await rl.question('English Title (e.g. Acute Decompensated Heart Failure): '))).trim();
    const titleTh = (args.titleTh || (await rl.question('Thai Title (e.g. ภาวะหัวใจล้มเหลวเฉียบพลัน): '))).trim();
    const guidelineOrg = (args.org || (await rl.question('Primary Guideline Org (e.g. ESC / AHA/ACC): '))).trim();
    const today = new Date().toISOString().slice(0, 10);
    const currentYear = new Date().getFullYear();
    const nextYearDate = `${currentYear + 1}${today.slice(4)}`;

    const targetDir = path.join(rootDir, 'content', 'guidelines', specialty);
    const targetFile = path.join(targetDir, `${slug}.md`);

    if (fs.existsSync(targetFile)) {
      console.error(`File already exists: ${targetFile}`);
      process.exit(1);
    }

    const templatePath = path.join(rootDir, 'content', '_TEMPLATE.md');
    let content = fs.readFileSync(templatePath, 'utf-8');
    content = content
      .replaceAll('{{id}}', slug)
      .replaceAll('{{slug}}', slug)
      .replaceAll('{{title}}', title)
      .replaceAll('{{titleTh}}', titleTh)
      .replaceAll('{{specialty}}', specialty)
      .replaceAll('{{guidelineOrg}}', guidelineOrg)
      .replaceAll('{{guidelineYear}}', String(currentYear))
      .replaceAll('{{lastReviewed}}', today)
      .replaceAll('{{nextReviewDue}}', nextYearDate);

    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(targetFile, content, 'utf-8');

    console.log(`\n✅ Created new guideline template at:\n   ${path.relative(rootDir, targetFile)}`);
    console.log('👉 Edit the file, then run: npm run validate-guidelines');
  } finally {
    rl.close();
  }
}

main();
