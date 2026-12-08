---
id: hypertensive-crisis
slug: hypertensive-crisis
title: "Hypertensive Emergency & Hypertension Management"
titleTh: "ภาวะความดันโลหิตสูงวิกฤตและการคุมความดันโลหิต"
specialty: cardiology
aliases: ["HTN", "Hypertension", "HTN Emergency", "HTN Urgency", "Hypertensive Crisis", "ความดันสูงวิกฤต", "ความดันสูง"]
setting: ["ER", "IPD", "ICU", "OPD"]
urgency: emergency
guidelineOrg: "AHA/ACC 2025 • ESC 2024"
guidelineYear: 2025
thaiCpg: "Thai Hypertension Society CPG"
thaiCpgYear: 2024
lastReviewed: "2026-12-08"
nextReviewDue: "2027-12-08"
status: current
calculators: ["crcl"]
drugs: ["Nicardipine IV", "Labetalol IV", "Nitroglycerin IV", "Esmolol IV", "Amlodipine", "Losartan", "Enalapril", "Indapamide"]
labs: ["12-Lead ECG", "BUN/Cr + Electrolytes", "Urinalysis (Protein/RBC)", "CBC + PBS (Schistocytes — TMA)", "hs-cTn", "CXR", "Fundoscopy", "CT Brain (หากมี Neuro deficit)"]
symptoms: ["severe headache", "chest pain", "dyspnea", "blurred vision", "ความดันสูงมาก", "ปวดหัวรุนแรง", "ตามัว", "เจ็บหน้าอก"]
summary: "แนวทางแยก Hypertensive Emergency (มี Acute Organ Damage → IV Titratable Drug) vs Severe Asymptomatic HTN (ห้ามลดเร็ว! ปรับยากิน) แยกฉบับชัดเจนระหว่าง AHA/ACC 2025 (PREVENT Risk) และ ESC 2024"
sources:
  - id: aha-acc-2025-htn
    label: "AHA/ACC 2025"
    org: "AHA / ACC Multisociety"
    year: 2025
    title: "2025 AHA/ACC Guideline for the Prevention, Detection, Evaluation, and Management of High Blood Pressure in Adults"
    url: "https://www.ahajournals.org/journal/circ"
    region: international
  - id: esc-2024-htn
    label: "ESC 2024"
    org: "European Society of Cardiology (ESC)"
    year: 2024
    title: "2024 ESC Guidelines for the Management of Elevated Blood Pressure and Hypertension"
    url: "https://pubmed.ncbi.nlm.nih.gov/39210715/"
    region: international
changelog:
  - year: 2025
    summary: "AHA/ACC 2025 แทนฉบับ 2017: ใช้ PREVENT Risk Calculator (≥7.5% ใน Stage 1), คงเป้า <130/80 (มุ่ง <120 ในผู้เสี่ยงสูง), และแนะนำ 2-drug SPC ใน Stage 2 (≥140/90)"
  - year: 2024
    summary: "ESC 2024 แนะนำหมวด Elevated BP (120–139/70–89) และตั้งเป้า SBP 120–129 mmHg ในผู้ใหญ่ส่วนใหญ่ที่ทนยาได้"
references: []
---

<!-- source: aha-acc-2025-htn -->

## Red Flags & Immediate Stabilization

- **BP ≥ 180/120 mmHg → เช็ก Acute Target Organ Damage ทันที**:
  - **มี Organ Damage = Hypertensive Emergency** → Admit ICU + ให้ **IV Titratable Drug** ทันที
  - **ไม่มี Organ Damage = Severe Asymptomatic HTN** → **ห้ามให้ยา IV หรือ Nifedipine SL!** พักเงียบๆ 30 นาทีแล้วปรับยากิน (และหาสาเหตุชั่วคราวเช่น ปวด, ปัสสาวะไม่ออก, ขาดยาเดิม)

## Diagnostic Criteria & Differential Diagnosis

