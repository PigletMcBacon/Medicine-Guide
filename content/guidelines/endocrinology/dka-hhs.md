---
id: dka-hhs
slug: dka-hhs
title: "DKA & HHS (Hyperglycemic Crises)"
titleTh: "ภาวะเลือดเป็นกรดจากคีโตนและภาวะน้ำตาลในเลือดสูงรุนแรง"
specialty: endocrinology
aliases: ["DKA", "HHS", "Diabetic Ketoacidosis", "Hyperosmolar", "Euglycemic DKA", "เบาหวานขึ้นตา", "น้ำตาลสูง", "คีโตน"]
setting: ["ER", "IPD", "ICU"]
urgency: emergency
guidelineOrg: "ADA / EASD / JBDS / AACE / DTS"
guidelineYear: 2024
thaiCpg: "Diabetes Association of Thailand CPG"
thaiCpgYear: 2023
lastReviewed: "2026-12-08"
nextReviewDue: "2027-12-08"
status: current
calculators: ["anion-gap", "corrected-na", "crcl"]
drugs: ["Regular Insulin (RI)", "0.9% NaCl", "0.45% NaCl", "KCl", "Glargine", "NPH", "Sodium Bicarbonate"]
labs: ["Capillary/Serum β-OHB", "VBG", "DTX / Plasma Glucose", "Electrolytes (Na, K, Cl, HCO3)", "BUN/Cr", "CBC", "ECG", "Urine Ketone"]
symptoms: ["polyuria", "polydipsia", "อาเจียน", "ปวดท้อง", "หอบลึก", "Kussmaul", "ซึม", "น้ำตาลสูง"]
summary: "แนวทางวินิจฉัยและรักษา DKA/HHS ฉบับใหม่ (Glu ≥200, β-OHB ≥3.0, ไม่ใช้ Anion Gap เป็นเกณฑ์หาย, ใช้ VBG แทน ABG และ Basal Overlap 1–2 ชม.) ตาม ADA/EASD 2024 Consensus"
changelog:
  - year: 2024
    summary: "ADA/EASD/JBDS 2024 Consensus (มาตรฐานต่อเนื่องปี 2025–2026): ลดเกณฑ์น้ำตาล DKA เหลือ ≥ 200 mg/dL (หรือมีประวัติ DM เพื่อคลุม Euglycemic DKA), เน้น Blood β-OHB ≥ 3.0 mmol/L, ยกเลิก Anion Gap closure เป็นเกณฑ์หาย, แนะนำ VBG แทน ABG, และระบุเกณฑ์หายของ HHS อย่างเป็นทางการครั้งแรก"
references:
  - title: "Hyperglycemic Crises in Adults With Diabetes: A Consensus Report"
    org: "ADA / EASD / JBDS / AACE / DTS"
    year: 2024
    url: "https://diabetesjournals.org/care"
  - title: "Standards of Care in Diabetes — 2026"
    org: "ADA"
    year: 2026
    url: "https://diabetesjournals.org/care"
---

## Red Flags & Immediate Stabilization

- **เช็ก Serum Potassium (K⁺) ก่อนเริ่ม Insulin เสมอ!**
  - หาก `K⁺ < 3.5 mEq/L`: **ห้ามเพิ่งให้ Insulin!** ให้ **KCl 10–20 mEq/hr** จน `K⁺ ≥ 3.5` ก่อน (ป้องกัน Fatal Hypokalemia / Arrhythmia)
- **Airway & Neurologic Status**: หาก GCS ≤ 8 หรือมีภาวะอาเจียนมากเสี่ยงสำลัก → พิจารณาใส่ท่อช่วยหายใจ (ระวังอย่าให้เกิด apnea นานตอน RSI เพราะ pH จะตกฮวบ!)
- **หา Precipitating Cause ("5 I's")**: Infection (พบบ่อยสุด!), Insulin omission, Infarction (MI/Stroke), Intoxication/Drugs (**SGLT2 inhibitor** → Euglycemic DKA!, Steroids), Inflammation (Pancreatitis)

## Diagnostic Criteria & Differential Diagnosis

### เกณฑ์วินิจฉัยใหม่ (ADA / EASD / JBDS 2024 Consensus)
| เกณฑ์ | DKA | HHS |
|---|---|---|
| **Plasma Glucose** | **≥ 200 mg/dL** *(หรือมีประวัติ DM อยู่เดิม → คลุม Euglycemic DKA!)* | **≥ 600 mg/dL** |
| **Ketones** | **Blood β-OHB ≥ 3.0 mmol/L** *(หรือ Urine ketone ≥ 2+ หากไม่มีตรวจเลือด)* | β-OHB < 3.0 mmol/L (ปกติหรือต่ำ) |
| **Acidosis** | **Venous pH < 7.30** หรือ **HCO₃ < 18 mEq/L** | pH ≥ 7.30 และ HCO₃ ≥ 15 mEq/L |
| **Effective Osmolality** | ปกติหรือสูงเล็กน้อย | **> 300 mOsm/kg** *(Total Osm > 320)* |

