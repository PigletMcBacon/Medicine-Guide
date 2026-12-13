---
id: type2-diabetes
slug: type2-diabetes
title: "Type 2 Diabetes Mellitus & Inpatient Glycemic Control (ADA 2026)"
titleTh: "โรคเบาหวานชนิดที่ 2 และการคุมระดับน้ำตาลในโรงพยาบาล"
specialty: endocrinology
aliases: ["T2DM", "DM", "Diabetes", "ADA 2026", "Hypoglycemia", "Insulin", "SGLT2i", "GLP-1", "เบาหวาน", "น้ำตาลต่ำ"]
setting: ["OPD", "IPD", "ER"]
urgency: routine
guidelineOrg: "ADA (Standards of Care in Diabetes — 2026)"
guidelineYear: 2026
thaiCpg: "แนวทางเวชปฏิบัติสำหรับโรคเบาหวาน ประเทศไทย (สมาคมโรคเบาหวานแห่งประเทศไทย)"
thaiCpgYear: 2023
lastReviewed: "2026-12-13"
nextReviewDue: "2027-12-08"
status: current
calculators: ["crcl"]
drugs: ["Metformin", "Dapagliflozin", "Empagliflozin", "Semaglutide", "Tirzepatide", "Glargine (Lantus)", "NPH", "Regular Insulin (RI)", "Aspart / Lispro", "Glipizide", "Pioglitazone", "50% Glucose"]
labs: ["HbA1c", "FPG / 2h-OGTT", "DTX (Pre-meal & Bedtime)", "BUN/Cr + eGFR", "Urine Albumin-to-Creatinine Ratio (UACR)", "Lipid Profile", "LFT", "Annual Retinal Exam & Foot Exam"]
symptoms: ["polyuria", "polydipsia", "weight loss", "sweating", "tremor", "blurred vision", "ปัสสาวะบ่อย", "กระหายน้ำ", "ใจสั่นเหงื่อแตก", "น้ำตาลต่ำ"]
summary: "แนวทางดูแลเบาหวานตาม ADA 2026: เกณฑ์วินิจฉัย, ยาปกป้องอวัยวะ (SGLT2i/GLP-1 RA ใน ASCVD/HF/CKD), สูตรสั่ง Inpatient Basal-Bolus Insulin (เลิก Sliding Scale เดี่ยว!), การติดตามน้ำตาลจาก Steroid และกฎ 15-15 แก้ Hypoglycemia"
changelog:
  - year: 2026
    summary: "ADA 2026 Standards of Care: เพิ่มคำแนะนำตรวจ Postprandial/Random glucose ในผู้ป่วยที่ได้ Glucocorticoid ซ้ำหรือระยะยาว, ขยายแนวทาง Onco-endocrinology (hyperglycemia จากยามะเร็ง), เน้น Presymptomatic T1DM autoantibody screening และกรอบปรับลดยา (De-intensification) ในผู้สูงอายุ"
references:
  - title: "Standards of Care in Diabetes — 2026"
    org: "American Diabetes Association (ADA)"
    year: 2026
    url: "https://diabetesjournals.org/care/issue/49/Supplement_1"
  - title: "แนวทางเวชปฏิบัติสำหรับโรคเบาหวาน พ.ศ. 2566"
    org: "สมาคมโรคเบาหวานแห่งประเทศไทย"
    year: 2023
    url: "https://www.dmthai.org/"
sources:
  - id: ada-2026
    label: "ADA 2026"
    org: "American Diabetes Association"
    year: 2026
    title: "Standards of Care in Diabetes — 2026"
    url: "https://diabetesjournals.org/care/issue/49/Supplement_1"
    region: international
  - id: dmthai-2023
    label: "Thai DM CPG 2023"
    org: "สมาคมโรคเบาหวานแห่งประเทศไทย"
    year: 2023
    title: "แนวทางเวชปฏิบัติสำหรับโรคเบาหวาน พ.ศ. 2566"
    url: "https://www.dmthai.org/"
    region: thai
---

## Red Flags & Immediate Stabilization

