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
lastReviewed: "2026-12-08"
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
  - **มีเส้น IV**: ฉีด **`50% Glucose 50 mL IV push`** ทันที → เจาะ DTX ซ้ำใน **15 นาที** (หากยัง < 70 ฉีดซ้ำ + ต่อ **D5W/D10W IV drip** โดยเฉพาะหากเกิดจาก **Sulfonylurea [Glipizide/Glibenclamide]** ซึ่งน้ำตาลจะตกซ้ำได้นาน 24–48 ชม. — ต้อง Admit สังเกตอาการ!)
  - **ผู้ป่วยยังรู้สึกตัวดี กินได้ (Level 1–2: `< 70` / `< 54 mg/dL`)**: ใช้ **"Rule of 15"** → กินคาร์โบไฮเดรตดูดซึมเร็ว **15 กรัม** (น้ำหวานเฮลซ์บลูบอย 2 ช้อนโต๊ะ / น้ำผลไม้ 120–150 mL / ลูกอม 3 เม็ด) → เจาะ DTX ซ้ำใน **15 นาที** → เมื่อขึ้น > 70 ให้กินมื้ออาหาร/ขนมปังต่อ!
- **ห้ามใช้ Sliding Scale Insulin เดี่ยวๆ (SSI Monotherapy) บนวอร์ด!** (ADA 2026 คัดค้านชัดเจน เพราะทำให้เกิด "Rollercoaster" น้ำตาลเหวี่ยงสูง-ต่ำสลับกันและเพิ่มติดเชื้อใน รพ.!)

## Diagnostic Criteria & Differential Diagnosis

### 1. เกณฑ์วินิจฉัยเบาหวาน (ADA 2026 — ยืนยัน 2 ครั้ง เว้นมีอาการชัด+Random ≥200)
- **HbA1c ≥ 6.5%** *(ระวังแปลผลผิดพลาดใน **Thalassemia / Hemoglobinopathy / ซีด / ESRD** ซึ่งเป็นเรื่องพบบ่อยมากในไทย → ใช้ FPG/OGTT แทน!)*
- **Fasting Plasma Glucose (FPG) ≥ 126 mg/dL** (งดอาหาร ≥ 8 ชม.)
- **2-hr 75g OGTT ≥ 200 mg/dL**
- **Random Plasma Glucose ≥ 200 mg/dL** ร่วมกับอาการคลาสสิก (หิวน้ำ ปัสสาวะบ่อย น้ำหนักลด) หรือ Hyperglycemic crisis

### 2. เป้าหมาย HbA1c รายบุคคล (OPD)
- **ผู้ใหญ่ทั่วไป**: **< 7.0%** (หรือ < 6.5% หากคุมได้ปลอดภัยไม่เกิดน้ำตาลตก)
- **ผู้สูงอายุมีโรคร่วมมาก / เสี่ยงน้ำตาลตก / อายุขัยจำกัด**: **< 7.5% – 8.0%** (เน้น **De-intensification** ลดยาที่ทำให้น้ำตาลตก เช่น Sulfonylurea / Insulin — ADA 2026!)

## Lab & Imaging Workup

- [ ] **HbA1c (ทุก 3 เดือนถ้าคุมไม่ได้; ทุก 6 เดือนถ้าคุมได้ตามเป้า)** — ระวัง false low ในผู้ป่วย Thalassemia/Hemolysis ในไทย!
- [ ] **BUN / Cr (eGFR) + Spot Urine Albumin-to-Creatinine Ratio (UACR)** — ตรวจอย่างน้อยปีละ 1 ครั้ง (UACR ≥ 30 mg/g เป็นข้อบ่งชี้เริ่ม **ACEi/ARB + SGLT2i**!)
- [ ] **Lipid Profile** — ผู้ป่วยเบาหวานอายุ **40–75 ปี ทุกราย** ควรได้ **Moderate-to-High Intensity Statin**!
- [ ] **LFT + Vitamin B12 (หากกิน Metformin ระยะยาว)** — คัดกรอง MASLD (ไขมันพอกตับ) และภาวะขาด B12 จาก Metformin
- [ ] **DTX Pre-meal & Bedtime (ในผู้ป่วย Admit)** — ในผู้ป่วยที่ได้ **Steroid (Prednisolone/Dexamethasone)** ให้ตรวจ **Postprandial (หลังอาหารกลางวัน/เย็น 2 ชม.)** เป็นพิเศษ (ADA 2026!)
- [ ] **Retinal Exam & Monofilament Foot Exam** — ตรวจคัดกรองตาและเท้าอย่างน้อยปีละ 1 ครั้ง

