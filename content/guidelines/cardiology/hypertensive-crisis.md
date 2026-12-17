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
lastReviewed: "2026-12-13"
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

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **วินิจฉัยจากอะไร**: วัด **BP แขนทั้ง 2 ข้าง** ร่วมกับตรวจคัดกรอง **Acute Target Organ Damage (5 ระบบ)** ด้วย Neuro exam/CT, ECG/Troponin, CTA Chest, BUN/Cr/UA/PBS+LDH และ Fundoscopy
- **ค่า Cutoff ยืนยันโรค (AHA/ACC 2025)**:
  - **Hypertensive Emergency**: **BP ≥ 180/120 mmHg** ร่วมกับ **Acute Target Organ Damage ≥ 1 อวัยวะ** (เช่น Cr ขึ้น ≥ 0.3 หรือ ≥ 1.5×, Plt < 150,000 + Schistocytes, SBP ต่าง > 20 mmHg, Preeclampsia ≥ 160/110)
  - **Severe Asymptomatic HTN**: BP ≥ 180/120 mmHg **โดยไม่มี** Acute Organ Damage (หลีกเลี่ยงยา IV และ Nifedipine SL)
  - **Chronic HTN (AHA/ACC 2025)**: Stage 1 **130–139 / 80–89**; Stage 2 **≥ 140 / ≥ 90 mmHg**

### 1. การจำแนกความดันโลหิต (AHA/ACC 2025) & เกณฑ์ Acute Target Organ Damage
| ระดับความดัน (AHA/ACC 2025) | Systolic (mmHg) | Diastolic (mmHg) | เกณฑ์เริ่มยา |
|---|---|---|---|
| **Normal** | < 120 | และ < 80 | ปรับพฤติกรรมสุขภาพ |
| **Elevated** | 120–129 | และ < 80 | ปรับพฤติกรรมสุขภาพ + ติดตามใน 3–6 เดือน |
| **Stage 1 HTN** | 130–139 | หรือ 80–89 | เริ่มยาทันทีหากมี CVD, DM, CKD หรือ **10-yr PREVENT Risk ≥ 7.5%** |
| **Stage 2 HTN** | **≥ 140** | หรือ **≥ 90** | เริ่ม **2 First-line Drugs** ทันที (แนะนำ Single-Pill Combination) |
| **Hypertensive Emergency** | **≥ 180** | หรือ **≥ 120** | ร่วมกับ **Acute Target Organ Damage** อย่างน้อย 1 อวัยวะ → **ICU + IV Drug** |

### 2. เกณฑ์ตรวจยืนยัน Acute Target Organ Damage (5 ระบบ)
| อวัยวะ (Organ System) | ภาวะวิกฤต | เกณฑ์ตรวจยืนยัน (Lab / Imaging Cutoffs) |
|---|---|---|
| **Brain** | Hypertensive Encephalopathy, PRES, AIS, ICH | ซึม ชัก ปวดหัวรุนแรง ตาบอดเฉียบพลัน + **CT / MRI Brain** |
| **Heart** | ACS, Acute Pulmonary Edema (SCAPE) | **12-Lead ECG** (STE/STD) + **hs-cTn > 99th URL** + CXR น้ำท่วมปอด |
| **Great Vessels** | Acute Aortic Dissection | เจ็บทะลุหลัง, **BP แขน 2 ข้างต่าง > 20 mmHg**, Widened mediastinum → **CTA Chest** |
| **Kidney / Microvasculature** | AKI, Malignant HTN with **TMA** | **Cr ขึ้น ≥ 0.3 mg/dL หรือ ≥ 1.5×**, Proteinuria, **Plt < 150,000 + Schistocytes + LDH สูง + Haptoglobin ต่ำ** |
| **Eye / Pregnancy** | Grade III–IV Retinopathy / Severe Preeclampsia | **Fundoscopy** (Flame hemorrhage / Papilledema); หญิงตั้งครรภ์ **BP ≥ 160/110** + Proteinuria/Severe features |

