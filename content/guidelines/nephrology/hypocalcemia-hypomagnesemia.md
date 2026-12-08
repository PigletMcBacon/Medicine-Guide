---
id: hypocalcemia-hypomagnesemia
slug: hypocalcemia-hypomagnesemia
title: "Hypocalcemia & Hypomagnesemia"
titleTh: "ภาวะแคลเซียมและแมกนีเซียมในเลือดต่ำ"
specialty: nephrology
aliases: ["Hypocalcemia", "Low Ca", "Hypomagnesemia", "Low Mg", "Tetany", "Torsades", "แคลเซียมต่ำ", "แมกนีเซียมต่ำ", "มือจีบ"]
setting: ["ER", "IPD", "ICU", "OPD"]
urgency: urgent
guidelineOrg: "Endocrine Society / ESE & AHA ACLS"
guidelineYear: 2024
thaiCpg: "Nephrology / Endocrine Society of Thailand Electrolyte Handbook"
thaiCpgYear: 2022
lastReviewed: "2026-12-08"
nextReviewDue: "2027-12-08"
status: current
calculators: ["corrected-ca", "crcl"]
drugs: ["10% Calcium Gluconate IV", "50% Magnesium Sulfate (MgSO4) IV", "Calcium Carbonate PO", "Calcitriol / Vitamin D", "Magnesium Oxide PO"]
labs: ["Serum Calcium + Serum Albumin (คำนวณ Corrected Ca)", "Ionized Calcium (iCa — ในผู้ป่วยวิกฤต)", "Serum Magnesium (Mg2+)", "12-Lead ECG (Prolonged QTc!)", "Serum Phosphate, Intact PTH, 25-OH Vitamin D", "BUN/Cr"]
symptoms: ["perioral numbness", "carpopedal spasm", "tetany", "seizure", "laryngospasm", "Chvostek sign", "Trousseau sign", "ชาปากมือจีบ", "ตะคริวเกร็ง", "ชัก"]
summary: "แนวทางแก้ Symptomatic Hypocalcemia ด้วย 10% Calcium Gluconate IV ช้าๆ (ห้ามให้สายเดียวกับ Ceftriaxone/NaHCO₃!) และแก้ Hypomagnesemia / Torsades ด้วย 50% MgSO₄ IV พร้อมสูตรคำนวณ Corrected Ca"
sources:
  - id: ese-hypocalcemia
    label: "ESE Hypoparathyroidism / Ca"
    org: "European Society of Endocrinology (ESE)"
    year: 2022
    title: "Evaluation and Management of Hypoparathyroidism and Acute Hypocalcemia"
    url: "https://pubmed.ncbi.nlm.nih.gov/36330715/"
    region: international
changelog:
  - year: 2024
    summary: "ย้ำการประเมิน Ionized Calcium ในผู้ป่วยวิกฤต/กรด-ด่างผิดปกติ, แก้ Mg²⁺ ควบคู่เสมอใน Refractory Hypocalcemia และห้ามให้ Calcium ร่วมสายกับ Ceftriaxone หรือ Sodium Bicarbonate"
references: []
---

## Red Flags & Immediate Stabilization

- **Symptomatic / Severe Hypocalcemia** (`Corrected Ca < 7.5 mg/dL` หรือ `iCa < 0.8 mmol/L` หรือมี **Tetany, มือจีบ Carpopedal spasm, Laryngospasm, ชัก, QTc ยาวมาก**):
  - ให้ **`10% Calcium Gluconate 10–20 mL (1–2 g)`** ผสม D5W/NSS 50 mL หยด IV ช้าๆ ใน **10–20 นาที** (พร้อมติด ECG monitor!)
- **Torsades de Pointes (Polymorphic VT + Prolonged QTc)**:
  - ฉีด **`50% MgSO₄ 2 g (4 mL)`** เจือจางใน D5W 10–50 mL หยด IV ใน **5–15 นาที** ทันที (แม้ค่า Mg ในเลือดจะปกติ!)
- **ห้ามให้ Calcium Gluconate ร่วมสาย IV เดียวกับ `Ceftriaxone`, `Sodium Bicarbonate` หรือ `Phosphate`** → ตกตะกอนในสายและหลอดเลือดทันที!

## Diagnostic Criteria & Differential Diagnosis

