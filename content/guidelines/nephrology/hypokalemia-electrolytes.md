---
id: hypokalemia-electrolytes
slug: hypokalemia-electrolytes
title: "Hypokalemia, Hypocalcemia & Hypomagnesemia"
titleTh: "ภาวะโพแทสเซียม แคลเซียม และแมกนีเซียมในเลือดต่ำ"
specialty: nephrology
aliases: ["Hypokalemia", "Low K", "Hypocalcemia", "Low Ca", "Hypomagnesemia", "Low Mg", "KCl", "Torsades", "โพแทสเซียมต่ำ", "K ต่ำ", "แคลเซียมต่ำ", "แมกนีเซียมต่ำ"]
setting: ["ER", "IPD", "ICU", "OPD"]
urgency: urgent
guidelineOrg: "KDIGO / AHA ACLS & Clinical Nephrology Consensus"
guidelineYear: 2024
thaiCpg: "Nephrology Society of Thailand Electrolyte Handbook"
thaiCpgYear: 2022
lastReviewed: "2026-12-08"
nextReviewDue: "2027-12-08"
status: current
calculators: ["corrected-ca", "crcl"]
drugs: ["Elixir KCl / KCl Tablet", "IV KCl (Max 10 mEq/hr Peripheral!)", "10% Calcium Gluconate IV", "50% Magnesium Sulfate (MgSO4) IV", "Oral Magnesium Oxide", "Calcium Carbonate + Vitamin D"]
labs: ["12-lead ECG (U wave, ST depression, Prolonged QTc!)", "Serum Electrolytes (Na, K, Cl, HCO3)", "Serum Magnesium (Mg2+ — ต้องตรวจคู่ทุกเคส!)", "Serum Calcium + Albumin (คำนวณ Corrected Ca / Ionized Ca)", "BUN/Cr", "Spot Urine K+ & Urine Cr (TTKG / Urine K:Cr >13 = Renal K loss)", "TSH (ในชายไทย/เอเชียสงสัย TPP!)"]
symptoms: ["muscle weakness", "cramps", "palpitations", "tetany", "perioral numbness", "carpopedal spasm", "Chvostek/Trousseau sign", "แขนขาอ่อนแรง", "ตะคริว", "ใจสั่น", "ชาปากมือจีบ"]
summary: "คู่มือแก้เกลือแร่ต่ำที่ Intern สั่งใช้จริงทุกเวร: สูตรและเพดานความปลอดภัยการเติม KCl (PO vs IV max 10 mEq/hr ทาง Peripheral), กฎเหล็ก 'ต้องตรวจและแก้ Mg²⁺ เสมอ' ใน Refractory HypoK/HypoCa, และการฉีด Calcium Gluconate ใน Symptomatic Hypocalcemia"
changelog:
  - year: 2024
    summary: "แนวทางมาตรฐานเวชปฏิบัติเกลือแร่: ย้ำกฎความปลอดภัย IV KCl (ห้าม IV push!, Peripheral ≤10 mEq/hr และความเข้มข้น ≤40 mEq/L, Central ≤20–40 mEq/hr พร้อม Cardiac monitor), ย้ำการเติม MgSO₄ ควบคู่เสมอเมื่อ K⁺ หรือ Ca²⁺ ไม่ยอมขึ้น, และระวัง Rebound Hyperkalemia ใน Thyrotoxic Periodic Paralysis"
references:
  - title: "Fluid, Electrolyte, and Acid-Base Disorders Clinical Practice Reference"
    org: "Clinical Nephrology / AHA ACLS"
    year: 2024
    url: "https://kdigo.org/"
---

## Red Flags & Immediate Stabilization

- **Life-Threatening Hypokalemia (`K⁺ < 2.5 mEq/L`, มีกล้ามเนื้ออ่อนแรง/หายใจลำบาก, หรือ ECG ผิดปกติ)**:
  - **12-Lead ECG ทันที!** มองหา **T-wave flattening, ST depression, Prominent U wave, Prolonged QTc → เสี่ยง Torsades de Pointes / VF!**
  - **ห้ามฉีด IV KCl push เด็ดขาด!** (ทำให้หัวใจหยุดเต้นทันที!)
  - **ห้ามผสม IV KCl ในสารน้ำที่มี Dextrose (D5W/D5NSS)** ในภาวะ Hypokalemia รุนแรง → Dextrose จะกระตุ้น Insulin ทำให้ K⁺ ยิ่งถูกดูดเข้าเซลล์จน K⁺ ในเลือดตกลงไปอีก! **ต้องผสมใน `0.9% NaCl` (NSS) เท่านั้น!**