### 3. แผนผังการคัดแยกและจัดการความดันโลหิตสูงวิกฤต (Diagnostic Flowchart)
```mermaid
flowchart TD
    A["BP >= 180/120 mmHg: Repeat BP Both Arms + Screen 5 Organs"] --> B{"Acute Target Organ Damage Present?"}
    B -->|"No"| C["Severe Asymptomatic HTN: Avoid IV Drugs and Nifedipine SL"]
    C --> D["Rest 30 min + Treat Pain / Anxiety / Retention + Resume or Adjust Oral Drugs"]
    B -->|"Yes"| E["Hypertensive Emergency: Admit ICU + IV Titratable Agent"]
    E --> F{"Specific Compelling Condition?"}
    F -->|"Aortic Dissection"| G["Esmolol First HR < 60 then SBP < 120 in 20 min"]
    F -->|"Pulmonary Edema / ACS"| H["IV Nitroglycerin + Furosemide + NIV Target SBP < 140"]
    F -->|"Acute ICH"| I["Smoothly Lower SBP to 130-140 in 1h Avoid < 130"]
    F -->|"Acute Ischemic Stroke"| J["IVT: < 185/110; No IVT: Permissive up to 220/120"]
    F -->|"Severe Preeclampsia"| K["IV Labetalol or Hydralazine + MgSO4 Target < 140/90"]
    F -->|"Encephalopathy / AKI / TMA"| L["Nicardipine or Labetalol: Reduce MAP <= 20-25% in 1h"]
```

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **วัด BP แขนทั้ง 2 ข้าง + Neuro Exam** — คัดกรอง **Aortic Dissection** (SBP ต่างกัน > 20 mmHg) และ Acute Stroke/Encephalopathy
- [ ] **12-Lead ECG (+ hs-Troponin หากเจ็บหน้าอก/เหนื่อย)** — ประเมิน LVH และ Rule out ACS (hs-cTn > 99th URL)

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **BUN / Cr (eGFR) + Electrolytes + Urinalysis** — คัดกรอง AKI (Cr ขึ้น ≥ 0.3 mg/dL หรือ ≥ 1.5×), Proteinuria และ Hematuria
- [ ] **CBC + Peripheral Blood Smear (+ LDH / Haptoglobin หากสงสัย TMA)** — คัดกรอง **Schistocytes + Plt < 150,000** (Hypertensive TMA / Malignant HTN)
- [ ] **Fundoscopy + Targeted Imaging (CXR / CT Brain / CTA Chest)** — ส่งตามอาการเพื่อยืนยัน Organ damage (Papilledema, Pulmonary edema, ICH, Dissection)

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **Urine Pregnancy Test (หญิงวัยเจริญพันธุ์)** — คัดกรอง Severe Preeclampsia / Eclampsia (BP ≥ 160/110 mmHg)
- [ ] **FPG / HbA1c + Lipid Profile + TSH (OPD / หลังพ้นวิกฤต)** — คำนวณ **PREVENT 10-yr Risk** (≥ 7.5%) และคัดกรอง Secondary HTN (Renal artery stenosis, Primary aldosteronism, Pheochromocytoma)

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **แยก Emergency vs Severe Asymptomatic**: หากไม่มี Acute Organ Damage ให้หลีกเลี่ยงการลด BP ลงฉับพลันด้วยยา IV หรือ Nifedipine SL ควรให้พักเงียบๆ 30 นาที แก้ไขความปวดหรือปัสสาวะคั่ง แล้วปรับยารับประทาน
- **เป้าหมายลด BP ใน Hypertensive Emergency (แยกตามอวัยวะ)**:
  - **ทั่วไป (Encephalopathy / AKI / TMA)**: ลด **MAP ≤ 20–25%** ใน 1 ชม. แรก → ~160/100 ใน 2–6 ชม.
  - **Acute Aortic Dissection**: ลด **HR < 60 bpm** ก่อน แล้วลด **SBP < 120 ภายใน 20 นาที** (Esmolol ก่อน แล้วเสริม Nicardipine)
  - **SCAPE / Pulmonary Edema**: ลด SBP ~20–25% ทันที (เป้า < 140) ด้วย **NTG IV + Furosemide + NIV**
  - **Acute ICH**: ลด SBP อย่างนุ่มนวลสู่ **130–140 mmHg** ใน 1 ชม. (หลีกเลี่ยงการลดลงต่ำกว่า 130)
  - **Acute Ischemic Stroke**: ได้ IVT คุม **`< 185/110`**; ไม่ได้ IVT ไม่ควรลด เว้น ≥ 220/120
  - **Severe Preeclampsia / Eclampsia**: SBP **< 140–150** / DBP **< 90–100** (+ MgSO₄)

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
#### 2.1 ยา IV Titratable ที่ใช้จริงบนวอร์ดไทย
| ยา (Drug) | ระดับการเลือก (Line) | ขนาดเริ่มต้น → สูงสุด | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวัง / ข้อห้าม |
|---|---|---|---|---|
| Nicardipine IV | 1st-Line (นิยมสุดในไทย) | 5 mg/hr → max 15 mg/hr (เพิ่มทีละ 2.5 mg/hr ทุก 5–15 นาที) | **Stroke (AIS/ICH), Encephalopathy, AKI, และผู้ป่วย Asthma/COPD** (ที่ใช้ Beta-blocker ไม่ได้) | ระวัง Reflex tachycardia & Phlebitis (เปลี่ยนเส้นทุก 12 ชม. หรือให้ Central line); **ห้ามให้เดี่ยวๆ ใน Aortic Dissection ก่อนลด HR** |
| Labetalol IV | 1st-Line | 10–20 mg IV bolus q10min → drip 0.5–2 mg/min (max 300 mg) | **Severe Preeclampsia/Eclampsia, Aortic Dissection, Stroke** | **ห้ามใช้ใน Asthma/COPD รุนแรง, Bradycardia, 2nd/3rd AV Block, Decompensated ADHF** |
| Nitroglycerin IV | 1st-Line (Cardiac Emergency) | 5–10 mcg/min → max 200 mcg/min (ปรับทุก 5 นาที) | **ACS และ Acute Pulmonary Edema (SCAPE)** | ห้ามใช้ใน **RV Infarction**, SBP < 90, หรือใช้ PDE-5i ใน 24–48 ชม. |
| Esmolol IV | 1st-Line (Aortic Dissection) | Load 500 mcg/kg → 50–300 mcg/kg/min IV infusion | **Acute Aortic Dissection** (ลด HR < 60 ก่อนเสริม Nicardipine) | ออกฤทธิ์สั้นมาก; ห้ามใช้ใน Asthma รุนแรง, Bradycardia, ADHF |
| Hydralazine IV | 2nd-Line / Alternative (Pregnancy) | 5–10 mg IV ช้าๆ ซ้ำ q20–30min (max 20 mg) | **Severe Preeclampsia** เมื่อมี Asthma/Bradycardia ห้ามใช้ Labetalol | การลด BP คาดเดาได้ยากกว่า Nicardipine/Labetalol (ไม่ใช้เป็น First-line นอก Pregnancy) |

