export type CalculatorId =
  | 'crcl'
  | 'corrected-na'
  | 'corrected-ca'
  | 'anion-gap'
  | 'curb65'
  | 'cha2ds2-va'
  | 'heart-score'
  | 'wells'
  | 'gbs'
  | 'child-pugh'
  | 'anc-mascc';

export interface CalculatorMeta {
  id: CalculatorId;
  name: string;
  nameTh: string;
  category: string;
  shortDesc: string;
}

export const CALCULATOR_LIST: CalculatorMeta[] = [
  {
    id: 'crcl',
    name: 'CrCl (Cockcroft-Gault)',
    nameTh: 'คำนวณค่าการทำงานไตสำหรับปรับขนาดยา',
    category: 'Nephrology / Dosing',
    shortDesc: 'ปรับขนาดยาปฏิชีวนะ, Enoxaparin, NOACs และ Colchicine',
  },
  {
    id: 'anion-gap',
    name: "Anion Gap, Winter's & Osmolality",
    nameTh: 'กรด-ด่าง, Delta Ratio และ Effective Osmolality',
    category: 'Endo / Acid-Base',
    shortDesc: 'ใช้ประเมิน DKA/HHS และ Metabolic Acidosis ครบจบในหน้าเดียว',
  },
  {
    id: 'corrected-na',
    name: 'Corrected Sodium (Hyperglycemia)',
    nameTh: 'โซเดียมที่ปรับแก้ตามระดับน้ำตาล',
    category: 'Endo / Electrolytes',
    shortDesc: 'เลือกสูตรสารน้ำ (0.9% vs 0.45% NaCl) ใน DKA/HHS',
  },
  {
    id: 'corrected-ca',
    name: 'Corrected Calcium',
    nameTh: 'แคลเซียมที่ปรับแก้ตาม Albumin',
    category: 'Nephrology / Electrolytes',
    shortDesc: 'ประเมินภาวะ Hypo/Hypercalcemia ในผู้ป่วย Albumin ต่ำ',
  },
  {
    id: 'curb65',
    name: 'CURB-65 Score',
    nameTh: 'ประเมินความรุนแรงปอดอักเสบ (CAP)',
    category: 'Pulmonology',
    shortDesc: 'ช่วยตัดสินใจ OPD vs IPD vs ICU ใน Community-Acquired Pneumonia',
  },
  {
    id: 'heart-score',
    name: 'HEART Score',
    nameTh: 'ประเมินความเสี่ยงเจ็บหน้าอกเฉียบพลัน',
    category: 'Cardiology',
    shortDesc: 'ประเมินความเสี่ยง 6-week MACE ในผู้ป่วย Acute Chest Pain ที่ ER',
  },
  {
    id: 'cha2ds2-va',
    name: 'CHA₂DS₂-VA (ESC 2024)',
    nameTh: 'ประเมินความเสี่ยง Stroke ใน AFib (ฉบับใหม่ไม่คิดเพศ)',
    category: 'Cardiology',
    shortDesc: 'เกณฑ์สั่ง Oral Anticoagulant ตาม ESC 2024 AFib Guideline',
  },
  {
    id: 'wells',
    name: 'Wells Score (DVT & PE)',
    nameTh: 'ประเมินโอกาสเกิดลิ่มเลือดอุดตัน (VTE)',
    category: 'Pulmonology / Hemato',
    shortDesc: 'แยกกลุ่ม Likely vs Unlikely เพื่อเลือกส่ง D-dimer หรือ Doppler/CTPA',
  },
  {
    id: 'gbs',
    name: 'Glasgow-Blatchford Score (GBS)',
    nameTh: 'ประเมินความเสี่ยงเลือดออกทางเดินอาหารส่วนต้น',
    category: 'Gastroenterology',
    shortDesc: 'แยกผู้ป่วย UGIB ที่เสี่ยงต่ำมาก (GBS 0–1) ออกจากกลุ่มต้อง Admit EGD',
  },
  {
    id: 'child-pugh',
    name: 'Child-Pugh Score',
    nameTh: 'ประเมินความรุนแรงโรคตับแข็ง',
    category: 'Hepatology',
    shortDesc: 'จำแนก Class A / B / C เพื่อพยากรณ์โรคและปรับขนาดยาใน Cirrhosis',
  },
  {
    id: 'anc-mascc',
    name: 'ANC & MASCC Risk Index',
    nameTh: 'คำนวณ ANC และประเมินความเสี่ยง Febrile Neutropenia',
    category: 'Hematology / Oncology',
    shortDesc: 'วินิจฉัย Neutropenia (<500) และแยก High-risk vs Low-risk FN',
  },
];