> **Severity of DKA**: Mild (pH 7.25–7.30, HCO₃ 15–18, alert) | Moderate (pH 7.0–7.24, HCO₃ 10–14, drowsy) | **Severe (pH < 7.0, HCO₃ < 10, stupor/coma)**
> *(หมายเหตุ: ผู้ป่วยสามารถมีภาวะ **Mixed DKA/HHS** ร่วมกันได้!)*

## Lab & Imaging Workup

- [ ] **Point-of-Care / Serum β-Hydroxybutyrate (β-OHB)** — มาตรฐานหลักในการวินิจฉัยและติดตามการหายของ DKA (ดีกว่า Urine ketone ที่วัดแค่ acetoacetate)
- [ ] **Venous Blood Gas (VBG)** — เพียงพอสำหรับดู pH และ HCO₃ (ไม่จำเป็นต้องเจาะ ABG เว้นมีปัญหาการหายใจ/Hypoxemia)
- [ ] **Plasma Glucose + Electrolytes (Na, K, Cl, HCO₃)** — คำนวณ **Corrected Na**, **Anion Gap**, **Effective Osmolality**
- [ ] **BUN / Cr + CBC + Urinalysis** — ประเมิน Prerenal AKI และหาแหล่งติดเชื้อกระตุ้น
- [ ] **12-Lead ECG** — ตรวจหา Hyper/Hypokalemia changes และคัดกรอง Silent MI
- [ ] **Infection / Precipitant Workup** — CXR, Hemoculture, Lipase (หากปวดท้องรุนแรง), Pregnancy test (หญิงวัยเจริญพันธุ์)

## Treatment & Practical Order Set

### 1. Fluid Resuscitation (ปรับให้ปลอดภัยขึ้น — 2024 Consensus)
- **เริ่มต้น**: **0.9% NaCl** หรือ **Balanced Crystalloid** `500–1,000 mL/hr` ใน 2–4 ชั่วโมงแรก *(ผู้สูงอายุ, HFrEF หรือ CKD ให้ลดความเร็ว/แบ่ง bolus ทีละ 250 mL และประเมินปอดบ่อยๆ)*
- **ถัดไป (เลือกตาม Corrected Na)**:
  - `Corrected Na ≥ 135 mEq/L` → เปลี่ยนเป็น **0.45% NaCl** `250–500 mL/hr`
  - `Corrected Na < 135 mEq/L` → ให้ **0.9% NaCl** ต่อ `250–500 mL/hr`
- **เติม Dextrose เมื่อน้ำตาลลด**:
  - **DKA**: เมื่อ `Glucose < 250 mg/dL` → เปลี่ยนเป็น **5%D/N/2** (หรือ D5W คู่ NSS) `150–250 mL/hr` เพื่อ **ประคองน้ำตาลไว้ที่ 150–200 mg/dL** และให้ RI drip ต่อจน Ketone หมด!
  - **HHS**: เมื่อ `Glucose < 250 mg/dL` → เติม Dextrose และประคองน้ำตาลไว้ที่ `200–250 mg/dL` (ระวังอย่าลด Osmolality เร็วเกิน 3–8 mOsm/kg/hr!)

### 2. Insulin Therapy (เริ่มหลัง K⁺ ≥ 3.5 mEq/L)
| ภาวะ | สูตร Insulin | หมายเหตุ |
|---|---|---|
| **Moderate–Severe DKA** | **Fixed-rate Regular Insulin (RI) IV**: **0.1 unit/kg/hr** *(ไม่ต้อง IV bolus ก็ได้)* | เป้าหมาย: β-OHB ลดลง ≥ 0.5 mmol/L/hr หรือ HCO₃ เพิ่ม ≥ 3 mEq/L/hr; หาก Glucose < 250 ให้ลด RI เหลือ `0.05 unit/kg/hr` พร้อมเติม D5 |
| **Pure HHS (ไม่มี DKA)** | ให้สารน้ำก่อน! จากนั้นเริ่ม **Low-dose RI IV**: **0.05 unit/kg/hr** | หากเป็น Mixed DKA/HHS ใช้สูตร DKA (`0.1 unit/kg/hr`) |
| **Mild / Uncomplicated Moderate DKA** | พิจารณา **SC Rapid-acting insulin** `0.1–0.2 unit/kg` q2–4h ได้ในหอผู้ป่วยที่มี protocol (2024 Consensus) | ช่วยลดภาระ ICU ในผู้ป่วยตื่นดี ไม่มี shock |

### 3. Potassium Replacement (Target K⁺ 4.0–5.0 mEq/L)
| Serum K⁺ (mEq/L) | แนวทางการจัดการ |
|---|---|
| **> 5.0** | ยังไม่ต้องเติม KCl (ตรวจ K⁺ ซ้ำทุก 2 ชม.) |
| **3.5 – 5.0** | เติม **KCl 10–20 mEq/L** ในสารน้ำทุกขวด (ให้มีปัสสาวะออกดี) |
| **< 3.5** | **HOLD INSULIN!** เติม **KCl 10–20 mEq/hr** จน K⁺ ≥ 3.5 จึงเริ่ม/ให้ Insulin ต่อ |

