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
lastReviewed: "2026-12-13"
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

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **วินิจฉัยจากอะไร**: ยืนยันด้วย **Serum Potassium** ควบคู่กับ **12-Lead ECG STAT** (Peaked T, Prolonged PR, Loss of P, Widened QRS) และคัดแยก Pseudohyperkalemia หาก ECG ปกติและ WBC/Plt สูงมาก
- **ค่า Cutoff ยืนยันโรค**: Mild **5.5–5.9**, Moderate **6.0–6.4**, Severe/Emergency **≥ 6.5 mEq/L** หรือมี ECG changes ทุกระดับ K⁺ (Pseudohyperkalemia: WBC `> 100,000/µL` หรือ Plt `> 1,000,000/µL`)

### Acute Hyperkalemia Resuscitation Flowchart (KDIGO / ERC)
```mermaid
flowchart TD
    A["Serum K+ >= 5.5 mEq/L"] --> B["STAT 12-Lead ECG + Cardiac Monitor"]
    B --> C{"ECG Changes Present OR Serum K+ >= 6.5 mEq/L?"}
    C -->|"Yes - Emergency"| D["STEP 1 STABILIZE: 10% Calcium Gluconate 10 mL IV over 2-5 min"]
    D --> E["Repeat ECG in 5-10 min -> Repeat Ca Gluconate if Still Abnormal"]
    E --> F["STEP 2 SHIFT: Regular Insulin 10U - or 5U in CKD + 50% Glucose 50 mL + Salbutamol NB 10-20 mg"]
    F --> G["STEP 3 REMOVE: Check Urine Output & Renal Function"]
    G --> H{"Anuria / ESRD / Refractory High K+?"}
    H -->|"Yes"| I["Emergent Hemodialysis + Oral K+ Binder SZC or Kalimate"]
    H -->|"No - Making Urine"| J["IV Furosemide 40-80 mg + Oral K+ Binder + NaHCO3 if Acidosis"]
    C -->|"No - K+ 5.5-6.4 & Normal ECG"| K{"Suspect Pseudohyperkalemia? Hemolysis / WBC > 100k / Plt > 1M"}
    K -->|"Yes"| L["Recheck Heparinized Plasma K+ Carefully"]
    K -->|"No - True HyperK"| M["Stop K+-Raising Drugs + Shift if K+ >= 6.0 + Remove via Diuretic / Binder"]
```

