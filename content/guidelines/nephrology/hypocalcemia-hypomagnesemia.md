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
lastReviewed: "2026-12-13"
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

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **วินิจฉัยจากอะไร**: ยืนยัน True Hypocalcemia ด้วย **Albumin-Corrected Ca** หรือ **Ionized Ca** ควบคู่กับตรวจ **Serum Mg²⁺**, **12-Lead ECG (QTc)**, และ **Intact PTH + Phosphate** เพื่อแยกสาเหตุ
- **ค่า Cutoff ยืนยันโรค**: **Hypocalcemia**: Corrected Ca **`< 8.5 mg/dL`** (Severe **`< 7.5`**) หรือ Ionized Ca **`< 1.12 mmol/L`** (Severe **`< 0.8`**) • **Hypomagnesemia**: Mg²⁺ **`< 1.7 mg/dL`** (Severe **`< 1.0`**)

### 1. เกณฑ์วินิจฉัยและระดับความรุนแรง (Formal Cutoffs)
| ภาวะ | เกณฑ์ปกติ / Mild | เกณฑ์ Severe / Emergency | สูตร / หมายเหตุสำคัญ |
|---|---|---|---|
| **True Hypocalcemia** | Corrected Ca **< 8.5 mg/dL** หรือ iCa **< 1.12 mmol/L** | Corrected Ca **< 7.5 mg/dL** หรือ iCa **< 0.8 mmol/L** (หรือมี Tetany/ชัก/QTc ยาว) | `Corrected Ca = Total Ca + 0.8 × (4.0 - Albumin)` — ใน ICU/Acid-Base ผิดปกติให้ดู Ionized Ca |
| **Hypomagnesemia** | Serum Mg²⁺ **< 1.7 mg/dL** | Serum Mg²⁺ **< 1.0 mg/dL** (หรือมี Torsades / ชัก / Refractory HypoCa/HypoK) | Mg²⁺ ต่ำยับยั้งการหลั่ง PTH ทำให้แก้ Ca ไม่ขึ้นและทำให้ไตรั่ว K⁺ ต่อเนื่อง |