- **Severe Hypoglycemia (`DTX < 70 mg/dL` และซึม/ชัก/กินเองไม่ได้ — Level 3)**:
  - **มีเส้น IV**: ฉีด **`50% Glucose 50 mL IV push`** ทันที → เจาะ DTX ซ้ำใน **15 นาที** (หากยัง `< 70` ฉีดซ้ำ + ต่อ **D5W/D10W IV drip** โดยเฉพาะหากเกิดจาก **Sulfonylurea [Glipizide/Glibenclamide]** ซึ่งน้ำตาลจะตกซ้ำได้นาน 24–48 ชม. — ต้อง Admit สังเกตอาการ!)
  - **ผู้ป่วยยังรู้สึกตัวดี กินได้ (Level 1–2: `< 70` / `< 54 mg/dL`)**: ใช้ **"Rule of 15"** → กินคาร์โบไฮเดรตดูดซึมเร็ว **15 กรัม** (น้ำหวานเฮลซ์บลูบอย 2 ช้อนโต๊ะ / น้ำผลไม้ 120–150 mL / ลูกอม 3 เม็ด) → เจาะ DTX ซ้ำใน **15 นาที** → เมื่อขึ้น `> 70` ให้กินมื้ออาหาร/ขนมปังต่อ!
- **ห้ามใช้ Sliding Scale Insulin เดี่ยวๆ (SSI Monotherapy) บนวอร์ด!** (ADA 2026 คัดค้านชัดเจน เพราะทำให้เกิด "Rollercoaster" น้ำตาลเหวี่ยงสูง-ต่ำสลับกันและเพิ่มติดเชื้อใน รพ.!)

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **วินิจฉัยจากอะไร**: ใช้ **HbA1c**, **FPG**, หรือ **2-hr 75g OGTT** ยืนยันซ้ำ 2 ครั้ง (เว้นมีอาการคลาสสิก + Random ≥ 200) — ในคนไทยที่มี **Thalassemia / Hemolysis / ESRD** ให้ใช้ **FPG / OGTT แทน HbA1c**
- **ค่า Cutoff ยืนยันโรค**: **DM**: `HbA1c ≥ 6.5%`, `FPG ≥ 126 mg/dL`, `2h-OGTT ≥ 200 mg/dL`, หรือ `Random ≥ 200 + อาการ` • **Hypoglycemia**: Level 1 `< 70`, Level 2 `< 54 mg/dL`, Level 3 = ซึม/ชัก

### 1. เกณฑ์วินิจฉัยเบาหวานและภาวะก่อนเบาหวาน (ADA 2026 — ยืนยัน 2 ครั้ง เว้นมีอาการชัด+Random ≥200)
| การตรวจ (Test) | ปกติ (Normal) | Prediabetes | Diabetes Mellitus (DM) | หมายเหตุบริบทไทย |
|---|---|---|---|---|
| **HbA1c** | < 5.7% | 5.7% – 6.4% | **≥ 6.5%** | **ระวัง False low ใน Thalassemia / Hb E / ซีด / ESRD** → ใช้ FPG/OGTT แทน! |
| **Fasting Plasma Glucose (FPG)** | < 100 mg/dL | 100 – 125 mg/dL | **≥ 126 mg/dL** | ต้องงดอาหารอย่างน้อย ≥ 8 ชั่วโมง |
| **2-hr 75g OGTT** | < 140 mg/dL | 140 – 199 mg/dL | **≥ 200 mg/dL** | ไวที่สุดในการจับ Impaired Glucose Tolerance |
| **Random Plasma Glucose** | — | — | **≥ 200 mg/dL + อาการคลาสสิก** | วินิจฉัยได้ทันทีโดยไม่ต้องตรวจซ้ำ (หิวน้ำ ปัสสาวะบ่อย น้ำหนักลด/Crisis) |