export interface CalcResult {
  primaryValue: string;
  unit?: string;
  severity: 'normal' | 'warning' | 'danger' | 'info';
  interpretation: string;
  action: string;
  secondaryMetrics?: Array<{ label: string; value: string }>;
}

// 1. Cockcroft-Gault CrCl
export function calcCrCl(input: {
  age: number;
  weightKg: number;
  scrMgDl: number;
  sex: 'male' | 'female';
}): CalcResult {
  const raw = ((140 - input.age) * input.weightKg) / (72 * input.scrMgDl);
  const crcl = input.sex === 'female' ? raw * 0.85 : raw;
  const rounded = Math.round(crcl * 10) / 10;

  if (rounded >= 60) {
    return {
      primaryValue: rounded.toFixed(1),
      unit: 'mL/min',
      severity: 'normal',
      interpretation: 'การทำงานไตปกติหรือลดลงเล็กน้อย (CrCl ≥ 60)',
      action: 'ยาส่วนใหญ่ใช้ขนาดมาตรฐานได้ (ตรวจสอบยาเฉพาะทางที่มีช่วงปลอดภัยแคบ)',
    };
  }
  if (rounded >= 30) {
    return {
      primaryValue: rounded.toFixed(1),
      unit: 'mL/min',
      severity: 'warning',
      interpretation: 'ไตเสื่อมปานกลาง (CrCl 30–59)',
      action: 'ต้องปรับขนาดยาหลายชนิด เช่น Cefepime, Meropenem, Pip-Tazo, Vancomycin, NOACs, Colchicine และเลี่ยง NSAIDs',
    };
  }
  if (rounded >= 15) {
    return {
      primaryValue: rounded.toFixed(1),
      unit: 'mL/min',
      severity: 'danger',
      interpretation: 'ไตเสื่อมรุนแรง (CrCl 15–29)',
      action: 'Enoxaparin ลดเหลือ OD (1 mg/kg q24h) หรือเปลี่ยนเป็น UFH; ปรับขนาดยาปฏิชีวนะทุกตัว; ห้ามใช้ Metformin/NSAIDs',
    };
  }
  return {
    primaryValue: rounded.toFixed(1),
    unit: 'mL/min',
    severity: 'danger',
    interpretation: 'ไตวายระยะรุนแรงมาก / Kidney Failure (CrCl < 15)',
    action: 'หลีกเลี่ยง Enoxaparin (ใช้ UFH), ปรับขนาดยาตามเกณฑ์ ESRD/Hemodialysis และระวังภาวะ Hyperkalemia/Volume overload',
  };
}

// 2. Corrected Sodium
export function calcCorrectedNa(input: { na: number; glucoseMgDl: number }): CalcResult {
  const excess = Math.max(0, (input.glucoseMgDl - 100) / 100);
  const katz = input.na + 1.6 * excess;
  const hillier = input.na + 2.4 * excess;
  const preferred = input.glucoseMgDl > 400 ? hillier : katz;

  const fluidAdvice =
    preferred >= 135
      ? 'Corrected Na ≥ 135 mEq/L → หลังให้สารน้ำกู้ชีพเบื้องต้นแล้ว พิจารณาเปลี่ยนเป็น 0.45% NaCl'
      : 'Corrected Na < 135 mEq/L → ให้ใช้ 0.9% NaCl ต่อเนื่องจนกว่า Corrected Na จะ ≥ 135';

  return {
    primaryValue: preferred.toFixed(1),
    unit: 'mEq/L',
    severity: preferred > 145 || preferred < 135 ? 'warning' : 'normal',
    interpretation:
      input.glucoseMgDl > 400
        ? 'ใช้สูตร Hillier (×2.4) แม่นยำกว่าเมื่อน้ำตาล > 400 mg/dL'
        : 'ใช้สูตร Katz (×1.6) สำหรับน้ำตาล ≤ 400 mg/dL',
    action: fluidAdvice,
    secondaryMetrics: [
      { label: 'Katz Formula (1.6)', value: `${katz.toFixed(1)} mEq/L` },
      { label: 'Hillier Formula (2.4)', value: `${hillier.toFixed(1)} mEq/L` },
    ],
  };
}