## Treatment & Practical Order Set

### 1. OPD First-Line & Organ-Protective Therapy (ADA 2026 — เลือกตามโรคร่วมเป็นหลัก!)
| โรคร่วม / เป้าหมายหลัก | ยาแนะนำอันดับ 1 (ให้ได้โดยไม่ขึ้นกับ HbA1c ตั้งต้น!) | หมายเหตุบริบท รพ.ไทย |
|---|---|---|
| **ASCVD (โรคหัวใจ/หลอดเลือดสมอง)** | **GLP-1 RA** (Semaglutide, Liraglutide) และ/หรือ **SGLT2i** (Empagliflozin, Dapagliflozin) | ปกป้องหัวใจและลดอัตราตาย |
| **Heart Failure (ทั้ง HFrEF & HFpEF)** | **SGLT2i** (Empagliflozin / Dapagliflozin 10 mg OD) | **ห้ามใช้ Pioglitazone (TZD) และ Saxagliptin ใน HF!** |
| **CKD (eGFR 20–60 หรือ UACR ≥ 30)** | **SGLT2i** (เริ่มได้ถึง eGFR ≥ 20!) + **ACEi/ARB** ± **Finerenone** ± **GLP-1 RA** (Semaglutide — FLOW trial) | **Metformin**: ลดขนาดเหลือ max 1,000 mg/day เมื่อ eGFR 30–44; **ห้ามใช้เมื่อ eGFR < 30!** |
| **ลดน้ำหนัก / โรคอ้วน / MASLD** | **Tirzepatide** (GIP/GLP-1) หรือ **Semaglutide** *(ประสิทธิภาพลดน้ำหนักสูงสุด)* | — |
| **ทั่วไป / ข้อจำกัดด้านสิทธิการรักษาในไทย** | **Metformin 500–2,000 mg/day** → เสริม Sulfonylurea (Glipizide/Gliclazide — เลี่ยง Glibenclamide ในผู้สูงอายุ/ไตเสื่อม!) หรือ Pioglitazone หรือ NPH/Basal Insulin | สอนสังเกตอาการ Hypoglycemia และหลีกเลี่ยง **Glibenclamide** ในผู้ป่วยอายุ > 65 ปีหรือ eGFR < 60! |

### 2. Inpatient Glycemic Management Order Set (สูตรสั่ง Insulin บนวอร์ดที่ถูกต้อง!)
> **เป้าหมายน้ำตาลบนหอผู้ป่วย (Non-ICU & ICU)**: **140 – 180 mg/dL** (เริ่ม Insulin เมื่อน้ำตาล **≥ 180 mg/dL** ติดต่อกัน; หยุดยากินเดิม เช่น Metformin, SGLT2i, SU ชั่วคราวตอนป่วยหนัก/NPO!)

1. **คำนวณ Total Daily Dose (TDD)**:
   - ผู้ป่วยทั่วไป: **`0.4 – 0.5 units/kg/day`**
   - ผู้สูงอายุ (>70 ปี), ไตวาย (eGFR < 45), ตับแข็ง หรือไวต่ออินซูลิน: ลดเหลือ **`0.2 – 0.3 units/kg/day`**
   - ผู้ป่วยอ้วนมาก หรือได้ **Steroid ขนาดสูง**: เพิ่มเป็น **`0.5 – 0.6+ units/kg/day`**
2. **แบ่งฉีดแบบ Basal–Bolus + Correction**:
   - **ผู้ป่วยกินอาหารได้**: **50% Basal** (เช่น Glargine OD หรือ NPH 2/3 เช้า + 1/3 ก่อนนอน) + **50% Bolus** (แบ่งเท่าๆ กัน 3 มื้อก่อนอาหาร เช่น RI หรือ Aspart/Lispro) + **Correction scale** เล็กน้อยก่อนมื้ออาหาร
   - **ผู้ป่วย NPO / กินไม่แน่นอน**: ใช้ **Basal + Correction** (เช่น Glargine 0.2–0.25 u/kg OD + RI correction q6h เมื่อ DTX > 180) — **ห้ามให้ Meal-time bolus ตอน NPO!**
   - **Steroid-Induced Hyperglycemia (Prednisolone เช้า)**: น้ำตาลจะพุ่งสูงช่วงบ่าย-เย็น → **NPH ฉีดตอนเช้าพร้อม Prednisolone** (`0.1–0.4 u/kg` ตามขนาด Steroid) ออกฤทธิ์พีคตรงเวลาพอดี!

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