### 2. การแบ่งระดับ Hypoglycemia และเป้าหมาย HbA1c (ADA 2026)
| ภาวะ / กลุ่มผู้ป่วย | เกณฑ์ตัวเลข (Cutoff / Target) | แนวทางปฏิบัติ |
|---|---|---|
| **Hypoglycemia Level 1** | Blood Glucose **`< 70 mg/dL`** และ `≥ 54 mg/dL` | กินคาร์โบไฮเดรต 15 g (Rule of 15) + ทบทวนลดขนาดยา |
| **Hypoglycemia Level 2** | Blood Glucose **`< 54 mg/dL`** (Clinically significant) | รีบแก้ทันที + ปรับลดขนาดยา Insulin/SU |
| **Hypoglycemia Level 3** | **ซึม / ชัก / ต้องมีคนช่วย** (ไม่ขึ้นกับตัวเลข) | `50% Glucose 50 mL IV` (หรือ Glucagon IM) ทันที! |
| **เป้า HbA1c ผู้ใหญ่ทั่วไป** | **`< 7.0%`** (หรือ `< 6.5%` หากไม่เกิดน้ำตาลตก) | เลือกยาปกป้องอวัยวะตามโรคร่วมเป็นหลัก |
| **เป้า HbA1c ผู้สูงอายุ/โรคร่วมมาก** | **`< 7.5% – 8.0%`** | เน้น **De-intensification** ลด SU / Insulin เพื่อกันหกล้มและสมองเสื่อม |

