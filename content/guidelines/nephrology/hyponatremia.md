---
id: hyponatremia
slug: hyponatremia
title: "Acute & Chronic Hyponatremia"
titleTh: "ภาวะโซเดียมในเลือดต่ำเฉียบพลันและเรื้อรัง"
specialty: nephrology
aliases: ["Hyponatremia", "Low Na", "SIADH", "ODS", "3% NaCl", "โซเดียมต่ำ", "Na ต่ำ"]
setting: ["ER", "IPD", "ICU", "OPD"]
urgency: emergency
guidelineOrg: "European Clinical Practice Guideline (ESE/ERA-EDTA) & US Expert Panel"
guidelineYear: 2024
thaiCpg: "Nephrology Society of Thailand Electrolyte Handbook"
thaiCpgYear: 2022
lastReviewed: "2026-12-13"
nextReviewDue: "2027-12-08"
status: current
calculators: ["corrected-na", "crcl"]
drugs: ["3% NaCl (Hypertonic Saline)", "0.9% NaCl", "DDAVP (Desmopressin)", "5% Dextrose in Water (D5W)", "Furosemide", "Hydrocortisone (Adrenal Insufficiency)", "Salt Tablets / Oral Urea"]
labs: ["Serum Electrolytes (Serial Na q2–6h)", "Serum Osmolality", "Urine Osmolality", "Urine Sodium (UNa)", "Blood Glucose (Rule out Hyperglycemia!)", "BUN/Cr, Uric Acid", "TSH & Morning Cortisol (ใน Euvolemic/SIADH)", "Lipid / Total Protein"]
symptoms: ["confusion", "seizure", "vomiting", "headache", "somnolence", "ซึมสับสน", "ชัก", "อาเจียน", "ปวดหัว", "อ่อนเพลีย"]
summary: "แนวทางกู้ชีพ Severe Symptomatic Hyponatremia ด้วย 3% NaCl 100–150 mL IV bolus, กฎทองป้องกัน Osmotic Demyelination Syndrome (ODS — เพิ่ม Na ไม่เกิน 6–8 mEq/L ใน 24 ชม.), การแยกสาเหตุด้วย Urine Osm/UNa และสูตรแก้ Overcorrection ด้วย D5W + DDAVP"
changelog:
  - year: 2024
    summary: "แนวทางร่วม European / US Expert Consensus (2023–2024): ย้ำการใช้ Intermittent 3% NaCl bolus (100–150 mL ใน 10–20 นาที) แทน continuous infusion เพราะเพิ่ม Na ได้เร็วและควบคุม overcorrection ได้ดีกว่า (SALSA trial), ยึดเพดานความปลอดภัย ≤ 6–8 mEq/L ใน 24 ชม. สำหรับกลุ่มเสี่ยง ODS สูง และสนับสนุน Proactive/Rescue DDAVP + D5W"
references:
  - title: "Clinical Practice Guideline on Diagnosis and Treatment of Hyponatraemia (ESE / ESICM / ERA-EDTA)"
    org: "ESE / ERA-EDTA"
    year: 2014
    url: "https://pubmed.ncbi.nlm.nih.gov/24569125/"
  - title: "SALSA Trial: Risk of Overcorrection in Rapid Intermittent Bolus vs Slow Continuous Infusion of Hypertonic Saline"
    org: "JAMA Internal Medicine"
    year: 2021
    url: "https://pubmed.ncbi.nlm.nih.gov/33104159/"
sources:
  - id: ese-era-hyponatremia
    label: "ESE / ERA-EDTA"
    org: "ESE / ESICM / ERA-EDTA"
    year: 2014
    title: "Clinical Practice Guideline on Diagnosis and Treatment of Hyponatraemia"
    url: "https://pubmed.ncbi.nlm.nih.gov/24569125/"
    region: international
  - id: salsa-trial
    label: "SALSA Trial (JAMA IM)"
    org: "JAMA Internal Medicine"
    year: 2021
    title: "Rapid Intermittent Bolus vs Slow Continuous Infusion of Hypertonic Saline (SALSA)"
    url: "https://pubmed.ncbi.nlm.nih.gov/33104159/"
    region: international