### ระดับความรุนแรงและเกณฑ์คัดแยก Pseudohyperkalemia (Formal Cutoffs)
| ระดับ / ภาวะ | เกณฑ์ตัวเลข (Serum K⁺ & Lab Cutoffs) | แนวทางจัดการหลัก |
|---|---|---|
| **Mild Hyperkalemia** | **5.5 – 5.9 mEq/L** (ECG ปกติ) | หยุดยาเพิ่ม K⁺ + คุมอาหาร + Diuretic หรือ GI K⁺ Binder |
| **Moderate Hyperkalemia** | **6.0 – 6.4 mEq/L** (ECG ปกติ) | Shift K⁺ (RI + Glucose ± Salbutamol) + Remove K⁺ + เจาะ K⁺ ซ้ำใน 1–2 ชม. |
| **Severe / Emergency** | **≥ 6.5 mEq/L** หรือมี ECG changes ทุกระดับ K⁺ | 1. Stabilize (Calcium) → 2. Shift → 3. Remove + เตรียม Emergent HD |
| **Pseudohyperkalemia** | Hemolysis, **WBC > 100,000/µL**, หรือ **Plt > 1,000,000/µL** (ECG ปกติ & ไม่มีอาการ) | ยืนยันด้วย Heparinized Plasma K⁺ ก่อนให้ยาแรง |

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **12-Lead ECG (STAT และซ้ำใน 5–10 นาทีหลังฉีด Calcium Gluconate)** — มองหา Peaked T, Prolonged PR, Loss of P, Widened QRS, Sine wave
- [ ] **Serum Electrolytes (K⁺, Na⁺, HCO₃⁻) + VBG** — ยืนยันระดับ K⁺ (`≥ 5.5 / 6.0 / 6.5`) และคัดกรอง Metabolic acidosis (`HCO₃⁻ < 22`)

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **BUN / Cr (CrCl)** — แยก AKI vs CKD/ESRD เพื่อวางแผนปรับขนาด RI (5 units) และเตรียม Emergent HD
- [ ] **CBC + Platelet (ตัด Pseudohyperkalemia เมื่อ ECG ปกติ)** — ตรวจหา `WBC > 100,000` หรือ `Plt > 1,000,000`

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **Serial DTX (ที่ 30, 60, 120, 180, 240 นาที)** — ติดตามทุกรายหลังฉีด Regular Insulin เพื่อคัดกรอง Delayed Hypoglycemia (`< 70 mg/dL`)
- [ ] **Medication & Diet Review + CPK (หากสงสัย Rhabdomyolysis)** — หยุด KCl, Spironolactone, ACEi/ARB (ชั่วคราวช่วงวิกฤต), NSAIDs, TMP-SMX และสมุนไพร/น้ำผลไม้

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **Step 1 — Stabilize Myocardium (Onset 1–3 นาที)**: ฉีด **10% Calcium Gluconate 10 mL IV** ช้าๆ 2–5 นาทีทันทีเมื่อมี ECG changes ทุกระดับ K⁺ หรือ **`K⁺ ≥ 6.5 mEq/L`** (ซ้ำได้ใน 5–10 นาที; ห้ามให้สายเดียวกับ NaHCO₃)
- **Step 2 — Shift K⁺ Into Cells (Onset 15–30 นาที)**: ฉีด **Regular Insulin** (`10 units` หรือ **`5 units` ใน CKD/ESRD**) ร่วมกับ **50% Glucose 50 mL** (เมื่อ DTX `< 250`) ± พ่น **Salbutamol 10–20 mg NB**
- **หยุดยาเพิ่ม K⁺**: หยุด KCl, Spironolactone, ACEi/ARB (ชั่วคราวช่วงวิกฤต), NSAIDs, และ TMP-SMX ทันที

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
| ยา (Drug) | Line of Therapy / ขั้นตอน | ขนาดยา (Dose) | วิธีให้ / Onset | เหมาะกับผู้ป่วยกลุ่มไหน (Patient-Specific Selection) |
|---|---|---|---|---|
| **10% Calcium Gluconate** | 1st-Line (Step 1: Stabilize) | **10 mL (1 g)** | IV ช้าๆ 2–5 นาที (Onset 1–3 นาที; ฤทธิ์ 30–60 นาที) | มี ECG changes ทุกระดับ K⁺ หรือ `K⁺ ≥ 6.5` (ซ้ำได้ใน 5 นาที; ห้ามให้สายเดียวกับ NaHCO₃; ไม่ลดค่า K⁺) |
| **Regular Insulin (RI)** | 1st-Line (Step 2: Shift) | **10 units** (ลดเหลือ **5 units** ใน CKD/ESRD) | IV push คู่ 50% Glucose (Onset 15–30 นาที; ลด K⁺ 0.5–1.2) | Moderate–Severe HyperK ทุกราย (ลดเหลือ 5 units ใน CKD/ESRD/ผอม ป้องกัน Delayed Hypoglycemia + เช็ก DTX 4 ชม.) |
| **Salbutamol** (Nebulized) | 1st-Line Add-on (Step 2: Shift) | **10–20 mg** | พ่นใน 10–15 นาที (Onset 15–30 นาที) | เสริมฤทธิ์ RI (ขนาดสูงกว่าหอบหืด 4 เท่า; เลี่ยง/ระวังใน ACS, Tachyarrhythmia หรือได้ Non-selective Beta-blocker) |
| **Furosemide** | 1st-Line (Step 3: Renal Remove) | **40–80 mg** | IV bolus | เฉพาะผู้ป่วยที่ยังมีปัสสาวะและไม่ขาดน้ำ (ไม่ใช้ใน Anuria / Hypovolemia) |
| **Sodium Zirconium Cyclosilicate** (Lokelma) | 1st-Line (Step 3: GI Binder) | **10 g** | PO TID × 48 ชม. (Onset 1 ชม.) | Acute/Chronic HyperK — ออกฤทธิ์เร็วและปลอดภัยกว่า SPS (ช่วยคงยา RASi ใน CKD/HF — KDIGO 2024) |
| **Kalimate** (Calcium Polystyrene Sulfonate) | 2nd-Line / รพ.ไทย (Step 3: GI Binder) | **15–30 g** | PO หรือสวนทวาร q6–8h | ยาหลักที่มีใน รพ.ไทย (เลี่ยง SPS/Kayexalate + Sorbitol เพราะเสี่ยงลำไส้เน่าในผู้ป่วยหลังผ่าตัด/ท้องผูก) |
| **7.5% Sodium Bicarbonate** | Conditional (เฉพาะมี Acidosis) | **50 mL (44.6 mEq)** | IV over 5–10 นาที (ห้ามสายเดียวกับ Calcium) | เฉพาะผู้ป่วยที่มี Metabolic Acidosis ร่วม (`HCO₃ < 18–20` / `pH < 7.2`) — ไม่ช่วยหากไม่มี Acidosis |

