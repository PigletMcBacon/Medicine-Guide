import { describe, expect, it } from 'vitest';
import { createGuidelineSearch } from '../search';
import { parseGuidelineMarkdown } from '../markdownParser';

const SAMPLE_BRUGADA = parseGuidelineMarkdown(
  `---
id: brady-tachy-arrhythmias
slug: brady-tachy-arrhythmias
title: "Acute Arrhythmias"
titleTh: "ภาวะหัวใจเต้นผิดจังหวะ"
specialty: cardiology
aliases: ["ACLS", "SVT"]
setting: ["ER"]
urgency: emergency
guidelineOrg: "AHA"
guidelineYear: 2025
lastReviewed: "2026-12-10"
nextReviewDue: "2027-12-10"
status: current
drugs: ["Atropine"]
labs: ["12-lead ECG"]
symptoms: ["syncope"]
summary: "ACLS arrhythmia pocket guide"
sources:
  - id: aha-2025
    label: "AHA 2025"
    org: "AHA"
    year: 2025
    title: "AHA 2025 ACLS"
    url: "https://cpr.heart.org/"
    region: international
---

## Red Flags & Immediate Stabilization
- Assess unstable signs first.

## Diagnostic Criteria & Differential Diagnosis
- Check 12-lead ECG.

## Lab & Imaging Workup
- [ ] **12-Lead ECG** — STAT

## Treatment & Practical Order Set
- Synchronized cardioversion.

## Thai CPG & Local Context
- ระวังภาวะ Brugada Pattern ในชายไทยที่มี Syncope ร่วมกับ Coved ST elevation ใน V1-V2
`,
  'content/guidelines/cardiology/brady-tachy-arrhythmias.md',
);

const SAMPLE_SLE = parseGuidelineMarkdown(
  `---
id: sle-lupus-flare
slug: sle-lupus-flare
title: "SLE & Lupus Nephritis"
titleTh: "โรคเอสแอลอี"
specialty: rheumatology
aliases: ["SLE"]
setting: ["IPD"]
urgency: urgent
guidelineOrg: "EULAR / KDIGO"
guidelineYear: 2024
lastReviewed: "2026-12-10"
nextReviewDue: "2027-12-10"
status: current
drugs: ["Hydroxychloroquine"]
labs: ["C3, C4"]
symptoms: ["fever"]
summary: "SLE flare vs infection guide"
sources:
  - id: eular-2024
    label: "EULAR 2024"
    org: "EULAR"
    year: 2024
    title: "EULAR SLE 2024"
    url: "https://pubmed.ncbi.nlm.nih.gov/37827694/"
    region: international
---

## Red Flags & Immediate Stabilization
- Rule out infection first.

## Diagnostic Criteria & Differential Diagnosis
- Active SLE vs infection.

## Lab & Imaging Workup
- [ ] **Hemoculture** — STAT

## Treatment & Practical Order Set
- Give Empirical Ivermectin before Pulse Methylprednisolone to prevent Strongyloides Hyperinfection Syndrome.
`,
  'content/guidelines/rheumatology/sle-lupus-flare.md',
);

describe('Deep Full-Text Search (Guidelines + Ward Basics)', () => {
  const engine = createGuidelineSearch([SAMPLE_BRUGADA, SAMPLE_SLE]);

  it('finds deep terms inside guideline body sections and returns snippet + section jump route', () => {
    const brugadaHits = engine.search('Brugada');
    expect(brugadaHits.length).toBeGreaterThanOrEqual(1);
    expect(brugadaHits[0].slug).toBe('brady-tachy-arrhythmias');
    expect(brugadaHits[0].matchedSectionLabel).toBe('Thai CPG & Local Context');
    expect(brugadaHits[0].snippet?.match.toLowerCase()).toBe('brugada');
    expect(brugadaHits[0].route).toContain('/guideline/brady-tachy-arrhythmias');
    expect(brugadaHits[0].route).toContain('section=');

    const strongyloidesHits = engine.search('Strongyloides');
    expect(strongyloidesHits.length).toBeGreaterThanOrEqual(1);
    expect(strongyloidesHits[0].slug).toBe('sle-lupus-flare');
    expect(strongyloidesHits[0].matchedSectionLabel).toBe('Treatment & Practical Order Set');
  });

  it('finds Basic Ward Management modules (Blenderized Diet, LPPC, KCl) with section anchors', () => {
    const bdHits = engine.search('Blenderized');
    expect(bdHits.length).toBeGreaterThanOrEqual(1);
    expect(bdHits[0].kind).toBe('ward-basic');
    expect(bdHits[0].slug).toBe('hospital-diets');
    expect(bdHits[0].route).toContain('/ward-basics/hospital-diets');

    const lppcHits = engine.search('LPPC');
    expect(lppcHits.length).toBeGreaterThanOrEqual(1);
    expect(lppcHits[0].kind).toBe('ward-basic');
    expect(lppcHits[0].slug).toBe('blood-transfusion');
  });
});
