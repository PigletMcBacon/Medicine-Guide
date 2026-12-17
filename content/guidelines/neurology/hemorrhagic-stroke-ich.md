---
id: hemorrhagic-stroke-ich
slug: hemorrhagic-stroke-ich
title: "Acute Hemorrhagic Stroke (Intracerebral Hemorrhage — ICH)"
titleTh: "โรคหลอดเลือดสมองแตกเฉียบพลัน (เลือดออกในเนื้อสมอง)"
specialty: neurology
aliases: ["ICH", "Hemorrhagic Stroke", "Intracerebral Hemorrhage", "Brain Bleed", "เส้นเลือดในสมองแตก", "เลือดออกในสมอง"]
setting: ["ER", "IPD", "ICU"]
urgency: emergency
guidelineOrg: "AHA / ASA (2022) + INTERACT3 & ENRICH Trials"
guidelineYear: 2024
thaiCpg: "Thai Stroke Society Hemorrhagic Stroke CPG"
thaiCpgYear: 2023
lastReviewed: "2026-12-13"
nextReviewDue: "2027-12-08"
status: current
calculators: ["crcl"]
drugs: ["Nicardipine", "Labetalol", "4-Factor PCC", "Vitamin K", "Idarucizumab", "Andexanet Alfa", "Protamine Sulfate", "3% NaCl / Mannitol", "Levetiracetam"]
labs: ["Non-contrast CT Brain (STAT + คำนวณปริมาตร ABC/2)", "CTA Brain (Spot Sign / Vascular Lesion)", "CBC + Platelet", "PT/INR, aPTT", "DTX / Blood Glucose", "Electrolytes & BUN/Cr", "12-lead ECG", "Toxicology Screen (ในคนอายุน้อย)"]
symptoms: ["sudden severe headache", "vomiting", "hemiparesis", "decreased consciousness", "ปวดหัวเฉียบพลันรุนแรง", "อาเจียนพุ่ง", "แขนขาอ่อนแรง", "ซึมลงอย่างรวดเร็ว"]
summary: "แนวทางกู้ชีพ Acute ICH แบบ INTERACT3 Care Bundle (ลด SBP สู่ 130–140 mmHg อย่างนุ่มนวลภายใน 1 ชม., แก้ Anticoagulant ทันที, คุมไข้และน้ำตาล), คำนวณปริมาตรก้อนเลือด ABC/2, ลด ICP และข้อบ่งชี้ผ่าตัด (รวม ENRICH MIS Trial)"
changelog:
  - year: 2024
    summary: "อัปเดตหลักฐานสำคัญหลัง AHA/ASA 2022 ICH Guideline: ENRICH Trial (2024) พิสูจน์ประโยชน์ของการผ่าตัด Minimally Invasive Surgery (MIPS) ใน Supratentorial Lobar ICH และ INTERACT3 Trial ย้ำผลลัพธ์ที่ดีขึ้นจากการทำ Care Bundle เร่งด่วน (<3–6 ชม.: BP + Coagulopathy reversal + Glucose + Temp)"
references:
  - title: "2022 AHA/ASA Guideline for the Management of Patients With Spontaneous Intracerebral Hemorrhage"
    org: "AHA / ASA"
    year: 2022
    url: "https://pubmed.ncbi.nlm.nih.gov/35579034/"
  - title: "INTERACT3: The Third Intensive Care Bundle with Blood Pressure Reduction in Acute Cerebral Haemorrhage Trial"
    org: "The Lancet"
    year: 2023
    url: "https://pubmed.ncbi.nlm.nih.gov/37245475/"
  - title: "ENRICH Trial: Early Minimally Invasive Removal of Intracerebral Hemorrhage"
    org: "NEJM"
    year: 2024
    url: "https://pubmed.ncbi.nlm.nih.gov/38598795/"