#### 2.2 ยากินควบคุมความดันระยะยาว (Chronic HTN First-Line Selection)
| กลุ่มยา (Oral Drug Class) | ระดับการเลือก (Line) | ตัวอย่างยาและขนาด (Adult) | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวัง / ทางเลือกกรณีแพ้ยา |
|---|---|---|---|---|
| Dihydropyridine CCB | 1st-Line | Amlodipine 5–10 mg PO OD | **ผู้สูงอายุ, Isolated systolic HTN, CKD, Asthma/COPD** | ระวังข้อเท้าบวม (ลดได้เมื่อใช้คู่ ACEi/ARB) |
| ACEi / ARB | 1st-Line | Enalapril 5–20 mg/day หรือ Losartan 50–100 mg OD | **DM, CKD + Albuminuria, HFrEF, Post-MI** | เช็ก Cr + K⁺ ใน 2–4 สัปดาห์; หากไอจาก ACEi เปลี่ยนเป็น **ARB**; ห้ามใช้ในหญิงตั้งครรภ์ |
| Thiazide / Thiazide-like | 1st-Line | Indapamide 1.5 mg SR OD หรือ HCTZ 12.5–25 mg OD | **ผู้สูงอายุ, บวมน้ำ, ป้องกัน Stroke ซ้ำ** | เช็ก Na⁺, K⁺, Uric acid; หาก**แพ้ Sulfa รุนแรง** ให้เลือก CCB + ACEi/ARB แทน |
| Pregnancy-Safe Oral Agents | 1st-Line (Pregnancy) | Methyldopa 250–500 mg BID–TID หรือ Nifedipine SR 30–60 mg OD | **หญิงตั้งครรภ์** (ห้ามใช้ ACEi, ARB, ARNI, MRA) | เป้า BP ในตั้งครรภ์ < 140/90 mmHg |