// 3. Corrected Calcium
export function calcCorrectedCa(input: { caMgDl: number; albuminGDl: number }): CalcResult {
  const corr = input.caMgDl + 0.8 * (4.0 - input.albuminGDl);
  const rounded = Math.round(corr * 100) / 100;

  if (rounded < 8.5) {
    return {
      primaryValue: rounded.toFixed(2),
      unit: 'mg/dL',
      severity: 'danger',
      interpretation: 'True Hypocalcemia (< 8.5 mg/dL)',
      action: 'เช็ก ECG (QTc prolongation), ตรวจ Mg/PTH/Vit D และให้ IV Calcium gluconate หากมีอาการ (tetany, seizure, QTc ยาว)',
    };
  }
  if (rounded > 10.5) {
    return {
      primaryValue: rounded.toFixed(2),
      unit: 'mg/dL',
      severity: rounded >= 14 ? 'danger' : 'warning',
      interpretation: rounded >= 14 ? 'Severe Hypercalcemia (≥ 14 mg/dL)' : 'Hypercalcemia (> 10.5 mg/dL)',
      action: 'เริ่ม 0.9% NaCl hydration ทันที (200–300 mL/hr ตามสถานะหัวใจ/ไต), ตรวจ PTH/PTHrP และพิจารณา Calcitonin/Bisphosphonate หาก severe',
    };
  }
  return {
    primaryValue: rounded.toFixed(2),
    unit: 'mg/dL',
    severity: 'normal',
    interpretation: 'Normocalcemia (8.5–10.5 mg/dL)',
    action: 'หากผู้ป่วยวิกฤตหรือมีภาวะกรด-ด่างผิดปกติ แนะนำยืนยันด้วย Ionized Calcium (iCa)',
  };
}

// 4. Anion Gap + Delta Ratio + Winter's + Osmolality
export function calcAnionGapSuite(input: {
  na: number;
  cl: number;
  hco3: number;
  albuminGDl?: number;
  glucoseMgDl?: number;
  paco2?: number;
}): CalcResult {
  const ag = input.na - (input.cl + input.hco3);
  const corrAg =
    input.albuminGDl !== undefined ? ag + 2.5 * (4.0 - input.albuminGDl) : ag;

  const wintersMid = 1.5 * input.hco3 + 8;
  const wintersLow = wintersMid - 2;
  const wintersHigh = wintersMid + 2;

  const secondary: Array<{ label: string; value: string }> = [
    { label: 'Uncorrected AG', value: `${ag.toFixed(1)} mEq/L` },
  ];

  if (input.albuminGDl !== undefined) {
    secondary.push({ label: 'Albumin-Corrected AG', value: `${corrAg.toFixed(1)} mEq/L` });
  }

  secondary.push({
    label: "Expected PaCO₂ (Winter's)",
    value: `${wintersLow.toFixed(1)} – ${wintersHigh.toFixed(1)} mmHg`,
  });

  let deltaNote = '';
  if (corrAg > 12 && input.hco3 < 24) {
    const deltaRatio = (corrAg - 12) / (24 - input.hco3);
    secondary.push({ label: 'Delta Ratio (ΔAG/ΔHCO₃)', value: deltaRatio.toFixed(2) });
    if (deltaRatio < 0.4) deltaNote = 'Delta < 0.4: แนวโน้ม NAGMA เด่น';
    else if (deltaRatio < 0.8) deltaNote = 'Delta 0.4–0.8: Mixed HAGMA + NAGMA (พบบ่อยใน DKA หลังได้ NSS หรือไตเสื่อม)';
    else if (deltaRatio <= 2.0) deltaNote = 'Delta 0.8–2.0: Pure HAGMA (เช่น DKA, Lactic acidosis)';
    else deltaNote = 'Delta > 2.0: HAGMA ร่วมกับ Metabolic Alkalosis (เช่น อาเจียนหนัก) หรือ Chronic Resp Acidosis';
  }

  if (input.glucoseMgDl !== undefined) {
    const effOsm = 2 * input.na + input.glucoseMgDl / 18;
    secondary.push({ label: 'Effective Osmolality', value: `${effOsm.toFixed(1)} mOsm/kg` });
  }

  if (input.paco2 !== undefined) {
    const respStatus =
      input.paco2 > wintersHigh
        ? 'Concurrent Respiratory Acidosis (ระวังเหนื่อยล้า/ต้องใส่ท่อช่วยหายใจ)'
        : input.paco2 < wintersLow
          ? 'Concurrent Respiratory Alkalosis (เช่น Sepsis, Salicylate)'
          : 'Appropriate Respiratory Compensation';
    secondary.push({ label: 'Respiratory Compensation', value: respStatus });
  }

  const isHagma = corrAg > 12;
  return {
    primaryValue: corrAg.toFixed(1),
    unit: 'mEq/L (AG)',
    severity: corrAg > 16 ? 'danger' : isHagma ? 'warning' : 'normal',
    interpretation: isHagma
      ? 'High Anion Gap Metabolic Acidosis (HAGMA > 12)'
      : 'Normal Anion Gap (≤ 12 mEq/L)',
    action: isHagma
      ? `คิดถึง GOLDMARK (Glycols, Oxoproline, L-lactate, D-lactate, Methanol, Aspirin, Renal failure, Ketoacidosis)${deltaNote ? ` • ${deltaNote}` : ''}`
      : 'หาก HCO₃ ต่ำ พิจารณา NAGMA (Diarrhea, RTA, NSS infusion)',
    secondaryMetrics: secondary,
  };
}

