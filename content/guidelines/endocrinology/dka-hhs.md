---
id: dka-hhs
slug: dka-hhs
title: "DKA & HHS (Hyperglycemic Crises)"
titleTh: "ภาวะเลือดเป็นกรดจากคีโตนและภาวะน้ำตาลในเลือดสูงรุนแรง"
specialty: endocrinology
aliases: ["DKA", "HHS", "Diabetic Ketoacidosis", "Hyperosmolar", "Euglycemic DKA", "คีโตน", "น้ำตาลสูง"]
setting: ["ER", "IPD", "ICU"]
urgency: emergency
guidelineOrg: "ADA / EASD / JBDS 2024 Consensus • Thai DM CPG"
guidelineYear: 2024
thaiCpg: "Diabetes Association of Thailand CPG"
thaiCpgYear: 2023
lastReviewed: "2026-12-13"
nextReviewDue: "2027-12-08"
status: current
calculators: ["anion-gap", "corrected-na", "crcl"]
drugs: ["Regular Insulin (RI)", "0.9% NaCl", "0.45% NaCl", "5%D/N/2", "KCl", "Glargine", "NPH", "Sodium Bicarbonate"]
labs: ["POC/Serum β-OHB", "VBG", "Plasma Glucose", "Electrolytes (Na, K, Cl, HCO3)", "BUN/Cr", "CBC", "12-Lead ECG", "Urine Ketone"]
symptoms: ["polyuria", "polydipsia", "vomiting", "abdominal pain", "Kussmaul breathing", "altered mental status", "หอบลึก", "ปวดท้องอาเจียน", "ซึม"]
summary: "แนวทางวินิจฉัยและรักษา DKA/HHS แยกชัดระหว่าง ADA/EASD 2024 Consensus (Glu ≥200, β-OHB ≥3.0, ไม่ใช้ AG เป็นเกณฑ์หาย, VBG แทน ABG) กับบริบท รพ.ไทย (กรณีไม่มี POC β-OHB และสูตรผสม RI drip)"
sources:
  - id: ada-easd-2024
    label: "ADA / EASD 2024"
    org: "ADA / EASD / JBDS / AACE / DTS"
    year: 2024
    title: "Hyperglycemic Crises in Adults With Diabetes: A Consensus Report (Diabetes Care 2024)"
    url: "https://pubmed.ncbi.nlm.nih.gov/38907161/"
    region: international
  - id: thai-dm-dka
    label: "Thai Hospital Protocol"
    org: "สมาคมโรคเบาหวานแห่งประเทศไทย (บริบท รพ.ไทย)"
    year: 2023
    title: "แนวทางเวชปฏิบัติสำหรับโรคเบาหวาน ประเทศไทย (ภาวะแทรกซ้อนเฉียบพลัน DKA/HHS)"
    url: "https://www.dmthai.org/"
    region: thai
changelog:
  - year: 2024
    summary: "ADA/EASD 2024 Consensus: ลดเกณฑ์น้ำตาล DKA เหลือ ≥200 mg/dL (คลุม Euglycemic DKA), เน้น Blood β-OHB ≥3.0 mmol/L, ยกเลิก Anion Gap closure เป็นเกณฑ์หาย, แนะนำ VBG แทน ABG และกำหนดเกณฑ์หายของ HHS ครั้งแรก"
references: []
---

<!-- source: ada-easd-2024 -->

## Red Flags & Immediate Stabilization

