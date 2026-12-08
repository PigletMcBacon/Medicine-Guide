---
id: hyperkalemia
slug: hyperkalemia
title: "Acute Severe Hyperkalemia"
titleTh: "ภาวะโพแทสเซียมในเลือดสูงวิกฤตเฉียบพลัน"
specialty: nephrology
aliases: ["Hyperkalemia", "High K", "Peaked T", "โพแทสเซียมสูง", "K สูง"]
setting: ["ER", "IPD", "ICU"]
urgency: emergency
guidelineOrg: "KDIGO & European Resuscitation Council (ERC)"
guidelineYear: 2024
thaiCpg: "Nephrology Society of Thailand Electrolyte Handbook"
thaiCpgYear: 2022
lastReviewed: "2026-12-08"
nextReviewDue: "2027-12-08"
status: current
calculators: ["crcl"]
drugs: ["10% Calcium Gluconate", "Regular Insulin (RI)", "50% Glucose", "Salbutamol NB", "Furosemide", "Sodium Zirconium Cyclosilicate (Lokelma)", "Kalimate (CPS)", "Sodium Bicarbonate"]
labs: ["12-Lead ECG (STAT!)", "Serum Potassium (ยืนยันตัด Pseudohyperkalemia)", "BUN/Cr + Electrolytes + VBG", "Serial DTX (0, 30, 60, 120, 180 min หลัง RI!)", "CPK (หากสงสัย Rhabdomyolysis)"]
symptoms: ["muscle weakness", "bradycardia", "palpitations", "cardiac arrest", "อ่อนแรง", "หัวใจเต้นช้า", "ใจสั่น"]
summary: "ลำดับการกู้ชีพ Acute Hyperkalemia (1. Stabilize Myocardium ด้วย Calcium Gluconate → 2. Shift ด้วย RI+Glucose & Salbutamol → 3. Remove ด้วย Furosemide / Binder / Emergent HD)"
sources:
  - id: kdigo-hyperkalemia
    label: "KDIGO K+ Consensus & 2024 CKD"
    org: "KDIGO"
    year: 2024
    title: "KDIGO Controversies Conference on Potassium Management & 2024 CKD Guideline"
    url: "https://kdigo.org/guidelines/ckd-evaluation-and-management/"
    region: international
  - id: erc-hyperkalemia
    label: "ERC Special Circumstances"
    org: "European Resuscitation Council (ERC)"
    year: 2021
    title: "ERC Guidelines: Cardiac Arrest in Special Circumstances (Hyperkalemia)"
    url: "https://pubmed.ncbi.nlm.nih.gov/33773826/"
    region: international
changelog:
  - year: 2024
    summary: "KDIGO 2024 ย้ำการใช้ modern K+ binders (SZC/Patiromer) เพื่อคงยา RASi ใน chronic hyperkalemia และเน้นลดขนาด RI เหลือ 5 units ใน CKD/ESRD เพื่อป้องกัน Delayed Hypoglycemia"
references: []
---

## Red Flags & Immediate Stabilization

- **ทำ 12-Lead ECG ทันทีเมื่อ `K⁺ ≥ 5.5 mEq/L`**: มองหา Peaked T wave → Prolonged PR → Loss of P wave → **Widened QRS** → **Sine wave** (Cardiac arrest ในไม่กี่นาที!)
- **ข้อบ่งชี้ให้ 10% Calcium Gluconate ทันที**: มี **ECG Changes ทุกระดับ K⁺** หรือ **`K⁺ ≥ 6.5 mEq/L`** แม้ ECG ยังปกติ
- **Calcium ไม่ได้ลดค่า K⁺ ในเลือด!** ออกฤทธิ์แค่ป้องกันหัวใจหยุดเต้นได้นาน **30–60 นาที** → ต้องตามด้วย **Shift (RI+Glucose / Salbutamol)** และ **Remove (Furosemide / Binder / HD)** ทันที

## Diagnostic Criteria & Differential Diagnosis

### ระดับความรุนแรงของ Hyperkalemia
| ระดับ | Serum K⁺ (mEq/L) | แนวทางหลัก |
|---|---|---|
| Mild | 5.5 – 5.9 | หยุดยาเพิ่ม K⁺ + คุมอาหาร + Diuretic หรือ GI K⁺ Binder |
| Moderate | 6.0 – 6.4 (ไม่มี ECG change) | Shift K⁺ + Remove K⁺ + ติดตาม K⁺ ซ้ำใน 1–2 ชม. |
| Severe / Emergency | ≥ 6.5 หรือมี ECG changes ทุกระดับ | Stabilize (Calcium) + Shift + Remove + เตรียม Emergent HD |

