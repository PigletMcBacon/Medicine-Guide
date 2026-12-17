import { describe, expect, it } from 'vitest';
import { marked } from 'marked';
import {
  lintMarkdownTables,
  lintMermaidBlocks,
  parseGuidelineMarkdown,
} from '../markdownParser';
import { normalizeClinicalBold } from '../markdownUtils';
import { sortGuidelineSections } from '../sectionOrder';

const MULTI_SOURCE_SAMPLE = `---
id: sample-acs
slug: sample-acs
title: "Sample ACS"
titleTh: "ตัวอย่าง ACS"
specialty: cardiology
aliases: ["ACS"]
setting: ["ER", "IPD"]
urgency: emergency
guidelineOrg: "ACC/AHA & ESC"
guidelineYear: 2025
lastReviewed: "2026-12-08"
nextReviewDue: "2027-12-08"
status: current
summary: "Sample multi-source guideline test"
sources:
  - id: acc-aha-2025
    label: "ACC/AHA 2025"
    org: "ACC/AHA"
    year: 2025
    title: "2025 ACC/AHA ACS Guideline"
    url: "https://pubmed.ncbi.nlm.nih.gov/40014670/"
    region: international
  - id: esc-2023
    label: "ESC 2023"
    org: "ESC"
    year: 2023
    title: "2023 ESC ACS Guideline"
    url: "https://pubmed.ncbi.nlm.nih.gov/37622654/"
    region: international
---

<!-- source: acc-aha-2025 -->
## Red Flags & Immediate Stabilization
- Door-to-ECG <= 10 min

## Diagnostic Criteria & Differential Diagnosis
- ACC/AHA diagnostic criteria

## Lab & Imaging Workup
- [ ] **12-Lead ECG** — within 10 min

## Treatment & Practical Order Set
| ยา | ขนาดยา | วิธีให้ | ข้อควรระวัง |
|---|---|---|---|
| Aspirin | 325 mg | PO chew | ให้ทันที |

<!-- source: esc-2023 -->
## Red Flags & Immediate Stabilization
- ESC stabilization

## Diagnostic Criteria & Differential Diagnosis
- ESC 0h/1h hs-cTn algorithm

## Lab & Imaging Workup
- [ ] **hs-cTn 0h/1h** — ESC rapid rule-out

## Treatment & Practical Order Set
- ESC antiplatelet strategy

<!-- source: comparison -->
## Key Differences
- ACC/AHA vs ESC LDL target
`;

describe('Multi-Source Markdown Parser & Table Linter', () => {
  it('separates sections cleanly into per-source bundles and comparison sections', () => {
    const parsed = parseGuidelineMarkdown(MULTI_SOURCE_SAMPLE, 'content/guidelines/cardiology/sample.md');
    expect(parsed.meta.sources).toHaveLength(2);
    expect(parsed.sourceBundles['acc-aha-2025']).toHaveLength(4);
    expect(parsed.sourceBundles['esc-2023']).toHaveLength(4);
    expect(parsed.comparisonSections).toHaveLength(1);
    expect(parsed.sourceBundles['acc-aha-2025'][2].checklistItems).toHaveLength(1);
    expect(parsed.sourceBundles['esc-2023'][2].checklistItems[0].text).toBe('hs-cTn 0h/1h');
  });

  it('flags <br> tags inside Markdown table rows and passes clean tables', () => {
    const clean = `| Drug | Dose | Freq | Note |\n|---|---|---|---|\n| Aspirin | 325 mg | Stat | Chew |`;
    expect(lintMarkdownTables(clean)).toHaveLength(0);

    const dirty = `| Drug | Dose |\n|---|---|\n| Drug A | 10 mg<br>20 mg |`;
    const issues = lintMarkdownTables(dirty);
    expect(issues).toHaveLength(1);
    expect(issues[0].kind).toBe('br-in-table');
  });

  it('groups checklist items by Lab Priority subheadings (STAT -> Diagnostic -> Baseline)', () => {
    const sampleWithPriority = MULTI_SOURCE_SAMPLE.replace(
      `- [ ] **12-Lead ECG** — within 10 min`,
      `### 1. STAT / ทำทันที\n- [ ] **12-Lead ECG** — within 10 min\n\n### 2. Core Diagnostic / ยืนยันโรค\n- [ ] **hs-Troponin** — >99th percentile URL\n\n### 3. Baseline & Supportive\n- [ ] **CBC & Cr** — baseline`,
    );
    const parsed = parseGuidelineMarkdown(sampleWithPriority, 'content/guidelines/cardiology/sample.md');
    const workup = parsed.sourceBundles['acc-aha-2025'][2];
    expect(workup.checklistItems).toHaveLength(3);
    expect(workup.checklistItems[0].priority).toBe('stat');
    expect(workup.checklistItems[1].priority).toBe('diagnostic');
    expect(workup.checklistItems[2].priority).toBe('baseline');
    expect(workup.markdown).toBe('');
  });

  it('validates Mermaid flowchart blocks and flags unquoted parentheses in square brackets', () => {
    const valid = `\`\`\`mermaid\nflowchart TD\n  A["Office BP >= 140/90"] --> B["Confirm HBPM/ABPM"]\n\`\`\``;
    expect(lintMermaidBlocks(valid)).toHaveLength(0);

    const broken = `\`\`\`mermaid\nflowchart TD\n  A[BP (mmHg)] --> B[Next]\n\`\`\``;
    const issues = lintMermaidBlocks(broken);
    expect(issues.length).toBeGreaterThan(0);
  });

  it('normalizes CommonMark bold spans starting with comparison punctuation so no literal ** remains', () => {
    const samples = [
      'Early Invasive **< 24 ชม.** เมื่อ GRACE > 140',
      'ลดลง **≥ 50%** จาก baseline',
      'Na⁺ ขึ้น **> 6–8 mEq/L ใน < 24 ชม.**',
    ];
    for (const s of samples) {
      const normalized = normalizeClinicalBold(s);
      const html = marked.parseInline(normalized, { async: false }) as string;
      expect(html).not.toContain('**');
      expect(html).toContain('<strong>');
    }
  });

  it('accepts dermatology specialty and orders Red Flags after Management globally', () => {
    const dermaSample = MULTI_SOURCE_SAMPLE.replace(
      'specialty: cardiology',
      'specialty: dermatology',
    );
    const parsed = parseGuidelineMarkdown(dermaSample, 'content/guidelines/dermatology/sample.md');
    expect(parsed.meta.specialty).toBe('dermatology');

    const sorted = sortGuidelineSections(parsed.sourceBundles['acc-aha-2025']);
    expect(sorted.map((s) => s.kind)).toEqual([
      'diagnosis',
      'workup',
      'treatment',
      'red-flags',
    ]);

    const cautionHeadingSample = MULTI_SOURCE_SAMPLE.replace(
      '## Red Flags & Immediate Stabilization',
      '## Red Flags & ข้อควรระวัง',
    );
    const parsedCaution = parseGuidelineMarkdown(
      cautionHeadingSample,
      'content/guidelines/cardiology/sample.md',
    );
    expect(parsedCaution.sourceBundles['acc-aha-2025'][0].kind).toBe('red-flags');
  });
});
