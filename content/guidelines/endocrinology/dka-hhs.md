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
lastReviewed: "2026-12-08"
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

### เกณฑ์วินิจฉัยใหม่ (ADA / EASD / JBDS 2024 Consensus)
| เกณฑ์ | DKA | HHS |
|---|---|---|
| Plasma Glucose | **≥ 200 mg/dL** (หรือมีประวัติ DM — คลุม Euglycemic DKA) | **≥ 600 mg/dL** |
| Blood Ketones (β-OHB) | **≥ 3.0 mmol/L** (หรือ Urine ketone ≥ 2+) | < 3.0 mmol/L |
| Acidosis | **Venous pH < 7.30** หรือ **HCO₃ < 18 mEq/L** | pH ≥ 7.30 และ HCO₃ ≥ 15 |
| Effective Osmolality | ปกติหรือสูงเล็กน้อย | **> 300 mOsm/kg** (Total > 320) |

- **Severity of DKA**: Mild (pH 7.25–7.30, alert) | Moderate (pH 7.0–7.24, drowsy) | **Severe (pH < 7.0, HCO₃ < 10, stupor/coma)**

## Lab & Imaging Workup

- [ ] **Point-of-Care / Serum β-Hydroxybutyrate (β-OHB)** — มาตรฐานหลักวินิจฉัยและติดตามการหาย
- [ ] **Venous Blood Gas (VBG)** — เพียงพอสำหรับติดตาม pH/HCO₃ (ไม่จำเป็นต้องเจาะ ABG เว้นมี Hypoxemia)
- [ ] **Plasma Glucose + Electrolytes (Na, K, Cl, HCO₃)** — คำนวณ Corrected Na, Anion Gap, Effective Osmolality
- [ ] **BUN / Cr + CBC + Urinalysis** — ประเมิน Prerenal AKI และหาแหล่งติดเชื้อกระตุ้น
- [ ] **12-Lead ECG** — ดู Hyper/Hypokalemia changes และคัดกรอง Silent MI
- [ ] **CXR / Hemoculture / Lipase / Pregnancy Test** — ส่งตาม Precipitating cause ที่สงสัย

## Treatment & Practical Order Set

### 1. สารน้ำ, อินซูลิน และโพแทสเซียม (ADA/EASD 2024 — 1 แถว = 1 รายการ)
| รายการรักษา | ขนาดยา (Adult) | วิธีให้ / เกณฑ์ปรับ | ข้อควรระวัง |
|---|---|---|---|
| 0.9% NaCl หรือ Balanced Crystalloid (ระยะแรก) | 500–1,000 mL/hr | IV ใน 2–4 ชม. แรก | ลดเหลือ 250 mL bolus ในผู้สูงอายุ, HFrEF หรือ CKD |
| 0.45% NaCl (เมื่อ Corrected Na ≥ 135) | 250–500 mL/hr | IV ต่อหลังกู้ชีพเบื้องต้น | หาก Corrected Na < 135 ให้ใช้ 0.9% NaCl ต่อ |
| 5%D/N/2 (เติม Dextrose เมื่อ Glu < 250) | 150–250 mL/hr | IV ประคองน้ำตาล 150–200 (DKA) หรือ 200–250 (HHS) | ห้ามหยุด RI drip เพียงเพราะน้ำตาล < 250! |
| Regular Insulin IV — Moderate/Severe DKA | 0.1 unit/kg/hr | IV continuous infusion (เริ่มหลัง K⁺ ≥ 3.5) | ลดเหลือ 0.05 u/kg/hr เมื่อ Glu < 250; ไม่ต้อง bolus ก็ได้ |
| Regular Insulin IV — Pure HHS | 0.05 unit/kg/hr | IV continuous infusion หลังให้สารน้ำนำก่อน | หากเป็น Mixed DKA/HHS ใช้ 0.1 u/kg/hr |
| SC Rapid-Acting Insulin — Mild DKA | 0.1–0.2 unit/kg | SC q2–4h (ในวอร์ดที่มี protocol) | ทางเลือกใหม่ช่วยลดภาระ ICU ใน Mild DKA ที่ตื่นดี |
| KCl Replacement (เมื่อ K⁺ 3.5–5.0) | 10–20 mEq/L ในสารน้ำ | เป้าหมาย K⁺ 4.0–5.0 mEq/L | **ถ้า K⁺ < 3.5: HOLD INSULIN** เติม KCl 10–20 mEq/hr ก่อน! |
| Sodium Bicarbonate | 50–100 mmol ใน 2 ชม. | **พิจารณาเฉพาะเมื่อ pH < 7.0 เท่านั้น** | ไม่ให้ routine เพราะเพิ่ม Hypokalemia และ Cerebral edema |