---

## Red Flags & Immediate Stabilization

- **Severe Symptomatic Hyponatremia** (มีอาการสมองบวม: **ชัก, ซึมมาก/โคม่า, อาเจียนพุ่ง, หยุดหายใจ** — ไม่ว่าจะเป็นเฉียบพลันหรือเรื้อรัง!):
  - **ให้ `3% NaCl 100–150 mL IV bolus` ใน 10–20 นาที ทันที!** *(ให้ผ่าน Peripheral IV ได้ปลอดภัย ไม่ต้องรอ Central line!)*
  - เป้าหมายเร่งด่วน: ดัน Na⁺ ขึ้น **4–6 mEq/L ใน 1–2 ชม. แรก** (เพียงพอที่จะลดสมองบวมและหยุดชัก!) — ให้ซ้ำได้อีก 1–2 ครั้งทุก 20 นาทีหากอาการยังไม่ดีขึ้น
- **กฎทองป้องกัน Osmotic Demyelination Syndrome (ODS / CPM)**:
  - **เป้าหมายการเพิ่ม Na⁺ ใน Chronic Hyponatremia (> 48 ชม. หรือไม่ทราบเวลาเริ่ม)**: **4–6 mEq/L ใน 24 ชม.**
  - **ห้ามเพิ่มเกิน `8 mEq/L ใน 24 ชม.`** (และในกลุ่มเสี่ยง ODS สูง: **Na ≤ 105, พิษสุราเรื้อรัง, ขาดสารอาหาร, ตับแข็ง, Hypokalemia** → **ห้ามเกิน `6–8 mEq/L ใน 24 ชม.` เด็ดขาด!**)
- **เฝ้าระวัง "Auto-Correction (Water Diuresis)"!** ในผู้ป่วย Hypovolemic, Thiazide-induced, Beer potomania หรือ Adrenal insufficiency — ทันทีที่ได้ NSS หรือ Steroid ร่างกายจะหยุดหลั่ง ADH และ **ปัสสาวะใสๆ ออกมามาก (> 100–150 mL/hr)** ทำให้ Na⁺ พุ่งทะลุ 12–15 mEq/L ในไม่กี่ชั่วโมง! **ต้องบันทึก Hourly UOP และเจาะ Na⁺ ทุก 2–4 ชม. เสมอ!**

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **วินิจฉัยจากอะไร**: ยืนยัน **Serum Na⁺** + **Corrected Na** (ตัด Hyperglycemia) แล้วประเมิน **3-Step**: **Serum Osmolality** → **Urine Osmolality (UOsm)** → **Volume Status + Urine Sodium (UNa)** พร้อม Rule out Adrenal insufficiency และ Hypothyroidism ก่อนวินิจฉัย SIADH
- **ค่า Cutoff ยืนยันโรค**: **Hyponatremia `Na⁺ < 135 mEq/L`** • **True Hypotonic**: `Serum Osm < 275 mOsm/kg` • **`UOsm < 100`** = Polydipsia/Beer potomania vs **`UOsm ≥ 100`** + **`UNa ≥ 30 mEq/L`** (Euvolemic) = SIADH / Adrenal / Hypothyroid

