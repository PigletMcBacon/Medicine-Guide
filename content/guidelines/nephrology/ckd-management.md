---
id: ckd-management
slug: ckd-management
title: "Chronic Kidney Disease (CKD — KDIGO 2024)"
titleTh: "โรคไตเรื้อรังและการชะลอไตเสื่อม"
specialty: nephrology
aliases: ["CKD", "KDIGO 2024", "eGFR", "Albuminuria", "Proteinuria", "ESRD", "โรคไตเรื้อรัง", "ไตเสื่อม", "ชะลอไตเสื่อม"]
setting: ["OPD", "IPD"]
urgency: routine
guidelineOrg: "KDIGO (2024 CKD Guideline)"
guidelineYear: 2024
thaiCpg: "Nephrology Society of Thailand CKD CPG"
thaiCpgYear: 2022
lastReviewed: "2026-12-13"
nextReviewDue: "2027-12-08"
status: current
calculators: ["crcl", "corrected-ca"]
drugs: ["Enalapril / Losartan (RASi)", "Dapagliflozin / Empagliflozin (SGLT2i)", "Finerenone (ns-MRA)", "Semaglutide (GLP-1 RA)", "Atorvastatin", "Sodium Bicarbonate (Sodamint)", "Erythropoietin (ESA)", "Calcium Carbonate"]
labs: ["Serum Cr (CKD-EPI 2021 eGFR)", "Spot Urine Albumin-to-Creatinine Ratio (UACR)", "Urinalysis (RBC/Casts)", "Electrolytes (K+, HCO3-)", "CBC + Iron Studies (Ferritin, TSAT)", "Calcium, Phosphate, iPTH, 25-OH Vitamin D (CKD G3b–G5)", "Renal Ultrasound (ขนาดไต/Rule out Obstruction)"]
symptoms: ["edema", "foamy urine", "fatigue", "nocturia", "pruritus", "ปัสสาวะเป็นฟอง", "ขาบวม", "อ่อนเพลียซีด", "ปัสสาวะกลางคืนบ่อย"]
summary: "แนวทางดูแล CKD แบบครบวงจรตาม KDIGO 2024: การจัดระยะ CGA (eGFR + UACR), ยา 4 เสาหลักชะลอไตเสื่อม (RASi + SGLT2i + Finerenone + Statin), เป้า BP <120 mmHg, การดูแลภาวะแทรกซ้อน (Anemia, Acidosis, CKD-MBD) และข้อบ่งชี้ส่งต่อ Nephrologist"
changelog:
  - year: 2024
    summary: "KDIGO 2024 CKD Guideline (ปรับปรุงใหญ่ครั้งแรกตั้งแต่ปี 2012): ขยายการใช้ SGLT2i (Class 1A) ใน CKD ทั้งที่มีและไม่มีเบาหวาน (เริ่มได้ถึง eGFR ≥20), แนะนำ Finerenone ใน T2DM+CKD ที่มี UACR ≥30, ย้ำใช้ modern K+ binders แทนการรีบหยุด RASi, เป้า SBP <120 mmHg (standardized BP), และใช้ 2-year/5-year KFRE risk เพื่อส่งต่อ Nephrologist"
references:
  - title: "KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease"
    org: "KDIGO / Kidney International"
    year: 2024
    url: "https://kdigo.org/guidelines/ckd-evaluation-and-management/"
sources:
  - id: kdigo-ckd-2024
    label: "KDIGO 2024 CKD"
    org: "KDIGO / Kidney International"
    year: 2024
    title: "KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease"
    url: "https://pubmed.ncbi.nlm.nih.gov/38490803/"
    region: international
  - id: kdigo-ckd-portal
    label: "KDIGO Official Portal"
    org: "KDIGO"
    year: 2024
    title: "KDIGO CKD Evaluation and Management Resource Center"
    url: "https://kdigo.org/guidelines/ckd-evaluation-and-management/"
    region: international
---

## Red Flags & Immediate Stabilization

- **ภาวะวิกฤตในผู้ป่วย CKD ที่ต้องส่ง ER / Admit ทันที**:
  - **Uremic Emergency**: Uremic encephalopathy (ซึม สับสน Asterixis ชัก), Uremic pericarditis (เจ็บหน้าอก + Friction rub), Uremic bleeding
  - **Severe Hyperkalemia (K⁺ ≥ 6.0 หรือ ECG changes)** หรือ **Refractory Pulmonary Edema** → จัดการตามแนวทาง **AKI & Severe Hyperkalemia (AEIOU)**