- **Life-Threatening Hypocalcemia (`Corrected Ca < 7.5 mg/dL` หรือมี Tetany, มือจีบ, Laryngospasm, ชัก, QTc ยาวมาก)**:
  - ฉีด **`10% Calcium Gluconate 10–20 mL (1–2 g)`** ผสม D5W/NSS 50 mL หยดช้าๆ ใน **10–20 นาที** (พร้อม ECG monitor) จากนั้นต่อ Calcium drip!
- **Torsades de Pointes (Polymorphic VT + Prolonged QTc)**:
  - ฉีด **`50% MgSO₄ 2 g (4 mL)`** เจือจางใน D5W 10–50 mL หยด IV ใน **5–15 นาที** ทันที (แม้ค่า Mg ในเลือดจะปกติก็ตาม!)

## Diagnostic Criteria & Differential Diagnosis

### 1. กฎเหล็กเชื่อมโยง 3 เกลือแร่ ("The Magnesium Rule")
> **Hypomagnesemia (`Mg²⁺ < 1.7 mg/dL`) ทำให้เกิดทั้ง Refractory Hypokalemia และ Refractory Hypocalcemia!**
> - Mg ต่ำ → เปิด ROMK channel ที่ไตให้รั่ว K⁺ ทิ้งไม่หยุด + ยับยั้งการหลั่ง PTH ทำให้แก้ Ca²⁺ ไม่ขึ้น!
> - **หลักปฏิบัติ**: เจอ K⁺ ต่ำหรือ Ca²⁺ ต่ำที่แก้ยาก → **ตรวจและเติม Mg²⁺ ควบคู่กันทุกครั้ง!**

### 2. สาเหตุพบบ่อยของ Hypokalemia บนหอผู้ป่วยไทย
- **Renal K⁺ Loss (`Spot Urine K/Cr > 13 mEq/g` หรือ `Urine K > 20 mEq/L`)**:
  - **Diuretics (Furosemide, HCTZ)** *(พบบ่อยสุดบนวอร์ด!)*, Amphotericin B, Aminoglycosides, **Leptospirosis**, Primary Aldosteronism (HTN + HypoK + Metabolic alkalosis), RTA Type 1 & 2 (HypoK + NAGMA)
- **GI Loss**: ท้องเสียเรื้อรัง, อาเจียน/NG suction (เสียกรดเกิด Metabolic alkalosis ทำให้ไตรั่ว K⁺ เพิ่ม!)
- **Transcellular Shift (K⁺ ไม่ได้หายไปไหน — ระวัง Rebound Hyperkalemia!)**: **Insulin**, **Salbutamol NB**, **Thyrotoxic Periodic Paralysis (TPP)**, Barium poisoning

## Lab & Imaging Workup

- [ ] **12-Lead ECG** — ตรวจหา U wave, ST depression, **Prolonged QTc (> 470–500 ms)** หรือ PVC/VT
- [ ] **Electrolytes (Na⁺, K⁺, Cl⁻, HCO₃⁻) + BUN/Cr** — ประเมิน Acid-Base ร่วม (NAGMA → คิดถึง Diarrhea/RTA; Metabolic alkalosis → คิดถึง Diuretic/Vomiting/Hyperaldosteronism!)
- [ ] **Serum Magnesium (Mg²⁺)** — **สั่งตรวจควบคู่เสมอ** ในผู้ป่วย Hypokalemia และ Hypocalcemia (โดยเฉพาะคนดื่มสุรา, ได้ PPI/Diuretic/AmB/Cisplatin, ท้องเสีย!)
- [ ] **Serum Calcium + Serum Albumin (คำนวณ Corrected Ca!)** — ห้ามแปล Total Ca โดยไม่ดู Albumin! (หากผู้ป่วยวิกฤตหรือ pH ผิดปกติส่ง **Ionized Calcium [iCa]**)
- [ ] **Spot Urine K⁺ และ Urine Cr** — แยก Renal loss vs Extra-renal loss (เจาะก่อนเติม KCl ยิ่งแม่น!)
- [ ] **TSH / Free T4** — ส่งในชายไทยอายุน้อยที่มาด้วยแขนขาอ่อนแรงเฉียบพลัน + Hypokalemia (Rule out **TPP**!)
- [ ] **Intact PTH + 25-OH Vitamin D + Phosphate** — ส่งใน True Hypocalcemia ที่ไม่ทราบสาเหตุ (แยก Hypoparathyroidism หลังผ่าตัดไทรอยด์ vs Vitamin D deficiency vs CKD!)