sources:
  - id: aha-ich-2022
    label: "AHA/ASA 2022 ICH"
    org: "American Heart Association / ASA"
    year: 2022
    title: "2022 AHA/ASA Guideline for the Management of Spontaneous Intracerebral Hemorrhage"
    url: "https://pubmed.ncbi.nlm.nih.gov/35579034/"
    region: international
  - id: interact3-2023
    label: "INTERACT3 (Lancet)"
    org: "The Lancet"
    year: 2023
    title: "INTERACT3 Care Bundle in Acute Intracerebral Hemorrhage"
    url: "https://pubmed.ncbi.nlm.nih.gov/37245475/"
    region: international
  - id: enrich-2024
    label: "ENRICH Trial (NEJM)"
    org: "New England Journal of Medicine"
    year: 2024
    title: "Early Minimally Invasive Removal of Intracerebral Hemorrhage (ENRICH)"
    url: "https://pubmed.ncbi.nlm.nih.gov/38598795/"
    region: international
---

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **แนวทางวินิจฉัย**: ประเมินอาการทางระบบประสาทเฉียบพลัน ร่วมกับ **Non-Contrast CT Brain (STAT)** เพื่อยืนยันก้อนเลือด ตำแหน่ง (Deep vs Lobar) IVH/Hydrocephalus และวัดปริมาตร **ABC/2** พร้อมส่ง **CTA Brain** ดู Spot sign หรือหา AVM/Aneurysm ในคนอายุน้อยหรือ Lobar ICH
- **ค่าตัดตัดสินสำคัญ**:
  - **ABC/2 Volume**: `V (mL) = (A × B × C) / 2` — **≥ 30 mL** สัมพันธ์กับอัตราเสียชีวิตสูง (+1 ใน ICH Score)
  - **Surgical Cutoffs**: **Cerebellar ICH > 3 cm** = ผ่าตัดฉุกเฉิน; **Lobar ICH 30–80 mL** = พิจารณา MIPS (ENRICH Trial 2024)
  - **Coagulopathy Reversal**: **INR ≥ 1.4** (หรือทราบว่ากิน Warfarin/DOAC) ให้ Reverse ทันทีโดยไม่ต้องรอผล

### 1. การคำนวณปริมาตรก้อนเลือด (ABC/2 Formula) & ICH Score (AHA/ASA 2022)
- **สูตรคำนวณปริมาตร (ABC/2)**: `V (mL) = (A × B × C) / 2`
  - `A` = เส้นผ่านศูนย์กลางยาวสุดของก้อนเลือด (cm), `B` = เส้นตั้งฉากกว้างสุด (cm), `C` = จำนวน slice ที่มีเลือด × ความหนา slice (cm, ปกติ 0.5 cm)
  - **Cutoffs สำคัญ**: ปริมาตร **≥ 30 mL** = เสี่ยงเสียชีวิตสูง; **Cerebellar ICH > 3 cm** = ผ่าตัดฉุกเฉินช่วยชีวิต; **Lobar ICH 30–80 mL** = พิจารณา **MIPS (ENRICH Trial 2024)**

| องค์ประกอบของ ICH Score (0–6 คะแนน) | เกณฑ์ตัดตัดสิน (Exact Cutoffs) | คะแนน |
|---|---|---|
| **GCS แรกรับ** | GCS 13–15 = **0**; GCS 5–12 = **+1**; GCS 3–4 = **+2** | 0 ถึง +2 |
| **ICH Volume (ABC/2)** | **≥ 30 mL** | +1 |
| **Intraventricular Hemorrhage (IVH)** | มีเลือดออกเข้าโพรงสมอง | +1 |
| **Infratentorial Origin** | ก้อนเลือดอยู่ที่ Cerebellum หรือ Brainstem | +1 |
| **Age** | อายุ **≥ 80 ปี** | +1 |

- **หมายเหตุการแปลผล ICH Score**: ใช้สื่อสารความรุนแรงและประเมินพยากรณ์โรคเบื้องต้น (คะแนน 0 → 30-day mortality ~0%, 2 → ~26%, 3 → ~72%, ≥4 → >97%) แต่ไม่ควรใช้คะแนนสูงเป็นเหตุผลเดียวในการสั่ง DNR หรือยุติการรักษาใน 24–48 ชม. แรก (AHA/ASA 2022)

