---
id: atrial-fibrillation
slug: atrial-fibrillation
title: "Atrial Fibrillation (AFib with RVR & Anticoagulation)"
titleTh: "ภาวะหัวใจห้องบนสั่นพลิ้ว (AFib)"
specialty: cardiology
aliases: ["AF", "AFib", "AF with RVR", "Atrial Fibrillation", "CHA2DS2-VA", "หัวใจเต้นผิดจังหวะ", "ใจสั่น"]
setting: ["ER", "IPD", "OPD"]
urgency: urgent
guidelineOrg: "ESC 2024 (AF-CARE) • ACC/AHA 2023"
guidelineYear: 2024
thaiCpg: "Thai Heart Association AFib CPG"
thaiCpgYear: 2022
lastReviewed: "2026-12-13"
nextReviewDue: "2027-12-08"
status: current
calculators: ["cha2ds2-va", "crcl"]
drugs: ["Metoprolol", "Diltiazem", "Verapamil", "Amiodarone", "Digoxin", "Apixaban", "Rivaroxaban", "Edoxaban", "Dabigatran", "Warfarin"]
labs: ["12-Lead ECG", "TSH / Free T4", "Electrolytes (K+, Mg2+)", "BUN/Cr (CrCl)", "CBC & LFT", "Echocardiogram (TTE)"]
symptoms: ["palpitations", "dyspnea", "dizziness", "ใจสั่น", "เหนื่อยง่าย", "ชีพจรไม่สม่ำเสมอ"]
summary: "แนวทางจัดการ AFib with RVR และ Anticoagulation แยกชัดเจนระหว่าง ESC 2024 (CHA₂DS₂-VA ไม่คิดเพศ + AF-CARE) กับ ACC/AHA 2023 (Stages of AF + CHA₂DS₂-VASc)"
sources:
  - id: esc-2024-af
    label: "ESC 2024 (AF-CARE)"
    org: "European Society of Cardiology (ESC)"
    year: 2024
    title: "2024 ESC Guidelines for the Management of Atrial Fibrillation"
    url: "https://pubmed.ncbi.nlm.nih.gov/39210723/"
    region: international
  - id: acc-aha-2023-af
    label: "ACC/AHA 2023"
    org: "ACC / AHA / ACCP / HRS"
    year: 2023
    title: "2023 ACC/AHA/ACCP/HRS Guideline for the Diagnosis and Management of Atrial Fibrillation"
    url: "https://pubmed.ncbi.nlm.nih.gov/38033089/"
    region: international
changelog:
  - year: 2024
    summary: "ESC 2024 เปิดตัว CHA₂DS₂-VA (ตัดคะแนนเพศหญิงออก: ≥2 = Class I OAC, 1 = Class IIa) และกรอบ AF-CARE เน้นจัดการโรคร่วมเป็นอันดับแรก"
references: []
---

<!-- source: esc-2024-af -->

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **วินิจฉัยจากอะไร**: **12-Lead ECG** (หรือ Single-lead ECG ≥ 30 วินาที) ร่วมกับ **Echocardiogram (TTE)** (ประเมิน LVEF และ Mechanical valve / Mod–Severe MS) และคะแนน **CHA₂DS₂-VA**
- **ค่า Cutoff ยืนยันโรค**:
  - **ECG**: Irregularly irregular R–R intervals และไม่มี distinct P waves (RVR เมื่อ HR > 110 bpm)
  - **เกณฑ์ OAC (ESC 2024 CHA₂DS₂-VA ไม่คิดเพศหญิง)**: **≥ 2 คะแนน** = **Class I**; **1 คะแนน** = **Class IIa**; Mechanical Valve หรือ Mod–Severe MS ใช้ **Warfarin (INR 2.0–3.0)** เสมอ

### 1. เกณฑ์วินิจฉัย 12-Lead ECG & CHA₂DS₂-VA Score (ESC 2024 AF-CARE)
- **ECG Diagnosis (Class I)**: บันทึก **12-Lead ECG** (หรือ Single-lead ECG นาน **≥ 30 วินาที**) พบ **Irregularly irregular R–R intervals** และ **ไม่มี distinct P waves** (เห็น fibrillatory waves)
- **AF-CARE Framework**: **C**omorbidity management → **A**void stroke (**CHA₂DS₂-VA**) → **R**educe symptoms (Rate/Rhythm) → **E**valuation & dynamic reassessment