- **หยุดและหลีกเลี่ยง Nephrotoxins ทุกราย!** — **NSAIDs / COX-2 inhibitors**, **ยาชุด / ยาหม้อ / สมุนไพร**, Aminoglycosides, และระวัง Contrast media ใน eGFR < 30 (Pre-hydrate ด้วย NSS หากจำเป็นต้องฉีดสี!)
- **Sick-Day Rules สำหรับผู้ป่วย CKD**: เมื่อมีภาวะ **อาเจียน ท้องเสีย กินไม่ได้ หรือไข้สูงติดเชื้อรุนแรง** ให้ **พักยากลุ่ม "SADMANS" ชั่วคราว** (**S**ulfonylurea, **A**CEi, **D**iuretics, **M**etformin, **A**RBs, **N**SAIDs, **S**GLT2i) แล้วค่อยกลับมาเริ่มใหม่เมื่อหายขาดน้ำ!

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **วินิจฉัยจากอะไร**: ใช้ค่า **CKD-EPI 2021 eGFR** ร่วมกับ **Spot Morning UACR** (และ Urine microscopy / Renal Ultrasound) แล้วจัดระยะแบบ **CGA** (Cause + GFR G1–G5 + Albuminuria A1–A3)
- **ค่า Cutoff ยืนยันโรค**: **eGFR `< 60 mL/min/1.73m²`** หรือมี **Kidney damage (เช่น UACR `≥ 30 mg/g`, RBC casts, หรือไตเล็ก `< 9 cm`)** ต่อเนื่องนาน **≥ 3 เดือน**

### CKD Staging & 4-Pillar Management Flowchart (KDIGO 2024)
```mermaid
flowchart TD
    A["Abnormal eGFR < 60 or UACR >= 30 mg/g or Structural Damage"] --> B{"Persists >= 3 Months?"}
    B -->|"No"| C["Evaluate & Manage as AKI or AKD + Repeat in 3 Months"]
    B -->|"Yes - Confirmed CKD"| D["Classify CGA: Cause + GFR G1-G5 + Albuminuria A1-A3"]
    D --> E{"Red Flags / Referral Criteria? eGFR < 30 / UACR >= 300 / RBC Casts / Rapid Drop / 5-yr KFRE >= 3-5%"}
    E -->|"Yes"| F["Refer Nephrologist + Prepare RRT / Access + HBV Vaccine"]
    E -->|"No"| G["Initiate KDIGO 2024 4 Pillars Based on eGFR & UACR"]
    F --> G
    G --> H["1. RASi max tolerated if UACR >= 30 DM or >= 300 Non-DM"]
    H --> I["2. SGLT2i if eGFR >= 20 + T2DM / UACR >= 200 / HF"]
    I --> J["3. Finerenone if T2DM + eGFR >= 25 + UACR >= 30 + Normal K+"]
    J --> K["4. Statin if Age >= 50 + Target SBP < 120 + Screen G3b-G5 Complications"]
```

