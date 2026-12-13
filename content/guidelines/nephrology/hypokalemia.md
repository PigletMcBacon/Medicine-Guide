---
id: hypokalemia
slug: hypokalemia
title: "Hypokalemia"
titleTh: "ภาวะโพแทสเซียมในเลือดต่ำ"
specialty: nephrology
aliases: ["Hypokalemia", "Low K", "KCl", "Elixir KCl", "U wave", "TPP", "โพแทสเซียมต่ำ", "K ต่ำ"]
setting: ["ER", "IPD", "ICU", "OPD"]
urgency: urgent
guidelineOrg: "Clinical Nephrology / AHA ACLS"
guidelineYear: 2024
thaiCpg: "Nephrology Society of Thailand Electrolyte Handbook"
thaiCpgYear: 2022
lastReviewed: "2026-12-13"
nextReviewDue: "2027-12-08"
status: current
calculators: ["crcl"]
drugs: ["Elixir KCl 10%", "KCl Tablet (Madi-K)", "IV KCl (ใน NSS เท่านั้น!)", "50% MgSO4 IV (แก้ Mg ต่ำร่วม)"]
labs: ["12-Lead ECG (U wave, ST depression, QTc ยาว!)", "Serum Electrolytes (Na, K, Cl, HCO3)", "Serum Magnesium (ต้องตรวจคู่ทุกเคส!)", "BUN/Cr", "Spot Urine K+ & Urine Cr", "TSH (ในชายไทยอ่อนแรงฉับพลัน — TPP!)"]
symptoms: ["muscle weakness", "cramps", "palpitations", "paralysis", "ileus", "แขนขาอ่อนแรง", "ตะคริว", "ใจสั่น", "ท้องอืด"]
summary: "คู่มือแก้ Hypokalemia ที่ปลอดภัยบนวอร์ด: Oral KCl เป็นทางเลือกแรกเมื่อกินได้, เพดาน IV KCl (ห้าม push!, ผสม NSS เท่านั้น!, Peripheral ≤10 mEq/hr & ≤40 mEq/L) และกฎเหล็กตรวจ/แก้ Mg²⁺ ควบคู่เสมอ"
sources:
  - id: clinical-hypok
    label: "NEJM / Clinical Nephrology"
    org: "Clinical Nephrology Consensus"
    year: 2024
    title: "Hypokalemia: Pathophysiology, Diagnosis, and Safe Potassium Replacement"
    url: "https://pubmed.ncbi.nlm.nih.gov/25875257/"
    region: international
changelog:
  - year: 2024
    summary: "ย้ำกฎความปลอดภัย High-Alert Medication ของ IV KCl (ห้าม IV push, ห้ามผสม D5W, Peripheral ≤10 mEq/hr), เน้นตรวจ Serum Mg²⁺ คู่เสมอ และระวัง Rebound Hyperkalemia ใน Thyrotoxic Periodic Paralysis"
references: []
---

## Red Flags & Immediate Stabilization