### 2. ตำแหน่งก้อนเลือดช่วยบอกสาเหตุ (Location Clues & Vascular Etiology)
| ตำแหน่งบน CT Brain | สาเหตุที่พบบ่อยที่สุด | การส่งตรวจเพิ่มเติม (CTA / MRI) |
|---|---|---|
| **Deep (Putamen, Thalamus, Pons, Cerebellum)** | Hypertension (Hypertensive arteriopathy) | พิจารณา CTA หากอายุ < 50–70 ปี หรือไม่มีประวัติ HTN |
| **Lobar (Cortex / Subcortical — ผู้สูงอายุ)** | Cerebral Amyloid Angiopathy (CAA) | ส่ง MRI Brain (SWI/GRE) หลังพ้นวิกฤตเพื่อหา Microbleeds |
| **Lobar / IVH เด่น (คนอายุน้อย < 50–70 ปี)** | AVM, Aneurysm, Cavernoma, Tumor, CVT, ยาบ้า/Cocaine | ส่ง **CTA/CTV Brain ทันที** + Urine Toxicology screen |

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **Non-Contrast CT Brain (STAT)** — ยืนยัน ICH, วัดปริมาตร **ABC/2** (`≥ 30 mL` หรือ `Cerebellar > 3 cm`), ดูตำแหน่ง, IVH, Hydrocephalus และ Midline shift
- [ ] **Bedside DTX + PT/INR, aPTT** — คุมน้ำตาล (เป้า **140–180 mg/dL**) และตรวจยืนยัน Coagulopathy (`INR ≥ 1.4` ให้ Reverse ทันทีโดยไม่รอผลหากทราบชัดว่ากิน Warfarin)

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **CTA Brain (พิจารณาในอายุ < 70 ปี, Lobar ICH, ไม่มีประวัติ HTN หรือมี IVH เด่น)** — หา AVM / Aneurysm / CVT และตรวจ Spot Sign (ตัวทำนาย Hematoma expansion)
- [ ] **CBC + Platelet** — ตรวจหา Thrombocytopenia (`< 50,000–100,000/µL`) ก่อนผ่าตัดหรือพิจารณาเกล็ดเลือด
- [ ] **Repeat CT Brain ที่ 6–24 ชม. (หรือ STAT ทันทีที่ GCS ตกลง)** — ตรวจหา Hematoma Expansion ซึ่งมักเกิดในช่วง **3–6 ชม.** แรก

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **Electrolytes (Na⁺), BUN/Cr, Serum Osmolality** — ติดตาม **Na⁺ (เป้า 145–155 mEq/L)** และ **Serum Osm (< 320 mOsm/kg)** เมื่อให้ 3% NaCl หรือ Mannitol
- [ ] **12-Lead ECG + hs-Troponin** — คัดกรอง Neurogenic stunned myocardium / ACS ร่วม
- [ ] **Urine Toxicology Screen (ในผู้ป่วยอายุน้อย)** — คัดกรอง Amphetamine / Cocaine

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **Airway (`GCS ≤ 8`)**: ใส่ท่อช่วยหายใจ (RSI) หาก `GCS ≤ 8` หรือเสีย airway reflexes โดยคุมไม่ให้ความดันพุ่งสูงขณะใส่ท่อ
- **Rapid Smooth BP Lowering (INTERACT3)**: หากแรกรับ `SBP 150–220 mmHg` ให้ลด SBP สู่ **130–140 mmHg** ภายใน **1 ชั่วโมง** ด้วย IV Nicardipine หรือ Labetalol และหลีกเลี่ยงการตกต่ำกว่า **< 130 mmHg**
- **Immediate Anticoagulant Reversal**: ซักประวัติ Warfarin/DOAC/Heparin และให้ Reversal agent ทันที (**4F-PCC + Vit K** / Idarucizumab / Protamine) โดยไม่ต้องรอผล INR หากมั่นใจว่ากินมา
- **Herniation / High ICP**: ยกหัวเตียง **30°**, ให้ **3% NaCl** หรือ **20% Mannitol** และปรึกษา Neurosurgery ฉุกเฉิน

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
#### 2.1 Acute Blood Pressure & ICP Management (1 แถว = 1 ยา)
| ยา (Drug) | ระดับการเลือก (Line) | ขนาดยาและวิธีให้ (Adult) | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวัง / ข้อห้าม |
|---|---|---|---|---|
| **Nicardipine IV** | 1st-Line (BP Control — นิยมสุดในไทย) | เริ่ม **5 mg/hr** ปรับเพิ่มทีละ 2.5 mg/hr ทุก 5–15 นาที (max 15 mg/hr) | Acute ICH ที่ SBP 150–220 mmHg โดยเฉพาะผู้ป่วย Asthma/COPD หรือ Bradycardia | เป้า **SBP 130–140 mmHg** ใน 1 ชม. (หลีกเลี่ยงการตก `< 130 mmHg`) |
| **Labetalol IV** | 1st-Line Alternative (BP Control) | **10–20 mg IV bolus q10min** หรือ drip **0.5–2 mg/min** | Acute ICH ที่ไม่มี Asthma/COPD/Bradycardia/ADHF | ระวังความผันผวนของ BP และ Bradycardia |
| **3% NaCl (Hypertonic Saline)** | 1st-Line (High ICP / Herniation) | **150–250 mL IV over 15–20 min** (ผ่านเส้นใหญ่/Central line) | High ICP / Herniation โดยเฉพาะรายที่ BP ปริ่มๆ / Hypovolemia / CKD | เช็ก Na⁺ q4–6h เป้า **145–155 mEq/L**; ห้ามให้ Na⁺ สูงเกิน 160 |
| **20% Mannitol** | 1st-Line Alternative (High ICP / Herniation) | **0.5–1 g/kg IV over 20 min** (ซ้ำ q6h) | High ICP / Herniation ที่ BP สูงพอและไตปกติ | ระวัง Hypotension, AKI และเช็ก **Serum Osm < 320 mOsm/kg**; ไม่ให้ Dexamethasone |
| **Levetiracetam IV** | 1st-Line (เฉพาะเมื่อมีอาการชักจริง) | Load **20–40 mg/kg (1,000–2,000 mg) IV** → **500–1,000 mg q12h** | เฉพาะผู้ป่วย ICH ที่มี Clinical/Electrographic Seizure เท่านั้น | ไม่ให้ Prophylactic AED และเลี่ยง Phenytoin; ปรับ Maintenance ตาม CrCl |

