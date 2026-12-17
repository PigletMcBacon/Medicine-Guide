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
lastReviewed: "2026-12-13"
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

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **วินิจฉัยจากอะไร**: อาการและอาการแสดงของ HF (PND, Orthopnea, JVP โป่ง, Rales, S3 gallop, บวม) ร่วมกับความผิดปกติของโครงสร้างหรือการทำงานหัวใจบน **Echocardiogram (TTE)** และระดับ **NT-proBNP / BNP** หรือหลักฐาน Congestion (CXR/Lung US)
- **ค่า Cutoff ยืนยันโรค (ESC 2026)**:
  - **Acute Rule-In (ER/IPD)**: NT-proBNP อายุ <50 ปี **> 450**, 50–75 ปี **> 900**, >75 ปี **> 1,800 pg/mL** (หรือ BNP **> 400 pg/mL**) • Rule-Out: NT-proBNP **< 300** / BNP **< 100 pg/mL**
  - **Chronic / OPD**: NT-proBNP **≥ 125 pg/mL** หรือ BNP **≥ 35 pg/mL**
  - **กลุ่ม LVEF (ESC 2026)**: **LVEF < 50%** (รวม HFrEF + HFmrEF) vs **HFpEF (LVEF ≥ 50%)**

### 1. Universal Definition of Heart Failure & Exact Biomarker / LVEF Cutoffs (ESC 2026)
- **Universal Criteria**: อาการ/อาการแสดงของ HF (Framingham Major: PND, Orthopnea, JVP โป่ง, Rales, S3 gallop, Acute pulmonary edema, Cardiomegaly) ร่วมกับความผิดปกติทางโครงสร้างหรือการทำงานของหัวใจ และ ≥ 1 ข้อต่อไปนี้: (1) Natriuretic peptide สูงเกินเกณฑ์ หรือ (2) หลักฐาน Congestion เชิงประจักษ์ (CXR/Lung US/Echo)

| เกณฑ์วินิจฉัย (Parameter) | Cutoff สำหรับ Rule-Out | Cutoff สำหรับ Rule-In / Classification | หมายเหตุสำคัญ |
|---|---|---|---|
| **Acute NT-proBNP (ER/IPD)** | **< 300 pg/mL** | อายุ <50 ปี **> 450**, 50–75 ปี **> 900**, >75 ปี **> 1,800 pg/mL** | ค่าอาจสูงลวงใน CKD, AFib, Sepsis และต่ำลวงในคนอ้วน (BMI ≥ 30) |
| **Acute BNP (ER/IPD)** | **< 100 pg/mL** | **> 400 pg/mL** (100–400 = Gray zone) | ใช้แทน NT-proBNP ได้ (ระวัง ARNI ทำให้ BNP สูงขึ้นแต่ไม่กระทบ NT-proBNP) |
| **Chronic / OPD NT-proBNP** | **< 125 pg/mL** | **≥ 125 pg/mL** (BNP **≥ 35 pg/mL**) | ส่ง Echo ยืนยันหากเกินเกณฑ์ |
| **ESC 2026 LVEF Group 1** | — | **LVEF < 50%** (รวม HFrEF และ HFmrEF เดิมเข้าด้วยกัน) | ใช้ 4 Foundational Therapies (ARNI/ACEi + BB + MRA + SGLT2i) |
| **ESC 2026 LVEF Group 2 (HFpEF)** | — | **LVEF ≥ 50%** + หลักฐาน Diastolic dysfunction / LVH / LA enlargement / Elevated E/e' > 9–14 | SGLT2i + **Finerenone (Class I)** + Diuretics ตามอาการ |

### 2. Hemodynamic Profile (Forrester Bedside Classification)
| Profile | อาการแสดงข้างเตียง | แนวทางหลัก |
|---|---|---|
| **Warm & Wet (พบบ่อยสุด ~80%)** | แขนขาอุ่น + ฟังปอดมี rales / ขาบวม / JVP โป่ง | IV Loop Diuretic ± IV Vasodilator (หาก SBP ≥ 110) |
| **Cold & Wet (Cardiogenic Shock)** | แขนขาเย็น, CRT > 3 วิ, ซึม, Lactate > 2 mmol/L + น้ำเกิน | **Norepinephrine ± Dobutamine** ก่อนขับปัสสาวะ |
| **Cold & Dry** | แขนขาเย็น + ขาดน้ำ / JVP แฟบ | ทดลองให้สารน้ำทีละน้อยอย่างระมัดระวัง ± Inotrope |

