---
id: heart-failure
slug: heart-failure
title: "Heart Failure (ADHF & Foundational Therapy)"
titleTh: "ภาวะหัวใจล้มเหลวเฉียบพลันและเรื้อรัง"
specialty: cardiology
aliases: ["HF", "ADHF", "HFrEF", "HFpEF", "HFmrEF", "CHF", "Acute Pulmonary Edema", "น้ำท่วมปอด", "หัวใจล้มเหลว", "หัวใจวาย"]
setting: ["ER", "IPD", "ICU", "OPD"]
urgency: emergency
guidelineOrg: "ESC 2026 • AHA/ACC/HFSA"
guidelineYear: 2026
thaiCpg: "Heart Failure Council of Thailand (HFCT) CPG"
thaiCpgYear: 2022
lastReviewed: "2026-12-08"
nextReviewDue: "2027-12-08"
status: current
calculators: ["crcl", "cha2ds2-va"]
drugs: ["Furosemide", "Nitroglycerin", "Norepinephrine", "Dobutamine", "Sacubitril/Valsartan (ARNI)", "Enalapril", "Bisoprolol", "Carvedilol", "Spironolactone", "Finerenone", "Dapagliflozin", "Empagliflozin", "Acetazolamide"]
labs: ["NT-proBNP / BNP", "12-Lead ECG", "CXR", "hs-cTn", "CBC", "BUN/Cr", "Electrolytes (Na, K, Mg)", "LFT", "TSH", "Iron Studies (Ferritin, TSAT)", "Echocardiogram", "Spot Urine Na (2h post-Furosemide)"]
symptoms: ["dyspnea", "orthopnea", "PND", "leg edema", "เหนื่อยหอบนอนราบไม่ได้", "ขาบวม", "น้ำท่วมปอด"]
summary: "แนวทางกู้ชีพ ADHF (Warm/Wet vs Cold/Wet, IV Furosemide + NIV + NTG) และยารักษาหลักแยกชัดเจนระหว่าง ESC 2026 (Foundational Therapy + Finerenone Class I) กับ AHA/ACC/HFSA"
sources:
  - id: esc-2026-hf
    label: "ESC 2026 HF"
    org: "European Society of Cardiology (ESC)"
    year: 2026
    title: "2026 ESC Guidelines for the Diagnosis and Treatment of Acute and Chronic Heart Failure"
    url: "https://www.escardio.org/Guidelines/Clinical-Practice-Guidelines"
    region: international
  - id: aha-acc-hf
    label: "AHA/ACC/HFSA"
    org: "AHA / ACC / HFSA"
    year: 2022
    title: "2022 AHA/ACC/HFSA Guideline for the Management of Heart Failure (+ FINEARTS-HF 2024)"
    url: "https://pubmed.ncbi.nlm.nih.gov/35363499/"
    region: international
changelog:
  - year: 2026
    summary: "ESC 2026 ปรับเป็น Foundational Medical Therapy, รวม HFmrEF เข้ากลุ่ม LVEF <50% vs HFpEF (≥50%), และอัปเกรด Non-steroidal MRA (Finerenone) เป็น Class I Level A สำหรับ LVEF >40%"
references: []
---

<!-- source: esc-2026-hf -->

## Red Flags & Immediate Stabilization

- **Acute Pulmonary Edema (SCAPE — หอบหนัก + BP สูง)**: นั่งห้อยขา + เริ่ม **NIV (CPAP/BiPAP)** ทันที + **IV Nitroglycerin** (เมื่อ SBP ≥ 110) + **IV Furosemide**
- **Cardiogenic Shock ("Cold & Wet")**: ห้ามให้ Beta-blocker หรือ Vasodilator! เริ่ม **Norepinephrine** (คุม MAP ≥ 65) ± **Dobutamine**
- **ค้นหาตัวกระตุ้นเฉียบพลัน ("CHAMPIT")**: **C**oronary (ACS), **H**TN emergency, **A**rrhythmia (AFib RVR), **M**echanical, **P**E, **I**nfection, **T**amponade

## Diagnostic Criteria & Differential Diagnosis

### Hemodynamic Profile & การแบ่ง LVEF (ESC 2026)
- **ESC 2026 LVEF Classification**: กลุ่ม **LVEF < 50%** (รวม HFrEF และ HFmrEF เดิมเข้าด้วยกัน) vs **HFpEF (LVEF ≥ 50%)**
- **NT-proBNP Rule-Out (Acute)**: `< 300 pg/mL` (BNP `< 100 pg/mL`) ช่วย rule out Acute HF