- **ทำ 12-Lead ECG ทันทีเมื่อ `K⁺ < 3.0 mEq/L` หรือมีอาการอ่อนแรง/ใจสั่น**: มองหา **T-wave flattening, ST depression, Prominent U wave, Prolonged QTc** (เสี่ยง Torsades de Pointes / VF!)
- **3 กฎเหล็กความปลอดภัยของ IV KCl (High-Alert Drug!)**:
  1. **ห้ามฉีด IV KCl push เด็ดขาด!** (หัวใจหยุดเต้นทันที!)
  2. **ห้ามผสม IV KCl ในสารน้ำที่มี Dextrose (D5W/D5NSS)** ในภาวะ K⁺ ต่ำรุนแรง → Dextrose กระตุ้น Insulin ยิ่งดึง K⁺ เข้าเซลล์! **ผสมใน `0.9% NaCl` (NSS) เท่านั้น!**
  3. **อัตราสูงสุดทาง Peripheral IV = `≤ 10 mEq/hr`** และความเข้มข้น **`≤ 40 mEq/L`** *(หากต้องให้ 20–40 mEq/hr ต้องให้ทาง **Central Line + ติด Cardiac Monitor ตลอดเวลา!**)*

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **วินิจฉัยจากอะไร**: ยืนยันด้วย **Serum K⁺**, **12-Lead ECG** (U wave, ST depression, Prolonged QTc), และส่ง **Serum Mg²⁺** + **Spot Urine K⁺/Cr** เพื่อแยก Renal vs GI loss vs Shift (TPP)
- **ค่า Cutoff ยืนยันโรค**: **Mild `3.0–3.4`**, **Moderate `2.5–2.9`**, **Severe/Emergency `< 2.5 mEq/L`** หรือ **มี ECG changes / กล้ามเนื้ออ่อนแรง** • **Renal K⁺ Loss**: `Urine K/Cr > 13 mEq/g` (หรือ `Urine K > 20 mEq/L`)

### 1. ระดับความรุนแรงของ Hypokalemia (Formal Cutoffs)
| ระดับ | Serum K⁺ (mEq/L) | แนวทางหลัก & เป้าหมาย |
|---|---|---|
| **Mild** | **3.0 – 3.4** | Oral KCl (Elixir / Tablet) + หยุด/ลดสาเหตุ (เป้าทั่วไป **≥ 3.5**; ใน **ACS / HF / Arrhythmia** ตั้งเป้า **4.0–4.5 mEq/L**) |
| **Moderate** | **2.5 – 2.9** (ไม่มี ECG change) | Oral KCl ขนาดสูง (± Peripheral IV KCl ≤ 10 mEq/hr) + ตรวจ/แก้ Mg²⁺ |
| **Severe / Emergency** | **< 2.5** หรือมี **ECG changes / กล้ามเนื้ออ่อนแรง / หายใจลำบาก** | Telemetry/ICU + **IV KCl ใน NSS** (± Oral KCl ร่วม) + แก้ Mg²⁺ + เจาะซ้ำทุก 2–4 ชม. |