### แผนภูมิวินิจฉัยและเลือกยาหลัก T2DM (ADA 2026)
```mermaid
flowchart TD
    A["สงสัย T2DM: ส่ง FPG + HbA1c หรือ 2h-OGTT"] --> B{"มี Thalassemia / Hemolysis / ESRD?"}
    B -->|"ใช่ / Yes"| C["ใช้ FPG >= 126 หรือ 2h-OGTT >= 200 แทน HbA1c"]
    B -->|"ไม่ใช่ / No"| D["ยืนยัน 2 ค่า: HbA1c >= 6.5% หรือ FPG >= 126 หรือ OGTT >= 200"]
    C --> E["ยืนยัน T2DM: ประเมินโรคร่วม ASCVD / HF / CKD"]
    D --> E
    E --> F{"มี Heart Failure หรือ CKD eGFR >= 20 / UACR >= 30?"}
    F -->|"ใช่ / Yes"| G["1st-Line: SGLT2i เป็นแกนหลัก + ACEi/ARB +/- GLP-1 RA ใน CKD"]
    F -->|"ไม่ใช่ / No"| H{"มี ASCVD หรือเสี่ยงสูงมาก?"}
    H -->|"ใช่ / Yes"| I["1st-Line: GLP-1 RA และ/หรือ SGLT2i"]
    H -->|"ไม่ใช่ / No"| J["1st-Line: Metformin + ปรับตามเป้าลดน้ำหนัก / สิทธิการรักษา / เลี่ยง Hypoglycemia"]
```

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **Bedside DTX (STAT เมื่อสงสัย Hypoglycemia หรือ Hyperglycemia เฉียบพลัน)** — จับ Hypoglycemia (`< 70` / `< 54 mg/dL`) หรือ Hyperglycemic crisis (`≥ 200–250 mg/dL` ส่งตรวจคีโตนต่อ!)
- [ ] **DTX Pre-meal & Bedtime (ในผู้ป่วย Admit)** — ในผู้ป่วยที่ได้ **Steroid (Prednisolone/Dexamethasone)** ให้ตรวจ **Postprandial (หลังอาหารกลางวัน/เย็น 2 ชม.)** เป็นพิเศษ (ADA 2026!)

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **HbA1c (≥ 6.5%) + Fasting Plasma Glucose (≥ 126 mg/dL)** — ยืนยันวินิจฉัยและติดตามทุก 3 เดือน (หากคุมไม่ได้) หรือ 6 เดือน (หากตามเป้า); ระวัง false low ใน Thalassemia!
- [ ] **BUN / Cr (eGFR) + Spot Urine Albumin-to-Creatinine Ratio (UACR)** — ตรวจอย่างน้อยปีละ 1 ครั้ง (`UACR ≥ 30 mg/g` เป็นข้อบ่งชี้เริ่ม **ACEi/ARB + SGLT2i**; เช็ก `eGFR < 30` ห้ามใช้ Metformin!)

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **Lipid Profile** — ผู้ป่วยเบาหวานอายุ **40–75 ปี ทุกราย** ควรได้ **Moderate-to-High Intensity Statin**
- [ ] **LFT + Serum Vitamin B12 (หากกิน Metformin ระยะยาว)** — คัดกรอง MASLD (ไขมันพอกตับ) และภาวะขาด B12
- [ ] **Annual Retinal Exam & Monofilament Foot Exam** — ตรวจคัดกรองตาและเท้าอย่างน้อยปีละ 1 ครั้ง

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **Severe Hypoglycemia (Level 3 — ซึม/ชัก/กินไม่ได้)**: ฉีด **`50% Glucose 50 mL IV push`** ทันที → เจาะ DTX ซ้ำใน **15 นาที** (หากเกิดจาก **Sulfonylurea** ให้ต่อ **D5W/D10W drip + Admit 24–48 ชม.**!)
- **Mild–Moderate Hypoglycemia (Level 1–2 — กินได้)**: ใช้ **Rule of 15** (กินคาร์โบไฮเดรตดูดซึมเร็ว 15 g → ซ้ำใน 15 นาที → กินมื้ออาหารเมื่อ `> 70`)
- **Inpatient Admission Rules**: หยุด Metformin, SGLT2i, และ Sulfonylurea ชั่วคราวเมื่อป่วยหนัก/NPO/ผ่าตัด และ **ห้ามสั่ง Sliding Scale Insulin เดี่ยว (SSI Monotherapy)!**

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
#### ยาควบคุมน้ำตาลและปกป้องอวัยวะ OPD (ADA 2026 — เลือกตาม ASCVD/HF/CKD ก่อน HbA1c!)
| ยา / กลุ่มยา | ระดับคำแนะนำ (Line of Therapy) | ขนาดยาตัวอย่าง (Adult) | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อห้าม / ข้อควรระวังสำคัญ |
|---|---|---|---|---|
| **SGLT2i (Empagliflozin / Dapagliflozin)** | **1st-Line (HF & CKD & ASCVD)** | **10 mg PO OD** | **Heart Failure (ทั้ง HFrEF & HFpEF)**, **CKD (เริ่มได้ถึง eGFR ≥ 20, UACR ≥ 30)**, ASCVD | หยุด **3–4 วันก่อนผ่าตัด** และหยุดทันทีเมื่อป่วยหนัก/NPO กัน **Euglycemic DKA!** |
| **GLP-1 RA (Semaglutide / Liraglutide)** | **1st-Line (ASCVD / CKD / อ้วน)** | Semaglutide **0.25 → 1 mg SC qwk** (หรือ Oral) | **ASCVD**, **CKD (FLOW trial)**, ภาวะอ้วน / MASLD | ห้ามใช้ในประวัติ Medullary Thyroid Cancer / MEN2; ระวังคลื่นไส้ช่วงแรก |
| **Tirzepatide (Dual GIP/GLP-1)** | **1st-Line (ลดน้ำหนักสูงสุด)** | **2.5 → 15 mg SC qwk** | ผู้ป่วยเบาหวานที่มีโรคอ้วนมาก / MASLD / ต้องการลด HbA1c สูงสุด | ข้อห้ามคล้าย GLP-1 RA |
| **Metformin** | **1st-Line (ทั่วไป / บัตรทองไทย)** | **500–2,000 mg/day** PO หลังอาหาร | ผู้ป่วย T2DM ทั่วไปที่ไม่มีข้อห้าม (ราคาถูก ไม่ทำให้น้ำตาลตก) | **eGFR 30–44 ลดเหลือ max 1,000 mg/day; ห้ามใช้เมื่อ eGFR < 30!** เช็ก B12 ระยะยาว |
| **Sulfonylurea (Glipizide / Gliclazide)** | **2nd-Line / Alternative (สิทธิไทย)** | Glipizide **2.5–10 mg OD–BID**; Gliclazide MR 30–120 mg OD | ข้อจำกัดด้านสิทธิ/งบประมาณในผู้ใหญ่ไตดีและไม่เสี่ยงน้ำตาลตก | **ห้าม/เลี่ยง Glibenclamide ในอายุ > 65 ปี หรือ eGFR < 60** (เสี่ยง Hypoglycemia นาน 24–48 ชม.!) |
| **Pioglitazone (TZD)** | **2nd-Line / Alternative** | **15–30 mg PO OD** | ผู้ป่วย Insulin resistance / MASLD ที่ **ไม่มี Heart Failure** | **ห้ามใช้ใน Heart Failure!** ระวังบวม น้ำหนักขึ้น และกระดูกพรุน |
| **Finerenone (ns-MRA — Adjunct CKD)** | **2nd-Line (เสริมปกป้องไต)** | **10–20 mg PO OD** (เมื่อ K⁺ ≤ 4.8) | T2DM + **CKD ที่มี UACR ≥ 30** แม้ได้ ACEi/ARB + SGLT2i แล้ว | ติดตาม Serum K⁺ ใกล้ชิด (ห้ามเริ่มหาก K⁺ > 5.0) |