### 3. Non-Pharmacologic & Procedures
- **NIV (CPAP/BiPAP)**: เริ่มทันทีในราย Hypertensive Emergency ร่วมกับ Acute Pulmonary Edema (SCAPE)
- **Transition to Oral Therapy**: เมื่อความดันคงที่ 24–48 ชม. ให้เริ่มยากิน (2-drug SPC ใน Stage 2) แล้วค่อยๆ ถอยยา IV

### 4. Supportive Care
- **แก้สาเหตุชั่วคราว**: รักษาความเจ็บปวด ความวิตกกังวล และภาวะปัสสาวะคั่งก่อนปรับยาในผู้ป่วยความดันสูง
- **ป้องกัน Hypoperfusion & Phlebitis**: เปลี่ยนตำแหน่งสายน้ำเกลือที่ให้ Nicardipine ทุก 12 ชม. (หรือให้ทาง Central line) และห้ามลดความดันเร็วเกินเกณฑ์

### 5. Monitoring & Lab Follow-up
- **ICU BP & Neuro Monitoring**: วัด BP ทุก 5–15 นาทีระหว่างหยดยา IV และประเมิน Neuro sign / Urine output ต่อเนื่อง
- **เป้าหมายระยะยาว (AHA/ACC 2025)**: คุม **`< 130/80 mmHg`** (มุ่ง **`SBP < 120 mmHg`** ในผู้เสี่ยงสูงที่ทนยาได้ดี) และตรวจ Cr + K⁺ ซ้ำ 2–4 สัปดาห์หลังปรับยา ACEi/ARB/Thiazide

## Disposition & Follow-up

- **ICU**: Hypertensive Emergency ทุกรายที่ต้องหยดยา IV
- **OPD (Severe Asymptomatic HTN)**: ปรับยากินและนัดตรวจซ้ำใน 1–7 วัน

## Red Flags & Immediate Stabilization

- **BP ≥ 180/120 mmHg → ตรวจหา Acute Target Organ Damage ทันที**:
  - **มี Organ Damage = Hypertensive Emergency**: Admit ICU และเริ่ม **IV Titratable Drug** ทันที
  - **ไม่มี Organ Damage = Severe Asymptomatic HTN**: หลีกเลี่ยงยา IV และ Nifedipine SL ให้พักเงียบๆ 30 นาทีแล้วปรับยากิน พร้อมหาสาเหตุชั่วคราว เช่น อาการปวด ปัสสาวะไม่ออก หรือขาดยาเดิม

<!-- source: esc-2024-htn -->

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **วินิจฉัยจากอะไร**: Office BP + ยืนยันด้วย **Out-of-Office BP (HBPM / ABPM)** + คัดกรอง Acute HMOD เมื่อ BP ≥ 180/110–120 mmHg
- **ค่า Cutoff ยืนยันโรค (ESC 2024)**:
  - **Non-elevated BP**: `< 120 / < 70 mmHg`
  - **Elevated BP**: **`120–139 / 70–89 mmHg`** (เริ่มยาเมื่อ BP ≥ 130/80 + SCORE2/SCORE2-OP ≥ 10%, CVD, DM หรือ CKD)
  - **Hypertension**: **`≥ 140 / ≥ 90 mmHg`** (HBPM ≥ 135/85)