| องค์ประกอบ CHA₂DS₂-VA (ESC 2024 — ไม่คิดเพศหญิง) | เกณฑ์ (Criteria) | คะแนน | การแปลผลเพื่อเริ่ม OAC |
|---|---|---|---|
| **C** — Congestive Heart Failure / LV dysfunction | Clinical HF หรือ LVEF ≤ 40% | +1 | **0 คะแนน**: ไม่ให้ OAC (ไม่ใช้ Aspirin แทน) |
| **H** — Hypertension | BP ≥ 140/90 หรือกำลังกินยาลดความดัน | +1 | **1 คะแนน**: **Class IIa** พิจารณาให้ OAC |
| **A₂** — Age ≥ 75 years | อายุ ≥ 75 ปี | +2 | **≥ 2 คะแนน**: **Class I** แนะนำให้ OAC ทุกราย |
| **D** — Diabetes Mellitus | เบาหวาน | +1 | **ข้อยกเว้น**: Mechanical Valve / Mod–Severe MS ให้ใช้ **Warfarin เท่านั้น** โดยไม่ต้องนับคะแนน |
| **S₂** — Prior Stroke / TIA / Systemic Embolism | ประวัติ Stroke / TIA / Embolism | +2 | ประเมินและแก้ไขปัจจัยเสี่ยงเลือดออก (ไม่ใช้เป็นเหตุผลในการหยุด OAC) |
| **V** — Vascular Disease | Prior MI, PAD, หรือ Aortic plaque | +1 | — |
| **A** — Age 65–74 years | อายุ 65–74 ปี | +1 | — |

### 2. แผนผังการวินิจฉัยและจัดการ AFib (Diagnostic & Management Flowchart)
```mermaid
flowchart TD
    A["12-Lead ECG: Irregularly Irregular + No P Waves"] --> B{"Hemodynamically Unstable?"}
    B -->|"Yes"| C["Immediate Synchronized Cardioversion >= 200 J Biphasic"]
    B -->|"No"| D{"Pre-excited AFib / WPW Wide Irregular?"}
    D -->|"Yes"| E["Avoid AV Nodal Blockers: Cardioversion or Procainamide"]
    D -->|"No"| F{"Secondary Cause: Sepsis / PE / Thyrotoxicosis?"}
    F -->|"Yes"| G["Treat Underlying Cause First + Gentle Rate Control"]
    F -->|"No"| H["Assess LVEF + CHA2DS2-VA Score"]
    H --> I{"LVEF >= 40%?"}
    I -->|"Yes"| J["Rate Control: Beta-Blocker or Diltiazem/Verapamil"]
    I -->|"No"| K["Rate Control: Beta-Blocker or Digoxin / Amiodarone"]
    H --> L{"Mechanical Valve or Mod-Severe MS?"}
    L -->|"Yes"| M["Warfarin INR 2.0-3.0 Only"]
    L -->|"No"| N{"CHA2DS2-VA >= 2 Class I or 1 Class IIa?"}
    N -->|"Yes"| O["Start DOAC Adjusted by CrCl / Age / Weight"]
    N -->|"No"| P["No OAC Needed + Reassess Periodically"]
```

