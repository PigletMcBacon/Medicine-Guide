---
id: hypernatremia
slug: hypernatremia
title: "Hypernatremia & Free Water Deficit Management"
titleTh: "ภาวะโซเดียมในเลือดสูงและการคำนวณสารน้ำชดเชย"
specialty: nephrology
aliases: ["Hypernatremia", "High Na", "Free Water Deficit", "Diabetes Insipidus", "AVP Deficiency", "AVP Resistance", "โซเดียมสูง", "Na สูง", "ขาดน้ำรุนแรง"]
setting: ["ER", "IPD", "ICU"]
urgency: urgent
guidelineOrg: "NEJM Clinical Practice Review & Endocrine Society (AVP-D / DI)"
guidelineYear: 2024
thaiCpg: "Nephrology Society of Thailand Electrolyte Handbook"
thaiCpgYear: 2022
lastReviewed: "2026-12-13"
nextReviewDue: "2027-12-10"
status: current
calculators: ["crcl"]
drugs: ["0.9% NaCl (Shock Stabilization)", "D5W (5% Dextrose in Water)", "0.45% NaCl (Half-NSS)", "Free Water via NG / Oral", "Desmopressin (DDAVP)", "Thiazide / Amiloride (Nephrogenic DI)"]
labs: ["Serial Serum Na+ (q2–6h)", "Blood Glucose & BUN/Cr", "Serum & Urine Osmolality (UOsm)", "Spot Urine Na+ & 24h Urine Volume", "Serum Ca2+ & K+ (Rule out Nephrogenic DI!)"]
symptoms: ["intense thirst", "lethargy", "confusion", "irritability", "hyperreflexia", "seizure", "coma", "กระหายน้ำมาก", "ซึมสับสนในผู้สูงอายุติดเตียง", "ปากแห้งลิ้นแห้ง", "ชัก"]
summary: "แนวทางประเมินและแก้ไข Hypernatremia (Na+ >145 mEq/L): แยก Hypovolemic vs Diabetes Insipidus ด้วย Urine Osmolality, สูตรคำนวณ Free Water Deficit, กฎเหล็กห้ามลด Na+ เร็วเกิน 10 mEq/L ใน 24 ชม. เพื่อป้องกันสมองบวม (Cerebral Edema) และการเลือกสารน้ำตามลำดับความสำคัญ"
sources:
  - id: nejm-hypernatremia
    label: "NEJM / Clinical Consensus"
    org: "New England Journal of Medicine (Adrogué & Madias)"
    year: 2015
    title: "Disorders of Plasma Sodium — Causes, Consequences, and Correction (Hypernatremia)"
    url: "https://pubmed.ncbi.nlm.nih.gov/25564897/"
    region: international
  - id: endocrine-avpd-2022
    label: "AVP-D (DI) Nomenclature"
    org: "Endocrine Society / Working Group for Renaming DI"
    year: 2022
    title: "Renaming Diabetes Insipidus to Arginine Vasopressin Deficiency (AVP-D) and Resistance (AVP-R)"
    url: "https://pubmed.ncbi.nlm.nih.gov/36264015/"
    region: international
changelog:
  - year: 2024
    summary: "อัปเดตการใช้ชื่อ Arginine Vasopressin Deficiency (AVP-D, เดิม Central DI) และ AVP Resistance (AVP-R, เดิม Nephrogenic DI) เพื่อป้องกันความสับสนกับโรคเบาหวาน (DM) พร้อมย้ำเพดานการลด Na+ ใน Chronic Hypernatremia ≤ 10 mEq/L/24h (หรือ 0.5 mEq/L/hr) และกู้ชีพ Shock ด้วย 0.9% NaCl ก่อนแก้ Free Water เสมอ"
references:
  - title: "Disorders of Plasma Sodium — Causes, Consequences, and Correction"
    org: "NEJM"
    year: 2015
    url: "https://pubmed.ncbi.nlm.nih.gov/25564897/"
  - title: "Changing the Name of Diabetes Insipidus: A Position Statement"
    org: "JCEM / Endocrine Society"
    year: 2022
    url: "https://pubmed.ncbi.nlm.nih.gov/36264015/"
