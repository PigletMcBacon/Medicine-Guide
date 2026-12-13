---
id: acid-base-disorders
slug: acid-base-disorders
title: "Acid-Base Disorders (Metabolic & Respiratory Acidosis / Alkalosis)"
titleTh: "ความผิดปกติของสมดุลกรด-ด่าง (การอ่าน ABG และแนวทางแก้ไข)"
specialty: nephrology
aliases: ["Acid-Base", "ABG", "Metabolic Acidosis", "HAGMA", "NAGMA", "Metabolic Alkalosis", "Respiratory Acidosis", "Anion Gap", "Winter Formula", "Delta-Delta", "กรดเกิน", "เลือดเป็นกรด", "อ่าน ABG"]
setting: ["ER", "IPD", "ICU"]
urgency: emergency
guidelineOrg: "NEJM Physiological Approach to Acid-Base Assessment (Berend et al.) & SSC/KDIGO"
guidelineYear: 2024
thaiCpg: "Nephrology Society of Thailand Acid-Base & Electrolyte Handbook"
thaiCpgYear: 2022
lastReviewed: "2026-12-13"
nextReviewDue: "2027-12-10"
status: current
calculators: ["anion-gap", "crcl"]
drugs: ["0.9% NaCl / Balanced Crystalloid", "Sodium Bicarbonate (NaHCO3 — เฉพาะข้อบ่งชี้!)", "KCl (ใน Metabolic Alkalosis)", "Fomepizole / Ethanol (Toxic Alcohol)", "Acetazolamide", "Thiamine"]
labs: ["ABG (pH, PaCO2, HCO3-, PaO2)", "Electrolytes (Na+, K+, Cl-, HCO3-)", "Serum Albumin (Albumin-Corrected AG!)", "Serum Lactate & Ketones (BHB)", "BUN/Cr & Blood Glucose", "Serum Osmolality (Osmolar Gap ใน Toxic Alcohol!)", "Urine Electrolytes (Urine Cl- / Urine AG)"]
symptoms: ["Kussmaul deep rapid breathing", "tachypnea", "confusion", "somnolence", "hypotension", "หายใจหอบลึก", "ซึมจาก CO2 คั่ง", "ช็อกเลือดเป็นกรด"]
summary: "คู่มืออ่าน ABG 5 ขั้นตอนอย่างเป็นระบบ (pH → Primary Disorder → Winter's Formula/Compensation → Albumin-Corrected Anion Gap → Delta-Delta เพื่อจับ Mixed Disorder!), แยก HAGMA (GOLD MARK) vs NAGMA (HARD-UP) vs Metabolic Alkalosis (Urine Cl-) และข้อบ่งชี้ที่แท้จริงของ IV NaHCO3"
sources:
  - id: nejm-acid-base
    label: "NEJM Physiological Approach"
    org: "New England Journal of Medicine (Berend, de Vries & Gans)"
    year: 2014
    title: "Physiological Approach to Assessment of Acid-Base Disturbances"
    url: "https://pubmed.ncbi.nlm.nih.gov/25295502/"
    region: international
  - id: bicar-icu-lancet
    label: "BICAR-ICU Trial (Lancet)"
    org: "The Lancet"
    year: 2018
    title: "Sodium Bicarbonate Therapy for Patients With Severe Metabolic Acidaemia in the ICU (BICAR-ICU)"
    url: "https://pubmed.ncbi.nlm.nih.gov/29910040/"
    region: international
changelog:
  - year: 2024
    summary: "ยืนยันมาตรฐานการประเมิน 5 ขั้นตอนร่วมกับ Albumin-Corrected Anion Gap (ทุก Albumin ที่ลดลง 1 g/dL จาก 4.0 ต้องบวก AG เพิ่ม 2.5!) และย้ำเกณฑ์ให้ IV NaHCO3 ใน Severe Metabolic Acidosis (pH < 7.15–7.20 โดยเฉพาะเมื่อมี AKI Stage 2–3 ตาม BICAR-ICU trial) แทนการฉีดพร่ำเพรื่อใน Lactic Acidosis / DKA"
references:
  - title: "Physiological Approach to Assessment of Acid-Base Disturbances"
    org: "NEJM"
    year: 2014
    url: "https://pubmed.ncbi.nlm.nih.gov/25295502/"
  - title: "BICAR-ICU Trial: Sodium Bicarbonate in Severe Metabolic Acidaemia"
    org: "The Lancet"
    year: 2018
    url: "https://pubmed.ncbi.nlm.nih.gov/29910040/"