### 3. Differential Diagnosis ที่ต้องแยกออก
| ภาวะที่คล้าย AFib | จุดสังเกตบน 12-Lead ECG |
|---|---|
| Atrial Flutter with Variable Block | เห็น **Sawtooth flutter waves** (~300/min) ชัดใน II, III, aVF |
| Multifocal Atrial Tachycardia (MAT) | Irregularly irregular แต่มี **P waves ≥ 3 รูปร่าง** (พบบ่อยใน COPD, HypoK, HypoMg) |
| Frequent PACs / PVCs | มี Sinus P wave ปกติแทรกอยู่เป็นพื้นฐาน |

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **12-Lead ECG** — ยืนยัน AFib (irregularly irregular, no P waves), ประเมิน Ventricular rate (RVR > 110 bpm), คัดกรอง **WPW (Delta wave / QRS ≥ 0.12s)** และ ACS
- [ ] **Electrolytes (K⁺, Mg²⁺)** — แก้ไขให้ **K⁺ > 4.0 mEq/L** และ **Mg²⁺ > 2.0 mg/dL** เพื่อช่วยคุมจังหวะหัวใจ

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **TSH & Free T4** — คัดกรอง Hyperthyroidism (TSH ต่ำ) ใน New-onset AFib ทุกราย
- [ ] **Transthoracic Echocardiogram (TTE)** — ประเมิน **LVEF** (< 40% vs ≥ 40% เพื่อเลือกยา Rate control) และคัดกรอง **Moderate–Severe Mitral Stenosis** (ในไทยที่พบ Rheumatic valve บ่อย ต้องใช้ Warfarin เท่านั้น)

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **CBC, BUN/Cr (คำนวณ CrCl), LFT, Coagulogram (PT/INR, aPTT)** — คำนวณขนาดยา DOAC ตาม CrCl (สูตร Cockcroft-Gault) และคัดกรองโลหิตจาง/ความเสี่ยงเลือดออก
- [ ] **CXR / hs-Troponin (เมื่อมีอาการ)** — คัดกรอง Pneumonia, ADHF หรือ ACS ที่กระตุ้น Secondary AFib RVR

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **Unstable AFib with RVR**: ทำ **Synchronized Cardioversion ≥ 200 J Biphasic** ทันที
- **Pre-Excited AFib (WPW — Wide Irregular > 200/min)**: หลีกเลี่ยง **AV Nodal Blockers** (Beta-blocker, Diltiazem, Verapamil, Digoxin, Amiodarone) และเลือกทำ Cardioversion หรือให้ **Procainamide**
- **Secondary AFib RVR**: แก้ไขต้นเหตุ (Sepsis, Hypovolemia, PE, Thyrotoxicosis) ก่อนเร่งลด HR
- **เกณฑ์ 48 ชั่วโมงก่อน Cardioversion**: หากเป็น **≥ 48 ชม.** หรือไม่ทราบเวลาเริ่ม ต้องให้ OAC **≥ 3 สัปดาห์** (หรือทำ TEE เพื่อ rule out LA thrombus) ก่อนช็อกไฟฟ้า และให้ OAC ต่ออย่างน้อย **4 สัปดาห์**

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
#### 2.1 Acute Rate Control (เป้า HR เริ่มต้น < 110 bpm)
| ยา (Drug) | ระดับการเลือก (Line) | ขนาดยาและวิธีให้ | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวัง / ข้อห้าม |
|---|---|---|---|---|
| IV Metoprolol | 1st-Line | 2.5–5 mg IV over 2 min ซ้ำ q5min (max 15 mg) → PO | **LVEF ≥ 40%**, CAD, Thyrotoxicosis (ใช้ Propranolol ได้ใน Thyroid storm) | ห้ามใช้ใน Decompensated ADHF, SBP < 90, Severe Asthma/Bronchospasm |
| IV Diltiazem | 1st-Line (Alternative หากมี Asthma/COPD) | 0.25 mg/kg (~15–20 mg) IV over 2 min → drip 5–15 mg/hr | **LVEF ≥ 40%** โดยเฉพาะผู้ป่วย **Asthma / COPD** ที่ใช้ Beta-blocker ไม่ได้ | ห้ามใช้ใน **HFrEF (LVEF < 40%)** หรือ WPW |
| Digoxin | 1st-Line (ร่วมใน HFrEF) / 2nd-Line | 0.25–0.5 mg IV/PO load → 0.125–0.25 mg OD | **HFrEF / ADHF / ความดันต่ำ** หรือผู้ป่วยติดเตียง (คุม HR ตอนพักได้ดี) | ปรับลดขนาดใน **CKD / ผู้สูงอายุ**; ระวัง Digoxin toxicity เมื่อ HypoK |
| IV Amiodarone | 2nd-Line / Rescue | 150 mg IV over 10 min → 1 mg/min × 6 ชม. → 0.5 mg/min × 18 ชม. | **HFrEF / ICU / ดื้อต่อยาอื่น** และ BP ค่อนข้างต่ำ | อาจเกิด Pharmacologic cardioversion ได้เอง จึงเสี่ยงต่อ Stroke หากเป็น > 48 ชม. และยังไม่ได้รับ OAC |

