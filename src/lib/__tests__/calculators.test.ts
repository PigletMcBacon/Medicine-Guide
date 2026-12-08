import { describe, expect, it } from 'vitest';
import {
  calcAnc,
  calcAnionGapSuite,
  calcCha2ds2Va,
  calcChildPugh,
  calcCorrectedCa,
  calcCorrectedNa,
  calcCrCl,
  calcCurb65,
  calcGbs,
  calcHeartScore,
  calcMascc,
  calcWellsDvt,
  calcWellsPe,
} from '../calculators';
import { computeStaleness } from '../../types/guideline';

describe('Clinical Calculators', () => {
  it('calculates Cockcroft-Gault CrCl accurately for male and female', () => {
    const male = calcCrCl({ age: 60, weightKg: 72, scrMgDl: 1.0, sex: 'male' });
    expect(male.primaryValue).toBe('80.0');
    expect(male.severity).toBe('normal');

    const female = calcCrCl({ age: 70, weightKg: 60, scrMgDl: 2.0, sex: 'female' });
    // ((140-70)*60)/(72*2) * 0.85 = 29.1667 * 0.85 = 24.79
    expect(female.primaryValue).toBe('24.8');
    expect(female.severity).toBe('danger');
  });

  it('calculates Corrected Sodium using Katz (<=400) and Hillier (>400)', () => {
    const moderate = calcCorrectedNa({ na: 130, glucoseMgDl: 350 });
    // 130 + 1.6 * 2.5 = 134.0
    expect(moderate.primaryValue).toBe('134.0');

    const severe = calcCorrectedNa({ na: 128, glucoseMgDl: 600 });
    // Hillier: 128 + 2.4 * 5 = 140.0
    expect(severe.primaryValue).toBe('140.0');
  });

  it('calculates Corrected Calcium accurately', () => {
    const res = calcCorrectedCa({ caMgDl: 7.5, albuminGDl: 2.0 });
    // 7.5 + 0.8 * (4 - 2) = 9.10
    expect(res.primaryValue).toBe('9.10');
    expect(res.severity).toBe('normal');
  });

  it("calculates Anion Gap, Albumin-corrected AG, Delta Ratio, Winter's, and Effective Osmolality", () => {
    const dka = calcAnionGapSuite({
      na: 135,
      cl: 98,
      hco3: 10,
      albuminGDl: 4.0,
      glucoseMgDl: 540,
      paco2: 23,
    });
    // AG = 135 - 108 = 27
    expect(dka.primaryValue).toBe('27.0');
    expect(dka.severity).toBe('danger');
    // Effective Osm = 2*135 + 540/18 = 270 + 30 = 300.0
    expect(dka.secondaryMetrics?.find((m) => m.label === 'Effective Osmolality')?.value).toBe('300.0 mOsm/kg');
    // Winter's = 1.5*10 + 8 +/- 2 = 21.0 - 25.0
    expect(dka.secondaryMetrics?.find((m) => m.label.includes("Winter's"))?.value).toBe('21.0 – 25.0 mmHg');
  });

  it('scores CURB-65 correctly', () => {
    const severe = calcCurb65({
      confusion: true,
      bunOver19: true,
      rr30OrMore: true,
      lowBp: false,
      age65OrMore: true,
    });
    expect(severe.primaryValue).toBe('4 / 5');
    expect(severe.severity).toBe('danger');
  });

  it('scores CHA2DS2-VA (ESC 2024 sexless) correctly', () => {
    const high = calcCha2ds2Va({
      chf: false,
      htn: true,
      ageGroup: '75plus',
      dm: true,
      strokeTia: false,
      vascular: false,
    });
    expect(high.primaryValue).toBe('4 / 8');
    expect(high.severity).toBe('danger');

    const zero = calcCha2ds2Va({
      chf: false,
      htn: false,
      ageGroup: 'under65',
      dm: false,
      strokeTia: false,
      vascular: false,
    });
    expect(zero.primaryValue).toBe('0 / 8');
    expect(zero.severity).toBe('normal');
  });

  it('scores HEART Score correctly', () => {
    const res = calcHeartScore({ history: 2, ecg: 1, age: 2, riskFactors: 1, troponin: 2 });
    expect(res.primaryValue).toBe('8 / 10');
    expect(res.severity).toBe('danger');
  });

  it('scores Wells DVT and Wells PE correctly', () => {
    const dvt = calcWellsDvt({
      activeCancer: true,
      paralysisOrCast: false,
      bedriddenOrSurgery: true,
      localizedTenderness: true,
      entireLegSwollen: false,
      calfSwelling3cm: false,
      pittingEdema: false,
      collateralVeins: false,
      previousDvt: false,
      alternativeDxLikely: false,
    });
    expect(dvt.primaryValue).toBe('3');
    expect(dvt.severity).toBe('danger');

    const pe = calcWellsPe({
      clinicalDvt: true,
      peMostLikely: false,
      hrOver100: true,
      immobOrSurgery: false,
      prevVte: false,
      hemoptysis: false,
      malignancy: false,
    });
    expect(pe.primaryValue).toBe('4.5');
    expect(pe.severity).toBe('danger');
  });

  it('scores Glasgow-Blatchford Score (GBS) correctly', () => {
    const low = calcGbs({
      bunMgDl: 14,
      hbGDl: 14,
      sex: 'male',
      sbp: 120,
      hr100OrMore: false,
      melena: false,
      syncope: false,
      hepaticDisease: false,
      cardiacFailure: false,
    });
    expect(low.primaryValue).toBe('0 / 23');
    expect(low.severity).toBe('normal');

    const high = calcGbs({
      bunMgDl: 35, // +4
      hbGDl: 9.2, // +6
      sex: 'male',
      sbp: 88, // +3
      hr100OrMore: true, // +1
      melena: true, // +1
      syncope: false,
      hepaticDisease: true, // +2
      cardiacFailure: false,
    });
    expect(high.primaryValue).toBe('17 / 23');
    expect(high.severity).toBe('danger');
  });

  it('scores Child-Pugh correctly', () => {
    const classC = calcChildPugh({
      bilirubinMgDl: 4.2, // 3
      albuminGDl: 2.5, // 3
      inr: 2.4, // 3
      ascites: 2, // 2
      encephalopathy: 2, // 2
    });
    expect(classC.primaryValue).toBe('Class C (13 pts)');
    expect(classC.severity).toBe('danger');
  });

  it('calculates ANC and MASCC correctly', () => {
    const anc = calcAnc({ wbcCellsPerUl: 800, neutrophilPct: 30, bandPct: 5 });
    // 800 * 0.35 = 280
    expect(anc.primaryValue).toBe('280');
    expect(anc.severity).toBe('danger');

    const mascc = calcMascc({
      burden: 5,
      noHypotension: true,
      noCopd: true,
      solidOrNoFungal: true,
      noDehydration: true,
      outpatientAtOnset: true,
      ageUnder60: true,
    });
    expect(mascc.primaryValue).toBe('26 / 26');
    expect(mascc.severity).toBe('normal');
  });
});

describe('Guideline Staleness Logic', () => {
  const refDate = new Date('2026-12-08T00:00:00Z');

  it('marks guidelines far from due date as current', () => {
    const info = computeStaleness(
      { status: 'current', nextReviewDue: '2027-12-08', guidelineYear: 2026 },
      refDate,
    );
    expect(info.level).toBe('current');
    expect(info.daysUntilReview).toBe(365);
  });

  it('marks guidelines within 60 days as review-soon', () => {
    const info = computeStaleness(
      { status: 'current', nextReviewDue: '2027-01-15', guidelineYear: 2025 },
      refDate,
    );
    expect(info.level).toBe('review-soon');
  });

  it('marks overdue or needs-review guidelines as outdated', () => {
    const overdue = computeStaleness(
      { status: 'current', nextReviewDue: '2026-11-01', guidelineYear: 2024 },
      refDate,
    );
    expect(overdue.level).toBe('outdated');

    const flagged = computeStaleness(
      { status: 'needs-review', nextReviewDue: '2027-12-08', guidelineYear: 2025 },
      refDate,
    );
    expect(flagged.level).toBe('outdated');
  });
});