### Hyponatremia Diagnostic & Safety Flowchart (ESE / ERA-EDTA & SALSA)
```mermaid
flowchart TD
    A["Serum Na < 135 mEq/L"] --> B{"Severe Symptoms? Seizure / Coma / Somnolence / Vomiting"}
    B -->|"Yes - Emergency"| C["STAT 3% NaCl 100-150 mL IV Bolus over 10-20 min -> Goal +4-6 mEq/L"]
    C --> D["Strict Cap <= 8 mEq/L per 24h - or <= 6-8 if High ODS Risk + Monitor UOP & Na q2-4h"]
    B -->|"No - Non-Severe"| E["Step 1: Check Blood Glucose Corrected Na & Serum Osmolality"]
    E --> F{"Serum Osm < 275 mOsm/kg?"}
    F -->|"No - >= 275"| G["Hypertonic Hyperglycemia/Mannitol or Isotonic Pseudohyponatremia"]
    F -->|"Yes - True Hypotonic"| H["Step 2: Check Urine Osmolality UOsm"]
    H --> I{"UOsm < 100 mOsm/kg?"}
    I -->|"Yes"| J["Primary Polydipsia / Beer Potomania / Tea-and-Toast Diet"]
    I -->|"No - UOsm >= 100"| K["Step 3: Assess Volume Status & Urine Sodium UNa"]
    K --> L{"Volume Status?"}
    L -->|"Hypovolemic"| M["UNa < 30 GI Loss vs >= 30 Thiazide / CSW -> Careful 0.9% NaCl + Watch Auto-Correction"]
    L -->|"Euvolemic & UNa >= 30"| N["Rule Out Adrenal Insufficiency & Hypothyroid -> SIADH: Fluid Restriction"]
    L -->|"Hypervolemic"| O["UNa < 30 HF/Cirrhosis/Nephrotic vs >= 30 CKD -> Fluid Restriction + Loop Diuretic"]
```

### 1. เกณฑ์แยกสาเหตุด้วย Osmolality & Urine Sodium (3-Step Numeric Cutoffs)
| ขั้นตอน / เกณฑ์ | ตัวเลข Cutoff จำเพาะ | สาเหตุที่ต้องนึกถึง |
|---|---|---|
| **Step 1: Serum Osmolality** | **> 295** (Hypertonic) • **275–295** (Isotonic) • **< 275 mOsm/kg** (Hypotonic) | `> 295`: Hyperglycemia (คิด **Corrected Na**!), Mannitol • `275–295`: Pseudohyponatremia (Lipid/Protein สูง) • `< 275`: True Hyponatremia |
| **Step 2: Urine Osmolality** | **UOsm < 100 mOsm/kg** vs **UOsm ≥ 100 mOsm/kg** | `< 100`: ADH ถูกกดปกติ (Polydipsia, Beer potomania, Tea-and-toast) • `≥ 100`: มี ADH ออกฤทธิ์ → ไป Step 3 |
| **Step 3a: Hypovolemic** | **UNa < 30** vs **UNa ≥ 30 mEq/L** | `< 30`: อาเจียน, ท้องเสีย, Third-space • `≥ 30`: **Thiazide** *(พบบ่อยสุดในผู้สูงอายุไทย!)*, CSW, Primary Adrenal Insufficiency |
| **Step 3b: Euvolemic** | **UNa ≥ 30 mEq/L** (ร่วมกับ BUN < 10, Uric acid < 4) | **SIADH** (มะเร็งปอด, ปอดบวม, TB, โรคสมอง, SSRI/Carbamazepine), **Secondary Adrenal Insufficiency**, **Severe Hypothyroidism** |
| **Step 3c: Hypervolemic** | **UNa < 30** vs **UNa ≥ 30 mEq/L** | `< 30`: **Heart Failure, Cirrhosis, Nephrotic Syndrome** • `≥ 30`: Advanced CKD / Renal failure |

