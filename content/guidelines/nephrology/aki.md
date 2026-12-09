---
id: aki
slug: aki
title: "Acute Kidney Injury (AKI) & Acute Kidney Disease (AKD)"
titleTh: "ภาวะไตวายเฉียบพลันและโรคไตเฉียบพลัน"
specialty: nephrology
aliases: ["AKI", "AKD", "ATN", "Prerenal", "ไตวายเฉียบพลัน", "ไตเสื่อมเฉียบพลัน", "AEIOU"]
setting: ["ER", "IPD", "ICU"]
urgency: emergency
guidelineOrg: "KDIGO"
guidelineYear: 2026
thaiCpg: "Nephrology Society of Thailand AKI Recommendations"
thaiCpgYear: 2022
lastReviewed: "2026-12-10"
nextReviewDue: "2027-12-08"
status: current
calculators: ["crcl", "anion-gap"]
drugs: ["Balanced Crystalloid (LRS / Acetar)", "0.9% NaCl", "Furosemide", "Norepinephrine"]
labs: ["BUN/Cr (เปรียบเทียบ Baseline)", "Electrolytes (Na, K, HCO3)", "VBG/ABG", "Urinalysis + Microscopy", "Urine Na & Urine Cr (FENa)", "Bladder Scan / Renal Ultrasound", "CPK / Uric Acid"]
symptoms: ["oliguria", "anuria", "edema", "dyspnea", "ปัสสาวะออกน้อย", "บวม", "เหนื่อยหอบ"]
summary: "แนวทางประเมิน AKI–AKD Continuum ตาม KDIGO 2026, แยก Prerenal vs Intrinsic vs Postrenal, หยุด Nephrotoxins และเกณฑ์ Emergent Dialysis (AEIOU)"
sources:
  - id: kdigo-2026-aki
    label: "KDIGO 2026 AKI/AKD"
    org: "KDIGO"
    year: 2026
    title: "KDIGO Clinical Practice Guideline for Acute Kidney Injury (AKI) and Acute Kidney Disease (AKD)"
    url: "https://kdigo.org/guidelines/acute-kidney-injury/"
    region: international
changelog:
  - year: 2026
    summary: "KDIGO 2026 AKI/AKD Update: เชื่อมโยง AKI–AKD–CKD continuum, นำ structural damage biomarkers มาใช้ร่วมกับ SCr/UOP และเน้นระบบ Post-AKI follow-up ภายใน 3 เดือน"
references: []
---

## Red Flags & Immediate Stabilization

- **ประเมินภาวะแทรกซ้อนถึงชีวิตใน 5 นาทีแรก**: ตรวจ **12-Lead ECG + Serum K⁺** ทันที (หาก K⁺ ≥ 6.0 หรือมี ECG changes → เปิดหน้า **Acute Severe Hyperkalemia**)
- **Emergent Renal Replacement Therapy (RRT) — "AEIOU"**:
  - **A** — Refractory Metabolic **Acidosis** (pH < 7.1–7.2)
  - **E** — Refractory **Electrolytes** (Severe Hyperkalemia ดื้อต่อยา)
  - **I** — Dialyzable **Intoxications** (Methanol, Ethylene glycol, Lithium, Salicylate)
  - **O** — Refractory Volume **Overload** (Pulmonary edema ดื้อต่อ Diuretic)
  - **U** — Symptomatic **Uremia** (Encephalopathy, Pericarditis, Bleeding)
- **หยุด Nephrotoxins ทันทีทุกราย**: NSAIDs, Aminoglycosides, ยาชุด/สมุนไพร, Contrast media ที่ไม่จำเป็น และพัก ACEi/ARB/SGLT2i/Metformin ชั่วคราวช่วง AKI

## Diagnostic Criteria & Differential Diagnosis