---

## Red Flags & Immediate Stabilization

- **กฎลำดับความสำคัญอันดับ 1: "HEMODYNAMIC STABILITY FIRST!"**
  - หากผู้ป่วย Hypernatremia มี **Hypovolemic Shock / Hypotension (`SBP < 90`)** → **ต้องให้ `0.9% NaCl` (Isotonic Crystalloid) โหลดกู้ชีพก่อนเสมอ** แม้ Na⁺ จะสูง 165 mEq/L ก็ตาม! *(เพราะ 0.9% NaCl [154 mEq/L] ยังเจือจางกว่าเลือดผู้ป่วยและกู้ชีพความดันได้เร็วกว่า D5W!)* เมื่อความดันคงที่แล้วจึงค่อยสลับมาเติม Free Water (D5W / น้ำเปล่าทาง NG)
- **กฎทองป้องกัน Cerebral Edema (สมองบวมจากลด Na⁺ เร็วเกิน!)**:
  - **Chronic Hypernatremia (> 48 ชม. หรือไม่ทราบเวลา — 95% ของเคสบนวอร์ด!)**: ลด Serum Na⁺ **ไม่เกิน `8–10 mEq/L ใน 24 ชม.`** (อัตรา **`≤ 0.5 mEq/L/hr`**)
  - **Acute Hypernatremia (< 24–48 ชม. ชัดเจน เช่น ให้น้ำเกลือเข้มข้น/NaHCO₃ ผิดพลาด)**: ลดได้เร็วขึ้น **`1–2 mEq/L/hr`** เพื่อลดความเสี่ยงเลือดออกในสมองจากสมองหดตัว (Brain shrinkage → bridging vein tear)
- **อาการวิกฤตทางสมอง (Severe Hypernatremia `Na⁺ ≥ 160 mEq/L`)**: ซึมลงเร็ว, ชัก, โคม่า, กล้ามเนื้อกระตุก/เกร็ง → Admit ICU และเจาะติดตาม Na⁺ ทุก **2–4 ชั่วโมง**!

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **วินิจฉัยจากอะไร**: ยืนยันด้วย **Serum Na⁺** (ใช้ Corrected Na หากมี Hyperglycemia) แล้วแยกสาเหตุด้วย **Urine Osmolality (UOsm)**, **Urine Volume (I/O)** และทดสอบด้วย **DDAVP** เมื่อสงสัย AVP-D / AVP-R
- **ค่า Cutoff ยืนยันโรค**: **Hypernatremia `Na⁺ > 145 mEq/L`** (Severe **`≥ 160 mEq/L`**) • **`UOsm > 600–800`** = Extrarenal water loss • **`UOsm < 300`** + Polyuria `> 3 L/day` = AVP-D / AVP-R (DI) • **`UOsm 300–600`** = Osmotic diuresis

### 1. เกณฑ์วินิจฉัยและแยกสาเหตุด้วย Urine Osmolality & Urine Output
| ค่า Lab / ตัวชี้วัด | ค่า Cutoff ที่ใช้วินิจฉัย | การแปลผลและสาเหตุหลัก |
|---|---|---|
| **Hypernatremia** | **Serum Na⁺ `> 145 mEq/L`** (รุนแรงเมื่อ **`≥ 160 mEq/L`**) | ภาวะขาดน้ำอิสระ (Free Water Deficit) เกือบทั้งหมด (เกิดเมื่อไม่สามารถดื่มน้ำเองได้ เช่น ผู้สูงอายุติดเตียง/ICU/ซึม) |
| **UOsm `> 600–800 mOsm/kg`** (ไตเข้มข้นปัสสาวะปกติ) | ADH ทำงานเต็มที่แล้ว + ปัสสาวะออกน้อย (`Oliguria`) | **Extrarenal Water Loss / กินน้ำไม่พอ** (ไข้, เหงื่อ, ท้องเสีย, ผู้สูงอายุติดเตียง, NG tube feed เข้มข้นแต่ลืมเติมน้ำตาม!) |
| **UOsm `< 300 mOsm/kg`** + Polyuria (`> 3 L/day`) | ไตไม่สามารถทำให้ปัสสาวะเข้มข้นได้ | **Diabetes Insipidus (AVP-D / Central DI หรือ AVP-R / Nephrogenic DI)** → ทดสอบด้วย **DDAVP** (หาก UOsm ขึ้น > 50% = Central AVP-D; หากไม่ขึ้น = Nephrogenic AVP-R!) |
| **UOsm `300–600 mOsm/kg`** + Polyuria | **Osmotic Diuresis** (หรือ Partial DI / Loop diuretic) | **Hyperglycemia (HHS!)**, **Mannitol**, **High-protein/Urea load** (ICU/GI bleed), Post-obstructive diuresis |