#### สูตรสั่ง Inpatient Glycemic Control (เป้า 140–180 mg/dL)
| รูปแบบผู้ป่วย Admit | ระดับคำแนะนำ (Line of Therapy) | สูตรคำนวณและวิธีสั่ง (Adult) | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวังสำคัญ |
|---|---|---|---|---|
| **Basal–Bolus + Correction** | **1st-Line (กินอาหารได้)** | **TDD 0.4–0.5 u/kg/day** แบ่ง **50% Basal** (Glargine OD หรือ NPH 2/3 เช้า + 1/3 เย็น) + **50% Bolus** (3 มื้อก่อนอาหาร) | ผู้ป่วยเบาหวานบนวอร์ดทั่วไปที่กินอาหารได้ปกติและ DTX ≥ 180 | ลด TDD เหลือ **0.2–0.3 u/kg/day** ใน **อายุ > 70 ปี, eGFR < 45, ตับแข็ง** |
| **Basal + Correction (Basal-Plus)** | **1st-Line (NPO / กินน้อย)** | **Glargine 0.2–0.25 u/kg OD** + **RI correction q6h** เมื่อ DTX > 180 | ผู้ป่วย **NPO / เตรียมผ่าตัด / กินอาหารไม่แน่นอน** | **ห้ามสั่ง Meal-time bolus ตอน NPO!** |
| **Morning NPH Insulin** | **1st-Line (Steroid-Induced)** | **NPH 0.1–0.4 u/kg SC เช้าพร้อม Prednisolone** | ผู้ป่วยที่ได้ **Prednisolone ตอนเช้า** (น้ำตาลพุ่งช่วงบ่าย–เย็น) | ออกฤทธิ์พีคตรงเวลาพอดี; ตรวจ DTX หลังอาหารกลางวัน/เย็น 2 ชม.! |
| **IV Regular Insulin Infusion** | **1st-Line (ICU / วิกฤต)** | Titrate ตาม ICU Protocol (เป้า **140–180 mg/dL**) | ผู้ป่วย ICU, ช็อก, ผ่าตัดหัวใจ หรือน้ำตาลคุมไม่ได้ด้วย SC | เช็ก DTX q1–2h เพื่อป้องกัน Hypoglycemia |

### 3. Non-Pharmacologic & Procedures
- **Lifestyle & Nutrition**: คุมอาหารและออกกำลังกายสม่ำเสมอ พร้อมสอน **Sick-Day Rules** (หยุด SGLT2i/Metformin เมื่ออาเจียน/ท้องเสีย/กินไม่ได้) และสอนวิธีฉีดยา + เจาะ DTX ก่อนจำหน่าย
- **De-intensification (ผู้สูงอายุ/เปราะบาง)**: ปรับลดขนาดหรือหยุด SU/Insulin เพื่อป้องกันหกล้มและสมองเสื่อมจาก Hypoglycemia (เป้า `HbA1c < 7.5–8.0%`)

### 4. Supportive Care
- **CV Risk Reduction**: ผู้ป่วยเบาหวานอายุ **40–75 ปี ทุกราย** ควรได้ **Moderate-to-High Intensity Statin** ร่วมกับคุมความดันและ **ACEi/ARB** หากมี `UACR ≥ 30 mg/g`
- **Octreotide Rescue**: ใน Refractory Sulfonylurea Hypoglycemia ที่น้ำตาลตกซ้ำดื้อต่อ D10W drip ให้พิจารณา **Octreotide 50 mcg SC q6–8h**