### การจำแนกความดันโลหิต (AHA/ACC 2025) & Acute Organ Damage
| ระดับความดัน | Systolic (mmHg) | Diastolic (mmHg) | เกณฑ์เริ่มยา (AHA/ACC 2025) |
|---|---|---|---|
| Normal | < 120 | < 80 | ปรับพฤติกรรมสุขภาพ |
| Elevated | 120–129 | < 80 | ปรับพฤติกรรมสุขภาพ |
| Stage 1 HTN | 130–139 | หรือ 80–89 | เริ่มยาทันทีหากมี CVD, DM, CKD หรือ **10-yr PREVENT Risk ≥ 7.5%** |
| Stage 2 HTN | ≥ 140 | หรือ ≥ 90 | เริ่ม **2 First-line Drugs** ทันที (แนะนำ Single-Pill Combination) |

- **5 อวัยวะที่ต้องเช็กสำหรับ Hypertensive Emergency**: Brain (Encephalopathy/Stroke/ICH), Heart (ACS/Pulmonary edema), Great Vessels (**Aortic Dissection**), Kidney/TMA (AKI/Hemolysis), Eye/Pregnancy (Grade III–IV retinopathy/Severe Preeclampsia)

## Lab & Imaging Workup

- [ ] **วัด BP แขนทั้ง 2 ข้าง** — คัดกรอง Aortic Dissection (ต่างกัน > 20 mmHg)
- [ ] **12-Lead ECG (+ hs-cTn หากเจ็บหน้าอก/เหนื่อย)** — ประเมิน LVH และ Acute Ischemia
- [ ] **BUN / Cr + Electrolytes + Urinalysis** — ประเมิน AKI และ Proteinuria
- [ ] **CBC + Peripheral Blood Smear** — คัดกรอง Schistocytes (Malignant HTN with TMA)
- [ ] **Fundoscopy + Targeted Imaging (CXR / CT Brain / CTA)** — ส่งตามอวัยวะที่สงสัย

## Treatment & Practical Order Set

### 1. เป้าหมายการลด BP ใน Hypertensive Emergency (แยกตามโรค)
| ภาวะ (Condition) | เป้าหมายการลด BP | ยา IV First-Line |
|---|---|---|
| Hypertensive Emergency ทั่วไป (Encephalopathy/AKI) | ลด MAP ≤ 20–25% ใน 1 ชม. แรก → ~160/100 ใน 2–6 ชม. | Nicardipine หรือ Labetalol |
| Acute Aortic Dissection | **HR < 60 bpm ก่อน!** → **SBP < 120 ภายใน 20 นาที** | Esmolol (หรือ Labetalol) ก่อน → เสริม Nicardipine |
| Acute Pulmonary Edema (ADHF) | ลด SBP ~20–25% ทันที (เป้า < 140) | Nitroglycerin IV + Furosemide + NIV |
| Acute Intracerebral Hemorrhage (ICH) | ลด SBP อย่างนุ่มนวลสู่ **130–140 mmHg** ใน 1 ชม. | Nicardipine หรือ Labetalol |
| Acute Ischemic Stroke (AIS) | ให้ IVT: `< 185/110`; ไม่ได้ IVT: **ห้ามลด** เว้น ≥ 220/120 | Nicardipine หรือ Labetalol |
| Severe Preeclampsia / Eclampsia | SBP < 140–150 / DBP < 90–100 (+ MgSO₄) | Labetalol IV หรือ Hydralazine IV หรือ Nifedipine PO |

### 2. ยา IV Titratable ที่ใช้จริงบนวอร์ดไทย (1 แถว = 1 ยา)
| ยา (Drug) | ขนาดเริ่มต้น → สูงสุด | วิธีให้ / การปรับ | ข้อควรระวัง |
|---|---|---|---|
| Nicardipine IV | 5 mg/hr → max 15 mg/hr | เพิ่มทีละ 2.5 mg/hr ทุก 5–15 นาที | นิยมสุดในไทย; ระวัง Reflex tachycardia & Phlebitis |
| Labetalol IV | 10–20 mg bolus → drip 0.5–2 mg/min | IV push over 2 min ซ้ำ q10min (max 300 mg) | ห้ามใช้ใน Asthma/COPD รุนแรง, Bradycardia, ADHF |
| Nitroglycerin IV | 5–10 mcg/min → max 200 mcg/min | ปรับเพิ่มทุก 5 นาที | ดีสุดใน ACS & Pulmonary Edema; ห้ามใช้ใน RV MI |
| Esmolol IV | Load 500 mcg/kg → 50–300 mcg/kg/min | IV infusion (ออกฤทธิ์สั้นมาก) | ตัวเลือกแรกใน Acute Aortic Dissection |