### 2. แผนผังช่วยวินิจฉัย Hypernatremia (Diagnostic Algorithm)
```mermaid
flowchart TD
  A["Serum Na > 145 mEq/L"] --> B{"Hypotension or Shock?"}
  B -- "Yes" --> C["Stabilize with 0.9% NaCl IV First!"]
  B -- "No" --> D["Check Urine Volume & Urine Osmolality (UOsm)"]
  C --> D
  D --> E{"UOsm Value?"}
  E -- "UOsm > 600-800 (Oliguria)" --> F["Extrarenal Loss / Poor Water Intake (Elderly / GI / Fever)"]
  E -- "UOsm < 300 (Polyuria > 3L/d)" --> G["AVP Disorder (DI) -> Give DDAVP Challenge"]
  G -- "UOsm Rises > 50%" --> H["Central DI (AVP-D): Pituitary / Neurosurgery / Trauma"]
  G -- "UOsm No Change" --> I["Nephrogenic DI (AVP-R): Lithium / Hypercalcemia / Hypokalemia"]
  E -- "UOsm 300-600 (Polyuria)" --> J["Osmotic Diuresis: HHS / Mannitol / High Urea / Loop Diuretic"]
```

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **Serum Electrolytes (Na⁺, K⁺, Cl⁻, HCO₃⁻) + Blood Glucose** — ยืนยัน Na⁺ สูง, คำนวณ **Corrected Na** หากน้ำตาลสูงมาก (HHS), และเช็ก Hypokalemia
- [ ] **BUN / Cr + Vital Signs & Volume Status** — ประเมิน Prerenal AKI และภาวะช็อกก่อนเลือกชนิดสารน้ำ

### 2. Core Diagnostic / ยืนยันสาเหตุ
- [ ] **Urine Osmolality (UOsm) + Serum Osmolality + Spot Urine Na⁺** — แยก Extrarenal loss (`UOsm > 600`) vs DI (`UOsm < 300`) vs Osmotic diuresis (`300–600`)
- [ ] **Strict Hourly Urine Output (I/O)** — ตรวจจับ Polyuria (`> 3 L/day` หรือ `> 150–200 mL/hr`) และคำนวณ **Ongoing Water Loss** เพื่อเติมชดเชย!