### AKI Diagnostic & Management Flowchart (KDIGO 2026)
```mermaid
flowchart TD
    A["Suspected AKI: SCr Rise >= 0.3 in 48h or >= 1.5x or UOP < 0.5 mL/kg/hr x 6h"] --> B["STAT 12-Lead ECG + Serum K+ + VBG + Stop All Nephrotoxins"]
    B --> C{"Any AEIOU Emergent RRT Indication?"}
    C -->|"Yes"| D["Emergent Hemodialysis or CRRT if Hemodynamic Unstable"]
    C -->|"No"| E["Bladder Scan / Renal Ultrasound to Rule Out Postrenal Obstruction"]
    E --> F{"Hydronephrosis or Urinary Retention?"}
    F -->|"Yes - Postrenal"| G["Immediate Foley Catheter or Urgent Urology Decompression"]
    F -->|"No"| H["Assess Volume Status + UA Microscopy + FENa / FEUrea"]
    H --> I{"Volume Depleted + Bland UA + FENa < 1%?"}
    I -->|"Yes - Prerenal"| J["Balanced Crystalloid 250-500 mL Bolus + Reassess + Maintain MAP >= 65"]
    I -->|"No - Intrinsic AKI"| K{"UA Microscopy Pattern?"}
    K -->|"Muddy Brown Casts / FENa > 2%"| L["ATN: Supportive Care + Avoid Overload + Adjust Drug Doses"]
    K -->|"WBC Casts / Drug Exposure"| M["AIN: Stop Offending Drug + Consider Nephrology / Steroid"]
    K -->|"RBC Casts / Dysmorphic RBC"| N["GN: Urgent Nephrology Consult + Autoimmune Workup"]
```

### เกณฑ์ KDIGO 2026 AKI Staging — ระบบ **"C + U + B"** & นิยาม AKD
| ระยะ (Stage) | **C** — Serum Creatinine (SCr) | **U** — Urine Output (UOP) | **B** — Damage Biomarkers (KDIGO 2026) |
|---|---|---|---|
| **Subclinical (C0, U0, B1)** | ยังไม่ถึงเกณฑ์ SCr | UOP ปกติ | **B1 (Positive)**: `[TIMP-2]·[IGFBP7]`, NGAL, KIM-1, L-FABP สูง → รีบหยุด Nephrotoxins! |
| **Stage 1 (C1 / U1)** | เพิ่มขึ้น **1.5–1.9× baseline** หรือเพิ่ม **≥ 0.3 mg/dL ใน 48 ชม.** | **< 0.5 mL/kg/hr** นาน 6–12 ชม. | ระบุคู่ **B0** (ลบ) หรือ **B1** (บวก) |
| **Stage 2 (C2 / U2)** | เพิ่มขึ้น **2.0–2.9× baseline** | **< 0.5 mL/kg/hr** นาน ≥ 12 ชม. | ระบุคู่ **B0** หรือ **B1** |
| **Stage 3 (C3 / U3)** | เพิ่มขึ้น **≥ 3.0× baseline** หรือ **SCr ≥ 4.0 mg/dL** หรือเริ่ม RRT | **< 0.3 mL/kg/hr** นาน ≥ 24 ชม. หรือ **Anuria ≥ 12 ชม.** | ระบุคู่ **B0** หรือ **B1** |

- **AKD (Acute Kidney Disease)**: ภาวะไตบาดเจ็บที่คงอยู่ระหว่าง **7–90 วัน** (รอยต่อระหว่าง AKI < 7 วัน และ CKD > 90 วัน) — ต้องนัดติดตามที่ 3 เดือน!