### 2. Resolution Criteria & Subcutaneous Overlap (ห้ามลืม!)
- **DKA Resolution (ไม่ใช้ Anion Gap closure แล้ว!)**: `β-OHB < 0.6 mmol/L` **AND** `Venous pH ≥ 7.30` (หรือ `HCO₃ ≥ 18`) **AND** กินอาหารได้
- **HHS Resolution**: `Effective Osmolality < 300`, `Glucose < 250`, สติฟื้นปกติ และ UOP ≥ 0.5 mL/kg/hr
- **Basal Overlap**: ฉีด **Basal Insulin (Glargine / NPH)** ล่วงหน้า **1–2 ชม. ก่อนหยุด IV RI drip** เสมอ!

## Disposition & Follow-up

- **ICU**: Severe DKA (pH < 7.0, ซึม/โคม่า), HHS ที่ซึม/Osmolality สูงมาก หรือมีภาวะช็อก
- **Before Discharge**: หยุด SGLT2i หากเป็นสาเหตุ Euglycemic DKA และสอน Sick-day rules

<!-- source: thai-dm-dka -->

## Red Flags & Immediate Stabilization

- **กรณี รพช./รพท. ไม่มีเครื่องตรวจ POC β-OHB**: ใช้ **Serum/Urine Ketone + Venous pH + HCO₃** วินิจฉัยได้ แต่อย่าใช้ **Urine Ketone เป็นลบ** เป็นเกณฑ์หยุด IV Insulin เพราะ Urine Ketone จะยังคงบวกค้างได้นานหลายชั่วโมงหลัง DKA หายแล้ว!

## Diagnostic Criteria & Differential Diagnosis

- ระวัง **Euglycemic DKA จากยา SGLT2i** (Empagliflozin/Dapagliflozin) ในคนไข้เบาหวานไทยที่ป่วยติดเชื้อหรือ NPO ผ่าตัด: น้ำตาลอาจแค่ 160–200 mg/dL แต่เลือดเป็นกรดรุนแรง!

## Lab & Imaging Workup

- [ ] **DTX q1h + Electrolytes & VBG q2–4h** — ติดตามการลดลงของน้ำตาล (50–75 mg/dL/hr) และระดับ K⁺

## Treatment & Practical Order Set

### สูตรผสม RI Drip ที่ใช้จริงใน รพ.ไทย (1 แถว = 1 สูตร)
| สูตรผสม | อัตราส่วนความเข้มข้น | วิธีเตรียมและเทคนิคหน้างาน | ข้อควรระวัง |
|---|---|---|---|
| RI 50 units in NSS 50 mL | 1 unit / 1 mL | ใส่ Syringe pump (**Flush สายทิ้ง 20–30 mL ก่อนต่อเข้าผู้ป่วย!**) | ลดการเกาะของอินซูลินกับผนังสาย IV |
| RI 100 units in NSS 100 mL | 1 unit / 1 mL | ใช้ Volumetric infusion pump (ปรับ mL/hr = unit/hr ง่ายลด error) | เช็ก DTX ทุก 1 ชม. ตลอดช่วง drip |
| Basal Transition (NPH / Glargine) | 0.2–0.3 unit/kg (หรือขนาดเดิม) | ฉีด SC **ก่อนหยุด RI drip 1–2 ชม.** | ป้องกัน Rebound DKA ภายในไม่กี่ชั่วโมง |

<!-- source: comparison -->

## Key Differences (ADA/EASD 2024 vs ฉบับเดิม 2009 & บริบทไทย)

| ประเด็นเปรียบเทียบ | ADA / EASD 2024 Consensus | แนวทางเดิม 2009 / ข้อปรับใช้ในไทย |
|---|---|---|
| เกณฑ์น้ำตาลวินิจฉัย DKA | **≥ 200 mg/dL** (หรือมีประวัติ DM) | เดิม > 250 mg/dL (ทำให้พลาด Euglycemic DKA) |
| เกณฑ์หายของ DKA (Resolution) | **β-OHB < 0.6 + pH ≥ 7.30 (หรือ HCO₃ ≥ 18)** | ยกเลิก Anion Gap closure แล้ว; รพ.ไทยที่ไม่มี β-OHB ให้ยึด pH ≥ 7.3 + HCO₃ ≥ 18 (ห้ามรอ Urine ketone ลบ!) |
| ชนิด Blood Gas | **Venous Blood Gas (VBG)** เป็นมาตรฐาน | ไม่ต้องเจาะ ABG ซ้ำๆ เว้นมีปัญหาการหายใจ |