### 3. Baseline & Supportive / หาสาเหตุแฝงและติดตามการแก้ไข
- [ ] **Serum Calcium + Albumin** — Hypercalcemia เป็นสาเหตุสำคัญของ Nephrogenic DI (AVP-R) ที่แก้ไขได้!
- [ ] **Serial Serum Na⁺ ทุก 2–6 ชม.** — ปรับอัตรา D5W/น้ำเปล่าไม่ให้ Na⁺ ตกเร็วเกิน `10 mEq/L ใน 24 ชม.` (หากใช้ D5W ต้องเช็ก DTX ด้วย!)
- [ ] **MRI Pituitary / Brain** — ส่งเมื่อยืนยัน **Central DI (AVP-D)** เพื่อหาเนื้องอกต่อมใต้สมอง/Hypothalamus

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **Hemodynamic Stability First**: หากมี **Hypovolemic Shock / Hypotension (`SBP < 90`)** ให้โหลด **`0.9% NaCl` 500–1,000 mL IV** กู้ชีพความดันให้คงที่ก่อนเสมอ แล้วจึงสลับไปแก้ Free Water
- **หยุดต้นเหตุที่กระตุ้น**: หยุด Lithium, Mannitol, Loop diuretic ที่ไม่จำเป็น และแก้ Hypercalcemia / Hypokalemia ที่ทำให้เกิด Nephrogenic DI

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
| ลำดับ / Line | สารน้ำ / ยา | ขนาดและวิธีให้ (Adult) | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวังสำคัญ |
|---|---|---|---|---|
| **Step 1 (เฉพาะเมื่อมี Shock)** | **0.9% NaCl (NSS)** | 500–1,000 mL IV bolus จน BP คงที่ | **Hypovolemic Hypernatremia ที่มี Hypotension / Shock** | เมื่อ BP ดีขึ้นแล้วให้สลับเป็น Hypotonic fluid เพื่อลด Na⁺ |
| **1st-Line (IV — กินไม่ได้ / NPO)** | **5% Dextrose in Water (D5W)** | หยด IV ช้าๆ ตามอัตราที่คำนวณ (เช่น 100–150 mL/hr แล้วปรับตาม Serial Na⁺ q4h) | **Euvolemic Hypernatremia / Central DI / NPO** ที่ความดันปกติ | **เจาะ DTX ติดตาม!** หากน้ำตาลพุ่ง > 200–250 mg/dL จะเกิด Osmotic diuresis ยิ่งเสียน้ำเพิ่ม! |
| **Alternative (IV — ขาดทั้งน้ำและเกลือเล็กน้อย)** | **0.45% NaCl (Half-NSS)** หรือ **0.225% NaCl** | หยด IV ตามคำนวณ (Adrogué-Madias formula) | **Hypovolemic Hypernatremia** ที่พ้นช็อกแล้วแต่ยังขาดปริมาตรเลือดปานกลาง | 0.45% NaCl มี Free water เพียง 50% จึงต้องให้ปริมาตรเป็น 2 เท่าของ D5W |
| **Targeted (Central DI / AVP-D)** | **Desmopressin (DDAVP)** | **1–2 mcg IV/SC q12–24h** หรือ **10–20 mcg Intranasal** หรือ **0.1–0.2 mg PO BID** | **Central DI (AVP-D)** หลังผ่าตัดสมอง / Trauma / Pituitary lesion | ระวัง **Iatrogenic Hyponatremia!** ควรปล่อยให้มีช่วงปัสสาวะออกบ้างก่อนให้โดสถัดไป |
| **Targeted (Nephrogenic DI / AVP-R)** | **HCTZ + Amiloride** (+ หยุด Lithium / แก้ Ca-K) | **HCTZ 25 mg OD + Amiloride 5–10 mg OD** (ใน Lithium-induced AVP-R) | **Nephrogenic DI** เรื้อรังที่ไม่หายหลังแก้ต้นเหตุ | Amiloride ช่วยบล็อกการเข้าของ Lithium สู่ท่อไต (ENaC) |

### 3. Non-Pharmacologic & Procedures
- **Oral / NG Free Water Flush (ปลอดภัยที่สุดเมื่อกินได้/มี NG)**: แบ่ง flush น้ำเปล่าทาง NG **100–200 mL ทุก 2–4 ชม.** ตาม Water Deficit + Ongoing loss (ไม่ทำให้น้ำตาลพุ่งเหมือน D5W และให้นับรวมน้ำในอาหารสายยาง)
- **Low-Solute Diet**: จำกัดเกลือและโปรตีนส่วนเกินใน **Nephrogenic DI (AVP-R)** เรื้อรังเพื่อลดปริมาณปัสสาวะ