- **Chronic BP Target (AHA/ACC 2025)**: เป้าหมายทั่วไป **< 130/80 mmHg** และสนับสนุน **SBP < 120 mmHg** ในผู้มีความเสี่ยงสูงที่ทนยาได้ดี (ลดทั้ง CV events และ Dementia!)

## Disposition & Follow-up

- **ICU**: Hypertensive Emergency ทุกรายที่ต้องหยดยา IV
- **OPD (Severe Asymptomatic HTN)**: ปรับยากินและนัดตรวจซ้ำใน 1–7 วัน

<!-- source: esc-2024-htn -->

## Red Flags & Immediate Stabilization

- แนวทางจัดการ Hypertensive Emergency เหมือนมาตรฐานสากล (ใช้ IV titratable drugs และห้ามลด BP ฉับพลันในผู้ป่วยที่ไม่มี Acute HMOD)

## Diagnostic Criteria & Differential Diagnosis

### การจำแนกความดันโลหิตใหม่ (ESC 2024 — 3 หมวดเรียบง่าย!)
| หมวด (ESC 2024) | Office BP (mmHg) | แนวทางหลัก |
|---|---|---|
| Non-elevated BP | < 120 / < 70 | ติดตามตามอายุ |
| **Elevated BP** *(หมวดใหม่!)* | 120–139 / 70–89 | ประเมินความเสี่ยงหัวใจ (SCORE2 ≥10%, CVD, DM, CKD) → หากเสี่ยงสูงและ BP ≥130/80 ให้เริ่มยา |
| **Hypertension** | **≥ 140 / ≥ 90** | เริ่มยาทันทีคู่กับปรับพฤติกรรม (แนะนำ Low-dose 2-drug SPC!) |

## Lab & Imaging Workup

- [ ] **Out-of-Office BP (HBPM / ABPM)** — ESC 2024 แนะนำยืนยันการวินิจฉัยและติดตามด้วยเครื่องวัดที่บ้าน
- [ ] **Renal Panel, UACR, Lipid, FPG, 12-Lead ECG** — ประเมิน HMOD และความเสี่ยงหัวใจ

## Treatment & Practical Order Set

### เป้าหมายและสูตรยา (ESC 2024)
- **Target SBP (ESC 2024)**: ตั้งเป้า **`120–129 mmHg`** ในผู้ใหญ่ส่วนใหญ่ที่ทนยาได้ (หลัก **"ALARA — As Low As Reasonably Achievable"** หากทนไม่ได้ในผู้สูงอายุเปราะบาง)
- **First-Line Single-Pill Combination**: **ACEi/ARB + CCB** หรือ **ACEi/ARB + Thiazide-like Diuretic** (และเพิ่มเป็น Triple combination ก่อนเพิ่มขนาดตัวเดียวจนสุด)

<!-- source: comparison -->

## Key Differences (AHA/ACC 2025 vs ESC 2024)

| ประเด็นเปรียบเทียบ | AHA/ACC 2025 | ESC 2024 |
|---|---|---|
| เกณฑ์วินิจฉัย Hypertension | **≥ 130 / ≥ 80 mmHg** (Stage 1) | **≥ 140 / ≥ 90 mmHg** (120–139/70–89 เรียก Elevated BP) |
| เครื่องมือประเมินความเสี่ยง | **PREVENT Calculator** (เกณฑ์ ≥ 7.5%) | **SCORE2 / SCORE2-OP** (เกณฑ์ ≥ 10%) |
| เป้าหมาย SBP ทั่วไป | **< 130/80** (มุ่ง **< 120** ในผู้เสี่ยงสูง) | **120–129 mmHg** (หลัก ALARA หากทนยาไม่ได้) |