## Treatment & Practical Order Set

### 1. Hypokalemia Replacement Order Set (Adult — กฎโดยประมาณ: K⁺ ลดลง 0.3 mEq/L ≈ ขาด K⁺ ในร่างกาย ~100 mEq!)
| ระดับความรุนแรง | สูตรการเติม KCl ที่ปลอดภัย (Adult) | ข้อควรระวังสำคัญ |
|---|---|---|
| **Mild–Moderate (`K⁺ 2.5–3.4 mEq/L`) และกินได้ ไม่มี ECG change** | **Oral KCl (ปลอดภัยที่สุดและดูดซึมดีมาก!)**:<br>- **Elixir KCl 10% (20 mEq / 15 mL)**: **15–30 mL (20–40 mEq) PO q4–6h** (ผสมน้ำดื่มหลังอาหารลดกัดกระเพาะ)<br>- หรือ **KCl Tablet (Madi-K / K-dur 500–750 mg = 6.7–10 mEq/เม็ด)**: 2–4 เม็ด PO BID–TID | เป้าหมายทั่วไป **≥ 3.5 mEq/L**; ใน **ACS / Heart Failure / Arrhythmia** ตั้งเป้า **4.0–4.5 mEq/L**! |
| **Severe (`K⁺ < 2.5 mEq/L`) / กินไม่ได้ / มีอาการอ่อนแรงหรือ ECG change** | **IV KCl (ผสมใน `0.9% NaCl` เท่านั้น! ห้าม D5W!)**:<br>- **ทาง Peripheral IV**: ความเข้มข้น **≤ 40 mEq/L** (เช่น KCl 20–40 mEq in NSS 1,000 mL), อัตราสูงสุด **≤ 10 mEq/hr** *(เกินนี้จะแสบเส้นและเกิด Phlebitis!)*<br>- **ทาง Central Line (ต้องติด ECG Monitor!)**: ให้ได้สูงสุด **20–40 mEq/hr** (เช่น KCl 20 mEq in NSS 100 mL ใน 1 ชม.) | **ลดขนาดและตรวจ K⁺ ถี่ขึ้นมากในผู้ป่วย CKD / CrCl < 30!** และตรวจ K⁺ ซ้ำหลังเติมทุก 40–60 mEq |

### 2. Hypomagnesemia Replacement (Adult — ปกติ `1.7–2.2 mg/dL`)
- **Severe (`Mg < 1.0`) / Symptomatic / Torsades / Refractory HypoK**:
  - **50% MgSO₄ 2 g (4 mL)** ผสม NSS/D5W 100 mL หยด IV ช้าๆ ใน **1–2 ชม.** (หรือ **10–15 นาที** เฉพาะใน Torsades/Eclampsia!) → ให้ซ้ำได้รวม 4–6 g ใน 24 ชม. *(การหยดเร็วเกินทำให้ไตขับ Mg ทิ้งไป >50%!)*
  - **ลดขนาดลงครึ่งหนึ่ง (50%) ในผู้ป่วย CKD / CrCl < 30** และเช็ก Deep tendon reflex (DTR) ป้องกัน Mg toxicity!
- **Mild (`1.2–1.6 mg/dL`, ไม่มีอาการ)**: **Magnesium Oxide 400 mg PO BID–TID** (ระวังท้องเสีย)