- **เช็ก Serum Potassium (K⁺) ก่อนเริ่ม Insulin เสมอ!** หาก **`K⁺ < 3.5 mEq/L` → ห้ามเพิ่งให้ Insulin!** ให้ KCl 10–20 mEq/hr จน `K⁺ ≥ 3.5` ก่อน
- **Airway Protection**: ใส่ท่อช่วยหายใจหาก GCS ≤ 8 หรืออาเจียนเสี่ยงสำลัก (ระวังอย่าให้เกิด apnea นานตอน RSI เพราะ pH จะตกฮวบ!)
- **ค้นหา Precipitating Cause ("5 I's")**: Infection (พบบ่อยสุด), Insulin omission, Infarction (MI/Stroke), Intoxication/Drugs (**SGLT2i → Euglycemic DKA!**), Inflammation (Pancreatitis)

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **วินิจฉัยจากอะไร**: ยืนยันด้วย **Plasma Glucose**, **Blood β-OHB (Ketones)**, **Venous Blood Gas (VBG)** และ **Effective Osmolality** เพื่อแยก **DKA vs HHS vs Mixed DKA/HHS** (ADA/EASD 2024)
- **ค่า Cutoff ยืนยันโรค**: **DKA**: `Glu ≥ 200 mg/dL` (หรือมีประวัติ DM — คลุม Euglycemic DKA) + `β-OHB ≥ 3.0 mmol/L` + `Venous pH < 7.30` หรือ `HCO₃⁻ < 18 mEq/L` (Severe: `pH < 7.00` / `HCO₃ < 10` / `β-OHB > 6`) • **HHS**: `Glu ≥ 600` + `Eff Osm > 300 mOsm/kg` + `pH ≥ 7.30`

### 1. เกณฑ์วินิจฉัย DKA vs HHS (ADA / EASD / JBDS 2024 Consensus)
| เกณฑ์ (Parameter) | DKA (ต้องครบทั้ง D + K + A) | HHS (ต้องครบทุกข้อ) | Mixed DKA / HHS |
|---|---|---|---|
| **Plasma Glucose** | **≥ 200 mg/dL** (หรือมีประวัติ DM — คลุม Euglycemic DKA) | **≥ 600 mg/dL** | **≥ 600 mg/dL** |
| **Blood Ketones (β-OHB)** | **≥ 3.0 mmol/L** (หรือ Urine ketone ≥ 2+) | **< 3.0 mmol/L** | **≥ 3.0 mmol/L** |
| **Acidosis (VBG / HCO₃⁻)** | **Venous pH < 7.30** หรือ **HCO₃⁻ < 18 mEq/L** | **pH ≥ 7.30** และ **HCO₃⁻ ≥ 15 mEq/L** | **pH < 7.30** หรือ **HCO₃⁻ < 18** |
| **Effective Osmolality** | ปกติหรือสูงเล็กน้อย (≤ 300 mOsm/kg) | **> 300 mOsm/kg** (Total > 320) | **> 300 mOsm/kg** |

### 2. การแบ่งระดับความรุนแรงของ DKA (ADA / EASD 2024 — ยึดค่าที่แย่ที่สุด)
| ระดับความรุนแรง | Blood β-OHB (mmol/L) | Venous pH | Serum HCO₃⁻ (mEq/L) | สติสัมปชัญญะ / ระดับการดูแล |
|---|---|---|---|---|
| **Mild DKA** | 3.0 – 6.0 | > 7.25 ถึง < 7.30 | 15 – 18 | Alert (หอผู้ป่วยสามัญ / Observation) |
| **Moderate DKA** | 3.0 – 6.0 | 7.00 – 7.25 | 10 ถึง < 15 | Alert หรือ Drowsy (Step-down / IPD ใกล้ชิด) |
| **Severe DKA** | **> 6.0** | **< 7.00** | **< 10** | **Stupor / Coma (Admit ICU!)** |