// 5. CURB-65
export function calcCurb65(input: {
  confusion: boolean;
  bunOver19: boolean;
  rr30OrMore: boolean;
  lowBp: boolean;
  age65OrMore: boolean;
}): CalcResult {
  const score =
    (input.confusion ? 1 : 0) +
    (input.bunOver19 ? 1 : 0) +
    (input.rr30OrMore ? 1 : 0) +
    (input.lowBp ? 1 : 0) +
    (input.age65OrMore ? 1 : 0);

  if (score <= 1) {
    return {
      primaryValue: `${score} / 5`,
      severity: 'normal',
      interpretation: 'Low Risk (30-day mortality ~1.5%)',
      action: 'พิจารณาให้การรักษาแบบผู้ป่วยนอก (OPD) หาก SpO₂ ปกติ ทานยาได้ และไม่มีปัญหาทางสังคม',
    };
  }
  if (score === 2) {
    return {
      primaryValue: `${score} / 5`,
      severity: 'warning',
      interpretation: 'Moderate Risk (30-day mortality ~9%)',
      action: 'แนะนำ Admit หอผู้ป่วยทั่วไป (IPD) เพื่อให้ยาปฏิชีวนะทางหลอดเลือดและเฝ้าระวังอาการ',
    };
  }
  return {
    primaryValue: `${score} / 5`,
    severity: 'danger',
    interpretation: 'Severe CAP / High Risk (30-day mortality 22%+)',
    action: 'Admit หอผู้ป่วยและประเมินเกณฑ์ ICU (IDSA/ATS major/minor criteria); พิจารณา systemic corticosteroid ใน Severe CAP (ATS 2025)',
  };
}

// 6. CHA2DS2-VA (ESC 2024 Sexless)
export function calcCha2ds2Va(input: {
  chf: boolean;
  htn: boolean;
  ageGroup: 'under65' | '65to74' | '75plus';
  dm: boolean;
  strokeTia: boolean;
  vascular: boolean;
}): CalcResult {
  const agePts = input.ageGroup === '75plus' ? 2 : input.ageGroup === '65to74' ? 1 : 0;
  const score =
    (input.chf ? 1 : 0) +
    (input.htn ? 1 : 0) +
    agePts +
    (input.dm ? 1 : 0) +
    (input.strokeTia ? 2 : 0) +
    (input.vascular ? 1 : 0);

  if (score >= 2) {
    return {
      primaryValue: `${score} / 8`,
      severity: 'danger',
      interpretation: 'High Thromboembolic Risk (Class I Indication)',
      action: 'แนะนำให้ Oral Anticoagulant (เลือก DOAC ก่อน Warfarin ยกเว้น mechanical valve หรือ moderate-to-severe MS)',
    };
  }
  if (score === 1) {
    return {
      primaryValue: `${score} / 8`,
      severity: 'warning',
      interpretation: 'Intermediate Risk (Class IIa Recommendation)',
      action: 'ควรพิจารณาให้ Oral Anticoagulant โดยชั่งน้ำหนักร่วมกับความเสี่ยงเลือดออก (modifiable bleeding risk factors)',
    };
  }
  return {
    primaryValue: `${score} / 8`,
    severity: 'normal',
    interpretation: 'Low Risk (0 คะแนน)',
    action: 'ยังไม่จำเป็นต้องให้ Anticoagulant (ไม่ใช้ Aspirin แทน) และประเมินคะแนนซ้ำเป็นระยะเมื่ออายุหรือโรคร่วมเปลี่ยน',
  };
}