#### 2.2 Oral Anticoagulants (DOACs เหนือกว่า Warfarin ยกเว้น Mechanical Valve และ Mod–Severe MS)
| ยา (Drug) | ระดับการเลือก (Line) | ขนาดมาตรฐาน → เกณฑ์ลดขนาด | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวัง / ปรับไต (CrCl) |
|---|---|---|---|---|
| Apixaban | 1st-Line (DOAC) | 5 mg PO BID → ลดเหลือ **2.5 mg BID** เมื่อมี **≥ 2 ใน 3 ข้อ** (อายุ ≥80, นน. ≤60 kg, Cr ≥1.5) | **ผู้สูงอายุ, CKD (CrCl ≥ 15), เสี่ยงเลือดออก GI สูง** | ไม่ควรลดขนาดหากเข้าเกณฑ์เพียง 1 ข้อ; ใช้ด้วยความระมัดระวังใน CrCl < 15 |
| Rivaroxaban | 1st-Line (DOAC) | 20 mg PO OD → **CrCl 15–49**: ลดเหลือ **15 mg OD** | ผู้ป่วยที่ต้องการกิน **วันละ 1 ครั้ง** เพื่อความสม่ำเสมอ | ควรรับประทานพร้อมอาหารเย็น; ห้ามใช้หาก **CrCl < 15** หรือ Child-Pugh B/C |
| Edoxaban | 1st-Line (DOAC) | 60 mg PO OD → ลดเหลือ **30 mg OD** (CrCl 15–50 หรือ นน. ≤60 kg) | ผู้ป่วยที่ต้องการกินวันละ 1 ครั้งและ CrCl 15–95 | ประสิทธิภาพลดลงหาก **CrCl > 95 mL/min**; ห้ามใช้หาก CrCl < 15 |
| Dabigatran | 1st-Line (DOAC) | 150 mg PO BID → ลดเหลือ **110 mg BID** (อายุ ≥80 / เสี่ยงเลือดออก) | ผู้ป่วยไตดี (CrCl ≥ 50) และมี Antidote จำเพาะ (Idarucizumab) | ห้ามใช้หาก **CrCl < 30 mL/min**; ระวัง Dyspepsia และ GI bleed |
| Warfarin | 1st-Line (Valvular AF) / Alternative (CKD/สิทธิ) | เริ่ม 2–3 mg PO OD ปรับตาม **INR 2.0–3.0** (TTR ≥ 70%) | **ตัวเลือกเดียวใน Mechanical Valve, Mod–Severe Mitral Stenosis**, และ **ESRD/HD (CrCl < 15)** | ระวังปฏิกิริยากับยาอื่นและอาหาร (เช่น ผักใบเขียวหรือสมุนไพร) |

### 3. Non-Pharmacologic & Procedures
- **Electrical Cardioversion**: ใช้ Synchronized Biphasic ≥ 200 J พร้อม Sedation ในผู้ป่วยไม่คงที่ หรือผู้ป่วย Rhythm-control ที่พ้นเกณฑ์ 48 ชม. หรือทำ TEE แล้ว
- **Catheter Ablation / Comorbidity Care (AF-CARE "C")**: คุม HTN, DM, Heart failure, ลดน้ำหนัก, รักษา OSA และงดแอลกอฮอล์

### 4. Supportive Care
- **Electrolyte Correction**: เติม **K⁺ > 4.0 mEq/L** และ **Mg²⁺ > 2.0 mg/dL** เพื่อลดความไวต่อการเต้นผิดจังหวะ
- **Bleeding Risk Optimization**: แก้ไขปัจจัยเสี่ยงเลือดออกที่แก้ได้ (คุม SBP < 140, หยุด NSAIDs/Antiplatelet ที่ไม่จำเป็น, ให้ PPI หากเสี่ยง GI bleed)

### 5. Monitoring & Lab Follow-up
- **Rate Control Target**: ประเมินอาการและ HR เป้าหมายเริ่มต้น **< 110 bpm** (Lenient control)
- **Renal & Anticoagulant Monitoring**: คำนวณ CrCl (Cockcroft-Gault) ทุก 6–12 เดือน (บ่อยขึ้นหาก CrCl < 60); ติดตาม **INR 2.0–3.0 (TTR ≥ 70%)** ในผู้ได้ Warfarin และประเมิน CHA₂DS₂-VA ซ้ำเป็นระยะ (AF-CARE "E")