### เกณฑ์วินิจฉัย
- **True Hypocalcemia**: `Corrected Ca < 8.5 mg/dL` (`Ca + 0.8 × [4.0 - Albumin]`) หรือ `Ionized Ca < 1.12 mmol/L`
- **Hypomagnesemia**: `Serum Mg²⁺ < 1.7 mg/dL` (Severe `< 1.0 mg/dL`)
- **สาเหตุพบบ่อยบนวอร์ด**:
  - **Hypocalcemia**: หลังผ่าตัดไทรอยด์/พาราไทรอยด์ (Hypoparathyroidism / Hungry bone), ขาด Vitamin D, CKD, Acute Pancreatitis, Tumor Lysis Syndrome, **Severe Hypomagnesemia** (ยับยั้งการหลั่ง PTH!)
  - **Hypomagnesemia**: ดื่มสุราเรื้อรัง, ท้องเสีย, ยา (**PPI ระยะยาว, Furosemide/Thiazide, Amphotericin B, Aminoglycoside, Cisplatin, Tacrolimus**)

## Lab & Imaging Workup

- [ ] **Serum Calcium + Serum Albumin (คำนวณ Corrected Ca)** — ห้ามรักษาตัวเลข Total Ca ต่ำในผู้ป่วย Albumin ต่ำโดยไม่ได้ปรับแก้ (หรือส่ง **Ionized Ca** ใน ICU!)
- [ ] **Serum Magnesium (Mg²⁺)** — ต้องตรวจคู่เสมอเพราะ Mg ต่ำทำให้แก้ Ca ไม่ขึ้น!
- [ ] **12-Lead ECG** — วัด **QTc** (ทั้ง HypoCa และ HypoMg ทำให้ QTc ยาวและเสี่ยง Torsades!)
- [ ] **Intact PTH + Serum Phosphate + 25-OH Vitamin D + BUN/Cr** — แยกสาเหตุของ True Hypocalcemia (PTH ต่ำ + PO₄ สูง = Hypoparathyroidism; PTH สูง + PO₄ ต่ำ = ขาด Vit D!)

## Treatment & Practical Order Set

### ยารักษา Hypocalcemia & Hypomagnesemia (Adult — 1 แถว = 1 ยา)
| ยา (Drug) | ขนาดยา (Dose) | วิธีให้ / อัตราเร็ว | ข้อควรระวังสำคัญ |
|---|---|---|---|
| 10% Calcium Gluconate (Bolus) | 10–20 mL (1–2 g = 90–180 mg elem. Ca) | ผสม D5W/NSS 50 mL หยด IV ใน 10–20 นาที | ใช้ใน Symptomatic / Severe HypoCa; ติด ECG monitor; ห้ามผสม NaHCO₃/Ceftriaxone |
| 10% Calcium Gluconate (Continuous Drip) | 100 mL (10 amps) ใน D5W/NSS 900 mL | หยด IV 50 mL/hr (~45 mg elem. Ca/hr) | ใช้เมื่ออาการไม่หายหรือ Hungry Bone Syndrome; เจาะ Ca q4–6h |
| Calcium Carbonate (Oral) | 1,000–1,500 mg (400–600 mg elem. Ca) | PO TID พร้อมอาหาร | ใช้ใน Mild/Asymptomatic หรือ Maintenance คู่กับ Vitamin D / Calcitriol |
| 50% MgSO₄ (Severe / Symptomatic) | 2 g (4 mL) ใน NSS/D5W 100 mL | หยด IV ช้าๆ ใน 1–2 ชม. (10–15 นาทีใน Torsades) | หยดช้าๆ ลดการขับทิ้งทางไต; **ลดขนาด 50% ใน CrCl < 30** และเช็ก DTR! |
| Magnesium Oxide (Oral) | 400 mg | PO BID–TID | ใช้ใน Mild Asymptomatic HypoMg (ระวังท้องเสีย) |

## Disposition & Follow-up

- **ICU / Telemetry**: Laryngospasm, ชัก, QTc > 500 ms, Torsades de Pointes หรือต้องใช้ Calcium IV drip ต่อเนื่อง
- **Monitor**: ตรวจ Deep Tendon Reflex (DTR) และ RR ระหว่างให้ MgSO₄ ในผู้ป่วยไตเสื่อม (DTR หายคือสัญญาณแรกของ Mg Toxicity!)

## Clinical Pearls & Pitfalls

- **Pearl**: ในผู้ป่วย **Hypoparathyroidism** หรือ **CKD** ที่ขาดเอนไซม์ 1α-hydroxylase → ให้ **Calcitriol (Active Vitamin D)** คู่ Calcium เพื่อให้ลำไส้ดูดซึมแคลเซียมได้จริง
- **Pitfall**: เติม Calcium ในผู้ป่วย **Tumor Lysis Syndrome** ที่มี Phosphate สูงมาก (> 7–8 mg/dL) โดยไม่มีอาการ → จะตกตะกอน Calcium Phosphate ในไตและหลอดเลือด! (ให้เฉพาะเมื่อมีอาการรุนแรงเท่านั้น)