### 1. เกณฑ์วินิจฉัย CKD และการจัดระยะแบบ **CGA** (KDIGO 2024 — ต้องคงอยู่นาน **≥ 3 เดือน**)
| หมวด (Category) | ระดับ / เกณฑ์ตัวเลข (Cutoffs) | ความหมายทางคลินิก |
|---|---|---|
| **G1 / G2** | eGFR **≥ 90** / **60–89** mL/min/1.73m² *(ต้องมี Kidney damage ร่วม)* | ปกติ–ลดลงเล็กน้อย (ต้องมี UACR ≥ 30, Sediment หรือ US ผิดปกติ ≥ 3 เดือน) |
| **G3a / G3b** | eGFR **45–59** / **30–44** mL/min/1.73m² | เริ่มคัดกรอง Anemia, Acidosis และ CKD-MBD ตั้งแต่ **G3b** |
| **G4** | eGFR **15–29** mL/min/1.73m² | **ส่งต่อ Nephrologist + หยุด Metformin (< 30)** + เตรียม Access / HBV Vaccine |
| **G5** | eGFR **< 15** mL/min/1.73m² | Kidney Failure — วางแผน RRT (HD / PD / Transplant) หรือ Conservative Care |
| **A1 / A2 / A3** | Spot UACR **< 30** / **30–300** / **> 300** mg/g | A2–A3 เสี่ยงไตวายและโรคหัวใจสูง — **UACR ≥ 300** เป็นเกณฑ์ส่งต่อ Nephrologist |

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **Electrolytes (K⁺, HCO₃⁻) + 12-Lead ECG (เมื่อสงสัย K⁺ สูงหรือมีอาการ Uremia)** — คัดกรอง Hyperkalemia (`K⁺ ≥ 6.0`) และ Metabolic Acidosis (`HCO₃⁻ < 18 mEq/L`)

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **Serum Creatinine (CKD-EPI 2021 eGFR)** — ยืนยันซ้ำห่างกัน **≥ 3 เดือน** (`eGFR < 60`) เพื่อแยกจาก AKI/AKD
- [ ] **Spot Morning Urine Albumin-to-Creatinine Ratio (UACR)** — **สำคัญเท่ากับ eGFR!** จัดระดับ A1 (`< 30`), A2 (`30–300`), A3 (`> 300 mg/g`) เพื่อกำหนดยาชะลอไตเสื่อม
- [ ] **Urinalysis + Urine Microscopy** — หากพบ **Dysmorphic RBC / RBC casts** หรือโปรตีนรั่ว `> 3.5 g/day` → สงสัย **Glomerulonephritis (GN)** ต้องส่งต่อ Nephrologist
- [ ] **Renal Ultrasound** — ตรวจอย่างน้อย 1 ครั้งเพื่อดูขนาดไต (**ไตเล็ก `< 9 cm` + increased echogenicity ยืนยัน CKD!**) และคัดกรองนิ่ว/Hydronephrosis/PKD

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **CBC + Iron Studies (Ferritin, TSAT)** — คัดกรอง Anemia of CKD ตั้งแต่ G3b–G5 (เป้า Ferritin `> 100–200`, TSAT `> 20%`)
- [ ] **Serum Calcium, Phosphate, iPTH, 25-OH Vitamin D** — คัดกรอง **CKD-MBD** ใน Stage G3b–G5
- [ ] **FPG/HbA1c, Lipid Profile, HBsAg/Anti-HBs** — ควบคุมโรคร่วมและวางแผนฉีด **Hepatitis B vaccine** ตั้งแต่ G4

## Treatment & Practical Order Set

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
#### เสาหลักชะลอไตเสื่อมและลดอัตราตายหัวใจ (4 Pillars — KDIGO 2024)
| ยา (Drug) | Line of Therapy | ขนาดยา (Adult) | การติดตาม / ข้อควรระวัง | เหมาะกับผู้ป่วยกลุ่มไหน (Patient-Specific Selection) |
|---|---|---|---|---|
| Enalapril / Lisinopril / Losartan (RASi) | 1st-Line (Pillar 1 — ห้ามใช้ ACEi คู่ ARB!) | ปรับถึงขนาดสูงสุดที่ทนได้ | เจาะ Cr + K⁺ ใน 2–4 สัปดาห์; ยอมรับ **SCr ขึ้น ≤ 30%**; หาก K⁺ สูงใช้ K⁺ binder แทนการรีบหยุด | CKD ที่มี **UACR ≥ 30 (DM)** หรือ **UACR ≥ 300 (Non-DM)** หรือ HTN (**ห้ามใช้ในหญิงตั้งครรภ์!**) |
| Dapagliflozin / Empagliflozin (SGLT2i) | 1st-Line (Pillar 2 — Class 1A) | 10 mg PO OD | เริ่มแล้ว **กินต่อได้แม้ eGFR < 20** จนกว่าจะฟอกไต; ยอมรับ eGFR dip แรก 10–30% | **eGFR ≥ 20** ร่วมกับ T2DM, **UACR ≥ 200**, หรือ Heart Failure *(แนะนำได้ใน eGFR 20–45 แม้ UACR < 200; ห้ามใช้ใน T1DM)* |
| Finerenone (ns-MRA) | 2nd-Line Add-on (Pillar 3) | 10–20 mg PO OD | เช็ก K⁺ ที่ 4 สัปดาห์ (ไม่เริ่มหาก K⁺ > 4.8–5.0) | **T2DM + CKD** ที่มี **eGFR ≥ 25**, K⁺ ปกติ และ **UACR ≥ 30** แม้ได้ RASi + SGLT2i แล้ว |
| Semaglutide (GLP-1 RA) | 2nd-Line Add-on (FLOW Trial) | 0.25 → 1.0 mg SC สัปดาห์ละครั้ง | ลดการลุกลามไตวายและอัตราตายหัวใจ | **T2DM + CKD** ที่ยังคุมน้ำตาลไม่ได้หรือมี UACR สูง / อ้วน (ไม่ต้องปรับใน CKD) |
| Atorvastatin (± Ezetimibe) | 1st-Line (Pillar 4 — CV Protection) | Atorvastatin 20–40 mg PO OD | ไม่ต้องปรับขนาดใน CKD (ไม่เริ่มใหม่หลังเข้าฟอกไต แต่กินต่อได้ถ้ากินอยู่แล้ว) | ผู้ป่วย CKD **อายุ ≥ 50 ปีทุกราย** ที่ยังไม่ฟอกไต (หรืออายุ 18–49 ปีที่มี DM/CAD/10-yr CV risk > 10%) |