// 7. HEART Score
export function calcHeartScore(input: {
  history: 0 | 1 | 2;
  ecg: 0 | 1 | 2;
  age: 0 | 1 | 2;
  riskFactors: 0 | 1 | 2;
  troponin: 0 | 1 | 2;
}): CalcResult {
  const score = input.history + input.ecg + input.age + input.riskFactors + input.troponin;

  if (score <= 3) {
    return {
      primaryValue: `${score} / 10`,
      severity: 'normal',
      interpretation: 'Low Risk (6-week MACE ~0.9–1.7%)',
      action: 'หาก serial hs-cTn ปกติและ ECG ไม่เปลี่ยนแปลง พิจารณาจำหน่ายและนัด OPD follow-up ได้',
    };
  }
  if (score <= 6) {
    return {
      primaryValue: `${score} / 10`,
      severity: 'warning',
      interpretation: 'Moderate Risk (6-week MACE ~12–17%)',
      action: 'Admit สังเกตอาการ, ตรวจ serial hs-cTn + ECG และวางแผน noninvasive stress test หรือ coronary imaging',
    };
  }
  return {
    primaryValue: `${score} / 10`,
    severity: 'danger',
    interpretation: 'High Risk (6-week MACE ~50–65%)',
    action: 'รักษาแบบ NSTE-ACS ทันที (DAPT + Anticoagulant) และปรึกษา Cardiology เพื่อ Early Invasive Strategy',
  };
}

// 8. Wells Score (DVT & PE)
export function calcWellsDvt(input: {
  activeCancer: boolean;
  paralysisOrCast: boolean;
  bedriddenOrSurgery: boolean;
  localizedTenderness: boolean;
  entireLegSwollen: boolean;
  calfSwelling3cm: boolean;
  pittingEdema: boolean;
  collateralVeins: boolean;
  previousDvt: boolean;
  alternativeDxLikely: boolean;
}): CalcResult {
  const score =
    (input.activeCancer ? 1 : 0) +
    (input.paralysisOrCast ? 1 : 0) +
    (input.bedriddenOrSurgery ? 1 : 0) +
    (input.localizedTenderness ? 1 : 0) +
    (input.entireLegSwollen ? 1 : 0) +
    (input.calfSwelling3cm ? 1 : 0) +
    (input.pittingEdema ? 1 : 0) +
    (input.collateralVeins ? 1 : 0) +
    (input.previousDvt ? 1 : 0) +
    (input.alternativeDxLikely ? -2 : 0);

  if (score >= 2) {
    return {
      primaryValue: `${score}`,
      unit: 'pts',
      severity: 'danger',
      interpretation: 'DVT Likely (Score ≥ 2)',
      action: 'ส่ง Compression Venous Ultrasound ทันที (ไม่ต้องรอ D-dimer)',
    };
  }
  return {
    primaryValue: `${score}`,
    unit: 'pts',
    severity: 'normal',
    interpretation: 'DVT Unlikely (Score ≤ 1)',
    action: 'ส่ง High-sensitivity D-dimer — หากผลปกติสามารถ rule out DVT ได้; หากสูงให้ส่ง Ultrasound ต่อ',
  };
}

export function calcWellsPe(input: {
  clinicalDvt: boolean;
  peMostLikely: boolean;
  hrOver100: boolean;
  immobOrSurgery: boolean;
  prevVte: boolean;
  hemoptysis: boolean;
  malignancy: boolean;
}): CalcResult {
  const score =
    (input.clinicalDvt ? 3 : 0) +
    (input.peMostLikely ? 3 : 0) +
    (input.hrOver100 ? 1.5 : 0) +
    (input.immobOrSurgery ? 1.5 : 0) +
    (input.prevVte ? 1.5 : 0) +
    (input.hemoptysis ? 1 : 0) +
    (input.malignancy ? 1 : 0);

  if (score > 4) {
    return {
      primaryValue: score.toFixed(1),
      unit: 'pts',
      severity: 'danger',
      interpretation: 'PE Likely (Score > 4)',
      action: 'ส่ง CT Pulmonary Angiography (CTPA) ทันที และพิจารณา empiric anticoagulation หากไม่มีข้อห้ามและต้องรอนาน',
    };
  }
  return {
    primaryValue: score.toFixed(1),
    unit: 'pts',
    severity: 'normal',
    interpretation: 'PE Unlikely (Score ≤ 4)',
    action: 'ประเมิน PERC rule (ถ้าความเสี่ยงต่ำมาก) หรือส่ง Age-adjusted D-dimer (Age × 10 ng/mL หากอายุ > 50 ปี)',
  };
}