#### 2.2 Anticoagulant & Antiplatelet Reversal (ทำทันที — 1 แถว = 1 ยา)
| ยาที่ผู้ป่วยกินอยู่ | ระดับการเลือก (Line) | แนวทาง Reversal ทันที (Adult) | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | หมายเหตุบริบท รพ.ไทย |
|---|---|---|---|---|
| **Warfarin (`INR ≥ 1.4`)** | 1st-Line (Preferred) | **4-Factor PCC (`25–50 U/kg IV` ตาม INR) + Vitamin K 10 mg IV ช้าๆ** (30 นาที) | Warfarin-associated ICH ทุกราย (เร็วและไม่ทำให้น้ำเกินในผู้สูงอายุ/HF) | หาก รพ.ไม่มี 4F-PCC ให้ **Alternative: FFP 15–20 mL/kg IV + Vitamin K 10 mg IV** (ระวัง Fluid overload) |
| **Dabigatran** | 1st-Line (Specific Antidote) | **Idarucizumab (Praxbind) 5 g IV** (2.5 g × 2 ขวด) | Dabigatran-associated ICH | หากไม่มีให้ Activated PCC / 4F-PCC + พิจารณา Hemodialysis |
| **Apixaban / Rivaroxaban / Edoxaban** | 1st-Line / Alternative (บริบทไทย) | **Andexanet alfa** (หากมี) หรือ **4-Factor PCC 50 U/kg IV** (ใช้แพร่หลายในไทย) | Factor Xa Inhibitor-associated ICH | เสริม Activated Charcoal 50 g PO/NG หากกินยาภายใน 2 ชม. |
| **UFH / Enoxaparin** | 1st-Line | **Protamine Sulfate**: **1 mg ต่อ UFH 100 U** (max 50 mg IV ช้าๆ) | Heparin/LMWH-associated ICH | แก้ Enoxaparin ได้บางส่วน (~60%); ระวังแพ้ในผู้แพ้ปลาหรือเคยฉีด NPH insulin |
| **Aspirin / Clopidogrel** | หลีกเลี่ยง Routine Platelet | ไม่แนะนำให้ Platelet Transfusion เป็นประจำ (PATCH trial เพิ่มตาย/พิการ) | พิจารณาให้เกล็ดเลือดเฉพาะเมื่อกำลังจะเข้าผ่าตัดสมองฉุกเฉิน หรือ **Plt < 50,000/µL** | หยุด Antiplatelet ชั่วคราวและเน้นคุม BP 130–140 mmHg |