#### ยารักษาภาวะแทรกซ้อนของ CKD (Stage G3b–G5)
| รายการยา / การดูแล | Line of Therapy | ขนาดยา / เป้าหมาย (KDIGO 2024) | ข้อควรระวังสำคัญ | เหมาะกับผู้ป่วยกลุ่มไหน (Patient-Specific Selection) |
|---|---|---|---|---|
| Sodium Bicarbonate (Sodamint 300 mg) | 1st-Line (Acidosis) | 2–3 เม็ด PO TID | ระวังโซเดียมเกินในผู้ป่วยบวม/HF/HTN คุมยาก | CKD ที่มี **Serum HCO₃ < 18 mEq/L** (KDIGO 2024) |
| Oral / IV Iron + Erythropoietin (ESA) | 1st-Line (Anemia of CKD) | แก้เหล็กก่อน (เป้า Ferritin > 100–200, TSAT > 20%) → ESA เป้า **Hb 10–11.5 g/dL** | **ห้ามดัน Hb > 13 g/dL** (เสี่ยง Stroke / Thrombosis!) | CKD G3b–G5 ที่มี **Hb < 10 g/dL** หลังเติมธาตุเหล็กเพียงพอแล้ว |
| Calcium Carbonate (Phosphate Binder) | 1st-Line (Hyperphosphatemia) | 1,000–1,500 mg เคี้ยว**พร้อมอาหาร** TID | จำกัดอาหารฟอสฟอรัสสูง; เปลี่ยนเป็น **Sevelamer** หาก Ca สูงหรือมี Vascular calcification | CKD G3b–G5 ที่มี Serum Phosphate สูงและ Serum Ca ไม่สูง |

### 3. Non-Pharmacologic & Procedures
- **หลีกเลี่ยง Nephrotoxins เด็ดขาด**: หยุด NSAIDs/COX-2, ยาชุด/สมุนไพร, Aminoglycosides และให้ NSS Pre-hydration ก่อนฉีดสีหากจำเป็นใน eGFR `< 30`
- **Diet & Lifestyle (KDIGO 2024)**: จำกัดโซเดียม **`< 2 g/day`** และคุมโปรตีน **`0.8 g/kg/day`** ใน G3–G5 ที่ยังไม่ฟอกไต
- **Sick-Day Rules (SADMANS)**: สอนผู้ป่วยพักยา **S**ulfonylurea, **A**CEi, **D**iuretics, **M**etformin, **A**RBs, **N**SAIDs, **S**GLT2i ชั่วคราวเมื่ออาเจียน ท้องเสีย กินไม่ได้ หรือไข้สูง
- **RRT Access Planning (G4–G5)**: เตรียมทำ **AV Fistula / PD Catheter** หรือประเมิน Kidney Transplant ล่วงหน้าเมื่อ `eGFR < 15–30`

### 4. Supportive Care
- **Standardized Office BP Control**: ตั้งเป้า **SBP `< 120 mmHg`** หากทนความดันต่ำได้ดี (ปรับเป้าเป็น `< 130–140` ในผู้สูงอายุเปราะบางหรือมี Orthostatic hypotension)
- **Vaccination**: ฉีด **Hepatitis B vaccine** ตั้งแต่ Stage G4 (ก่อนฟอกไต), Influenza ทุกปี, และ Pneumococcal vaccine
- **Medication Safety**: หยุด **Metformin ทันทีเมื่อ `eGFR < 30 mL/min`** และปรับขนาดยาที่ขับทางไตทุกครั้ง