// 9. Glasgow-Blatchford Score (GBS)
export function calcGbs(input: {
  bunMgDl: number;
  hbGDl: number;
  sex: 'male' | 'female';
  sbp: number;
  hr100OrMore: boolean;
  melena: boolean;
  syncope: boolean;
  hepaticDisease: boolean;
  cardiacFailure: boolean;
}): CalcResult {
  let score = 0;

  // BUN in mg/dL (standard conversion from mmol/L: 6.5=18.2, 8=22.4, 10=28, 25=70)
  if (input.bunMgDl >= 70) score += 6;
  else if (input.bunMgDl >= 28) score += 4;
  else if (input.bunMgDl >= 22.4) score += 3;
  else if (input.bunMgDl >= 18.2) score += 2;

  if (input.sex === 'male') {
    if (input.hbGDl < 10) score += 6;
    else if (input.hbGDl < 12) score += 3;
    else if (input.hbGDl < 13) score += 1;
  } else {
    if (input.hbGDl < 10) score += 6;
    else if (input.hbGDl < 12) score += 1;
  }

  if (input.sbp < 90) score += 3;
  else if (input.sbp < 100) score += 2;
  else if (input.sbp < 110) score += 1;

  if (input.hr100OrMore) score += 1;
  if (input.melena) score += 1;
  if (input.syncope) score += 2;
  if (input.hepaticDisease) score += 2;
  if (input.cardiacFailure) score += 2;

  if (score <= 1) {
    return {
      primaryValue: `${score} / 23`,
      severity: 'normal',
      interpretation: 'Very Low Risk (GBS 0–1)',
      action: 'ตาม ESGE/ACG สามารถพิจารณาดูแลแบบผู้ป่วยนอก (Outpatient EGD) ได้หากอาการคงที่และติดตามได้',
    };
  }
  if (score <= 6) {
    return {
      primaryValue: `${score} / 23`,
      severity: 'warning',
      interpretation: 'Moderate Risk — Need Inpatient Care',
      action: 'Admit หอผู้ป่วย, จองเลือด (PRC) ตามความเหมาะสม, เริ่ม IV PPI และทำ EGD ภายใน 24 ชั่วโมง',
    };
  }
  return {
    primaryValue: `${score} / 23`,
    severity: 'danger',
    interpretation: 'High Risk (>50% ต้องการ Intervention)',
    action: 'Resuscitate เร่งด่วน, เปิด IV 2 เส้น, พิจารณา ICU/Intermediate care และเตรียมทำ EGD หลังคงที่ (ภายใน 12–24 ชม.)',
  };
}

// 10. Child-Pugh Score
export function calcChildPugh(input: {
  bilirubinMgDl: number;
  albuminGDl: number;
  inr: number;
  ascites: 1 | 2 | 3; // 1=None, 2=Mild/Moderate (diuretic responsive), 3=Severe
  encephalopathy: 1 | 2 | 3; // 1=None, 2=Grade 1-2, 3=Grade 3-4
}): CalcResult {
  const biliPts = input.bilirubinMgDl > 3 ? 3 : input.bilirubinMgDl >= 2 ? 2 : 1;
  const albPts = input.albuminGDl < 2.8 ? 3 : input.albuminGDl <= 3.5 ? 2 : 1;
  const inrPts = input.inr > 2.2 ? 3 : input.inr >= 1.7 ? 2 : 1;
  const score = biliPts + albPts + inrPts + input.ascites + input.encephalopathy;

  if (score <= 6) {
    return {
      primaryValue: `Class A (${score} pts)`,
      severity: 'normal',
      interpretation: 'Well-compensated Cirrhosis (1-yr survival ~100%)',
      action: 'เฝ้าระวัง HCC ทุก 6 เดือน และคัดกรอง varices ตาม Baveno VII',
    };
  }
  if (score <= 9) {
    return {
      primaryValue: `Class B (${score} pts)`,
      severity: 'warning',
      interpretation: 'Significant Functional Compromise (1-yr survival ~80%)',
      action: 'ระวังการปรับขนาดยาที่ขับทางตับ; ใน UGIB (Class B ที่มี active bleeding) พิจารณา Pre-emptive TIPS ในศูนย์ที่พร้อม',
    };
  }
  return {
    primaryValue: `Class C (${score} pts)`,
    severity: 'danger',
    interpretation: 'Decompensated Cirrhosis (1-yr survival ~45%)',
    action: 'ความเสี่ยงสูงมากต่อ Variceal bleeding/SBP/HRS; ใน UGIB ต้องให้ Ceftriaxone prophylaxis + Vasoactive drug ทันที',
  };
}