### 3. Non-Pharmacologic & Procedures
- **ผ่าตัดฉุกเฉิน (Life-saving)**: **Cerebellar Hemorrhage > 3 cm**, กดก้านสมอง หรือมี Obstructive Hydrocephalus (ทำ Suboccipital craniectomy + EVD)
- **External Ventricular Drain (EVD)**: ใส่ระบายน้ำไขสันหลังใน Hydrocephalus / IVH ที่ทำให้ซึม
- **Minimally Invasive Surgery (ENRICH MIPS 2024)**: พิจารณาใน **Supratentorial Lobar ICH ปริมาตร 30–80 mL** ภายใน 24 ชม. หรือทำ Decompressive craniectomy ในรายก้อนใหญ่มากที่กำลัง herniate

### 4. Supportive Care
- **INTERACT3 Fever & Glucose Bundle**: คุมอุณหภูมิ **< 37.5°C** (รีบลดไข้) และคุมน้ำตาล **140–180 mg/dL** (หลีกเลี่ยง Hypoglycemia)
- **DVT Prophylaxis & Steroid Rule**: ใส่ **IPC** ตั้งแต่วันแรก และเริ่ม Low-dose LMWH/UFH หลัง **24–48 ชม.** เมื่อ CT ยืนยันเลือดหยุดขยาย; ไม่ให้ Dexamethasone และไม่ให้ Prophylactic AED

### 5. Monitoring & Lab Follow-up
- **Repeat CT Brain (6–24 ชม. หรือ STAT หาก GCS ตก)**: ตรวจหา Hematoma Expansion
- **Hourly Neuro/BP & Osmolarity Check**: ตรวจ GCS + Pupil + BP ทุก 1 ชม. ใน 24 ชม. แรก; เช็ก **Na⁺ q4–6h** (เป้า **145–155**) และ **Serum Osm < 320 mOsm/kg** เมื่อให้ 3% NaCl / Mannitol

## Red Flags & Immediate Stabilization

- **INTERACT3 Acute Care Bundle (ทำพร้อมกันทันทีภายใน 1 ชั่วโมงแรกเพื่อหยุด Hematoma Expansion)**:
  1. **Airway**: ใส่ท่อช่วยหายใจ (RSI) หาก **GCS ≤ 8**, สูญเสีย airway reflexes หรือมีอาการซึมลงเร็ว โดยควบคุมความดันโลหิตไม่ให้พุ่งขณะใส่ท่อ
  2. **Rapid, Smooth Blood Pressure Lowering**: หากแรกรับ `SBP 150–220 mmHg` ให้ลด SBP สู่เป้าหมาย **130–140 mmHg** ภายใน **1 ชั่วโมง** ด้วย IV titratable drug (**Nicardipine** หรือ **Labetalol**) และหลีกเลี่ยงความผันผวนของ BP หรือการตกต่ำกว่า **< 130 mmHg** (การลดเร็วเกินไปหรือ `< 120` เพิ่มเสี่ยง AKI และ cerebral ischemia)
  3. **Immediate Anticoagulant Reversal**: ซักประวัติ Warfarin / DOAC / Heparin ทันที และให้ยาต้านฤทธิ์โดยไม่ต้องรอผล INR หากมั่นใจว่ากิน Warfarin/DOAC มา
  4. **Normoglycemia & Normothermia**: คุมน้ำตาลเป้า **140–180 mg/dL** (หลีกเลี่ยง Hypoglycemia) และรีบลดไข้หาก `T > 37.5°C`