### 3. Hypocalcemia Replacement (Adult — ปกติ `Corrected Ca 8.5–10.5 mg/dL`)
- **Symptomatic / Severe (`Corrected Ca < 7.5` หรือ `iCa < 0.8–0.9 mmol/L` หรือ QTc ยาว)**:
  - **10% Calcium Gluconate 10–20 mL (1–2 g) IV over 10–20 min** (1 amp 10 mL มี elemental Ca 90 mg)
  - หากอาการไม่หายหรือ Hypocalcemia รุนแรง (เช่น Hungry Bone Syndrome หลังผ่าตัดพาราไทรอยด์): ต่อ **IV Calcium Gluconate Drip** (`10% Ca gluconate 10 amps [100 mL] in D5W/NSS 900 mL` หยด **50 mL/hr** ≈ 45 mg elemental Ca/hr) พร้อมเช็ก Ca q4–6h!
- **Mild / Asymptomatic**: **Calcium Carbonate 1,000–1,500 mg PO TID** (กินพร้อมอาหาร) + **Vitamin D (Ergocalciferol / Calcitriol)**

## Disposition & Follow-up

- **ICU / Telemetry**: `K⁺ < 2.5` ที่มี ECG changes หรือต้องเติม IV KCl > 10 mEq/hr ทาง Central line, Symptomatic hypocalcemia ที่ต้องใช้ Calcium drip, หรือ Torsades de Pointes
- **Monitor**: เจาะซ้ำ K⁺/Mg²⁺/Ca²⁺ หลังเติมยา 2–4 ชม. เสมอและรักษาสาเหตุหลัก (เช่น ลดขนาด Diuretic หรือเสริม Spironolactone หากเหมาะสม)

## What's New & Changelog

- **Standardized Electrolyte Safety Practice**:
  - ตอกย้ำการใช้ **Oral KCl** เป็นวิธีหลักเมื่อผู้ป่วยกินได้และไม่มีอาการวิกฤต (ปลอดภัยและเพิ่มระดับ K⁺ ได้เร็วกว่าการหยด Peripheral IV 10 mEq/hr เสียอีก!)
  - ย้ำกฎ **ห้ามผสม IV KCl ใน D5W** และ **ห้ามเก็บขวด Concentrated KCl ไว้บนรถฉุกเฉินข้างเตียง** (High-Alert Medication!)

## Thai CPG & Local Context

- **Elixir KCl (น้ำเชื่อม KCl 10%)** เป็นยาที่ทุกหอผู้ป่วยในไทยมีพร้อมใช้ (15 mL = 20 mEq) — แนะนำให้ผสมน้ำผลไม้หรือน้ำเปล่าเย็นๆ ดื่มหลังอาหารเพื่อกลบรสเค็มขมและลดอาการปวดท้อง/คลื่นไส้!
- **ผู้ป่วยไทยที่ได้ Amphotericin B (รักษา Crypto / *T. marneffei*)**: จะเกิด **Severe Hypokalemia + Hypomagnesemia** แทบทุกราย → ให้เติม **KCl + MgSO₄ ป้องกัน** ควบคู่ในแผนการรักษาตั้งแต่วันแรก!

## Clinical Pearls & Pitfalls

- **Pearl (อยากดัน K⁺ เร็วแต่ไม่มี Central line)**: ให้ **Oral Elixir KCl 30 mL (40 mEq)** **ควบคู่กับ** **Peripheral IV KCl (10 mEq/hr)** จะเติมได้ถึง 50–60 mEq ใน 1–2 ชม. อย่างปลอดภัย!
- **Pitfall 1**: เติม KCl ไปแล้ว 120 mEq แต่ K⁺ ยังค้างที่ 2.7 ตลอด 2 วัน → **ลืมตรวจ Serum Magnesium!** พอเติม MgSO₄ 2 g IV วันรุ่งขึ้น K⁺ เด้งขึ้นเป็น 4.0 ทันที!
- **Pitfall 2**: ฉีด **Calcium Gluconate** เข้าเส้น IV เดียวกับ **Ceftriaxone** หรือ **Sodium Bicarbonate** → **ตกตะกอนทันที!** (ห้ามผสมหรือให้สายเดียวกันเด็ดขาด!)