### 5. Monitoring & Lab Follow-up
- **หลังเริ่ม/ปรับยา RASi, SGLT2i, Finerenone**: เจาะ **SCr + K⁺ ใน 2–4 สัปดาห์** (ยอมรับ SCr ขึ้น `≤ 30%`; หาก K⁺ สูงให้พิจารณา K⁺ binder แทนการรีบหยุด RASi)
- **เฝ้าระวัง G3b–G5 Complications**: ติดตาม CBC, Ferritin/TSAT, Ca, PO₄, iPTH, 25-OH Vit D และ HCO₃⁻ เป็นระยะ
- **Nephrology Referral Triggers**: ส่งต่ออายุรแพทย์โรคไตเมื่อ `eGFR < 30`, `UACR ≥ 300`, eGFR ลดลงเร็ว (`> 5 mL/min/ปี` หรือ `> 20–30%`), หรือ **5-yr KFRE ≥ 3–5%**

## Disposition & Follow-up

- **เกณฑ์ส่งต่ออายุรแพทย์โรคไต (Nephrology Referral — KDIGO 2024)**:
  1. **eGFR < 30 mL/min/1.73m²** (Stage G4–G5 — เพื่อเตรียมตัวทำ **AV Fistula / PD Catheter / Kidney Transplant** ล่วงหน้า!)
  2. **UACR ≥ 300 mg/g** ต่อเนื่อง หรือสงสัย Glomerulonephritis (RBC casts / Active sediment)
  3. **eGFR ลดลงเร็ว (> 5 mL/min/ปี หรือ > 20–30%)**
  4. ความดันดื้อยา ≥ 4 ชนิด, Recurrent kidney stones, หรือ Hyperkalemia ที่คุมยาก

## What's New & Changelog

- **KDIGO 2024 CKD Guideline**:
  - เปลี่ยนโฉมการดูแล CKD จากการตั้งรับเป็นการป้องกันเชิงรุกด้วย **4 Pillars** (RASi + SGLT2i + Finerenone + Statin)
  - ย้ำว่า **SGLT2i** เริ่มได้ถึง **eGFR ≥ 20** ทั้งในผู้ที่เป็นและไม่เป็นเบาหวาน และกินต่อได้แม้ eGFR ต่ำกว่า 20!
  - เพิ่มความสำคัญของ **KFRE (Kidney Failure Risk Equation)**: หากความเสี่ยงไตวายใน 5 ปี ≥ 3–5% ให้ส่งพบ Nephrologist

## Thai CPG & Local Context

- **สาเหตุ CKD อันดับ 1–2 ในไทย**: เบาหวาน (DKD) และความดันโลหิตสูง — แต่สาเหตุที่ป้องกันได้และพบบ่อยมากในต่างจังหวัดไทยคือ **นิ่วในไตเรื้อรัง** และ **การซื้อยาแก้ปวด NSAIDs/ยาชุดกินเอง**!
- **วัคซีนสำหรับผู้ป่วย CKD**: แนะนำฉีด **Hepatitis B vaccine** (ตั้งแต่ Stage G4 ก่อนฟอกไต!), Influenza ทุกปี และ Pneumococcal vaccine!

## Clinical Pearls & Pitfalls

- **Pearl**: เจาะ Cr หลังเริ่ม Enalapril หรือ Dapagliflozin 2 สัปดาห์แล้ว **Cr ขึ้นจาก 1.5 → 1.8 (ขึ้น 20%)** → **อย่าเพิ่งตกใจสั่งหยุดยา!** นี่คือ **Hemodynamic eGFR dip** ที่แสดงว่าแรงดันใน Glomerulus ลดลงจริงและช่วยปกป้องไตในระยะยาว (หยุดเฉพาะเมื่อ Cr ขึ้น > 30% หรือมี AKI/ขาดน้ำ!)
- **Pitfall**: สั่ง **Metformin** ต่อในผู้ป่วยที่ eGFR ตกลงมาเหลือ **24 mL/min** → เสี่ยง **Metformin-Associated Lactic Acidosis (MALA)** อัตราตายสูงมาก! (กฎเหล็ก: **eGFR < 30 = ห้ามใช้ Metformin!**)