### แยกกลุ่มสาเหตุ AKI ด้วย UA และ Urine Indices (Numeric Cutoffs)
| กลุ่มสาเหตุ | ตัวอย่างโรคที่พบบ่อย | ลักษณะ UA และ Urine Indices (Cutoffs) |
|---|---|---|
| **Prerenal** | Dehydration, Sepsis, Heart Failure, Cirrhosis (HRS) | UA ปกติ/Hyaline cast, **BUN/Cr > 20**, **FENa < 1%** (**FEUrea < 35%** หากได้ Diuretic) |
| **Intrinsic — ATN** | Ischemic shock, Nephrotoxins, Rhabdomyolysis | **Muddy brown granular casts**, **FENa > 2%** (**FEUrea > 50%**) |
| **Intrinsic — AIN** | แพ้ยา (Beta-lactam, PPI, NSAIDs, Rifampicin) | **WBC casts**, Sterile pyuria, Eosinophilia ± ผื่น/ไข้ |
| **Intrinsic — GN** | Lupus Nephritis, Post-infectious GN, IgA, ANCA | **Dysmorphic RBC, RBC casts**, Proteinuria เด่น |
| **Postrenal** | BPH, นิ่วอุดกั้น, มะเร็งอุ้งเชิงกราน, สาย Foley ตัน | Bladder scan (> 200–300 mL residual) / Renal US พบ **Hydronephrosis** |

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **12-Lead ECG + Serum Electrolytes (K⁺, Na⁺, HCO₃⁻) + VBG/ABG** — คัดกรอง Hyperkalemia (`K⁺ ≥ 6.0` / ECG change) และ Severe Acidosis (`pH < 7.1–7.2`) สำหรับเกณฑ์ AEIOU
- [ ] **Bladder Scan / Bedside Renal Ultrasound** — ต้อง Rule out **Postrenal obstruction** (Hydronephrosis / Urinary retention) และเช็กขนาดไตแยก AKI vs CKD (`< 9 cm`) ทุกราย

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **BUN / Cr (เทียบ Baseline SCr)** — จัดระยะ KDIGO Stage 1–3 (`≥ 0.3 mg/dL` ใน 48 ชม. หรือ `≥ 1.5×`) และคำนวณ BUN/Cr ratio (`> 20` = Prerenal)
- [ ] **Urinalysis + Urine Microscopy** — แยก ATN (Muddy brown casts), AIN (WBC casts), GN (Dysmorphic RBC/RBC casts), UTI หรือ Rhabdomyolysis (`Blood 3+ แต่ RBC < 5`)
- [ ] **Spot Urine Na, Urine Cr, Urine Urea** — คำนวณ **FENa** (`< 1%` Prerenal vs `> 2%` ATN) หรือ **FEUrea** (`< 35%` หากได้รับ Diuretic)

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **Medication Reconciliation (ทบทวนยาเดิม/สมุนไพรทั้งหมด)** — หยุด NSAIDs, Aminoglycosides, ยาชุด และพัก SADMANS ชั่วคราว
- [ ] **CPK, Uric Acid, LDH, Phosphate, Calcium** — ส่งเมื่อสงสัย Rhabdomyolysis (`CPK > 1,000–5,000`) หรือ Tumor Lysis Syndrome

## Treatment & Practical Order Set

### ลำดับความสำคัญในการรักษา (Priority Order)
1. **Step 1 (Life-Threatening AEIOU & Stop Toxins)**: ตรวจ ECG/K⁺/VBG เพื่อคัดกรอง Emergent RRT → **หยุด Nephrotoxins และพักยา SADMANS** (NSAIDs, ACEi/ARB, SGLT2i, Metformin) + เช็ก Bladder scan/US ตัด Postrenal ทันที
2. **Step 2 (Optimize Perfusion & Volume)**: แก้ Prerenal ด้วย **Balanced Crystalloid** อย่างระมัดระวัง + ใช้ **Norepinephrine** คง **MAP ≥ 65 mmHg** ใน Vasodilatory/Septic shock; ให้ **Furosemide เฉพาะเมื่อมี Volume overload** เท่านั้น!
3. **Step 3 (Renal Dose Adjustment & RRT Timing)**: ปรับขนาดยาที่ขับทางไต (Vancomycin, Cefepime, Meropenem, Enoxaparin) และไม่เริ่ม RRT เร็วเกินจำเป็นหากยังไม่มี Emergent indication (STARRT-AKI)