### 2. แยกสาเหตุ Hypokalemia ด้วย Spot Urine K⁺/Cr และ Acid-Base (Numeric Cutoffs)
| กลุ่มสาเหตุ | จุดสังเกต Lab Cutoff | ตัวอย่างโรคที่พบบ่อยในไทย |
|---|---|---|
| **Renal K⁺ Loss** | **Spot Urine K/Cr > 13 mEq/g** (หรือ Urine K > 20 mEq/L) | Diuretics (Furosemide/HCTZ), Amphotericin B, Leptospirosis, Hyperaldosteronism, RTA (Metabolic acidosis) |
| **GI / Extra-renal Loss** | **Spot Urine K/Cr < 13 mEq/g** (หรือ Urine K < 20 mEq/L) | ท้องเสียเรื้อรัง (Metabolic acidosis), อาเจียน / NG suction (Metabolic alkalosis) |
| **Transcellular Shift** | Urine K ต่ำ + K⁺ ย้ายเข้าเซลล์ชั่วคราว (**ระวัง Rebound High K!**) | Insulin, Salbutamol NB, **Thyrotoxic Periodic Paralysis (TPP)** |

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **12-Lead ECG (STAT เมื่อ K⁺ < 3.0 หรือมีอาการ)** — ตรวจหา T flattening, ST depression, Prominent U wave, QTc prolongation หรือ PVC
- [ ] **Serum Electrolytes (Na⁺, K⁺, Cl⁻, HCO₃⁻) + BUN/Cr** — ประเมินความรุนแรง (`< 2.5` / `2.5–2.9` / `3.0–3.4`), Acid-Base ร่วม และเช็ก CrCl ก่อนเติม KCl

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **Serum Magnesium (Mg²⁺ — บังคับส่งคู่ทุกเคส!)** — Hypomagnesemia (`< 1.7 mg/dL`) ทำให้ไตรั่ว K⁺ ไม่หยุด เติม KCl เท่าไหร่ก็ไม่ขึ้น!
- [ ] **Spot Urine K⁺ & Urine Cr (เจาะก่อนเติม KCl)** — แยก Renal loss (`> 13 mEq/g`) vs Extra-renal loss (`< 13 mEq/g`)

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **TSH / Free T4** — ส่งในชายไทยอายุน้อยที่มาด้วยแขนขาอ่อนแรงเฉียบพลัน + Hypokalemia (Rule out **TPP**!)
- [ ] **Serial Serum K⁺ (ทุก 2–4 ชม. หรือหลังเติมทุก 40–60 mEq)** — เฝ้าระวังทั้งการฟื้นตัวและ Rebound Hyperkalemia (โดยเฉพาะใน CKD & TPP)

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **เช็ก ECG + กฎความปลอดภัย IV KCl**: **ห้ามฉีด IV KCl push เด็ดขาด!**, **ผสมใน `0.9% NaCl` (NSS) เท่านั้น** (ห้ามผสม D5W!), และคุมอัตรา **Peripheral IV `≤ 10 mEq/hr`** (`≤ 40 mEq/L`)
- **เลือก Route ตามอาการ**: หากกินได้และไม่มี ECG change ให้ **Oral Elixir KCl 10%** ทันที; หากกินไม่ได้ มี ECG change หรือ `K⁺ < 2.5` ให้เริ่ม **IV KCl ใน NSS** (ใช้ Central line + Cardiac monitor หากต้องให้ `10–20 mEq/hr`)
- **Thyrotoxic Periodic Paralysis (TPP)**: ให้ **Propranolol 40–80 mg PO** คู่กับ **จำกัด KCl ≤ 60–90 mEq** เพื่อกัน Rebound Hyperkalemia!

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
*(อ้างอิงการขาด: K⁺ ลดลง `0.3 mEq/L` ≈ ร่างกายขาด ~`100 mEq`)*
| ยา (Drug) | Line of Therapy | ขนาดยา (Dose) | วิธีให้ / อัตราเร็ว | เหมาะกับผู้ป่วยกลุ่มไหน (Patient-Specific Selection) |
|---|---|---|---|---|
| Elixir KCl 10% (20 mEq / 15 mL) | 1st-Line (Oral — เร็วและปลอดภัยสุด) | 15–30 mL (20–40 mEq) | PO q4–6h ผสมน้ำเย็นหลังอาหาร | Mild–Moderate HypoK ที่กินได้ ไม่มี ECG change (ใช้เสริมคู่ Peripheral IV KCl ได้ในรายที่ต้องดัน K⁺ เร็วแต่ไม่มี Central line) |
| KCl Tablet (500–750 mg = 6.7–10 mEq) | 1st-Line Alternative (Oral) | 2–4 เม็ด (20–40 mEq) | PO BID–TID หลังอาหาร | Mild HypoK / Maintenance (เลี่ยงในผู้ป่วยกลืนลำบาก, ลำไส้อุดตัน หรือ Active GI ulcer) |
| IV KCl (Peripheral Line) | 1st-Line (IV — กินไม่ได้ / Moderate–Severe) | 20–40 mEq ใน **0.9% NaCl 1,000 mL** | อัตรา **≤ 10 mEq/hr** (≤ 250 mL/hr ของ 40 mEq/L) | กินไม่ได้, Ileus, หรือ Moderate–Severe HypoK (**ห้ามผสม D5W! ห้าม IV push!**; ลดขนาดและเช็กถี่ใน CrCl < 30) |
| IV KCl (Central Line — ICU) | 1st-Line (Severe / Life-Threatening) | 20 mEq ใน **0.9% NaCl 100 mL** | อัตรา **10–20 mEq/hr** (max 40 ในวิกฤต) | `K⁺ < 2.5` ที่มี **ECG changes, กล้ามเนื้อหายใจอ่อนแรง, หรือ ACS/VT** (ต้องติด Continuous ECG monitor + เจาะ K⁺ ทุก 2 ชม.) |
| 50% MgSO₄ (IV) | Adjunctive (Mandatory if HypoMg) | 2 g (4 mL) ใน NSS 100 mL | IV หยดช้าๆ 1–2 ชม. | Hypokalemia ที่มี **Hypomagnesemia (`< 1.7`)** หรือ Refractory HypoK (**ลดขนาด 50% เมื่อ CrCl < 30** + เช็ก DTR) |
| Propranolol (PO — เฉพาะ TPP) | 1st-Line (Specific for TPP) | 40–80 mg | PO single/divided dose คู่กับ KCl จำกัด ≤ 60–90 mEq | **Thyrotoxic Periodic Paralysis (TPP)** — หยุดการดึง K⁺ เข้าเซลล์และลดความเสี่ยง Rebound Hyperkalemia! |