### ตัด Pseudohyperkalemia ออกก่อน (เฉพาะเมื่อไม่มี ECG changes และผู้ป่วยสบายดี!)
- Hemolysis จากเจาะเลือดยาก / รัด tourniquet นาน / บีบปลายนิ้ว
- Severe Leukocytosis (`WBC > 100,000`) หรือ Severe Thrombocytosis (`Plt > 1,000,000`) → ส่งเจาะ **Heparinized Plasma K⁺**

## Lab & Imaging Workup

- [ ] **12-Lead ECG (STAT)** — ทำทันทีและทำซ้ำใน 5–10 นาทีหลังฉีด Calcium Gluconate
- [ ] **Serum Electrolytes (K⁺, Na⁺, HCO₃⁻) + BUN/Cr** — ประเมิน AKI/ESRD และ Metabolic acidosis ร่วม
- [ ] **Serial DTX (30, 60, 120, 180, 240 นาที)** — บังคับติดตามทุกรายหลังฉีด Regular Insulin เพื่อจับ Delayed Hypoglycemia
- [ ] **Medication & Diet Review** — หยุด KCl, Spironolactone, ACEi/ARB (ชั่วคราวช่วงวิกฤต), NSAIDs, TMP-SMX และยาสมุนไพร/น้ำผลไม้

## Treatment & Practical Order Set

### Acute Hyperkalemia Order Set (Adult — 1 แถว = 1 ยา)
| ยา (Drug) | ขนาดยา (Dose) | วิธีให้ / Onset | ข้อควรระวัง / หมายเหตุ |
|---|---|---|---|
| 10% Calcium Gluconate | 10 mL (1 g) | IV ช้าๆ 2–5 นาที (Onset 1–3 นาที) | ซ้ำได้ใน 5 นาทีหาก ECG ยังผิดปกติ; ไม่ลดค่า K⁺ |
| Regular Insulin (RI) | 10 units (ลดเหลือ 5 units ใน CKD/ESRD) | IV push คู่กับ 50% Glucose (Onset 15–30 นาที) | ลด K⁺ ~0.5–1.2 mEq/L; ต้องเจาะ DTX ถึง 4 ชม. |
| 50% Glucose | 50 mL (25 g) | IV push พร้อม RI (หาก DTX < 250) | ไม่ต้องให้หาก DTX ≥ 250 mg/dL |
| Salbutamol (Nebulized) | 10–20 mg | พ่นใน 10–15 นาที (Onset 15–30 นาที) | ขนาดสูงกว่าพ่นหอบหืด 4 เท่า; ระวัง Tachycardia/ACS |
| Furosemide | 40–80 mg | IV bolus (เฉพาะคนยังมีปัสสาวะ) | ห้ามใช้ในผู้ป่วยที่ขาดน้ำหรือ Anuria |
| Sodium Zirconium Cyclosilicate (Lokelma) | 10 g | PO TID × 48 ชม. (Onset 1 ชม.) | ปลอดภัยกว่า SPS และลด K⁺ เร็วกว่า Kalimate |
| Kalimate (CPS) | 15–30 g | PO หรือสวนทวาร q6–8h | ยาหลักใน รพ.ไทย; เลี่ยง Kayexalate + Sorbitol |
| 7.5% Sodium Bicarbonate | 50 mL (44.6 mEq) | IV over 5–10 นาที (เฉพาะมี Acidosis) | ประสิทธิภาพต่ำหากไม่มี Metabolic acidosis |

- **Emergent Hemodialysis**: วิธีขับ K⁺ ออกจากร่างกายที่เร็วและแน่นอนที่สุด — เรียกทีมฟอกไตทันทีในผู้ป่วย **Anuria / ESRD / Refractory Hyperkalemia**

## Disposition & Follow-up

- **ICU / Telemetry**: มี ECG changes, `K⁺ ≥ 6.5 mEq/L`, หรือรอทำ Emergent Hemodialysis
- **Chronic Prevention (KDIGO 2024)**: ในผู้ป่วย CKD/HF ที่ต้องใช้ ACEi/ARB/MRA ให้ใช้การคุมอาหาร + Loop diuretic + Modern K⁺ binder แทนการรีบหยุดยา RASi ถาวร

## Clinical Pearls & Pitfalls

- **Pearl**: ในผู้ป่วย CKD/ESRD อินซูลินถูกขับออกช้ามาก → ใช้ **RI 5 units + 50% Glucose 50 mL** ลดโอกาส Delayed Hypoglycemia ได้มากกว่าครึ่งโดยยังลด K⁺ ได้ดีเท่าเดิม
- **Pitfall**: ฉีด Calcium Gluconate เข้าสาย IV เดียวกับ Sodium Bicarbonate → ตกตะกอน Calcium Carbonate ทันที!