### 4. Supportive Care
- **คำนวณ Free Water Deficit + Ongoing Losses**: `Free Water Deficit (L) = TBW × ((Serum Na / 140) − 1)` โดยใช้ **TBW**: ชายหนุ่ม `0.6 × นน.(kg)`, หญิง/ชายสูงอายุ `0.5 × นน.(kg)`, หญิงสูงอายุ `0.45 × นน.(kg)`
- **เผื่อ Ongoing Losses**: เติมชดเชยช้าๆ ใน **48–72 ชม.** โดยบวก Insensible loss (~500–800 mL/day) และ Ongoing urine/stool free water loss เข้าไปด้วยเสมอ

### 5. Monitoring & Lab Follow-up
- **กฎทองคุมเพดานอัตราการลด Na⁺**: ใน Chronic Hypernatremia (> 48 ชม.) ลดได้ **ไม่เกิน `8–10 mEq/L ใน 24 ชม.`** (`≤ 0.5 mEq/L/hr`) เพื่อป้องกัน Cerebral Edema; ใน Acute (< 24–48 ชม.) ลดได้ `1–2 mEq/L/hr`
- **Serial Serum Na⁺ ทุก 2–6 ชม. + DTX + Strict I/O**: ปรับอัตรา D5W/น้ำเปล่าตามผล Na⁺ จริง และตรวจ DTX สม่ำเสมอหากใช้ D5W (กันน้ำตาล > 200–250 mg/dL จนเกิด Osmotic diuresis)

## Disposition & Follow-up

- **ICU**: Serum Na⁺ `≥ 160 mEq/L`, มีอาการทางระบบประสาท (ซึม/ชัก/โคม่า), หรือ Polyuria จาก Acute Central DI หลังผ่าตัดสมอง (ต้องคุม I/O และ Na⁺ ทุก 2–4 ชม.)
- **General Ward**: Chronic mild–moderate hypernatremia (`Na⁺ 146–159`) ในผู้สูงอายุ — วางแผนโภชนาการและเติมน้ำเปล่าให้เพียงพอก่อนจำหน่ายเพื่อป้องกันการกลับมาเป็นซ้ำ!

## Thai CPG & Local Context

- **สาเหตุที่ Intern รพ.ไทยเจอบ่อยที่สุดในหอผู้ป่วยอายุรกรรม**: ผู้สูงอายุติดเตียงที่ **On NG tube feed** (สูตรอาหารปั่นผสมหรือ Ensure 4 มื้อ) แล้วได้น้ำ flush หลังอาหารแค่ 30–50 mL/มื้อ บวกกับมีไข้/เสมหะ → ผ่านไป 5 วันเจาะเลือด **Na⁺ พุ่งไป 162 mEq/L!** แก้ง่ายที่สุดคือเพิ่ม order **"Free water flush 100–150 mL via NG q4–6h"** ร่วมกับติดตาม Na⁺!

## Clinical Pearls & Pitfalls

- **Pearl**: สูตร Free Water Deficit เป็นเพียง **จุดเริ่มต้น** — ค่าที่แม่นยำจริงต้อง **เจาะ Serial Na⁺ ทุก 4–6 ชม.** แล้วปรับ rate สารน้ำตามการเปลี่ยนแปลงจริงของ Na⁺ เสมอ!
- **Pitfall 1**: รีบให้ D5W 3,000 mL ภายใน 12 ชม. เพื่อดัน Na⁺ จาก 168 ลงมา 145 ในวันเดียว → น้ำพุ่งเข้าสมองที่ปรับตัวสร้าง Idiogenic osmoles ไว้แล้ว เกิด **Cerebral Edema, ชัก และ Brain Herniation!**
- **Pitfall 2**: ลืมคำนวณ **Ongoing Loss** ในผู้ป่วยท้องเสียรุนแรงหรือ Osmotic diuresis → ให้ D5W แค่เท่า Water Deficit ตั้งต้น ทำให้วันรุ่งขึ้น Na⁺ ไม่ลงเลย (หรือยิ่งสูงขึ้น)!
