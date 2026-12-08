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
lastReviewed: "2026-12-08"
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

### ขั้นตอนการแยกสาเหตุ Hyponatremia อย่างเป็นระบบ (3 Steps)
1. **Step 1 — ตรวจ Serum Osmolality (และ Glucose!)**:
   - **Hypertonic (> 295)**: Hyperglycemia (คำนวณ **Corrected Na** ก่อนเสมอ!), Mannitol
   - **Isotonic (275–295)**: Pseudohyponatremia (Severe hyperlipidemia / Multiple myeloma)
   - **Hypotonic (< 275)**: **True Hyponatremia** → ไป Step 2
2. **Step 2 — ตรวจ Urine Osmolality (UOsm)**:
   - **UOsm < 100 mOsm/kg** (ปัสสาวะเจือจางมาก = ADH ถูกกดปกติ): Primary polydipsia, Beer potomania, Tea-and-toast diet (กินเกลือ/โปรตีนน้อยมาก!)
   - **UOsm ≥ 100 mOsm/kg** (มี ADH ออกฤทธิ์อยู่): → ไป Step 3
3. **Step 3 — ประเมิน Volume Status + Urine Sodium (UNa)**:
   | Volume Status | UNa < 30 mEq/L | UNa ≥ 30 mEq/L |
   |---|---|---|
   | **Hypovolemic** (คอแห้ง, BP ต่ำ, Orthostasis) | อาเจียน, ท้องเสีย, เสียทางผิวหนัง/Third-space | **Thiazide diuretics** *(พบบ่อยสุดในผู้สูงอายุไทย!)*, Cerebral Salt Wasting, Primary Adrenal Insufficiency |
   | **Euvolemic** (ไม่บวม, ไม่แห้ง) | — | **SIADH** (มะเร็งปอด, ปอดบวม, โรคสมอง, ยา SSRI/Carbamazepine/ปวด/คลื่นไส้), **Secondary Adrenal Insufficiency**, **Severe Hypothyroidism** |
   | **Hypervolemic** (บวมขา, ท้องมาน, JVP โป่ง) | **Heart Failure, Cirrhosis, Nephrotic Syndrome** | Advanced CKD / Renal failure |

## Lab & Imaging Workup

- [ ] **Blood Glucose + Serum Electrolytes (Na⁺, K⁺, Cl⁻, HCO₃⁻)** — ตรวจ **Corrected Na** ก่อนเสมอเพื่อไม่ให้หลงรักษา Hyperglycemia เป็น Hyponatremia! (และเช็ก K⁺ เพราะการเติม KCl จะทำให้ Na⁺ ขึ้นด้วย!)
- [ ] **Serum Osmolality + Urine Osmolality + Spot Urine Na (UNa)** — **ต้องเจาะก่อนให้ IV Fluid / Furosemide** เพื่อให้ผลแม่นยำที่สุด!
- [ ] **BUN / Cr + Serum Uric Acid** — ใน SIADH มักพบ **BUN ต่ำ (< 10) และ Uric Acid ต่ำ (< 4 mg/dL)**
- [ ] **TSH + Morning Serum Cortisol** — **ต้อง Rule out Adrenal Insufficiency & Hypothyroidism ก่อนวินิจฉัย SIADH เสมอ!**
- [ ] **Strict Hourly Urine Output (Record I/O)** — **สำคัญมาก!** หาก UOP > 100 mL/hr และใส (Urine SpGr < 1.005) แปลว่ากำลังเกิด **Water Diuresis** เสี่ยง ODS!
- [ ] **Serial Serum Na⁺ ทุก 2–4 ชม.** (ในช่วง 24 ชม. แรกของการรักษา Severe Hyponatremia)

## Treatment & Practical Order Set

### 1. การรักษาตามความรุนแรงและสาเหตุ (Adult)
| สถานการณ์ | แนวทางการรักษาและ Order Set | ข้อควรระวังสำคัญ |
|---|---|---|
| **Severe Symptoms** (ชัก, ซึม, อาเจียนพุ่ง, โคม่า) | **3% NaCl 100–150 mL IV over 10–20 min** (ซ้ำได้อีก 1–2 ครั้งใน 1 ชม. จน Na⁺ ขึ้น 4–6 mEq/L หรืออาการหยุด) | **หยุดดันเพิ่มเมื่อขึ้นครบ 4–6 mEq/L!** แล้วเจาะ Na⁺ q2–4h เพื่อไม่ให้เกิน 8 mEq/L ใน 24 ชม. |
| **Hypovolemic Hyponatremia** (เช่น ขาดน้ำ / Thiazide) | หยุด Thiazide + ให้ **0.9% NaCl** ช้าๆ เพื่อคืนสารน้ำ | **ระวัง Auto-correction!** เมื่อสารน้ำเต็ม ADH จะปิดทันทีและ Na⁺ จะพุ่งเร็วมาก → เตรียม D5W/DDAVP! |
| **Euvolemic (SIADH — Step 1)** | **จำกัดน้ำ (Fluid Restriction < 800–1,000 mL/day)** + รักษาต้นเหตุ (หยุด SSRI / รักษาปอดบวม) | ได้ผลดีเมื่อ Furst ratio `(UNa+UK)/PNa < 0.5`; **ห้ามให้ 0.9% NaCl ใน SIADH ที่ UOsm > 300–500!** (Na⁺ ยิ่งตก!) |
| **Euvolemic (SIADH — Step 2)** | **NaCl tablet 1–3 g TID + Furosemide 20 mg OD–BID** (หาก UOsm > 500) หรือ **Oral Urea 15–30 g/day** | เพิ่ม solute ให้ไตขับน้ำฟรีออกได้มากขึ้น |
| **Hypervolemic (HF / Cirrhosis)** | **จำกัดน้ำ** (< 1 L/day) + **Loop Diuretic (Furosemide)** + รักษาโรคหลัก | หลีกเลี่ยง 0.9% NaCl |
| **สงสัย Adrenal Insufficiency** | **Hydrocortisone 100 mg IV** stat → 50 mg IV q6–8h | หลังได้ Steroid จะเกิด Water Diuresis เร็วมาก → เฝ้าระวัง Na⁺ พุ่ง! |

### 2. การแก้เมื่อ Na⁺ ขึ้นเร็วเกินกำหนด (Overcorrection Rescue — ป้องกัน ODS!)
หาก Na⁺ เพิ่มขึ้น **> 6–8 mEq/L ใน < 24 ชม.** หรือมี **Water Diuresis (UOP > 100–150 mL/hr)**:
1. **หยุด 3% NaCl / NSS ทันที!**
2. ให้ **DDAVP (Desmopressin) 1–2 mcg IV/SC q6–8h** เพื่อล็อกไตไม่ให้ขับน้ำฟรีทิ้ง ("DDAVP Clamp")
3. เติม **D5W** (`3 mL/kg/hr` หรือชดเชยเท่ากับ UOP ที่ออกเกิน) เพื่อ **ดึง Na⁺ กลับลงมาให้อยู่ในเพดานปลอดภัย ≤ 8 mEq/L/24h**!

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