### 4. Bicarbonate?
- **ไม่แนะนำ** ให้ Sodium Bicarbonate โดยทั่วไป (เพิ่มความเสี่ยง hypokalemia, cerebral edema) — พิจารณาเฉพาะเมื่อ **pH < 7.0** (ให้ 50–100 mmol ใน 2 ชม. แล้วตรวจ VBG ซ้ำ)

### 5. Resolution Criteria & Subcutaneous Transition (สำคัญมาก!)
- **เกณฑ์หายของ DKA (2024 Consensus — ไม่ใช้ Anion Gap closure แล้ว!)**:
  - `Blood β-OHB < 0.6 mmol/L` **AND** `Venous pH ≥ 7.30` (หรือ `HCO₃ ≥ 18 mEq/L`) **AND** ผู้ป่วยกินอาหารได้
- **เกณฑ์หายของ HHS**: `Effective Osmolality < 300 mOsm/kg`, `Glucose < 250 mg/dL`, รู้สึกตัวกลับมาปกติ และปัสสาวะออกดี (≥ 0.5 mL/kg/hr)
- **Subcutaneous Basal Overlap**: ฉีด **Basal Insulin (เช่น Glargine/NPH)** ล่วงหน้า **1–2 ชั่วโมง ก่อนหยุด IV RI drip** เสมอ (ป้องกัน Rebound DKA!)

## Disposition & Follow-up

- **ICU**: Severe DKA (pH < 7.0, ซึม/โคม่า), HHS ที่ซึม/Osmolality สูงมาก, มีภาวะช็อกหรือต้องใส่ท่อช่วยหายใจ
- **General Med Ward**: Mild–Moderate DKA ที่รู้สึกตัวดี สัญญาณชีพคงที่ และเจาะ DTX q1h / VBG & Elyte q2–4h ได้
- **Discharge**: ตรวจสอบสาเหตุกระตุ้น, ทบทวนวิธีฉีดยา/Sick-day rules, หากเกิดจาก **SGLT2i** ให้หยุดยาและแจ้งผู้ป่วยเรื่องความเสี่ยง Euglycemic DKA

## What's New & Changelog

- **ADA/EASD/JBDS 2024 Consensus Report (แทนฉบับ 2009 ที่ใช้มานาน 15 ปี)**:
  - ลดเกณฑ์ Glucose ของ DKA จาก > 250 เป็น **≥ 200 mg/dL** (หรือมีประวัติ DM) เพื่อรองรับ **Euglycemic DKA** จาก SGLT2i
  - **ยกเลิกการใช้ Anion Gap closure** เป็นเกณฑ์การหายของ DKA (เพราะ Hyperchloremic NAGMA จากการให้ NSS มักทำให้สับสน) หันมาใช้ **β-OHB < 0.6 mmol/L** + **pH ≥ 7.3 / HCO₃ ≥ 18**
  - ส่งเสริม **Venous Blood Gas (VBG)** แทน ABG เพื่อลดความเจ็บปวดและภาวะแทรกซ้อน
  - ระบุ **Resolution Criteria ของ HHS** อย่างเป็นทางการครั้งแรก

## Thai CPG & Local Context

- **กรณี รพ.ไม่มีเครื่องตรวจ POC β-OHB**: สามารถใช้ **Serum/Urine Ketone** ประกอบกับ **Venous pH / HCO₃** ได้ แต่ต้องระวังว่า **Urine Ketone จะยังคงบวกนานแม้ DKA หายแล้ว** (เพราะ β-OHB เปลี่ยนกลับเป็น acetoacetate ระหว่างการรักษา) ดังนั้นห้ามรอให้ Urine Ketone เป็นลบก่อนหยุด RI drip!
- **สูตรผสม RI drip ยอดนิยมในไทย**: RI 50 units in NSS 50 mL (1 unit/mL) หรือ RI 100 units in NSS 100 mL (1 unit/mL) — แนะนำ **Flush สาย IV ทิ้ง 20–30 mL** ก่อนต่อเข้าผู้ป่วยเพื่อลดการจับตัวของอินซูลินกับผนังสาย

## Clinical Pearls & Pitfalls

- **Pearl**: ใน Euglycemic DKA (เช่น คนไข้กิน Empagliflozin/Dapagliflozin) น้ำตาลอาจแค่ 160 mg/dL แต่เลือดเป็นกรดหนักมาก — ต้องเติม **D5/D10 ทันทีตั้งแต่เริ่ม RI drip** เพื่อให้สามารถให้ Insulin ล้าง Ketone ได้โดยไม่เกิด Hypoglycemia
- **Pitfall 1**: หยุด IV RI drip ทันทีที่น้ำตาลลงมา < 200 โดยที่ยังไม่แก้ Ketosis หรือไม่ได้ฉีด Basal overlap 1–2 ชม. → เกิด Rebound DKA ภายในไม่กี่ชั่วโมง
- **Pitfall 2**: ลืมตรวจ Corrected Na แล้วให้ NSS ยาวต่อเนื่องจนเกิด Hypernatremia และ Hyperchloremic NAGMA