### แนวทางการรักษาและ Order Set (Adult — 1 แถว = 1 รายการ)
| รายการยา / การรักษา | Line of Therapy | ขนาดยา (Dose) | วิธีให้ / เป้าหมาย | เหมาะกับผู้ป่วยกลุ่มไหน (Patient-Specific Selection) |
|---|---|---|---|---|
| Balanced Crystalloid (LRS / Acetar) | 1st-Line (Prerenal Fluid) | 250–500 mL bolus | IV ประเมินซ้ำตาม Volume status / Dynamic responsiveness | Prerenal AKI / ขาดน้ำ (ลด Hyperchloremic acidosis เหนือ NSS; ใช้ NSS เฉพาะ Hyperkalemia รุนแรงหรือ Metabolic alkalosis) |
| Norepinephrine | 1st-Line (Vasopressor) | 0.05–0.5 mcg/kg/min | IV drip คง **MAP ≥ 65 mmHg** | Septic / Vasodilatory AKI ที่ให้สารน้ำเพียงพอแล้ว |
| Furosemide | Conditional (เฉพาะ Volume Overload) | 40–80 mg IV (หรือ 1–1.5 mg/kg ใน FST) | IV bolus / infusion เพื่อลดน้ำท่วมปอด | **เฉพาะผู้ป่วยที่มี Volume overload / Pulmonary edema** (**ห้ามให้ใน Prerenal ที่ขาดน้ำ!** ไม่ช่วยรักษา ATN) |
| Foley Catheter / Urgent Decompression | 1st-Line (Postrenal AKI) | ใส่สายสวนปัสสาวะหรือปรึกษา Urology (DJ stent / PCN) | ระบายปัสสาวะทันที | Postrenal obstruction (BPH, นิ่ว, มะเร็ง) — **เฝ้าระวัง Post-obstructive diuresis (> 200 mL/hr)**! |
| Intermittent Hemodialysis (IHD) | 1st-Line RRT (Hemodynamic Stable) | Emergent / Standard HD | ตามข้อบ่งชี้ AEIOU | ผู้ป่วย AKI ที่มี AEIOU และสัญญาณชีพคงที่ (ไม่เริ่มเร็วเกินจำเป็นตาม STARRT-AKI) |
| CRRT (Regional Citrate Anticoagulation) | 1st-Line RRT (ICU Unstable — KDIGO 2026) | Continuous RRT | ใช้ Regional Citrate เป็น Anticoagulant ตัวเลือกแรก | **ผู้ป่วยวิกฤต Hemodynamic unstable / Septic shock / สมองบวม** (หลีกเลี่ยง Citrate ในตับวายรุนแรง/Lactic acidosis สูงมาก) |

### ข้อกำหนดด้าน Renal Dose Adjustment
- **ปรับขนาดยาตาม CrCl**: ตรวจสอบขนาดยาปฏิชีวนะ (Vancomycin, Cefepime, Meropenem), Enoxaparin และ **หยุด Metformin ทันทีเมื่อ eGFR < 30 mL/min**

## Disposition & Follow-up

- **ICU**: AKI ร่วมกับ Septic shock, Pulmonary edema ต้องใช้ NIV/Intubation หรือต้องทำ CRRT
- **Post-AKI Follow-up (KDIGO 2026)**: นัดตรวจ Cr/eGFR และ Spot UACR ภายใน **3 เดือน** เพื่อคัดกรองการพัฒนาเป็น AKD/CKD และประเมินการเริ่มยา ACEi/ARB/SGLT2i กลับคืนเมื่อไตฟื้นตัว

## What's New & Changelog

- **KDIGO 2026 AKI/AKD**: ขยายการดูแลครอบคลุมช่วง **AKD (7–90 วัน)**, นำ **Kidney Damage Biomarkers (ระบบ C + U + B)** มาช่วยคัดกรองความเสี่ยงเร็วขึ้น และย้ำ Post-AKI follow-up ภายใน 3 เดือน

## Clinical Pearls & Pitfalls

- **Pearl**: ในผู้ป่วย **Furosemide Stress Test (FST)** หากให้ Furosemide 1–1.5 mg/kg IV ใน euvolemic AKI แล้วปัสสาวะออก `< 200 mL ใน 2 ชม.` ทำนายว่าจะลุกลามเป็น AKI Stage 3 / ต้องฟอกไตสูงมาก
- **Pitfall**: สั่ง Furosemide เพื่อ "เปลี่ยน Oliguric AKI เป็น Non-oliguric" ในผู้ป่วยที่ขาดน้ำ → ยิ่งทำให้ไตขาดเลือดและ AKI แย่ลง