### 2. แยกสาเหตุ True Hypocalcemia & Hypomagnesemia บนวอร์ด
| สาเหตุ | Intact PTH | Serum Phosphate | จุดสังเกตทางคลินิก |
|---|---|---|---|
| **Hypoparathyroidism** | ต่ำ (หรือต่ำไม่เหมาะสม) | **สูง** | หลังผ่าตัดไทรอยด์/พาราไทรอยด์ (หรือ Hungry bone syndrome) |
| **Vitamin D Deficiency** | **สูง** (Secondary hyperPTH) | **ต่ำ** | 25-OH Vitamin D ต่ำ (< 20 ng/mL), ขาดแสงแดด/Malabsorption |
| **CKD (Stage G3b–G5)** | **สูง** | **สูง** | ขาดเอนไซม์ 1α-hydroxylase สร้าง Active Vitamin D ไม่ได้ |
| **Severe Hypomagnesemia** | ต่ำ (ถูกกดการหลั่ง PTH) | ปกติ/ต่ำ | ดื่มสุรา, ท้องเสีย, PPI ระยะยาว, Loop/Thiazide, Amphotericin B, Aminoglycoside, Cisplatin, Tacrolimus |
| **Acute Pancreatitis / TLS** | สูง | สูงมากใน TLS (> 7–8) | ระวังการเติม Ca ใน TLS เมื่อ Phosphate สูงมาก (เสี่ยงตกตะกอน) |

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **12-Lead ECG** — วัด QTc ทันที (`QTc > 500 ms` เสี่ยง Torsades de Pointes ทั้งจาก HypoCa และ HypoMg)
- [ ] **Serum Calcium + Serum Albumin (คำนวณ Corrected Ca) หรือ Ionized Calcium (iCa)** — ประเมินปรับแก้ Albumin ก่อนรักษา Total Ca ต่ำทุกครั้ง
- [ ] **Serum Magnesium (Mg²⁺)** — ส่งตรวจคู่เสมอ (`< 1.7` / Severe `< 1.0 mg/dL`) เพราะ Mg ต่ำทำให้แก้ Ca และ K⁺ ไม่ขึ้น

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **Intact PTH + Serum Phosphate + 25-OH Vitamin D** — แยก Hypoparathyroidism (PTH ต่ำ + PO₄ สูง) vs ขาด Vit D (PTH สูง + PO₄ ต่ำ) vs CKD

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **BUN / Cr (CrCl) + Electrolytes (K⁺)** — จำเป็นก่อนให้ **MgSO₄** (ลดขนาด 50% เมื่อ `CrCl < 30` และเช็ก DTR) และคัดกรอง Hypokalemia ร่วม

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **Symptomatic / Severe Hypocalcemia** (Tetany, ชัก, Laryngospasm, QTc ยาว, `Corrected Ca < 7.5` หรือ `iCa < 0.8`): ฉีด **10% Calcium Gluconate 10–20 mL (1–2 g)** ผสม D5W/NSS 50 mL หยด IV ช้าๆ **10–20 นาที** พร้อมติด ECG monitor
- **Torsades de Pointes (Polymorphic VT + Prolonged QTc)**: ฉีด **50% MgSO₄ 2 g (4 mL)** เจือจางใน D5W 10–50 mL หยด IV ใน **5–15 นาที** ทันที
- **Line Compatibility Safety**: ห้ามให้ Calcium Gluconate ร่วมสาย IV เดียวกับ Ceftriaxone, Sodium Bicarbonate หรือ Phosphate เพื่อป้องกันการตกตะกอนในสาย

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
| ยา (Drug) | Line of Therapy | ขนาดยา (Dose) | วิธีให้ / อัตราเร็ว | เหมาะกับผู้ป่วยกลุ่มไหน (Patient-Specific Selection) |
|---|---|---|---|---|
| **10% Calcium Gluconate** (IV Bolus) | 1st-Line (Acute / Severe HypoCa) | **10–20 mL** (1–2 g = 90–180 mg elem. Ca) | ผสม D5W/NSS 50 mL หยด IV 10–20 นาที | Symptomatic / `Corrected Ca < 7.5` / `iCa < 0.8` / QTc ยาว (ติด ECG monitor; ห้ามผสม NaHCO₃/Ceftriaxone; ระวังใน TLS ที่มี PO₄ > 7–8 ให้เฉพาะเมื่อมีอาการรุนแรง) |
| **10% Calcium Gluconate** (Continuous Drip) | 2nd-Line (Refractory / Persistent HypoCa) | **100 mL (10 amps)** ใน D5W/NSS 900 mL | หยด IV **50 mL/hr** (~45 mg elem. Ca/hr) | อาการไม่หายหลัง Bolus, หลังผ่าตัดพาราไทรอยด์ หรือ Hungry Bone Syndrome (เจาะ Ca q4–6h) |
| **Calcium Carbonate** (Oral) | 1st-Line (Mild / Maintenance) | **1,000–1,500 mg** (400–600 mg elem. Ca) | PO TID พร้อมอาหาร | Mild/Asymptomatic HypoCa หรือ Maintenance (หากได้ PPI ให้เปลี่ยนเป็น Calcium Citrate เพื่อดูดซึมดีขึ้น) |
| **Calcitriol** (Active Vitamin D) | 1st-Line Add-on (HypoPTH / CKD) | **0.25–0.5 mcg** | PO OD–BID | Hypoparathyroidism หรือ CKD ที่ขาดเอนไซม์ 1α-hydroxylase (จำเป็นเพื่อให้ลำไส้ดูดซึม Ca ได้จริง) |
| **50% MgSO₄** (IV) | 1st-Line (Severe HypoMg / Torsades) | **2 g (4 mL)** ใน NSS/D5W 100 mL | หยด IV ช้าๆ 1–2 ชม. (5–15 นาทีใน Torsades) | `Mg < 1.0`, Symptomatic, Refractory HypoCa/HypoK หรือ Torsades (ลดขนาด 50% ใน CrCl < 30 และเช็ก DTR/RR ทุกครั้ง) |
| **Magnesium Oxide** (Oral) | 1st-Line (Mild / Asymptomatic HypoMg) | **400 mg** | PO BID–TID | Mild HypoMg (`1.0–1.6 mg/dL`) ที่กินได้ (ระวังท้องเสีย; เลี่ยง/ลดขนาดใน CKD Stage G4–G5) |