### 3. Non-Pharmacologic & Procedures
- **Emergent Hemodialysis**: วิธีขับ K⁺ ที่เร็วและแน่นอนที่สุดสำหรับ **ESRD, Anuria, หรือ Refractory Hyperkalemia** ที่ดื้อต่อยา
- **Dietary Potassium Restriction**: งดน้ำผลไม้, ผลไม้โพแทสเซียมสูง, เกลือโซเดียมต่ำ (KCl salt), และสมุนไพร

### 4. Supportive Care
- **50% Glucose 50 mL (25 g) IV push**: ให้ควบคู่กับ Regular Insulin เสมอเมื่อ **DTX `< 250 mg/dL`** เพื่อป้องกัน Hypoglycemia (ไม่ต้องให้หาก DTX `≥ 250 mg/dL`)
- **Chronic RASi Preservation (KDIGO 2024)**: หลังพ้นวิกฤตใน CKD/HF ให้ใช้การคุมอาหาร + Loop diuretic + Modern K⁺ binder (เช่น SZC) แทนการรีบหยุดยา ACEi/ARB/MRA ถาวร

### 5. Monitoring & Lab Follow-up
- **Repeat 12-Lead ECG**: ตรวจซ้ำใน **5–10 นาที** หลังฉีด 10% Calcium Gluconate (ให้ซ้ำได้หาก ECG ยังผิดปกติ)
- **Serial Serum K⁺**: เจาะซ้ำใน **1–2 ชม.** หลังทำ Shift/Remove เพื่อดูการตอบสนองและประเมินซ้ำถ้ายังสูง
- **Serial DTX (0, 30, 60, 120, 180, 240 นาที)**: ติดตามทุกรายหลังฉีด Regular Insulin เพื่อจับ Delayed Hypoglycemia (`< 70 mg/dL`)

## Red Flags & Immediate Stabilization

- **ทำ 12-Lead ECG ทันทีเมื่อ `K⁺ ≥ 5.5 mEq/L`**: มองหา Peaked T wave → Prolonged PR → Loss of P wave → Widened QRS → Sine wave (เสี่ยง Cardiac arrest ในเวลาอันสั้น)
- **ข้อบ่งชี้ให้ 10% Calcium Gluconate ทันที**: มี ECG Changes ทุกระดับ K⁺ หรือ **`K⁺ ≥ 6.5 mEq/L`** แม้ ECG ยังปกติ
- **Calcium ไม่ได้ลดค่า K⁺ ในเลือด**: ออกฤทธิ์ป้องกันหัวใจเต้นผิดจังหวะได้นาน **30–60 นาที** จึงต้องตามด้วย Shift (RI+Glucose / Salbutamol) และ Remove (Furosemide / Binder / HD) ทันที

## Disposition & Follow-up

- **ICU / Telemetry**: มี ECG changes, `K⁺ ≥ 6.5 mEq/L`, หรือรอทำ Emergent Hemodialysis
- **Chronic Prevention (KDIGO 2024)**: ในผู้ป่วย CKD/HF ที่ต้องใช้ ACEi/ARB/MRA ให้ใช้การคุมอาหาร + Loop diuretic + Modern K⁺ binder แทนการรีบหยุดยา RASi ถาวร

## Clinical Pearls & Pitfalls

- **Pearl**: ในผู้ป่วย CKD/ESRD อินซูลินถูกขับออกช้าลงมาก การใช้ **RI 5 units + 50% Glucose 50 mL** ลดโอกาส Delayed Hypoglycemia ได้ชัดเจนโดยยังลด K⁺ ได้ดีใกล้เคียงเดิม
- **Pitfall**: การฉีด Calcium Gluconate เข้าสาย IV เดียวกับ Sodium Bicarbonate จะทำให้เกิดตะกอน Calcium Carbonate ทันที จึงต้องแยกสายหรือล้างสายให้สะอาดก่อนเสมอ