### 2. เพดานความปลอดภัยป้องกัน Osmotic Demyelination Syndrome (ODS Limits)
| ระดับความเสี่ยง ODS | เกณฑ์กลุ่มเสี่ยง | เป้าหมาย 24 ชม. | เพดานสูงสุด (ห้ามเกิน!) |
|---|---|---|---|
| **Standard Risk (Chronic > 48 ชม.)** | Na > 105 ไม่มีโรคร่วมเสี่ยงสูง | เพิ่ม **4–6 mEq/L** | **≤ 8 mEq/L ใน 24 ชม.** |
| **High ODS Risk** | **Na ≤ 105**, พิษสุราเรื้อรัง, ขาดสารอาหาร, ตับแข็ง, Hypokalemia | เพิ่ม **4–6 mEq/L** | **≤ 6–8 mEq/L ใน 24 ชม.** (เตรียม Proactive/Rescue DDAVP!) |

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **Blood Glucose + Serum Electrolytes (Na⁺, K⁺, Cl⁻, HCO₃⁻)** — คำนวณ **Corrected Na** ก่อนเสมอเพื่อตัด Hyperglycemia และเช็ก K⁺ (*การเติม KCl 1 mEq ดัน Na⁺ ขึ้นเท่า Na⁺ 1 mEq!*)
- [ ] **Strict Hourly Urine Output (Record I/O) + Serial Serum Na⁺ ทุก 2–4 ชม.** — หาก **UOP > 100–150 mL/hr** และปัสสาวะใส (`SpGr < 1.005`) = **Water Diuresis** เสี่ยง ODS ทันที!

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **Serum Osmolality (`< 275`) + Urine Osmolality (`< 100` vs `≥ 100`) + Spot Urine Na (`< 30` vs `≥ 30`)** — **ต้องเจาะก่อนให้ IV Fluid / Furosemide** เพื่อความแม่นยำสูงสุด!
- [ ] **TSH + Morning Serum Cortisol (หรือ Random Cortisol หากสงสัย Adrenal Crisis)** — **ต้อง Rule out Adrenal Insufficiency & Hypothyroidism ก่อนวินิจฉัย SIADH เสมอ!**

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **BUN / Cr + Serum Uric Acid** — ใน SIADH มักพบ **BUN ต่ำ (< 10)** และ **Uric Acid ต่ำ (< 4 mg/dL)**
- [ ] **Lipid Profile + Total Protein (เมื่อสงสัย Pseudohyponatremia)** และ **CXR / Medication Review** — ค้นหาต้นเหตุ SIADH (TB, ปอดบวม, มะเร็งปอด, Thiazide, SSRI)

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **Severe Symptomatic Rescue (ชัก, ซึมมาก/โคม่า, อาเจียนพุ่ง, หยุดหายใจ)**: ฉีด **`3% NaCl 100–150 mL IV bolus` ใน 10–20 นาที** ทาง Peripheral IV ได้ทันที (ซ้ำได้ 1–2 ครั้งทุก 20 นาทีหากอาการยังไม่ดีขึ้น) — **เป้าดัน Na⁺ ขึ้น 4–6 mEq/L ใน 1–2 ชม. แล้วหยุดดันเพิ่ม!**
- **สงสัย Adrenal Crisis (Hyponatremia + Hyperkalemia + Hypotension + น้ำตาลต่ำ)**: เจาะ Cortisol แล้วฉีด **Hydrocortisone 100 mg IV stat** ทันทีโดยไม่ต้องรอผล
- **หยุดยาต้นเหตุ**: หยุด Thiazide, SSRI, Carbamazepine หรือยาที่กระตุ้น SIADH ทันที

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
| ยา / การรักษา | Line of Therapy | ขนาดยา / วิธีให้ | ข้อควรระวังสำคัญ | เหมาะกับผู้ป่วยกลุ่มไหน (Patient-Specific Selection) |
|---|---|---|---|---|
| 3% NaCl (Rapid Intermittent Bolus — SALSA) | 1st-Line (Severe Symptomatic) | 100–150 mL IV over 10–20 นาที (ซ้ำได้ 1–2 ครั้งใน 1 ชม.) | ให้ทาง Peripheral IV ได้; **หยุดเมื่อ Na⁺ ขึ้น 4–6 mEq/L** เพื่อคุมเพดาน ≤ 8 mEq/L/24h | ผู้ป่วยที่มี **ชัก, ซึมมาก/โคม่า, อาเจียนพุ่ง, หยุดหายใจ** (ไม่ว่าเฉียบพลันหรือเรื้อรัง!) |
| 0.9% NaCl (NSS) | 1st-Line (Hypovolemic) | หยด IV ช้าๆ เพื่อคืนสารน้ำ + หยุด Thiazide | **ห้ามใช้ใน SIADH ที่ UOsm > 300–500** (Na⁺ ยิ่งตก!) และ **ระวัง Auto-correction** เมื่อน้ำเต็ม | **Hypovolemic Hyponatremia** (ขาดน้ำ, อาเจียน, ท้องเสีย, Thiazide) |
| NaCl Tablet + Furosemide (หรือ Oral Urea) | 2nd-Line (SIADH Refractory) | NaCl 1–3 g TID + Furosemide 20 mg OD–BID (หรือ Oral Urea 15–30 g/d) | เพิ่ม solute ให้ไตขับน้ำฟรีออกได้มากขึ้น | SIADH ที่ไม่ตอบสนองต่อ Fluid restriction หรือมี **UOsm > 500 mOsm/kg** / Furst ratio > 1 |
| Furosemide (Loop Diuretic) | 1st-Line (Hypervolemic Add-on) | 20–40 mg PO/IV ตาม Volume status | ระวัง Hypokalemia (ซึ่งการเติม KCl จะดัน Na⁺ ขึ้น!) | **Heart Failure, Cirrhosis, Nephrotic Syndrome** (หลีกเลี่ยง 0.9% NaCl!) |
| Hydrocortisone (IV) | 1st-Line (Adrenal Insufficiency) | 100 mg IV stat → 50 mg IV q6–8h | หลังได้ Steroid จะเกิด **Water Diuresis เร็วมาก** → เฝ้าระวัง Na⁺ พุ่งเกินเพดาน! | **Hyponatremia + Hyperkalemia + Hypotension + น้ำตาลต่ำ** หรือสงสัย Secondary Adrenal Insufficiency |
| DDAVP (Desmopressin) + D5W | 1st-Line (Overcorrection Rescue / Proactive Clamp) | DDAVP 1–2 mcg IV/SC q6–8h + D5W `3 mL/kg/hr` | หยุด 3% NaCl / NSS ทันทีและดึง Na⁺ กลับให้อยู่ในเพดาน **≤ 8 mEq/L/24h** | Na⁺ ขึ้น **> 6–8 mEq/L ใน < 24 ชม.**, มี Water Diuresis (`UOP > 100–150 mL/hr`), หรือใช้ Proactive Clamp ในกลุ่ม High ODS Risk (`Na < 115–120`) |