## Disposition & Follow-up

- **OPD**: คุม HR < 110 ได้ด้วยยากิน, วางแผน OAC ชัดเจน และจัดการโรคร่วม (HTN, DM, OSA, งดแอลกอฮอล์)

## Red Flags & Immediate Stabilization

- **Unstable AFib with RVR** (ช็อก, ซึม, เจ็บหน้าอกขาดเลือด, น้ำท่วมปอด): ทำ **Synchronized Electrical Cardioversion** ทันที (**≥ 200 J Biphasic** ตามแนวทาง ACLS 2025)
- **Pre-Excited AFib (WPW — Irregular Wide-Complex เร็ว > 200/min)**: หลีกเลี่ยง **AV Nodal Blockers** (Beta-blocker, Diltiazem, Verapamil, Digoxin, Amiodarone) เนื่องจากเสี่ยงต่อ VF ควรทำ Cardioversion หรือให้ **Procainamide**
- **Secondary AFib RVR**: หากเกิดจาก Sepsis, เลือดออก, PE หรือ Thyrotoxicosis ให้รักษาต้นเหตุก่อน หลีกเลี่ยงการรีบให้ IV Diltiazem หรือ Beta-blocker จนความดันโลหิตต่ำ

<!-- source: acc-aha-2023-af -->

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **วินิจฉัยจากอะไร**: **12-Lead ECG** ร่วมกับประเมิน Stages of AF (Stage 1–4), **CHA₂DS₂-VASc** และ TTE
- **ค่า Cutoff ยืนยันโรค**:
  - **Clinical AF (Stage 3)**: ECG พบ Irregularly irregular R–R + ไม่มี P waves (3A Paroxysmal, 3B Persistent, 3C Long-standing, 3D Successful ablation)
  - **เกณฑ์ OAC (CHA₂DS₂-VASc)**: ชาย **≥ 2** / หญิง **≥ 3** = **Class I** (ชาย 1 / หญิง 2 = **Class IIa**) หรือ Annual stroke risk **≥ 2%/yr** = **Class I**

### 1. ACC/AHA 2023 Stages of AFib & CHA₂DS₂-VASc
| ระยะ (Stage) | นิยาม ACC/AHA 2023 | แนวทางหลัก |
|---|---|---|
| **Stage 1: At Risk for AF** | มีปัจจัยเสี่ยง (HTN, Obesity, OSA, Alcohol, DM, HF) | ควบคุมปัจจัยเสี่ยงอย่างเข้มงวด |
| **Stage 2: Pre-AF** | มี Structural/Electrical remodeling (LA enlargement, Frequent PACs) | เฝ้าระวังและจัดการโรคร่วม |
| **Stage 3: Clinical AF** | **3A** Paroxysmal, **3B** Persistent, **3C** Long-standing, **3D** Successful ablation | Rate/Rhythm Control + OAC ตามความเสี่ยง |
| **Stage 4: Permanent AF** | ตกลงร่วมกันไม่พยายามทำ Rhythm control ต่อ | เน้น Rate Control + OAC |