---

## Red Flags & Immediate Stabilization

- **Life-Threatening Acidemia (`pH < 7.10–7.15`)**: เสี่ยง Refractory Shock (Vasopressor ไม่ตอบสนอง), Malignant Arrhythmia, และ Cardiac Arrest → **หาและรักษาต้นเหตุทันที** (Sepsis/Hypoperfusion, DKA, Toxic alcohol, AKI/Uremia) และห้ามกดการหายใจ!
- **Acute Severe Respiratory Acidosis (`pH < 7.25–7.30` + `PaCO₂ พุ่งสูง` + ซึม)**: เป็นภาวะ **Ventilatory Failure!** → เริ่ม **BiPAP (NIV)** ใน AECOPD/Pulmonary edema หรือ **Intubation** ทันทีหากซึม/ไม่ปกป้องทางเดินหายใจ (**ห้ามให้ NaHCO₃ แก้ Respiratory Acidosis!** เพราะยิ่งสร้าง CO₂ เพิ่ม!)
- **Toxic Alcohol Emergency (Methanol / Ethylene Glycol)**: พบ **Severe HAGMA + High Osmolar Gap (`> 10–15 mOsm/kg`)** + ตามัว/ตาบอด (Methanol) หรือผลึก Calcium oxalate ในปัสสาวะ/AKI (Ethylene glycol) → ให้ **Fomepizole** (หรือ IV/PO Ethanol ใน รพ.ไทย) + **Emergent Hemodialysis!**

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **วินิจฉัยจากอะไร**: ใช้ **ABG (pH, PaCO₂, HCO₃⁻)** ร่วมกับ **Serum Electrolytes + Serum Albumin** เพื่อคำนวณ Winter's Formula, **Albumin-Corrected Anion Gap**, และ **Delta-Delta** (รวมถึง Osmolar Gap / Urine Cl⁻ / Urine AG ตามบริบท)
- **ค่า Cutoff ยืนยันโรค**: **Acidemia `pH < 7.35`** / **Alkalemia `pH > 7.45`** • **Corrected AG `> 12 mEq/L`** = HAGMA (GOLD MARK) • **ΔAG/ΔHCO₃ `< 1` = NAGMA ซ้อน**, **`> 2` = Metabolic Alkalosis ซ้อน** • **Osmolar Gap `> 10–15 mOsm/kg`** = Toxic Alcohol!