### 3. Non-Pharmacologic & Procedures
- **Central Venous Access**: พิจารณาเปิด Central line ใน ICU เมื่อจำเป็นต้องให้ IV KCl อัตรา `> 10 mEq/hr` (ความเข้มข้น `20 mEq / 100 mL`)
- **หยุด/ปรับตัวกระตุ้น**: ทบทวน Loop/Thiazide diuretics, Laxatives และอาหาร/น้ำตาลมื้อใหญ่ที่เป็นตัวกระตุ้น TPP

### 4. Supportive Care
- **แก้ Magnesium ควบคู่เสมอ**: ตรวจและเติม MgSO₄ เมื่อ `Mg²⁺ < 1.7 mg/dL` เพื่อหยุด Renal K⁺ wasting
- **Target K⁺ เฉพาะโรค**: ตั้งเป้าทั่วไป **`≥ 3.5 mEq/L`** และปรับเป็น **`4.0–4.5 mEq/L`** ในผู้ป่วย **ACS, Heart Failure, หรือ Arrhythmia**
- **CKD / CrCl < 30 Safety**: ลดขนาด KCl และเฝ้าระวัง Rebound Hyperkalemia อย่างใกล้ชิด

### 5. Monitoring & Lab Follow-up
- **Serial Serum K⁺**: เจาะติดตามซ้ำทุก **2–4 ชม.** หรือ **หลังเติม KCl ทุก 40–60 mEq** (เฉพาะใน CKD และ TPP ให้เจาะถี่ขึ้นเพื่อจับ Rebound Hyperkalemia)
- **Continuous ECG Monitor**: บังคับติดตลอดช่วงให้ IV KCl ทาง Central line หรือผู้ป่วยที่มี U wave / QTc ยาว / Arrhythmia
- **DTR & RR Check**: ตรวจเมื่อให้ IV MgSO₄ ร่วมในผู้ป่วยไตเสื่อม

## Disposition & Follow-up

- **ICU / Telemetry**: `K⁺ < 2.5 mEq/L` ที่มี ECG changes, กล้ามเนื้อหายใจอ่อนแรง หรือต้องเติม IV KCl > 10 mEq/hr ทาง Central line
- **Monitor**: เจาะ K⁺ ซ้ำหลังเติมทุก 40–60 mEq (หรือใน 2–4 ชม.)

## Clinical Pearls & Pitfalls

- **Pearl**: อยากดัน K⁺ เร็วแต่ไม่มี Central line → ให้ **Oral Elixir KCl 30 mL (40 mEq)** ควบคู่กับ **Peripheral IV KCl (10 mEq/hr)** จะเติมได้อย่างปลอดภัยและเร็วมาก
- **Pitfall**: เติม KCl ไปแล้ว > 100 mEq แต่ K⁺ ยังค้างที่ 2.6 → **ลืมตรวจและเติม Magnesium!**