- **Stroke Risk Threshold (ACC/AHA 2023)**: ใช้ **CHA₂DS₂-VASc** (ชาย ≥ 2 / หญิง ≥ 3 = **Class I OAC**; ชาย 1 / หญิง 2 = Class IIa) หรือ Annual stroke risk **≥ 2%/yr = Class I**

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **12-Lead ECG** — ยืนยัน AFib และแยก WPW / Acute ischemia

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **TTE + TSH / Free T4** — ประเมิน LVEF, LA size, โรคลิ้นหัวใจ และคัดกรอง Hyperthyroidism

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **CBC, CMP (CrCl, LFT), Coagulogram** — ประเมิน Bleeding risk และเลือกขนาดยา DOAC
- [ ] **OSA / Alcohol / Obesity Assessment** — คัดกรองปัจจัยเสี่ยงตาม Stage 1–3

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **Stabilize & Screen**: ทำ Cardioversion ทันทีหาก Unstable, หลีกเลี่ยง AV nodal blockers ใน WPW และประเมิน Stage 1–4 พร้อมเริ่ม OAC ทันทีหาก CHA₂DS₂-VASc ชาย ≥ 2 / หญิง ≥ 3

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
| การรักษา (Therapy) | ระดับการเลือก (Line / Class) | คำแนะนำ ACC/AHA 2023 | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวัง |
|---|---|---|---|---|
| Catheter Ablation (Paroxysmal AF) | 1st-Line (Class I) | แนะนำเป็น First-line Rhythm Control เหนือยาต้านหัวใจเต้นผิดจังหวะ | Symptomatic Paroxysmal AF อายุน้อย โรคร่วมน้อย | ต้องคง OAC ตาม CHA₂DS₂-VASc แม้ทำ Ablation สำเร็จ |
| Catheter Ablation (HFrEF) | 1st-Line (Class I) | แนะนำเพื่อลดอัตราตายและ HF hospitalization | ผู้ป่วย **HFrEF (LVEF ≤ 40%)** ที่มี AFib | ประเมินความพร้อมร่วมกับ GDMT |
| Lifestyle & Risk Factor Modification | 1st-Line (Class I) | ลดน้ำหนัก ≥10%, ออกกำลังกาย ≥210 นาที/สัปดาห์, งดแอลกอฮอล์ | ผู้ป่วย AFib ทุกรายตั้งแต่ Stage 1–4 | ช่วยลด AF burden และเพิ่มผลสำเร็จของ Ablation |
| Left Atrial Appendage Occlusion (LAAO) | Alternative (Class IIa) | อัปเกรดเป็นทางเลือกป้องกัน Stroke | ผู้ป่วยที่มี**ข้อห้ามระยะยาวต่อ OAC** (เช่น Recurrent major bleeding) | ยังต้องได้ Antiplatelet/OAC ระยะสั้นหลังทำหัตถการ |

### 3. Non-Pharmacologic & Procedures
- **Early Catheter Ablation (Class I)**: เสนอเป็น First-line rhythm control ใน Paroxysmal AF อายุน้อยและผู้ป่วย **HFrEF (LVEF ≤ 40%)**
- **LAAO (Class IIa)**: ทางเลือกในผู้ป่วยที่มีข้อห้ามถาวรต่อ OAC
- **Lifestyle Prescription (Class I)**: ลดน้ำหนัก **≥ 10%**, ออกกำลังกาย **≥ 210 นาที/สัปดาห์**, งดแอลกอฮอล์ และรักษา OSA/HTN

### 4. Supportive Care
- **Comorbidity Control (Stage 1–3)**: คุม BP, เบาหวาน, น้ำหนัก และคัดกรอง OSA เพื่อชะลอการลุกลามของ AFib

### 5. Monitoring & Lab Follow-up
- **OAC Continuation Post-Ablation**: ต้องประเมิน CHA₂DS₂-VASc และคง OAC ตามความเสี่ยงเดิมแม้หลัง Ablation สำเร็จแล้ว พร้อมติดตามการทำงานของไต (CrCl) ทุก 6–12 เดือน

## Red Flags & Immediate Stabilization

- ใช้หลักการ **Synchronized Cardioversion** ทันทีในผู้ป่วย Unstable AFib และหลีกเลี่ยง AV nodal blockers ใน Pre-excited AFib (WPW)

<!-- source: comparison -->

## Key Differences (ESC 2024 vs ACC/AHA 2023)

| ประเด็นเปรียบเทียบ | ESC 2024 (AF-CARE) | ACC/AHA 2023 |
|---|---|---|
| Stroke Risk Score | **CHA₂DS₂-VA** (ตัดเกณฑ์เพศหญิงออก) — ≥2 Class I, 1 Class IIa | **CHA₂DS₂-VASc** (ชาย ≥2 / หญิง ≥3 Class I) หรือ Annual risk ≥2% |
| การแบ่งระยะของโรค | แบ่งตาม Pattern (Paroxysmal/Persistent/Permanent) | แบ่งเป็น **4 Stages (Stage 1–4)** คล้าย Heart Failure |
| Catheter Ablation | Class I ใน Paroxysmal AF เป็นทางเลือกแรกได้ | Class I ชัดเจนทั้งใน Paroxysmal AF และ HFrEF |