### 1. กฎ 5 ขั้นตอนอ่าน ABG และสูตรค่า Cutoff ที่ต้องแม่น (NEJM Physiological Approach)
| ขั้นตอน | สูตรคำนวณ / ค่า Cutoff ปกติ | การแปลผล (จับ Mixed Disorder ให้ขาด!) |
|---|---|---|
| **Step 1: ดู pH** | ปกติ **`7.35 – 7.45`** (ค่ากลาง `7.40`) | `< 7.35` = Acidemia; `> 7.45` = Alkalemia *(หมายเหตุ: pH ปกติไม่ได้แปลว่าไม่มี Acid-Base disorder อาจเป็น Mixed!)* |
| **Step 2: หา Primary Disorder** | `PaCO₂` ปกติ **`35–45 mmHg`**; `HCO₃⁻` ปกติ **`22–26 mEq/L`** | pH กับ PaCO₂ ไปทางตรงข้าม = **Respiratory**; pH กับ HCO₃⁻ ไปทางเดียวกัน = **Metabolic** |
| **Step 3: เช็ก Compensation (Winter's Formula!)** | **Metabolic Acidosis**: `Expected PaCO₂ = (1.5 × HCO₃⁻) + 8 ± 2` | หาก PaCO₂ จริง **สูงกว่า** Expected = มี **Respiratory Acidosis ซ้อน!** (ใกล้เหนื่อยล้า/ต้องใส่ท่อ!); หาก **ต่ำกว่า** = มี Respiratory Alkalosis ซ้อน |
| **Step 3b: Respiratory Compensation** | **Acute Resp Acidosis**: ΔHCO₃ = `+1` ต่อ ΔPaCO₂ `+10`; **Chronic**: ΔHCO₃ = `+4` ต่อ ΔPaCO₂ `+10` | **Acute Resp Alkalosis**: ΔHCO₃ = `−2` ต่อ ΔPaCO₂ `−10`; **Chronic**: `−4 ถึง −5` ต่อ ΔPaCO₂ `−10` |
| **Step 4: Albumin-Corrected Anion Gap** | `AG = Na⁺ − (Cl⁻ + HCO₃⁻)` (ปกติ `≤ 12`); **Corrected AG** = `AG + 2.5 × (4.0 − Albumin)` | **Corrected AG `> 12`** = **HAGMA (GOLD MARK)** *(Glycols, Oxoproline, **L-Lactate**, D-Lactate, **Methanol**, **Aspirin**, **Renal failure**, **Ketoacidosis**)*; **AG ปกติ (`≤ 12`)** = **NAGMA** (ท้องเสีย, RTA, NSS overload!) |
| **Step 5: Delta-Delta (เฉพาะใน HAGMA!)** | `ΔAG = Corrected AG − 12`; `ΔHCO₃ = 24 − HCO₃⁻`; เช็ก **`ΔAG / ΔHCO₃`** | **`1 – 2`**: Pure HAGMA; **`< 1`**: มี **NAGMA ซ้อน!** (เช่น ท้องเสีย + Lactate); **`> 2`**: มี **Metabolic Alkalosis ซ้อน!** (เช่น อาเจียน + DKA!) |

### 2. แผนผังการอ่าน ABG และแยกชนิดความผิดปกติ (5-Step Acid-Base Flowchart)
```mermaid
flowchart TD
  A["ABG + Electrolytes + Albumin"] --> B{"Primary Disorder from pH, PaCO2, HCO3?"}
  B -- "Low pH + Low HCO3" --> C["Metabolic Acidosis -> Check Winter's Formula & Corrected AG"]
  C -- "Corrected AG > 12" --> D["HAGMA (GOLD MARK): Check Lactate, Ketones, Cr, Osmolar Gap + Delta-Delta"]
  C -- "Corrected AG <= 12" --> E["NAGMA: Diarrhea / RTA / NSS Overload -> Check Urine AG"]
  B -- "High pH + High HCO3" --> F["Metabolic Alkalosis -> Check Spot Urine Cl-"]
  F -- "Urine Cl- < 20 (Saline-Responsive)" --> G["Vomiting / NG Suction / Prior Diuretics -> Give 0.9% NaCl + KCl"]
  F -- "Urine Cl- > 20 (Saline-Resistant)" --> H["Hyperaldosteronism / Severe HypoK / Active Diuretic -> Treat Cause + KCl"]
  B -- "Low pH + High PaCO2" --> I["Respiratory Acidosis (COPD / Opioids / Neuromuscular) -> Ventilation / NIV!"]
  B -- "High pH + Low PaCO2" --> J["Respiratory Alkalosis (Sepsis / PE / Pain / Salicylate / Pregnancy) -> Treat Cause"]
```

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **ABG (Arterial Blood Gas)** — ยืนยัน pH, PaCO₂, HCO₃⁻ และ PaO₂/FiO₂ *(VBG ใช้ประเมิน pH/HCO₃⁻ ได้ดีใน DKA/Metabolic disorder แต่ต้องใช้ ABG ใน Respiratory failure!)*
- [ ] **Electrolytes (Na⁺, K⁺, Cl⁻, HCO₃⁻) + Blood Glucose + Serum Lactate** — คำนวณ Anion Gap และคัดกรอง Lactic acidosis / DKA ทันที

### 2. Core Diagnostic / ยืนยันสาเหตุของ Acid-Base Disorder
- [ ] **Serum Albumin** — **ห้ามลืม!** ผู้ป่วย ICU/ตับแข็ง/ขาดสารอาหารที่ Albumin 2.0 จะซ่อน HAGMA ไว้ถึง 5 mEq/L หากไม่คำนวณ **Albumin-Corrected AG**!
- [ ] **Serum Ketones (Beta-hydroxybutyrate) + BUN/Cr** — คัดกรอง Ketoacidosis (DKA/Alcoholic/Starvation) และ Uremia
- [ ] **Measured Serum Osmolality (คำนวณ Osmolar Gap)** — ส่งทันทีเมื่อสงสัย **Toxic Alcohol (Methanol/Ethylene glycol)**: `Calc Osm = 2×Na + (Glucose/18) + (BUN/2.8)`; **Gap `> 10–15`** = มีสารพิษแฝง!

### 3. Baseline & Supportive / แยก NAGMA และ Metabolic Alkalosis
- [ ] **Spot Urine Electrolytes (Urine Cl⁻ ใน Metabolic Alkalosis; Urine Na⁺, K⁺, Cl⁻ → Urine AG ใน NAGMA)** — ใน Metabolic Alkalosis: `Urine Cl⁻ < 20` = Saline-responsive; ใน NAGMA: `Urine AG ติดลบ` = ท้องเสีย (ไตขับ NH₄⁺ ได้ปกติ), `Urine AG เป็นบวก` = RTA!

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **รักษาต้นเหตุเสมอ — อย่ารีบฉีด NaHCO₃ ปิดเลข Lab**: กู้ชีพช็อก/Sepsis (Lactic acidosis), ให้ Insulin + Fluid (DKA), หรือช่วยหายใจทันทีใน Respiratory acidosis
- **Acute Severe Respiratory Acidosis (`pH < 7.25–7.30` + ซึม)**: เริ่ม **BiPAP (NIV)** ใน AECOPD/Pulmonary edema หรือ **Intubation** ทันทีหากไม่ปกป้องทางเดินหายใจ (**ห้ามฉีด NaHCO₃!**)
- **สงสัย Toxic Alcohol (Severe HAGMA + Osmolar Gap `> 10–15`)**: เริ่ม **Fomepizole** (หรือ Ethanol) + **Folic acid** และประสาน **Emergent Hemodialysis** ทันที

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
| ลำดับ / ภาวะ | ยา / การรักษา | ขนาดยาและวิธีให้ (Adult) | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวังสำคัญ |
|---|---|---|---|---|
| **1st-Line (HAGMA — Sepsis / DKA)** | **รักษาต้นเหตุ (Balanced Crystalloid / Vasopressor / Insulin)** | ตามโปรโตคอล Sepsis / DKA | Lactic acidosis (`pH ≥ 7.15`) และ DKA (`pH ≥ 7.0`) | การฉีด NaHCO₃ พร่ำเพรื่อทำให้ **CO₂ คั่งในเซลล์, Ca²⁺ ตก, และ Na⁺ เกิน!** |
| **Targeted (Severe Acidemia `pH < 7.15–7.20` + AKI / NAGMA)** | **Sodium Bicarbonate (IV Isotonic Infusion)** | ผสม **7.5% NaHCO₃ 3 amps (150 mEq) ใน D5W 850–1,000 mL** หยดช้าๆ เป้า **`pH ≥ 7.20–7.25`** *(BICAR-ICU)* | **Severe Metabolic Acidemia (`pH < 7.15–7.20`) + AKI Stage 2–3**, Severe NAGMA (`pH < 7.20`), HyperK+Acidosis, Salicylate/TCA toxicity | ระวัง **Volume overload, Hypernatremia, Hypokalemia, และ Hypocalcemia (Ionized Ca ตก!)**; ไม่แนะนำใน DKA (`pH ≥ 6.9–7.0`) หรือ Lactic acidosis (`pH ≥ 7.15–7.20`) |
| **1st-Line (Saline-Responsive Metabolic Alkalosis — `UCl < 20`)** | **0.9% NaCl + KCl** | **0.9% NaCl IV + เติม KCl** (แก้ Cl⁻ และ K⁺ พร้อมกัน!) | อาเจียนมาก, NG suction, หลังได้ยาขับปัสสาวะ | **ต้องแก้ทั้ง Cl⁻ และ K⁺** ไตจึงจะยอมขับ HCO₃⁻ ส่วนเกินทิ้ง! |
| **Alternative (Metabolic Alkalosis ใน HF / น้ำเกิน)** | **Acetazolamide** | **250–500 mg PO/IV OD–BID** (ระยะสั้น 1–2 วัน) | **Post-hypercapnic หรือ Diuretic-induced Metabolic Alkalosis** ที่ให้ NSS ไม่ได้ (น้ำเกิน/HF) | เฝ้าระวัง Hypokalemia |

### 3. Non-Pharmacologic & Procedures
- **Ventilatory Support (Acute Respiratory Acidosis)**: ใช้ **BiPAP (NIV)** ใน AECOPD (`pH ≤ 7.35`) / Obesity hypoventilation หรือ **Intubation** ปรับ Minute ventilation เพิ่มการขับ CO₂ (ระวังอย่าลด PaCO₂ เร็วเกินใน Chronic CO₂ retainer)
- **Emergent Hemodialysis**: ทำทันทีใน **Toxic Alcohol (Methanol / Ethylene glycol)**, Salicylate toxicity รุนแรง, หรือ Severe Uremic Acidosis ที่มีข้อบ่งชี้ AEIOU
- **Opioid Reversal**: ให้ **Naloxone** เมื่อ Respiratory acidosis เกิดจาก Opioid overdose

### 4. Supportive Care
- **Balanced Fluid vs NSS**: ใช้ Balanced crystalloid / 0.9% NaCl แก้ Hypoperfusion ตามภาวะกรด-ด่าง (หลีกเลี่ยง NSS ปริมาณมากเกินไปเมื่อไม่มี Metabolic alkalosis เพราะทำให้เกิด Hyperchloremic NAGMA)
- **Electrolyte Repletion**: เติม **KCl** ควบคู่กับ `0.9% NaCl` ใน Metabolic alkalosis และประคอง **K⁺ / Ionized Ca²⁺** ระหว่างให้ Isotonic NaHCO₃

### 5. Monitoring & Lab Follow-up
- **Serial ABG / VBG + Electrolytes**: ติดตามซ้ำทุก **2–4 ชม.** หลังให้ NaHCO₃ หรือปรับเครื่องช่วยหายใจ (จับตา **K⁺ และ Ionized Ca²⁺** ตก)
- **Reassess Compensation & Delta-Delta**: ตรวจซ้ำ **Albumin-Corrected AG** และ **Winter's Formula** เพื่อจับ Mixed disorder ที่อาจโผล่หลังเริ่มรักษา

## Disposition & Follow-up

- **ICU**: `pH < 7.20`, Acute ventilatory failure, Toxic alcohol (รอ Emergent HD), หรือ Refractory shock
- ติดตาม ABG/VBG + Electrolytes (โดยเฉพาะ **K⁺ และ Ionized Ca²⁺**) ทุก 2–4 ชม. หลังให้ NaHCO₃

## Thai CPG & Local Context

- **เหล้าเถื่อน / Methanol Poisoning ในไทย**: เจอผู้ป่วยดื่มสุราต้มเองแล้วมา ER ด้วยหอบลึก (`pH 6.95`, HAGMA สูง, ตามัว/มองเห็นเหมือนหิมะตก) → หากไม่มี Fomepizole ให้ใช้ **Oral/IV Ethanol (เหล้าขาว 40% หรือ 10% Ethanol IV)** แข่งจับ Alcohol dehydrogenase ทันที + **Folic acid 50 mg IV q6h** + ส่งทำ **Emergency Hemodialysis**!
- **สูตร NaHCO₃ ใน รพ.ไทย**: 7.5% NaHCO₃ 1 ampoule (50 mL) ≈ **44.6 mEq** — เวลาให้ทาง IV ควรเจือจางใน D5W (3 amps in D5W 850 mL ≈ Isotonic 134 mEq/L) แทนการฉีด push หลายแอมป์รวดเดียว (ยกเว้น Cardiac arrest/TCA/Severe HyperK!)

## Clinical Pearls & Pitfalls

- **Pearl**: เจอผู้ป่วย **DKA** ที่ `pH 7.36, HCO₃ 20, AG 26` → อย่าหลงนึกว่าไม่หนัก! ลองเช็ก **Delta-Delta**: `ΔAG = 14` แต่ `ΔHCO₃ = 4` (`ΔAG / ΔHCO₃ = 3.5 > 2`) → แปลว่ามี **Severe HAGMA (DKA) ซ้อนกับ Metabolic Alkalosis (อาเจียนหนักมาก)** จน pH กลับมาดูเหมือนปกติ!
- **Pitfall 1**: ลืมปรับ **Anion Gap ด้วย Albumin** ในคนไข้ ICU ที่ Albumin 1.8 g/dL → ค่า AG ที่เครื่องรายงานอาจเป็น 11 (ดูเหมือนปกติ!) แต่ **Corrected AG จริงคือ 16.5 (= ซ่อน HAGMA/Lactic acidosis ไว้!)**
- **Pitfall 2**: เจอคนไข้ Septic shock ที่มี Lactic acidosis `pH 7.24` แล้วสั่งฉีด **7.5% NaHCO₃ 2 amps IV push** → ไม่ได้ลดอัตราตาย แถมทำให้ Ionized Ca²⁺ ตกจนหัวใจบีบตัวแย่ลงและ CO₂ พุ่งขึ้น!