### แผนภูมิคัดกรองและวินิจฉัย Hyperglycemic Crises (ADA/EASD 2024)
```mermaid
flowchart TD
    A["สงสัย Hyperglycemic Crisis: Glu >= 200 mg/dL หรือประวัติ DM/SGLT2i"] --> B["ส่ง STAT: POC/Serum BHB + VBG + Electrolytes + Glucose"]
    B --> C{"BHB >= 3.0 mmol/L และ pH < 7.30 หรือ HCO3 < 18?"}
    C -->|"ใช่ / Yes"| D{"Glu >= 600 และ Effective Osm > 300?"}
    D -->|"ใช่ / Yes"| E["Mixed DKA / HHS: Fluid + IV RI 0.1 u/kg/hr + ICU"]
    D -->|"ไม่ใช่ / No"| F{"pH < 7.0 หรือ HCO3 < 10 หรือ BHB > 6 หรือ Coma?"}
    F -->|"ใช่ / Yes"| G["Severe DKA: Admit ICU + IV RI 0.1 u/kg/hr"]
    F -->|"ไม่ใช่ / No"| H["Mild-Moderate DKA: IV RI หรือ SC Rapid-Acting ใน Mild Alert"]
    C -->|"ไม่ใช่ / No"| I{"Glu >= 600 และ Eff Osm > 300 และ pH >= 7.30?"}
    I -->|"ใช่ / Yes"| J["Pure HHS: Fluid Resuscitation ก่อน + IV RI 0.05 u/kg/hr"]
    I -->|"ไม่ใช่ / No"| K["Hyperglycemia ทั่วไป / หาสาเหตุ Acidosis อื่น เช่น Lactic Acidosis"]
```

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **Point-of-Care / Serum β-Hydroxybutyrate (β-OHB)** — มาตรฐานหลักวินิจฉัย DKA (`≥ 3.0 mmol/L`) และติดตามการหาย (`< 0.6 mmol/L`)
- [ ] **Venous Blood Gas (VBG)** — ยืนยัน Acidosis (`pH < 7.30`; Severe `< 7.00`) — เพียงพอแทน ABG เว้นมี Hypoxemia
- [ ] **Plasma Glucose + Electrolytes (Na⁺, K⁺, Cl⁻, HCO₃⁻)** — เช็ก **`K⁺ < 3.5 mEq/L` ก่อนเริ่ม Insulin!** + คำนวณ Corrected Na และ Effective Osmolality (`> 300 mOsm/kg` ใน HHS)

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **12-Lead ECG** — คัดกรอง Hyper/Hypokalemia changes และ Silent MI ซึ่งเป็นตัวกระตุ้นสำคัญ
- [ ] **Urine Ketone** — ใช้ทดแทนเฉพาะเมื่อไม่มีเครื่องตรวจ Blood β-OHB (`≥ 2+` สนับสนุน DKA แต่อย่าใช้เป็นเกณฑ์หยุด Insulin!)

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **BUN / Cr + CBC + Urinalysis** — ประเมิน Prerenal AKI และคัดกรอง Infection (ตัวกระตุ้นอันดับ 1)
- [ ] **CXR / Hemoculture / Lipase / Urine Pregnancy Test** — ส่งตาม Precipitating cause ที่สงสัย (5 I's)

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **K⁺ Safety Check ก่อนเริ่ม Insulin เสมอ**: เจาะ Serum K⁺ ทันที — หาก **`K⁺ < 3.5 mEq/L` ห้ามเริ่ม Insulin!** ให้เติม KCl 10–20 mEq/hr จน `K⁺ ≥ 3.5` ก่อน
- **Initial Fluid Bolus**: โหลด **0.9% NaCl หรือ Balanced Crystalloid 500–1,000 mL/hr** IV ใน 2–4 ชม. แรก (ลดเหลือ 250 mL bolus แล้วประเมินซ้ำในผู้สูงอายุ, HFrEF หรือ CKD)
- **ค้นหาและแก้ Precipitating Cause ("5 I's")**: Infection (ให้ ATB ทันทีถ้าติดเชื้อ), Insulin omission, Infarction, Intoxication (**หยุด SGLT2i!**), Inflammation

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
| รายการรักษา | ระดับคำแนะนำ (Line of Therapy) | ขนาดยาและวิธีให้ (Adult) | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวังสำคัญ |
|---|---|---|---|---|
| **Regular Insulin IV (DKA / Mixed)** | **1st-Line (Mod/Severe DKA)** | **0.1 unit/kg/hr** IV infusion (ไม่ต้อง bolus ก็ได้) | Moderate–Severe DKA และ Mixed DKA/HHS หลัง K⁺ ≥ 3.5 | ลดเหลือ 0.05 u/kg/hr เมื่อ Glu < 250 mg/dL |
| **Regular Insulin IV (Pure HHS)** | **1st-Line (Pure HHS)** | **0.05 unit/kg/hr** IV infusion หลังให้สารน้ำนำก่อน | Pure HHS (ป้องกัน Osmolality ตกเร็วเกินไปจนสมองบวม) | น้ำตาลควรลดไม่เกิน 50–75 mg/dL/hr |
| **SC Rapid-Acting Insulin (Aspart/Lispro)** | **Alternative (เฉพาะ Mild DKA)** | **0.1–0.2 unit/kg SC q2–4h** | **Mild uncomplicated DKA ที่ตื่นดี (Alert)** ไม่มีช็อก/ตั้งครรภ์/ESRD | ช่วยลดภาระ ICU ในหอผู้ป่วยที่มี protocol ชัดเจน |
| **Sodium Bicarbonate** | **2nd-Line / Rescue เฉพาะราย** | **50–100 mmol** IV ใน 2 ชม. | **พิจารณาเฉพาะ Severe Acidemia `pH < 7.00` เท่านั้น** | ไม่ให้ routine เพราะเพิ่ม Hypokalemia และ Cerebral edema |

### 3. Non-Pharmacologic & Procedures
- **Airway Protection**: ใส่ท่อช่วยหายใจหาก `GCS ≤ 8` หรืออาเจียนเสี่ยงสำลัก (ระวังอย่าให้เกิด apnea นานช่วง RSI เพราะ pH จะตกฮวบ!)
- **Basal SC Overlap ก่อนหยุด IV RI**: ฉีด **Basal Insulin (Glargine / NPH)** ล่วงหน้า **1–2 ชม. ก่อนหยุด IV RI drip** เสมอเพื่อกัน Rebound DKA
- **Before Discharge Education**: หยุด SGLT2i หากเป็นสาเหตุ Euglycemic DKA และสอน Sick-day rules ก่อนจำหน่าย

### 4. Supportive Care
| สารน้ำ / เกลือแร่ | ระดับคำแนะนำ (Line of Therapy) | ขนาดยาและวิธีให้ (Adult) | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวังสำคัญ |
|---|---|---|---|---|
| **0.9% NaCl หรือ Balanced Crystalloid** | **1st-Line (Initial Fluid)** | **500–1,000 mL/hr** IV ใน 2–4 ชม. แรก | DKA / HHS ทุกรายในระยะกู้ชีพแรก | ลดเหลือ **250 mL bolus** แล้วประเมินซ้ำใน **ผู้สูงอายุ, HFrEF หรือ CKD** |
| **0.45% NaCl** | **1st-Line (Maintenance Fluid)** | **250–500 mL/hr** IV หลังกู้ชีพเบื้องต้น | เมื่อ **Corrected Na⁺ ≥ 135 mEq/L** | หาก Corrected Na⁺ < 135 ให้ใช้ 0.9% NaCl ต่อ |
| **5%D/N/2 (เติม Dextrose)** | **1st-Line (Glycemic Bridge)** | **150–250 mL/hr** IV เมื่อ Glu < 250 mg/dL | DKA (ประคอง Glu 150–200) และ HHS (ประคอง Glu 200–250) | **ห้ามหยุด RI drip** เพียงเพราะน้ำตาล < 250! ต้องให้ต่อจนคีโตนหมด |
| **KCl Replacement** | **1st-Line (Electrolyte)** | **10–20 mEq/L** ในสารน้ำ (เป้า K⁺ 4.0–5.0 mEq/L) | เมื่อ K⁺ 3.5–5.0 และมีปัสสาวะออกดี (UOP ≥ 0.5 mL/kg/hr) | **ถ้า K⁺ < 3.5: HOLD INSULIN** เติม KCl 10–20 mEq/hr จน K⁺ ≥ 3.5! |

### 5. Monitoring & Lab Follow-up
- **DKA Resolution Criteria (ADA 2024 — ไม่ใช้ AG closure แล้ว!)**: **`β-OHB < 0.6 mmol/L`** **AND** **`Venous pH ≥ 7.30`** (หรือ `HCO₃⁻ ≥ 18`) **AND** กินอาหารได้
- **HHS Resolution Criteria**: **`Effective Osmolality < 300 mOsm/kg`**, **`Glucose < 250 mg/dL`**, สติฟื้นปกติ และ **`UOP ≥ 0.5 mL/kg/hr`**
- **Serial Labs**: เจาะ DTX q1h และติดตาม VBG + Electrolytes (K⁺, Corrected Na⁺) ทุก 2–4 ชม.

## Disposition & Follow-up

- **ICU**: Severe DKA (pH < 7.0, ซึม/โคม่า), HHS ที่ซึม/Osmolality สูงมาก หรือมีภาวะช็อก
- **Before Discharge**: หยุด SGLT2i หากเป็นสาเหตุ Euglycemic DKA และสอน Sick-day rules

<!-- source: thai-dm-dka -->

## Red Flags & Immediate Stabilization

- **กรณี รพช./รพท. ไม่มีเครื่องตรวจ POC β-OHB**: ใช้ **Serum/Urine Ketone + Venous pH + HCO₃⁻** วินิจฉัยได้ แต่อย่าใช้ **Urine Ketone เป็นลบ** เป็นเกณฑ์หยุด IV Insulin เพราะ Urine Ketone จะยังคงบวกค้างได้นานหลายชั่วโมงหลัง DKA หายแล้ว!

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **วินิจฉัยจากอะไร**: ใน รพช./รพท. ที่ไม่มี POC β-OHB ให้ใช้ **Plasma Glucose + Serum/Urine Ketone + Venous Blood Gas (VBG)** ร่วมกับประวัติใช้ยา **SGLT2i** เพื่อคัดกรอง Euglycemic DKA
- **ค่า Cutoff ยืนยันโรค**: **Venous `pH < 7.30`** หรือ **`HCO₃⁻ < 18 mEq/L`** ร่วมกับ **Urine/Serum Ketone `≥ 2+`** (ในผู้ป่วยได้ SGLT2i น้ำตาลอาจแค่ **`160–200 mg/dL`** ก็เกิด Severe DKA ได้!)

- ระวัง **Euglycemic DKA จากยา SGLT2i** (Empagliflozin/Dapagliflozin) ในคนไข้เบาหวานไทยที่ป่วยติดเชื้อหรือ NPO ผ่าตัด: น้ำตาลอาจแค่ **160–200 mg/dL** แต่เลือดเป็นกรดรุนแรง (`pH < 7.30`, `HCO₃⁻ < 18`)!

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **DTX q1h + Venous Blood Gas (VBG) STAT** — ติดตามการลดลงของน้ำตาล (เป้า 50–75 mg/dL/hr) และยืนยัน Acidosis (`pH < 7.30`)
- [ ] **Serum Electrolytes (K⁺) STAT** — ตรวจซ้ำ q2–4h และห้ามสตาร์ท RI drip หาก `K⁺ < 3.5 mEq/L`

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **Serum / Urine Ketone** — ใช้ยืนยันภาวะคีโตนใน รพ.ไทยที่ไม่มี POC β-OHB (`Urine ketone ≥ 2+`; ห้ามรอให้เป็นลบก่อนหยุด RI drip!)

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **VBG & Electrolytes ซ้ำ q2–4h + I/O Monitoring** — ติดตามจนผ่านเกณฑ์หาย (`pH ≥ 7.30` และ `HCO₃⁻ ≥ 18 mEq/L`) และ UOP ≥ 0.5 mL/kg/hr

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **เปิด IV 2 เส้น + เช็ก K⁺/VBG**: โหลด NSS ทันทีและตรวจ K⁺ — **ห้ามเริ่ม RI drip หาก `K⁺ < 3.5 mEq/L`!**
- **Flush สาย IV ก่อนต่อ RI drip**: เตรียมสูตรผสม **RI 1:1 (1 unit/mL)** แล้ว **Flush สายทิ้ง 20–30 mL** ก่อนต่อเข้าผู้ป่วยเพื่อลดการเกาะของอินซูลินกับผนังสาย

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
| สูตรผสม | ระดับคำแนะนำ (Line of Therapy) | อัตราส่วนและวิธีเตรียม | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวัง |
|---|---|---|---|---|
| **RI 50 units in NSS 50 mL** | **1st-Line (Syringe Pump)** | 1 unit / 1 mL (**Flush สายทิ้ง 20–30 mL ก่อนต่อ!**) | ผู้ป่วย ICU / หอผู้ป่วยที่มี Syringe pump และต้องจำกัดสารน้ำ (HFrEF/CKD) | ลดการเกาะของอินซูลินกับผนังสาย IV |
| **RI 100 units in NSS 100 mL** | **1st-Line (Volumetric Pump)** | 1 unit / 1 mL (ปรับ mL/hr = unit/hr ลดคำนวณผิด) | หอผู้ป่วยอายุรกรรมทั่วไปใน รพท./รพช. | เช็ก DTX ทุก 1 ชม. ตลอดช่วง drip |
| **Basal Transition (Glargine / NPH)** | **1st-Line (Transition)** | **0.2–0.3 unit/kg** (หรือขนาดเดิม) ฉีด SC **ก่อนหยุด RI 1–2 ชม.** | ผู้ป่วยทุกรายที่ผ่านเกณฑ์หายและเริ่มกินอาหารได้ | ป้องกัน Rebound DKA ภายในไม่กี่ชั่วโมง |

### 3. Non-Pharmacologic & Procedures
- **SC Basal Overlap**: ฉีด **NPH / Glargine SC ล่วงหน้า 1–2 ชม.** ก่อนหยุด IV RI drip ทุกครั้งเมื่อผ่านเกณฑ์หาย และให้เริ่มรับประทานอาหารเมื่อตื่นดี

### 4. Supportive Care
- **เติม Dextrose Bridge (5%D/N/2) + KCl**: เมื่อน้ำตาลลดต่ำกว่า `250 mg/dL` ให้เติม 5%D/N/2 เพื่อประคองน้ำตาลและเดิน RI drip ต่อจนเลือดหายเป็นกรด

### 5. Monitoring & Lab Follow-up
- **เกณฑ์หายใน รพ.ไทย (เมื่อไม่มี POC β-OHB)**: ยึด **`Venous pH ≥ 7.30` และ `HCO₃⁻ ≥ 18 mEq/L`** (**ห้ามรอ Urine Ketone เป็นลบก่อนหยุด RI drip!** เพราะ Urine ketone ค้างบวกได้หลายชั่วโมง)
- **DTX q1h + VBG/Electrolytes q2–4h + Strict I/O**: ติดตามการลดลงของน้ำตาล (เป้า `50–75 mg/dL/hr`) และ `UOP ≥ 0.5 mL/kg/hr`

<!-- source: comparison -->

## Key Differences (ADA/EASD 2024 vs ฉบับเดิม 2009 & บริบทไทย)

| ประเด็นเปรียบเทียบ | ADA / EASD 2024 Consensus | แนวทางเดิม 2009 / ข้อปรับใช้ในไทย |
|---|---|---|
| เกณฑ์น้ำตาลวินิจฉัย DKA | **≥ 200 mg/dL** (หรือมีประวัติ DM) | เดิม > 250 mg/dL (ทำให้พลาด Euglycemic DKA) |
| เกณฑ์หายของ DKA (Resolution) | **β-OHB < 0.6 + pH ≥ 7.30 (หรือ HCO₃ ≥ 18)** | ยกเลิก Anion Gap closure แล้ว; รพ.ไทยที่ไม่มี β-OHB ให้ยึด pH ≥ 7.3 + HCO₃ ≥ 18 (ห้ามรอ Urine ketone ลบ!) |
| ชนิด Blood Gas | **Venous Blood Gas (VBG)** เป็นมาตรฐาน | ไม่ต้องเจาะ ABG ซ้ำๆ เว้นมีปัญหาการหายใจ |