- **Signs of Herniation / High ICP**: หากมีรูม่านตาขยายข้างเดียว, Cushing triad (BP พุ่ง + HR ช้า + หายใจผิดปกติ) หรือ GCS ตก ≥ 2 ให้ยกหัวเตียง **30°** (คอตรงไม่พับ), ให้ Hyperosmolar therapy (**3% NaCl** หรือ **20% Mannitol**) และปรึกษา Neurosurgery ฉุกเฉินทันที

## Disposition & Follow-up

- **Neuro-ICU / Stroke Unit**: ติดตาม GCS + Pupil + BP ทุก 1 ชม. ใน 24 ชม. แรก และประเมินการกลืน (Dysphagia screen) ก่อนเริ่มอาหารทางปากเสมอ
- **Secondary Prevention**: การคุมความดันโลหิตระยะยาว (**< 130/80 mmHg**) เป็นวิธีป้องกัน ICH ซ้ำที่มีประสิทธิภาพสูงสุด

## What's New & Changelog

- **INTERACT3 Trial (Lancet 2023/2024)**: แสดงให้เห็นว่าการใช้ Care Bundle ลด BP เร็ว (<1 ชม. สู่ <140) ควบคู่กับการแก้ Coagulopathy, คุมน้ำตาล และลดไข้ ช่วยลดความพิการและอัตราเสียชีวิตอย่างชัดเจน (NNT ~35)
- **ENRICH Trial (NEJM 2024)**: การผ่าตัด Minimally Invasive Parafascicular Surgery (MIPS) ภายใน 24 ชม. ให้ผลลัพธ์ทางระบบประสาทดีกว่าการรักษาด้วยยาอย่างมีนัยสำคัญในกลุ่ม **Supratentorial Lobar ICH**

## Thai CPG & Local Context

- **บทบาทใน รพช./รพท. ที่ไม่มี Neurosurgeon**: สิ่งสำคัญที่สุดคือ Stabilize Airway → เริ่ม **Nicardipine IV** ลด SBP สู่ **130–140 mmHg** → แก้ Warfarin (Vit K + FFP/PCC) → ส่งภาพ CT Brain ปรึกษา Neurosurgeon รพ.ศูนย์เพื่อตัดสินใจส่งต่อผ่าตัดโดยเร็วที่สุด โดยเฉพาะกรณี **Cerebellar ICH**

## Clinical Pearls & Pitfalls

- **Pearl**: ในผู้ป่วย **Cerebellar Hemorrhage** ที่ยังตื่นพูดคุยได้ตอนแรกรับ ไม่ควรชะล่าใจ เนื่องจากช่อง Posterior fossa แคบมาก ผู้ป่วยอาจทรุดลงกดก้านสมองจนหยุดหายใจได้ภายในไม่กี่ชั่วโมง จึงควรปรึกษา Neurosurgery ตั้งแต่แรกเห็นผล CT
- **Pitfall 1**: การสั่งเติม Platelet ให้ผู้ป่วย ICH ที่กินเพียง Aspirin 81 mg โดยไม่ได้จะเข้าผ่าตัด ขัดกับหลักฐานจาก PATCH trial และอาจเพิ่มความเสี่ยงเสียชีวิต
- **Pitfall 2**: การสั่ง **Dexamethasone IV** เพื่อหวังลดสมองบวมใน Spontaneous ICH ไม่ได้ผลและเพิ่มความเสี่ยงติดเชื้อกับน้ำตาลสูง (Steroid ใช้ลด Vasogenic edema จาก Brain Tumor ไม่ใช่ ICH)
