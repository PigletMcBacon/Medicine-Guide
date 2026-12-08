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
lastReviewed: "2026-12-08"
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

### แยกสาเหตุ Hypokalemia ด้วย Spot Urine K⁺/Cr และ Acid-Base
| กลุ่มสาเหตุ | จุดสังเกต Lab | ตัวอย่างโรคที่พบบ่อยในไทย |
|---|---|---|
| Renal K⁺ Loss | Spot Urine K/Cr > 13 mEq/g หรือ Urine K > 20 | Diuretics (Furosemide/HCTZ), Amphotericin B, Leptospirosis, Hyperaldosteronism, RTA |
| GI / Extra-renal Loss | Spot Urine K/Cr < 13 mEq/g | ท้องเสียเรื้อรัง, อาเจียน / NG suction (เกิด Metabolic alkalosis ร่วม) |
| Transcellular Shift | K⁺ ย้ายเข้าเซลล์ชั่วคราว (ระวัง Rebound High K!) | Insulin, Salbutamol NB, **Thyrotoxic Periodic Paralysis (TPP)** |

## Lab & Imaging Workup

- [ ] **12-Lead ECG** — ตรวจหา U wave, ST depression, QTc prolongation หรือ PVC
- [ ] **Electrolytes (Na⁺, K⁺, Cl⁻, HCO₃⁻) + BUN/Cr** — ประเมิน Acid-Base ร่วมและเช็กการทำงานไตก่อนเติม KCl
- [ ] **Serum Magnesium (Mg²⁺ — บังคับส่งคู่!)** — Hypomagnesemia ทำให้ไตรั่ว K⁺ ไม่หยุด เติม KCl เท่าไหร่ก็ไม่ขึ้น!
- [ ] **Spot Urine K⁺ & Urine Cr** — แยก Renal vs Extra-renal K⁺ loss (เจาะก่อนเติม KCl)
- [ ] **TSH / Free T4** — ส่งในชายไทยอายุน้อยที่มาด้วยแขนขาอ่อนแรงเฉียบพลัน + Hypokalemia (Rule out TPP!)

## Treatment & Practical Order Set

### สูตรการเติมโพแทสเซียม (Adult — 1 แถว = 1 รูปแบบ; K⁺ ลดลง 0.3 ≈ ขาด ~100 mEq)
| ยา (Drug) | ขนาดยา (Dose) | วิธีให้ / อัตราเร็ว | ข้อควรระวังสำคัญ |
|---|---|---|---|
| Elixir KCl 10% (20 mEq / 15 mL) | 15–30 mL (20–40 mEq) | PO q4–6h ผสมน้ำเย็นหลังอาหาร | **ทางเลือกแรกที่ปลอดภัยและเร็วสุด** เมื่อกินได้ ไม่มี ECG change |
| KCl Tablet (500–750 mg = 6.7–10 mEq) | 2–4 เม็ด (20–40 mEq) | PO BID–TID หลังอาหาร | ระวังระคายเคืองกระเพาะ (เลี่ยงในคนกลืนลำบาก/GI ulcer) |
| IV KCl (Peripheral Line) | 20–40 mEq ใน NSS 1,000 mL | อัตรา **≤ 10 mEq/hr** (≤ 250 mL/hr ของ 40 mEq/L) | ห้ามผสม D5W; เกิน 10 mEq/hr จะแสบเส้นและเกิด Phlebitis |
| IV KCl (Central Line — ICU) | 20 mEq ใน NSS 100 mL | อัตรา **10–20 mEq/hr** (max 40 ในวิกฤต) | ต้องติด Continuous ECG Monitor และเจาะ K⁺ ซ้ำทุก 2 ชม. |
| 50% MgSO₄ (เมื่อ Mg²⁺ ต่ำร่วม) | 2 g (4 mL) ใน NSS 100 mL | IV หยดช้าๆ ใน 1–2 ชม. | ลดขนาด 50% หาก CrCl < 30 |

- **เป้าหมาย K⁺**: คนทั่วไป **≥ 3.5 mEq/L**; ใน **ACS / Heart Failure / Arrhythmia** ตั้งเป้า **4.0–4.5 mEq/L**
- **ลดขนาดและตรวจถี่ในผู้ป่วย CKD (CrCl < 30)** และ **TPP** (ใน TPP ให้ Propranolol 40–80 mg PO + จำกัด KCl ไม่เกิน 60–90 mEq กัน Rebound Hyperkalemia!)

## Disposition & Follow-up

- **ICU / Telemetry**: `K⁺ < 2.5 mEq/L` ที่มี ECG changes, กล้ามเนื้อหายใจอ่อนแรง หรือต้องเติม IV KCl > 10 mEq/hr ทาง Central line
- **Monitor**: เจาะ K⁺ ซ้ำหลังเติมทุก 40–60 mEq (หรือใน 2–4 ชม.)

## Clinical Pearls & Pitfalls

- **Pearl**: อยากดัน K⁺ เร็วแต่ไม่มี Central line → ให้ **Oral Elixir KCl 30 mL (40 mEq)** ควบคู่กับ **Peripheral IV KCl (10 mEq/hr)** จะเติมได้อย่างปลอดภัยและเร็วมาก
- **Pitfall**: เติม KCl ไปแล้ว > 100 mEq แต่ K⁺ ยังค้างที่ 2.6 → **ลืมตรวจและเติม Magnesium!**