### 3. Non-Pharmacologic & Procedures
- **Fluid Restriction (1st-Line ใน Euvolemic SIADH / Hypervolemic)**: จำกัดน้ำดื่มและน้ำรวม **< 800–1,000 mL/day** + รักษาต้นเหตุ (ได้ผลดีเมื่อ Furst ratio `(UNa + UK) / PNa < 0.5`)
- **Proactive / Rescue DDAVP Clamp Strategy**: ในผู้ป่วย High ODS Risk (`Na < 115–120`) หรือเกิด Water Diuresis (`UOP > 100–150 mL/hr`) ให้หยุดเกลือและใช้ **DDAVP + D5W** คุมเพดาน Na⁺

### 4. Supportive Care
- **คำนวณรวมผลจาก KCl**: อย่าลืมว่าการเติม **K⁺ 1 mEq ดัน Serum Na⁺ ขึ้นเท่ากับ Na⁺ 1 mEq** — หากต้องเติม KCl ปริมาณมากในผู้ป่วย Na⁺ ต่ำมาก ให้ลดการให้ Na⁺ หรือใช้ DDAVP clamp ร่วม
- **Treat Underlying Cause**: รักษาการติดเชื้อ (TB, ปอดบวม), มะเร็ง, Heart failure, หรือ Cirrhosis ที่เป็นต้นเหตุ

### 5. Monitoring & Lab Follow-up
- **กฎทองคุมเพดานป้องกัน ODS**: Chronic Hyponatremia ตั้งเป้าขึ้น **4–6 mEq/L ใน 24 ชม.** และ **ห้ามเกิน `8 mEq/L/24 ชม.`** (กลุ่ม High ODS Risk: Na `≤ 105`, สุรา, ขาดอาหาร, ตับแข็ง, HypoK **ห้ามเกิน `6–8 mEq/L/24 ชม.`**)
- **Serial Serum Na⁺ ทุก 2–4 ชม. + Strict Hourly UOP**: จับตา **Water Diuresis (`UOP > 100–150 mL/hr` + ปัสสาวะใส `SpGr < 1.005`)** หลังให้ NSS หรือ Hydrocortisone เพื่อแก้ Overcorrection ทันที!