### 3. Non-Pharmacologic & Procedures
- **Airway Readiness**: เตรียมอุปกรณ์ใส่ท่อช่วยหายใจในรายที่มี **Laryngospasm** จาก Hypocalcemia รุนแรง
- **Drug Reconciliation**: หยุดหรือลดยาที่ทำให้เสีย Mg²⁺/Ca²⁺ โดยไม่จำเป็น (เช่น PPI ระยะยาว, Loop diuretics, Aminoglycosides)

### 4. Supportive Care
- **แก้ Hypomagnesemia ควบคู่เสมอ**: เติม **MgSO₄** หยดช้า 1–2 ชม. เพื่อให้เซลล์ดูดซึมทัน (ลดขนาด 50% เมื่อ `CrCl < 30`) ไม่เช่นนั้นการหลั่ง PTH จะถูกกดและแก้ Ca²⁺/K⁺ ไม่ขึ้น
- **ระวังใน Tumor Lysis Syndrome (TLS)**: หลีกเลี่ยงการเติม Calcium หากไม่มีอาการและ Phosphate สูงมาก (`> 7–8 mg/dL`) เพราะจะเกิดการตกตะกอน Calcium Phosphate ในไต

### 5. Monitoring & Lab Follow-up
- **Continuous ECG / QTc Monitoring**: เฝ้าระวัง `QTc > 500 ms` และ Torsades de Pointes ระหว่างให้ IV Calcium/MgSO₄
- **Serial Ca²⁺ / Mg²⁺ ทุก 4–6 ชม.** ระหว่าง Continuous Calcium drip หรือหลังเติม MgSO₄
- **ตรวจ Deep Tendon Reflex (DTR) และ RR**: เฝ้าระวัง Mg Toxicity ในผู้ป่วยไตเสื่อม (DTR หายเป็นสัญญาณเตือนแรก)

## Red Flags & Immediate Stabilization

- **Symptomatic / Severe Hypocalcemia** (`Corrected Ca < 7.5 mg/dL` หรือ `iCa < 0.8 mmol/L` หรือมี Tetany, มือจีบ Carpopedal spasm, Laryngospasm, ชัก, QTc ยาวมาก):
  - ให้ **10% Calcium Gluconate 10–20 mL (1–2 g)** ผสม D5W/NSS 50 mL หยด IV ช้าๆ ใน **10–20 นาที** พร้อมติด ECG monitor
- **Torsades de Pointes (Polymorphic VT + Prolonged QTc)**:
  - ฉีด **50% MgSO₄ 2 g (4 mL)** เจือจางใน D5W 10–50 mL หยด IV ใน **5–15 นาที** ทันที แม้ค่า Mg ในเลือดจะปกติ
- **แยกสาย IV ของ Calcium Gluconate**: ห้ามให้ร่วมสาย IV เดียวกับ **Ceftriaxone**, **Sodium Bicarbonate** หรือ **Phosphate** เพราะจะตกตะกอนในสายและหลอดเลือดทันที

## Disposition & Follow-up

- **ICU / Telemetry**: Laryngospasm, ชัก, `QTc > 500 ms`, Torsades de Pointes หรือต้องใช้ Calcium IV drip ต่อเนื่อง
- **Monitor**: ตรวจ Deep Tendon Reflex (DTR) และ RR ระหว่างให้ MgSO₄ ในผู้ป่วยไตเสื่อม (DTR หายคือสัญญาณแรกของ Mg Toxicity)

## Clinical Pearls & Pitfalls

- **Pearl**: ในผู้ป่วย Hypoparathyroidism หรือ CKD ที่ขาดเอนไซม์ 1α-hydroxylase ควรให้ **Calcitriol (Active Vitamin D)** คู่กับ Calcium เพื่อให้ลำไส้ดูดซึมแคลเซียมได้จริง
- **Pitfall**: การเติม Calcium ในผู้ป่วย Tumor Lysis Syndrome ที่มี Phosphate สูงมาก (`> 7–8 mg/dL`) โดยไม่มีอาการ จะเสี่ยงตกตะกอน Calcium Phosphate ในไตและหลอดเลือด จึงควรให้เฉพาะเมื่อมีอาการรุนแรงเท่านั้น