// 11. ANC & MASCC Risk Index
export function calcAnc(input: {
  wbcCellsPerUl: number;
  neutrophilPct: number;
  bandPct?: number;
}): CalcResult {
  const anc = Math.round(input.wbcCellsPerUl * ((input.neutrophilPct + (input.bandPct ?? 0)) / 100));
  if (anc < 100) {
    return {
      primaryValue: `${anc}`,
      unit: 'cells/µL',
      severity: 'danger',
      interpretation: 'Profound Neutropenia (ANC < 100)',
      action: 'ความเสี่ยงติดเชื้อรุนแรงสูงสุด! หากมีไข้ (≥38.3°C หรือ ≥38.0°C นาน 1 ชม.) ให้ IV Anti-pseudomonal beta-lactam ภายใน 1 ชั่วโมง',
    };
  }
  if (anc < 500) {
    return {
      primaryValue: `${anc}`,
      unit: 'cells/µL',
      severity: 'danger',
      interpretation: 'Severe Neutropenia (ANC < 500 — เข้าเกณฑ์ FN)',
      action: 'หากมีไข้เข้าเกณฑ์ Febrile Neutropenia ให้เจาะ Hemoculture 2 sets + ให้ยาปฏิชีวนะทางหลอดเลือดภายใน 1 ชั่วโมง',
    };
  }
  if (anc < 1000) {
    return {
      primaryValue: `${anc}`,
      unit: 'cells/µL',
      severity: 'warning',
      interpretation: 'Moderate Neutropenia (500–999)',
      action: 'หากเพิ่งได้ยาเคมีบำบัดและคาดว่า ANC จะตกต่ำกว่า 500 ใน 48 ชม. ให้จัดการแบบ Febrile Neutropenia ทันที',
    };
  }
  return {
    primaryValue: `${anc}`,
    unit: 'cells/µL',
    severity: 'normal',
    interpretation: 'ANC ≥ 1,000 cells/µL (ยังไม่เข้าเกณฑ์ Severe Neutropenia)',
    action: 'ติดตาม CBC ซ้ำหากอยู่ในช่วง nadir หลังได้รับยาเคมีบำบัด',
  };
}

export function calcMascc(input: {
  burden: 5 | 3 | 0; // 5=No/mild, 3=Moderate, 0=Severe
  noHypotension: boolean;
  noCopd: boolean;
  solidOrNoFungal: boolean;
  noDehydration: boolean;
  outpatientAtOnset: boolean;
  ageUnder60: boolean;
}): CalcResult {
  const score =
    input.burden +
    (input.noHypotension ? 5 : 0) +
    (input.noCopd ? 4 : 0) +
    (input.solidOrNoFungal ? 4 : 0) +
    (input.noDehydration ? 3 : 0) +
    (input.outpatientAtOnset ? 3 : 0) +
    (input.ageUnder60 ? 2 : 0);

  if (score >= 21) {
    return {
      primaryValue: `${score} / 26`,
      severity: 'normal',
      interpretation: 'Low-Risk Febrile Neutropenia (MASCC ≥ 21)',
      action: 'พิจารณาให้ยาปฏิชีวนะแบบกิน (Ciprofloxacin + Amox-Clav) และสังเกตอาการอย่างน้อย 4 ชม. ก่อนจำหน่าย (เฉพาะเมื่อไม่มี high-risk criteria อื่น)',
    };
  }
  return {
    primaryValue: `${score} / 26`,
    severity: 'danger',
    interpretation: 'High-Risk Febrile Neutropenia (MASCC < 21)',
    action: 'Admit หอผู้ป่วยและให้ IV Anti-pseudomonal beta-lactam (Cefepime / Pip-Tazo / Meropenem) ภายใน 1 ชั่วโมง',
  };
}