| Profile | อาการแสดงข้างเตียง | แนวทางหลัก |
|---|---|---|
| Warm & Wet (พบบ่อยสุด ~80%) | แขนขาอุ่น + ฟังปอดมี rales / ขาบวม / JVP โป่ง | IV Loop Diuretic ± IV Vasodilator (หาก BP สูง) |
| Cold & Wet (Cardiogenic Shock) | แขนขาเย็น, CRT > 3 วิ, ซึม, Lactate สูง + น้ำเกิน | Norepinephrine ± Dobutamine ก่อนขับปัสสาวะ |
| Cold & Dry | แขนขาเย็น + ขาดน้ำ | ทดลองให้สารน้ำทีละน้อยอย่างระมัดระวัง ± Inotrope |

## Lab & Imaging Workup

- [ ] **12-Lead ECG + hs-Troponin** — คัดกรอง ACS และ AFib with RVR (CHAMPIT)
- [ ] **Chest X-Ray** — ดู Pulmonary congestion, Cardiomegaly, Pleural effusion และแยก Pneumonia
- [ ] **NT-proBNP / BNP** — ยืนยัน Acute HF เมื่ออาการเหนื่อยไม่ชัด
- [ ] **CBC, BUN/Cr, Electrolytes (Na⁺, K⁺, Mg²⁺), LFT, TSH** — ติดตามการขับปัสสาวะและหาโรคร่วม
- [ ] **Iron Studies (Serum Ferritin & TSAT)** — คัดกรองขาดธาตุเหล็ก (Ferritin <100 หรือ 100–299 + TSAT <20% → IV Iron ใน HFrEF)
- [ ] **Spot Urine Na (2 ชม. หลังให้ IV Furosemide)** — เป้า `Urine Na > 50–70 mEq/L` หรือ UOP `> 100–150 mL/hr`
- [ ] **Transthoracic Echocardiogram (TTE)** — ประเมิน LVEF, ลิ้นหัวใจ และ RV function

## Treatment & Practical Order Set

### 1. Acute Decongestion (ADHF — 1 แถว = 1 ยา)
| ยา (Drug) | ขนาดยา (Dose) | วิธีให้ / การประเมิน | ข้อควรระวัง |
|---|---|---|---|
| IV Furosemide (Diuretic-naive) | 20–40 mg | IV bolus q12h | ประเมินที่ 2 ชม.: ถ้า UOP < 100 mL/hr ให้เพิ่มขนาดเป็น 2 เท่า |
| IV Furosemide (กินยาเดิมอยู่) | 1–2.5× ขนาดยากินต่อวัน | IV bolus q12h (max 160–200 mg/dose) | ระวัง Hypokalemia; ยอมรับ Cr ขึ้นเล็กน้อย (<30%) หากน้ำยุบดี |
| Acetazolamide (Diuretic Resistance) | 500 mg | IV OD × 3 วัน (ADVOR trial) | เสริมฤทธิ์ Furosemide ช่วยขับน้ำเร็วขึ้น |
| HCTZ / Metolazone (Sequential Blockade) | HCTZ 25–50 mg หรือ Metolazone 2.5–5 mg | PO ก่อน IV Furosemide 30 นาที | เฝ้าระวัง Severe Hypokalemia และ Hyponatremia |
| IV Nitroglycerin (NTG) | 10–20 mcg/min (titrate ถึง 100–200) | IV drip (เฉพาะเมื่อ SBP ≥ 110) | ดีเยี่ยมใน Hypertensive acute pulmonary edema (SCAPE) |

### 2. Foundational Medical Therapy (ESC 2026 — เริ่มและปรับเร็วภายใน 6 สัปดาห์ตาม STRONG-HF!)
| ยา (Drug) | ขนาดเริ่มต้น → เป้าหมาย | กลุ่ม LVEF ที่แนะนำ (ESC 2026) | ข้อควรระวัง |
|---|---|---|---|
| Sacubitril/Valsartan (ARNI) | 24/26 หรือ 49/51 mg → 97/103 mg BID | LVEF < 50% (Class I) | **ต้องหยุด ACEi อย่างน้อย 36 ชม. ก่อนเริ่ม ARNI!** |
| Enalapril (ACEi) | 2.5 mg → 10–20 mg BID | LVEF < 50% (เมื่อใช้ ARNI ไม่ได้) | เช็ก Cr + K⁺ ใน 2 สัปดาห์; ระวังไอแห้ง/Angioedema |
| Bisoprolol / Carvedilol | Bisoprolol 1.25→10 mg OD; Carvedilol 3.125→25 mg BID | LVEF < 50% (เริ่มเมื่อ Euvolemic) | **ห้ามหยุด Beta-blocker เดิมตอน Admit** เว้น Shock/Bradycardia |
| Spironolactone (Steroidal MRA) | 12.5–25 mg → 50 mg OD | LVEF < 50% (Class I) | เช็ก K⁺ < 5.0 และ eGFR > 30; ระวัง Gynecomastia |
| Finerenone (Non-Steroidal MRA) | 10–20 mg → 40 mg OD | **LVEF > 40% / HFpEF (Class I Level A — ESC 2026!)** | ลด HF hospitalization (FINEARTS-HF); ไม่เกิด Gynecomastia |
| Dapagliflozin / Empagliflozin (SGLT2i) | 10 mg OD | **ทุก LVEF ทั้ง <50% และ ≥50% (Class I!)** | เริ่มได้ตั้งแต่ยังนอน รพ. (EMPULSE) แม้ไม่ได้เป็นเบาหวาน! |