### 3. แผนผังการวินิจฉัยและคัดแยก ADHF (Diagnostic & Stabilization Flowchart)
```mermaid
flowchart TD
    A["Acute Dyspnea + Suspected HF: ECG + SpO2 + CXR / Lung US"] --> B{"Cardiogenic Shock or Respiratory Failure?"}
    B -->|"Yes - Cold and Wet"| C["Norepinephrine +/- Dobutamine + ICU + Search CHAMPIT"]
    B -->|"Yes - SCAPE / Hypoxia"| D["Immediate NIV CPAP/BiPAP + IV NTG if SBP >= 110 + IV Furosemide"]
    B -->|"No - Stable"| E["Check NT-proBNP or BNP"]
    E --> F{"Acute NT-proBNP < 300 or BNP < 100?"}
    F -->|"Yes"| G["HF Unlikely: Evaluate Pneumonia / PE / COPD / Asthma"]
    F -->|"No"| H["Confirmed ADHF: IV Loop Diuretic + Check 2h Spot Urine Na"]
    H --> I["Perform TTE to Classify LVEF"]
    I --> J{"LVEF < 50% or >= 50%?"}
    J -->|"LVEF < 50%"| K["Start 4 Foundational Therapies: ARNI/ACEi + BB + MRA + SGLT2i"]
    J -->|"LVEF >= 50% HFpEF"| L["Start SGLT2i + Finerenone Class I + Comorbidity Control"]
```

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **12-Lead ECG + hs-Troponin** — คัดกรอง **ACS** และ **AFib with RVR** (ตัวกระตุ้น CHAMPIT)
- [ ] **Chest X-Ray (หรือ Bedside Lung Ultrasound)** — ยืนยัน Pulmonary congestion (B-lines, Kerley B, Cephalization, Pleural effusion) และแยก Pneumonia/Pneumothorax
- [ ] **SpO₂ + ABG / VBG + Serum Lactate** — ส่งในรายหอบหนัก/ใช้ NIV หรือสงสัย Cold & Wet (Lactate > 2.0 mmol/L = Hypoperfusion)

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **NT-proBNP หรือ BNP** — Rule-out Acute HF เมื่อ **NT-proBNP < 300 pg/mL** (BNP < 100 pg/mL); Rule-in ตามอายุ (>450 / >900 / >1,800 pg/mL)
- [ ] **Transthoracic Echocardiogram (TTE)** — แบ่ง **LVEF < 50% vs ≥ 50%**, ประเมินโรคลิ้นหัวใจ, RV function และ Diastolic dysfunction (E/e')
- [ ] **Spot Urine Na (2 ชม. หลังให้ IV Furosemide)** — เป้าการตอบสนอง **Urine Na > 50–70 mEq/L** หรือ **UOP > 100–150 mL/hr**

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **CBC, BUN/Cr (eGFR), Electrolytes (Na⁺, K⁺, Mg²⁺), LFT, TSH** — ติดตามการทำงานของไต/เกลือแร่ระหว่างขับปัสสาวะและคัดกรอง Thyrotoxicosis/Anemia
- [ ] **Iron Studies (Serum Ferritin & TSAT)** — คัดกรองภาวะขาดธาตุเหล็ก (**Ferritin < 100 ng/mL** หรือ **100–299 ng/mL + TSAT < 20%** ซึ่งเป็นข้อบ่งชี้ให้ IV Iron ใน HFrEF)

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **Acute Pulmonary Edema (SCAPE)**: จัดท่านั่งห้อยขา เริ่ม **NIV (CPAP/BiPAP)** ทันที ร่วมกับ **IV Nitroglycerin** (เมื่อ SBP ≥ 110 mmHg) และ **IV Furosemide**
- **Cardiogenic Shock ("Cold & Wet")**: หลีกเลี่ยง Beta-blocker และ Vasodilator ให้เริ่ม **Norepinephrine** (คุม MAP ≥ 65 mmHg) ± **Dobutamine** ก่อนขับปัสสาวะ
- **ค้นหาตัวกระตุ้น ("CHAMPIT")**: **C**oronary (ACS), **H**TN emergency, **A**rrhythmia (AFib RVR), **M**echanical, **P**E, **I**nfection, **T**amponade

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
#### 2.1 Acute Decongestion & Vasoactive Agents (ADHF)
| ยา (Drug) | ระดับการเลือก (Line) | ขนาดยาและวิธีให้ | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวัง / ทางเลือกกรณีแพ้ยา |
|---|---|---|---|---|
| IV Furosemide (Diuretic-naive) | 1st-Line | 20–40 mg IV bolus q12h | ผู้ป่วย ADHF ที่ไม่เคยกินยาขับปัสสาวะมาก่อน | ประเมินที่ 2 ชม.: หาก UOP < 100 mL/hr ให้เพิ่มเป็น 2 เท่า; แพ้ Sulfa รุนแรงให้ปรึกษาใช้ **Ethacrynic acid** (cross-reactivity ของ Furosemide กับยาปฏิชีวนะ Sulfa ต่ำมาก) |
| IV Furosemide (Chronic Diuretic) | 1st-Line | **1–2.5× ขนาดยากินต่อวัน** IV bolus q12h (max 160–200 mg/dose) | ผู้ป่วยที่กิน Furosemide เดิมอยู่แล้ว | ยอมรับ Cr ขึ้นเล็กน้อย (< 30%) หากขับน้ำออกได้ดี; เฝ้าระวัง Hypokalemia |
| Acetazolamide | 2nd-Line (Add-on Diuretic) | 500 mg IV OD × 3 วัน (ADVOR trial) | ADHF ที่มี Congestion มากหรือตอบสนองต่อ Loop diuretic ช้า | เลี่ยงใน Severe Metabolic Acidosis หรือแพ้ Sulfonamide รุนแรง |
| HCTZ / Metolazone | 2nd-Line (Sequential Blockade) | HCTZ 25–50 mg หรือ Metolazone 2.5–5 mg PO ก่อน IV Furosemide 30 นาที | **Diuretic Resistance** แม้ได้ High-dose IV Furosemide | เฝ้าระวัง **Severe Hypokalemia, Hyponatremia และ AKI** อย่างใกล้ชิด |
| IV Nitroglycerin (NTG) | 1st-Line (Vasodilator ใน SCAPE) | 10–20 mcg/min IV drip (titrate ถึง 100–200 mcg/min) | **Hypertensive Acute Pulmonary Edema (SCAPE)** เมื่อ **SBP ≥ 110 mmHg** | ห้ามใช้เมื่อ SBP < 90, RV infarction, หรือใช้ PDE-5i ใน 24–48 ชม. |
| Norepinephrine IV | 1st-Line (Vasopressor) | 0.05–0.5 mcg/kg/min IV drip (เป้า MAP ≥ 65 mmHg) | **Cardiogenic Shock ("Cold & Wet")** ที่ SBP < 90 mmHg | เสริม **Dobutamine 2.5–10 mcg/kg/min** หาก Cardiac output ยังต่ำ |

#### 2.2 Foundational Medical Therapy (ESC 2026 — ปรับสู่เป้าหมายใน 6 สัปดาห์ตาม STRONG-HF)
| ยา (Drug) | ระดับการเลือก (Line) | ขนาดเริ่มต้น → เป้าหมาย | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวัง / ปรับไต / ทางเลือกกรณีแพ้ยา |
|---|---|---|---|---|
| Sacubitril/Valsartan (ARNI) | 1st-Line (Preferred) | 24/26 หรือ 49/51 mg → 97/103 mg PO BID | **LVEF < 50% (Class I)** ที่มี SBP ≥ 100 mmHg | ต้องหยุด ACEi อย่างน้อย 36 ชม. ก่อนเริ่ม ARNI; ห้ามใช้หากเคย Angioedema หรือตั้งครรภ์ |
| Enalapril (ACEi) | 1st-Line (เมื่อใช้ ARNI ไม่ได้) | 2.5 mg → 10–20 mg PO BID | **LVEF < 50%** ในบริบทข้อจำกัดสิทธิ/ราคา | เช็ก Cr + K⁺ ใน 2 สัปดาห์; หากไอแห้งหรือแพ้ เปลี่ยนเป็น **ARB (Losartan/Candesartan)**; ห้ามใช้ในตั้งครรภ์/Angioedema |
| Hydralazine + ISDN | Alternative (CKD/Angioedema/Pregnancy) | Hydralazine 25–75 mg TID + ISDN 20–40 mg TID | ผู้ป่วย **LVEF < 50% ที่ทน ACEi/ARB/ARNI ไม่ได้** (เช่น Severe CKD/HyperK, Angioedema, ตั้งครรภ์) | ระวังความดันตกและปวดศีรษะ |
| Bisoprolol / Carvedilol | 1st-Line | Bisoprolol 1.25→10 mg OD; Carvedilol 3.125→25 mg BID | **LVEF < 50% (Class I)** เริ่มเมื่อ Euvolemic (เลือก **Bisoprolol** ใน COPD/Asthma อ่อนๆ) | ห้ามหยุด Beta-blocker เดิมตอน Admit เว้น Shock/Bradycardia |
| Spironolactone (Steroidal MRA) | 1st-Line (LVEF < 50%) | 12.5–25 mg → 50 mg PO OD | **LVEF < 50% (Class I)** ที่ **eGFR > 30** และ **K⁺ < 5.0 mEq/L** | ระวัง Hyperkalemia / Gynecomastia (เปลี่ยนเป็น Eplerenone หากมี Gynecomastia) |
| Finerenone (Non-Steroidal MRA) | 1st-Line (LVEF > 40% / HFpEF) | 10–20 mg → 40 mg PO OD | **LVEF > 40% / HFpEF (Class I Level A — ESC 2026)** ที่ **eGFR ≥ 25** และ **K⁺ ≤ 5.0** | ลด HF hospitalization (FINEARTS-HF); ไม่เกิด Gynecomastia |
| Dapagliflozin / Empagliflozin | 1st-Line (ทุก LVEF) | 10 mg PO OD | **ทั้ง LVEF < 50% และ ≥ 50% (Class I)** แม้ไม่เป็นเบาหวาน (เริ่มได้ตั้งแต่ eGFR ≥ 20–25) | ระวัง Genital mycotic infection และ Euglycemic DKA (หยุดชั่วคราวช่วงป่วยหนักหรืองดน้ำอาหาร) |

### 3. Non-Pharmacologic & Procedures
- **Non-Invasive Ventilation (CPAP / BiPAP)**: เริ่มทันทีในภาวะ SCAPE หรือ Respiratory distress ช่วยลดอัตราการใส่ท่อช่วยหายใจและอัตราเสียชีวิต
- **Device & Lifestyle**: ประเมิน **ICD / CRT** ตามข้อบ่งชี้; จำกัดเกลือและติดตามน้ำหนักตัวทุกวัน (จำกัดน้ำ/เกลือในรายน้ำเกิน)

### 4. Supportive Care
- **Oxygen Therapy**: ให้ O₂ เมื่อ `SpO₂ < 90%` หรือ PaO₂ < 60 mmHg (หลีกเลี่ยง Hyperoxia)
- **IV Iron Supplementation**: พิจารณาให้ IV Iron ใน HFrEF เมื่อขาดธาตุเหล็ก (**Ferritin < 100 ng/mL** หรือ **100–299 + TSAT < 20%**)
- **VTE Prophylaxis**: ให้ LMWH/UFH (หรือ IPC) ในผู้ป่วย ADHF ที่นอนติดเตียง

### 5. Monitoring & Lab Follow-up
- **ประเมินการตอบสนอง Diuretic ที่ 2 ชม.**: เป้าหมาย **Spot Urine Na > 50–70 mEq/L** หรือ **UOP > 100–150 mL/hr** (หากต่ำกว่าให้เพิ่มขนาด Furosemide 2 เท่าหรือเสริม Acetazolamide/Thiazide)
- **STRONG-HF Uptitration & Lab Check**: ชั่งน้ำหนักและประเมิน I/O ทุกวัน; เจาะ **BUN/Cr + Electrolytes (K⁺, Na⁺)** ซ้ำภายใน **1–2 สัปดาห์** หลังเริ่ม/ปรับ Foundational Therapy สู่เป้าหมายใน **6 สัปดาห์**

## Disposition & Follow-up

- **ICU / CCU**: Cardiogenic shock, ต้องการ Vasopressor/Inotrope หรือต้องใช้ NIV/Intubation ต่อเนื่อง
- **STRONG-HF Follow-up**: นัดติดตาม **ภายใน 1–2 สัปดาห์** หลังจำหน่ายเพื่อตรวจ Cr/K⁺ และปรับ Foundational Therapy สู่เป้าหมายใน 6 สัปดาห์

## Red Flags & Immediate Stabilization

- **Acute Pulmonary Edema (SCAPE — หอบหนักร่วมกับ BP สูง)**: จัดท่านั่งห้อยขา เริ่ม **NIV (CPAP/BiPAP)** ทันที ร่วมกับ **IV Nitroglycerin** (เมื่อ SBP ≥ 110 mmHg) และ **IV Furosemide**
- **Cardiogenic Shock ("Cold & Wet")**: หลีกเลี่ยง Beta-blocker หรือ Vasodilator ให้เริ่ม **Norepinephrine** (คุม MAP ≥ 65 mmHg) ± **Dobutamine**
- **ค้นหาตัวกระตุ้นเฉียบพลัน ("CHAMPIT")**: **C**oronary (ACS), **H**TN emergency, **A**rrhythmia (AFib RVR), **M**echanical, **P**E, **I**nfection, **T**amponade

<!-- source: aha-acc-hf -->

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **วินิจฉัยจากอะไร**: อาการ/อาการแสดง HF + **BNP / NT-proBNP** + **Echocardiogram (TTE)** เพื่อจำแนก **4 LVEF Categories** และ Stage A–D
- **ค่า Cutoff ยืนยันโรค**:
  - **HFrEF**: **LVEF ≤ 40%** + อาการ HF
  - **HFmrEF**: **LVEF 41–49%**
  - **HFpEF**: **LVEF ≥ 50%**
  - **HFimpEF**: เคย **LVEF ≤ 40%** แล้วดีขึ้นเป็น **> 40%** *(ไม่ควรหยุด GDMT)*

### 1. AHA/ACC/HFSA Stages & 4 LVEF Categories
| การแบ่งกลุ่ม (AHA/ACC/HFSA) | นิยาม / เกณฑ์ LVEF | แนวทางหลัก |
|---|---|---|
| **Stage A (At-Risk)** / **Stage B (Pre-HF)** | มีปัจจัยเสี่ยง (HTN/DM/CAD) หรือ Structural disease / BNP สูงแต่ยังไม่มีอาการ | คุมปัจจัยเสี่ยง + ACEi/SGLT2i ใน DM/Pre-HF |
| **HFrEF (Stage C)** | **LVEF ≤ 40%** + อาการ HF | 4 Pillars of GDMT (Class I ครบทุกกลุ่ม) |
| **HFimpEF** | เคย **LVEF ≤ 40%** แล้วดีขึ้นเป็น **> 40%** | ไม่ควรหยุด GDMT แม้ LVEF ดีขึ้นแล้ว (TRED-HF พบว่ามีโอกาสกลับมาแย่ลงสูง) |
| **HFmrEF (41–49%)** | **LVEF 41–49%** | SGLT2i (Class IIa) + พิจารณา ARNI/BB/MRA (Class IIb) |
| **HFpEF (≥ 50%)** | **LVEF ≥ 50%** | SGLT2i + Diuretics + Finerenone (FINEARTS-HF) + คุมโรคร่วม |

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **12-Lead ECG + CXR + Troponin** — คัดกรอง ACS, Arrhythmia และ Pulmonary edema

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **BNP / NT-proBNP + TTE** — ยืนยันการวินิจฉัยและแบ่ง LVEF Category (HFrEF ≤ 40%, HFmrEF 41–49%, HFpEF ≥ 50%)

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **CBC, CMP (eGFR, K⁺, LFT), Iron Studies (Ferritin/TSAT), TSH, Lipid, HbA1c** — หาสาเหตุที่แก้ไขได้และวางแผน GDMT

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **Decongestion & Trigger Control**: ขับน้ำส่วนเกินด้วย IV Loop Diuretic จนใกล้ Euvolemic พร้อมแก้ไข ACS/AFib/HTN emergency

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
| กลุ่มยา (GDMT Pillar) | ระดับการเลือก (Line) | ข้อแนะนำใน HFrEF (≤ 40%) | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวัง |
|---|---|---|---|---|
| ARNI (Sacubitril/Valsartan) | 1st-Line (เหนือ ACEi/ARB) | Class I (แนะนำ ARNI ก่อน ACEi ใน NYHA II–III) | HFrEF (≤ 40%) และพิจารณาใน HFmrEF (Class IIb); ใช้ ARB หากไอจาก ACEi | หยุด ACEi ≥ 36 ชม. ก่อน ARNI; ห้ามใช้ใน Angioedema/ตั้งครรภ์ |
| Evidence-Based Beta-Blocker | 1st-Line | Class I (Bisoprolol, Carvedilol, Metoprolol succinate) | HFrEF ทุกรายที่พ้นภาวะช็อก/น้ำท่วมปอดรุนแรง | ไม่ควรใช้ Atenolol หรือ Metoprolol tartrate แทน |
| MRA (Spironolactone / Finerenone) | 1st-Line | Class I (Spironolactone/Eplerenone ใน HFrEF) | HFrEF (eGFR > 30, K⁺ < 5.0) และ **Finerenone** ใน LVEF > 40% (FINEARTS-HF) | ติดตาม K⁺ และ Cr ที่ 1 และ 4 สัปดาห์ |
| SGLT2 Inhibitor | 1st-Line (ทุก LVEF) | Class I (Dapagliflozin / Empagliflozin 10 mg OD) | **ทั้ง HFrEF, HFmrEF และ HFpEF** (eGFR ≥ 20–25) แม้ไม่เป็นเบาหวาน | ลด HF hospitalization และ CV death เด่นชัด |

### 3. Non-Pharmacologic & Procedures
- **Device Evaluation (ICD / CRT)**: ประเมินหลังได้ GDMT เต็มขนาด **≥ 3 เดือน** แล้ว LVEF ยัง **≤ 35%**
- **HFimpEF Rule**: คง GDMT ต่อเนื่องในผู้ป่วยที่ LVEF ดีขึ้นเกิน 40% (TRED-HF)

### 4. Supportive Care
- **Comorbidity & Risk Control**: คุม HTN, DM, AFib, ภาวะขาดธาตุเหล็ก (Ferritin/TSAT) และลดเกลือ/จำกัดน้ำเมื่อจำเป็น

### 5. Monitoring & Lab Follow-up
- **Uptitration & Renal/K⁺ Check**: ปรับเพิ่มยา 4 Pillars ทุก **1–2 สัปดาห์** และติดตาม **Cr + K⁺ ที่ 1 และ 4 สัปดาห์** หลังเริ่มหรือปรับ MRA / ARNI / ACEi

## Red Flags & Immediate Stabilization

- ใช้หลักการกู้ชีพ ADHF แบบเดียวกัน: ประเมิน Warm/Wet vs Cold/Wet, จัดการ Congestion ด้วย IV Loop Diuretic และรักษาตัวกระตุ้น (ACS/AFib/HTN)

<!-- source: comparison -->

## Key Differences (ESC 2026 vs AHA/ACC vs Thai Context)

| ประเด็นเปรียบเทียบ | ESC 2026 | AHA/ACC/HFSA | บริบท รพ.ไทย (HFCT) |
|---|---|---|---|
| การแบ่งกลุ่ม LVEF | ยุบ HFmrEF รวมเป็น **< 50%** vs **HFpEF ≥ 50%** | แยก 4 กลุ่ม (HFrEF ≤40, HFmrEF 41–49, HFpEF ≥50, HFimpEF) | นิยมใช้เกณฑ์ HFrEF ≤40% ในการเบิกจ่ายยา ARNI/SGLT2i |
| Finerenone ใน HFpEF (>40%) | **Class I, Level A** (Foundational Therapy) | อ้างอิง FINEARTS-HF (2024) | มีใช้ใน รพ.ศูนย์/โรงเรียนแพทย์ (พิจารณาในรายที่สิทธิรองรับ) |
| ชื่อเรียกยารักษาหลัก | **Foundational Medical Therapy** | **GDMT** (4 Pillars) | Enalapril + Bisoprolol/Carvedilol + Spironolactone มีครบทุก รพ. |