### 1. การจำแนกความดันโลหิตใหม่ (ESC 2024 — 3 หมวด)
| หมวด (ESC 2024) | Office BP (mmHg) | แนวทางหลัก |
|---|---|---|
| **Non-elevated BP** | **< 120 / < 70** | ติดตามตามอายุ |
| **Elevated BP** *(หมวดใหม่)* | **120–139 / 70–89** | ประเมินความเสี่ยงหัวใจ (**SCORE2 / SCORE2-OP ≥ 10%**, CVD, DM, CKD) → หากเสี่ยงสูงและ BP ≥ 130/80 ให้เริ่มยา |
| **Hypertension** | **≥ 140 / ≥ 90** | เริ่มยาทันทีคู่กับปรับพฤติกรรม (แนะนำ Low-dose 2-drug SPC) |

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **Office BP มาตรฐาน + คัดกรอง Acute HMOD** — แยก Hypertensive Emergency ทันทีเมื่อ BP ≥ 180/110–120 mmHg

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **Out-of-Office BP (HBPM / ABPM)** — ESC 2024 แนะนำยืนยันการวินิจฉัย (HBPM ≥ 135/85) และคัดกรอง White-coat / Masked HTN

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **Renal Panel (eGFR), UACR, Electrolytes, Lipid, FPG/HbA1c, 12-Lead ECG** — ประเมิน HMOD และคำนวณ SCORE2 / SCORE2-OP

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **แยก Hypertensive Emergency**: คัดกรอง Acute HMOD ทันทีเมื่อ BP ≥ 180/110–120 mmHg และให้ IV titratable drug เฉพาะรายที่มี Organ damage (ไม่ลดความดันฉับพลันใน Severe Asymptomatic HTN)

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
| สูตรยา (Regimen) | ระดับการเลือก (Line) | องค์ประกอบยา | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวัง |
|---|---|---|---|---|
| 2-Drug Single-Pill Combination | 1st-Line (Hypertension ≥ 140/90) | ACEi/ARB + CCB หรือ ACEi/ARB + Thiazide-like | ผู้ป่วย Hypertension ส่วนใหญ่ (เพิ่มความสม่ำเสมอ) | เลี่ยง ACEi/ARB ในหญิงตั้งครรภ์; ยกเว้นอายุ ≥ 85 ปี/เปราะบางเริ่ม Monotherapy |
| 3-Drug Single-Pill Combination | 2nd-Line (Step-up) | ACEi/ARB + CCB + Thiazide-like | ผู้ที่ยังไม่ถึงเป้า 120–129 mmHg หลัง 2-drug SPC | เช็ก eGFR, Na⁺, K⁺ หลังปรับยา |
| Spironolactone (Add-on) | 3rd-Line (Resistant HTN) | Spironolactone 25–50 mg OD | Resistant HTN ที่ยังไม่ลงหลัง 3-drug SPC | ระวัง Hyperkalemia ใน CKD (eGFR < 30 ให้พิจารณา Eplerenone / Beta-blocker / Alpha-blocker) |

### 3. Non-Pharmacologic & Lifestyle
- **Lifestyle & Adherence**: ปรับพฤติกรรมอาหารลดเค็ม ออกกำลังกาย และใช้ Single-Pill Combination เพื่อเพิ่มความสม่ำเสมอในการกินยา

### 4. Supportive Care
- **ALARA Principle**: ในผู้สูงอายุ ≥ 85 ปี หรือผู้ป่วยเปราะบาง ให้ลด BP เท่าที่ทนได้โดยไม่เกิดอาการหน้ามืด/หกล้ม

### 5. Monitoring & Lab Follow-up
- **Target SBP `120–129 mmHg`**: ประเมินซ้ำทุก 1–3 เดือนเพื่อ Step-up หากยังไม่ถึงเป้า พร้อมเช็ก **eGFR, Na⁺, K⁺** หลังปรับขนาดยา RASi/Diuretic/MRA

## Red Flags & Immediate Stabilization

- แนวทางจัดการ Hypertensive Emergency ตามมาตรฐานสากล: ใช้ IV titratable drugs เฉพาะรายที่มี Acute HMOD และหลีกเลี่ยงการลด BP ฉับพลันในผู้ป่วยที่ไม่มี Organ damage

<!-- source: comparison -->

## Key Differences (AHA/ACC 2025 vs ESC 2024)

| ประเด็นเปรียบเทียบ | AHA/ACC 2025 | ESC 2024 |
|---|---|---|
| เกณฑ์วินิจฉัย Hypertension | **≥ 130 / ≥ 80 mmHg** (Stage 1) | **≥ 140 / ≥ 90 mmHg** (120–139/70–89 เรียก Elevated BP) |
| เครื่องมือประเมินความเสี่ยง | **PREVENT Calculator** (เกณฑ์ ≥ 7.5%) | **SCORE2 / SCORE2-OP** (เกณฑ์ ≥ 10%) |
| เป้าหมาย SBP ทั่วไป | **< 130/80** (มุ่ง **< 120** ในผู้เสี่ยงสูง) | **120–129 mmHg** (หลัก ALARA หากทนยาไม่ได้) |