## Disposition & Follow-up

- **ICU / CCU**: Cardiogenic shock, ต้องการ Vasopressor/Inotrope หรือต้องใช้ NIV/Intubation ต่อเนื่อง
- **STRONG-HF Follow-up**: นัดติดตาม **ภายใน 1–2 สัปดาห์** หลังจำหน่ายเพื่อตรวจ Cr/K⁺ และปรับ Foundational Therapy สู่เป้าหมายใน 6 สัปดาห์

<!-- source: aha-acc-hf -->

## Red Flags & Immediate Stabilization

- ใช้หลักการกู้ชีพ ADHF แบบเดียวกัน: ประเมิน Warm/Wet vs Cold/Wet, จัดการ Congestion ด้วย IV Loop Diuretic และรักษาตัวกระตุ้น (ACS/AFib/HTN)

## Diagnostic Criteria & Differential Diagnosis

### AHA/ACC/HFSA Stage & LVEF Classification
- **Stages of HF**: Stage A (At-risk), Stage B (Pre-HF), Stage C (Symptomatic HF), Stage D (Advanced HF)
- **LVEF Categories**: **HFrEF (≤ 40%)**, **HFimpEF** (เคย ≤40% แล้วดีขึ้น >40% — **ห้ามหยุด GDMT!**), **HFmrEF (41–49%)**, **HFpEF (≥ 50%)**

## Lab & Imaging Workup

- [ ] **BNP / NT-proBNP + TTE** — ยืนยันการวินิจฉัยและแบ่ง LVEF Stage
- [ ] **CBC, CMP, Iron Studies, TSH, Lipid, HbA1c** — หาสาเหตุที่แก้ไขได้และโรคร่วม

## Treatment & Practical Order Set

### 4 Pillars of GDMT (AHA/ACC/HFSA — 1 แถว = 1 กลุ่มยา)
| กลุ่มยา (GDMT Pillar) | ข้อแนะนำใน HFrEF (≤ 40%) | ข้อแนะนำใน HFmrEF / HFpEF (> 40%) | ข้อควรระวัง |
|---|---|---|---|
| ARNI (เหนือ ACEi/ARB) | Class I (แนะนำ ARNI ก่อน ACEi ใน NYHA II–III) | Class IIb (เฉพาะ LVEF ใกล้ 40–50%) | หยุด ACEi ≥ 36 ชม. ก่อน ARNI |
| Evidence-Based Beta-Blocker | Class I (Bisoprolol, Carvedilol, Metoprolol succinate) | ใช้เมื่อมีโรคร่วม (AFib, CAD, HTN) | ห้ามใช้ Atenolol หรือ Metoprolol tartrate แทน |
| MRA (Spironolactone / Finerenone) | Class I (Spironolactone/Eplerenone) | Class IIb (Spironolactone) / Finerenone (FINEARTS-HF) | เช็ก K⁺ และ eGFR |
| SGLT2 Inhibitor | Class I (Dapagliflozin / Empagliflozin) | Class IIa (และ Class I ในอัปเดตล่าสุด) | ประโยชน์เด่นในการลด HF hospitalization |

<!-- source: comparison -->

## Key Differences (ESC 2026 vs AHA/ACC vs Thai Context)

| ประเด็นเปรียบเทียบ | ESC 2026 | AHA/ACC/HFSA | บริบท รพ.ไทย (HFCT) |
|---|---|---|---|
| การแบ่งกลุ่ม LVEF | ยุบ HFmrEF รวมเป็น **< 50%** vs **HFpEF ≥ 50%** | แยก 4 กลุ่ม (HFrEF ≤40, HFmrEF 41–49, HFpEF ≥50, HFimpEF) | นิยมใช้เกณฑ์ HFrEF ≤40% ในการเบิกจ่ายยา ARNI/SGLT2i |
| Finerenone ใน HFpEF (>40%) | **Class I, Level A** (Foundational Therapy) | อ้างอิง FINEARTS-HF (2024) | มีใช้ใน รพ.ศูนย์/โรงเรียนแพทย์ (พิจารณาในรายที่สิทธิรองรับ) |
| ชื่อเรียกยารักษาหลัก | **Foundational Medical Therapy** | **GDMT** (4 Pillars) | Enalapril + Bisoprolol/Carvedilol + Spironolactone มีครบทุก รพ. |