### 5. Monitoring & Lab Follow-up
- **OPD Monitoring**: ตรวจ **HbA1c ทุก 3–6 เดือน** (เป้าทั่วไป `< 7.0%`; ผู้สูงอายุ `< 7.5–8.0%`), **eGFR + UACR ปีละ 1 ครั้ง**, **Vitamin B12** (หากกิน Metformin นาน), และ **ตรวจตา/เท้าปีละ 1 ครั้ง**
- **Inpatient & Steroid Monitoring**: เจาะ DTX Pre-meal & Bedtime (ในผู้ป่วยได้ Steroid ให้เน้นตรวจ **Postprandial 2 ชม. หลังกลางวัน/เย็น** — ADA 2026!); ผู้ป่วย ICU เจาะ DTX q1–2h

## Disposition & Follow-up

- **Before Discharge**:
  - หาก `HbA1c < 7.5–8%`: กลับไปใช้ยากินเดิมที่บ้าน (ปรับแก้ตัวที่ทำให้น้ำตาลตก)
  - หาก `HbA1c 8–10%`: พิจารณากลับไปใช้ยากินเดิม + เสริม Basal insulin หรือปรับเพิ่มยากิน
  - หาก `HbA1c > 10%`: จำหน่ายด้วย Basal-Bolus หรือ Basal + Oral agents และสอนวิธีฉีดยา + เจาะ DTX + นัดติดตามใน **1–4 สัปดาห์**!

## What's New & Changelog

- **ADA 2026 Standards of Care**:
  - เน้น **Glucocorticoid-Induced Hyperglycemia**: ต้องตรวจ **Postprandial glucose** (ไม่ใช้แค่ Fasting glucose ซึ่งมักดูเหมือนปกติตอนเช้า!)
  - เน้น **Onco-Endocrinology**: ติดตามน้ำตาลในผู้ป่วยที่ได้ยาพุ่งเป้า/ภูมิคุ้มกันบำบัด (PI3Kα inhibitors, Immune checkpoint inhibitors ซึ่งกระตุ้น Fulminant T1DM/DKA ได้!)
  - ย้ำ **De-intensification** ในผู้สูงอายุ เพื่อลดอุบัติเหตุหกล้มและสมองเสื่อมจาก Hypoglycemia

## Thai CPG & Local Context

- **Pitfall ใหญ่สุดใน รพ.ไทย — Glibenclamide Hypoglycemia**: ยา Glibenclamide มี active metabolite ขับทางไตและออกฤทธิ์ยาวมาก หากผู้สูงอายุไทยที่มีไตเสื่อมมา ER ด้วย Hypoglycemia จาก Glibenclamide → **ห้ามฉีด D50 แล้วส่งกลับบ้าน!** ต้อง **Admit + D10W drip อย่างน้อย 24–48 ชม.** (และให้ Octreotide 50 mcg SC q6–8h หากน้ำตาลตกซ้ำดื้อต่อ D10W!)
- **Thalassemia กับ HbA1c**: ในไทยผู้ป่วยที่มี **Hb E / Hb H / Beta-thalassemia major** ค่า HbA1c อาจคลาดเคลื่อนหรือไม่น่าเชื่อถือ → ใช้ **FPG / SMBG / Fructosamine** ติดตามแทน!

## Clinical Pearls & Pitfalls

- **Pearl**: หยุด **SGLT2i** อย่างน้อย **3–4 วันก่อนผ่าตัดใหญ่** และ **หยุดทันทีที่ Admit ป่วยหนัก/NPO/Sepsis** เพื่อป้องกัน **Euglycemic DKA**!
- **Pitfall**: สั่งแต่ "DTX q6h, if >200 give RI 4 u SC" (Sliding Scale เดี่ยว) → น้ำตาลคนไข้จะพุ่ง 350 ก่อนค่อยมาไล่ฉีดตามหลังตลอดทั้งสัปดาห์ เปลี่ยนเป็น **Basal-Bolus** ตั้งแต่วันแรกจะคุมน้ำตาลได้เรียบและปลอดภัยกว่ามาก!