## Disposition & Follow-up

- **ICU / High-Dependency**: Severe symptomatic hyponatremia, ได้รับ 3% NaCl, หรือ Na⁺ < 120 mEq/L ที่มีโอกาส Auto-correction สูง (ต้องเจาะ Na⁺ ทุก 2–4 ชม. และวัด UOP ทุก 1 ชม.)
- **General Med Ward**: Moderate/Mild hyponatremia ที่สัญญาณชีพและสติปกติ (ตรวจสอบรายการยาเดิมทุกตัวและหาสาเหตุซ่อนเร้น เช่น Malignancy / Adrenal insufficiency)

## What's New & Changelog

- **SALSA Trial & Contemporary Consensus (2023–2024)**:
  - **Rapid Intermittent Bolus (RIB)** ของ 3% NaCl (100–150 mL ใน 10–20 นาที) ปลอดภัยและลดอัตราการต้องทำ Re-lowering therapy ได้ดีกว่าการหยด Slow Continuous Infusion
  - การให้ **Proactive DDAVP Clamp** (DDAVP 2 mcg q8h คู่กับ 3% NaCl) ในผู้ป่วย Na⁺ < 115–120 ที่มีความเสี่ยง ODS สูง เป็นกลยุทธ์ที่ควบคุมอัตราการขึ้นของ Na⁺ ได้แม่นยำมาก

## Thai CPG & Local Context

- **สาเหตุที่ Intern รพ.ไทยเจอบ่อยที่สุดบนวอร์ด**:
  1. **Thiazide (HCTZ / Moduretic)** ในผู้สูงอายุไทยที่ดื่มน้ำเปล่าเยอะและกินอาหารจืด ("Tea-and-toast")
  2. **SIADH** จาก Pulmonary TB, Pneumonia, Stroke, Malignancy หรือยาจิตเวช (SSRI/Haloperidol)
  3. **การเติม KCl แก้ Hypokalemia**: อย่าลืมว่า **การเติม K⁺ 1 mEq มีผลดัน Serum Na⁺ ขึ้นเท่ากับการเติม Na⁺ 1 mEq!** (ตามสมการ Edelman) — หากเติม KCl ปริมาณมากในผู้ป่วย Na⁺ 112 โดยไม่ได้เผื่อไว้ Na⁺ จะพุ่งทะลุเพดานจนเกิด ODS ได้!

## Clinical Pearls & Pitfalls

- **Pearl**: เจอผู้ป่วย **Hyponatremia + Hyperkalemia + Hypotension + น้ำตาลต่ำ** → **Adrenal Crisis!** (รีบเจาะ Cortisol แล้วฉีด **Hydrocortisone 100 mg IV** ทันที อย่ารอผล!)
- **Pitfall 1**: เห็น Na⁺ 118 ในคนไข้ SIADH แล้วสั่ง "0.9% NaCl 1,000 mL IV rate 100 mL/hr" → วันรุ่งขึ้นเจาะซ้ำ Na⁺ **ลดลงเหลือ 113** เพราะ Osmolality ของปัสสาวะสูงกว่า NSS!
- **Pitfall 2**: ปล่อยให้ Na⁺ พุ่งจาก 108 → 124 ในคืนเดียวแล้วเห็นคนไข้ตื่นดีในวันรุ่งขึ้นเลยไม่ทำอะไร → **ODS มักแสดงอาการช้าไปอีก 2–6 วัน** (Locked-in syndrome, Dysarthria, Quadriparesis ถาวร!) — ต้องรีบ Re-lower ด้วย **D5W + DDAVP** ทันทีที่เห็น Na⁺ ขึ้นเกินเพดาน!
