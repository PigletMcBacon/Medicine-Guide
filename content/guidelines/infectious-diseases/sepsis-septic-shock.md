---
id: sepsis-septic-shock
slug: sepsis-septic-shock
title: "Sepsis & Septic Shock"
titleTh: "ภาวะติดเชื้อในกระแสเลือดและช็อกจากการติดเชื้อ"
specialty: infectious-diseases
aliases: ["Sepsis", "Septic Shock", "SSC", "SIRS", "SOFA", "ติดเชื้อในกระแสเลือด", "ช็อกติดเชื้อ"]
setting: ["ER", "IPD", "ICU"]
urgency: emergency
guidelineOrg: "Surviving Sepsis Campaign (SSC)"
guidelineYear: 2026
thaiCpg: "Thai Sepsis & Septic Shock CPG (TSCCM)"
thaiCpgYear: 2023
lastReviewed: "2026-12-13"
nextReviewDue: "2027-12-08"
status: current
calculators: ["crcl", "anion-gap"]
drugs: ["Norepinephrine", "Vasopressin", "Hydrocortisone", "Ceftriaxone", "Piperacillin-Tazobactam", "Meropenem", "Ceftazidime", "Vancomycin", "Balanced Crystalloid"]
labs: ["Serum Lactate", "Hemoculture 2 sets", "CBC", "BUN/Cr", "Electrolytes", "LFT/Bilirubin", "Coagulogram", "ABG/VBG", "Urinalysis", "CXR"]
symptoms: ["fever", "hypotension", "ช็อก", "ไข้สูง", "หนาวสั่น", "ซึม", "ปัสสาวะออกน้อย", "หายใจเร็ว"]
summary: "แนวทางกู้ชีพ Sepsis Hour-1 Bundle, Personalized MAP 60–65 ในผู้สูงอายุ ≥65 ปี, Prolonged Beta-lactam Infusion และ Active De-resuscitation ตาม 2026 SSC Guideline"
changelog:
  - year: 2026
    summary: "SSC 2026 (129 statements, 46 statements ใหม่): เพิ่ม Personalized MAP target 60–65 mmHg ในผู้สูงอายุ ≥65 ปี, แนะนำ Active Fluid Removal (De-resuscitation) หลังพ้นระยะกู้ชีพ, ย้ำ Prolonged Beta-lactam infusion และการแบ่งเวลาให้ยาปฏิชีวนะตามความชัดเจนของการวินิจฉัย"
references:
  - title: "Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock: 2026"
    org: "SCCM / ESICM"
    year: 2026
    url: "https://www.sccm.org/Clinical-Resources/Guidelines/Guidelines/Surviving-Sepsis-Guidelines"
  - title: "Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2021"
    org: "SCCM / ESICM"
    year: 2021
    url: "https://pubmed.ncbi.nlm.nih.gov/34599691/"
sources:
  - id: ssc-2026
    label: "SSC 2026"
    org: "SCCM / ESICM (Surviving Sepsis Campaign)"
    year: 2026
    title: "Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2026"
    url: "https://www.sccm.org/Clinical-Resources/Guidelines/Guidelines/Surviving-Sepsis-Guidelines"
    region: international
  - id: ssc-2021
    label: "SSC 2021 (PubMed)"
    org: "SCCM / ESICM"
    year: 2021
    title: "Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2021"
    url: "https://pubmed.ncbi.nlm.nih.gov/34599691/"
    region: international
---

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **แนวทางวินิจฉัย**: ประเมินเมื่อสงสัยการติดเชื้อ (คัดกรองด้วย **NEWS2 / SIRS / MEWS** — ไม่แนะนำใช้ qSOFA เดี่ยว) ร่วมกับคำนวณ **SOFA Score**, ตรวจ **Serum Lactate** และเจาะ **Hemoculture 2 sets**
- **ค่า Cutoff สำคัญ**: **Sepsis (Sepsis-3)**: สงสัย/ยืนยันการติดเชื้อ + **SOFA เพิ่มขึ้น ≥ 2 คะแนน**; **Septic Shock**: ต้องใช้ **Vasopressor เพื่อคง MAP ≥ 65 mmHg** (หรือ **60–65** ในอายุ ≥ 65 ปี) + **Serum Lactate > 2.0 mmol/L**

### Sepsis & Septic Shock Resuscitation Flowchart (Sepsis-3 / SSC 2026)
```mermaid
flowchart TD
    A["Suspected Infection + Positive Screen NEWS2 / SIRS / MEWS"] --> B["STAT Lactate + Hemoculture 2 sets + Organ Function Panel"]
    B --> C{"SOFA Score Increase >= 2?"}
    C -->|"No"| D["Manage Localized Infection + Reassess Frequently"]
    C -->|"Yes - Sepsis"| E{"Septic Shock? Vasopressor Needed for MAP >= 65 AND Lactate > 2 mmol/L"}
    E -->|"Yes"| F["IV Broad-Spectrum ATB within 1 hr + Balanced Crystalloid + Early Norepinephrine"]
    E -->|"No - Probable Sepsis"| G["IV ATB within 1 hr - or <= 3 hr if Possible Sepsis without Shock"]
    F --> H{"MAP Achieved? >= 65 or 60-65 if Age >= 65"}
    H -->|"No - NE >= 0.25-0.5 mcg/kg/min"| I["Add Vasopressin 0.03 U/min + Hydrocortisone 200 mg/day IV"]
    H -->|"Yes"| J["Urgent Source Control + Repeat Lactate q2-4h + CRT <= 3 sec"]
    J --> K["Stabilized -> Active De-resuscitation & Daily Antibiotic De-escalation"]
```

### Sepsis-3 Formal Diagnostic Criteria & Cutoffs (SSC 2026)
| ภาวะ / เกณฑ์ | นิยามและตัวเลข Cutoff จำเพาะ | การตัดสินใจเร่งด่วน |
|---|---|---|
| **Sepsis (Sepsis-3)** | Suspected/Confirmed Infection + **SOFA score เพิ่มขึ้น ≥ 2 คะแนน** (PaO₂/FiO₂ < 400, Plt < 150k, Bili ≥ 1.2, MAP < 70, GCS < 15, Cr ≥ 1.2) | เริ่ม Hour-1 Bundle + IV ATB ภายใน **≤ 1 ชม.** (Definite/Probable) หรือ **≤ 3 ชม.** (Possible, No shock) |
| **Septic Shock (Sepsis-3)** | Sepsis + ต้องใช้ **Vasopressor เพื่อคง MAP ≥ 65 mmHg** + **Serum Lactate > 2.0 mmol/L** หลังให้สารน้ำเพียงพอ | ICU + IV ATB **≤ 1 ชม.** + Prolonged Beta-lactam infusion + Early Norepinephrine |
| **Screening Tools** | ใช้ **NEWS2 / SIRS / MEWS** ร่วมกับ Clinical judgement | ไม่แนะนำใช้ qSOFA เดี่ยวเป็น screening tool เนื่องจาก sensitivity ต่ำ |

### Source Control Check
| แหล่งติดเชื้อที่ต้องทำ Source Control เร่งด่วน | หัตถการที่ต้องประสาน |
|---|---|
| Obstructive pyelonephritis / Infected stone | Urgent Ureteric stent / PCN (ปรึกษา Uro) |
| Ascending cholangitis | Urgent ERCP / PTBD (ปรึกษา GI/Surg) |
| Necrotizing fasciitis / Intra-abdominal abscess | Emergent surgical debridement / drainage |
| Catheter-related bloodstream infection (CRBSI) | ถอดสาย Central line / Foley เดิมที่ติดเชื้อ |

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **Serum Lactate (Venous หรือ Arterial)** — Cutoff **`> 2.0 mmol/L`** ช่วยยืนยัน tissue hypoperfusion และเจาะซ้ำทุก 2–4 ชม. เพื่อประเมิน lactate clearance
- [ ] **Hemoculture 2 Sets (Aerobic + Anaerobic จาก 2 ตำแหน่ง)** — เจาะก่อนให้ยาปฏิชีวนะเสมอ โดยไม่ทำให้การให้ยาล่าช้าเกิน 45 นาที (หากมี Central line เจาะคู่กับ peripheral)
- [ ] **ABG / VBG** — ประเมิน PaO₂/FiO₂ ratio (SOFA) และ Metabolic acidosis

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **Site-Specific Cultures** — Urine C/S, Sputum C/S, Wound/Pus C/S ตามแหล่งที่สงสัย
- [ ] **Imaging หาแหล่งติดเชื้อ (Source Control)** — CXR, Bedside US abdomen/KUB (คัดกรอง Hydronephrosis, Biliary obstruction, Abscess) หรือ CT ตามอาการนำ

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **CBC + Platelet** — ตรวจ Leukocytosis/Leukopenia และ Thrombocytopenia (`Plt < 150,000` = SOFA)
- [ ] **BUN / Cr / Electrolytes + LFT (Total Bilirubin)** — คำนวณ SOFA score (`Cr ≥ 1.2`, `TBili ≥ 1.2`) และใช้ปรับ Maintenance dose ของยาปฏิชีวนะหลัง 24 ชม. แรก
- [ ] **Coagulogram (PT/INR, aPTT, D-dimer/Fibrinogen หากสงสัย DIC)** — ประเมิน sepsis-induced coagulopathy

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **Hour-1 Bundle (ภายใน ≤ 1 ชม.)**: เจาะ **Serum Lactate** และ **Hemoculture 2 sets** (ไม่ชะลอเกิน 45 นาที) → ให้ **Full Loading Dose IV Broad-Spectrum Antibiotics** (ภายใน ≤ 1 ชม. ใน Septic shock / Definite-Probable Sepsis หรือ ≤ 3 ชม. ใน Possible Sepsis ที่ไม่มี shock)
- **Fluid Resuscitation**: ให้ **Balanced Crystalloid** ตั้งต้น **30 mL/kg** ใน 3 ชม. แรกเมื่อมี Hypoperfusion หรือ Hypotension พร้อมประเมิน Dynamic fluid responsiveness เป็นระยะ
- **Early Norepinephrine**: เริ่มทันทีหาก MAP < 65 mmHg (ให้ทาง Peripheral IV เส้นใหญ่ชั่วคราวได้ ไม่ต้องรอเปิด Central line)

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
#### Empirical Broad-Spectrum Antibiotics (Prolonged Infusion — SSC 2026; 1 แถว = 1 ยา)
> **หลักการ SSC 2026**: ให้ Full Loading Dose แรกแบบ bolus ใน 24 ชม. แรกแม้มี AKI จากนั้นหยด Beta-lactam แบบ **Prolonged Infusion (3–4 ชม.)**

| ยา (Drug) | Line of Therapy | ขนาดยา (Adult) | วิธีให้ / ข้อควรระวัง | เหมาะกับผู้ป่วยกลุ่มไหน (Patient-Specific Selection) |
|---|---|---|---|---|
| Ceftriaxone | 1st-Line (Community, No MDR/Shock) | 2 g | IV OD (± Metronidazole 500 mg q8h ใน Intra-abdomen) | Community-acquired Sepsis ที่ไม่มีความเสี่ยง ESBL/Pseudomonas/Melioidosis (ไม่ต้องปรับใน CKD) |
| Ceftazidime | 1st-Line (สงสัย Melioidosis — Non-ICU) | 2 g | IV q8h (Extended infusion 3 ชม.) | เบาหวาน, CKD หรือเกษตรกรไทย (อีสาน) ที่สงสัย Melioidosis หรือ *Pseudomonas* (ปรับตาม CrCl หลัง 24 ชม.) |
| Piperacillin-Tazobactam | 1st-Line (Hospital-Acquired / MDR) | 4.5 g | IV load 30 นาที → 4.5 g q6–8h หยด 3–4 ชม. | Healthcare-associated / Intra-abdominal / Pneumonia เสี่ยง *Pseudomonas* (ระวัง AKI เมื่อใช้คู่ Vancomycin) |
| Cefepime | 1st-Line (Hospital-Acquired / MDR) | 2 g | IV load 30 นาที → 2 g q8h หยด 3 ชม. | เสี่ยง *Pseudomonas* และปลอดภัยต่อไตเมื่อใช้ร่วมกับ Vancomycin มากกว่า Pip-Tazo (ปรับขนาดตาม CrCl ระวัง Neurotoxicity) |
| Meropenem | 1st-Line (Septic Shock / ESBL / Melioidosis ICU) | 1 g | IV load 30 นาที → 1 g q8h หยด 3 ชม. | **Septic shock, ESBL risk สูง หรือ Melioidosis ใน ICU** (ปรับตาม CrCl หลัง 24 ชม. แรก) |
| Vancomycin | 1st-Line (MRSA Add-on) | Load 25–30 mg/kg → 15–20 mg/kg | IV q8–12h (ติดตาม AUC/Trough) | มีสายสวน, ฝี, เคยติด MRSA หรือช็อกรุนแรง (หยุดภายใน 48 ชม. หาก C/S ไม่พบ MRSA) |
| Aztreonam + Vancomycin (± Metronidazole) | Alternative (แพ้ Beta-lactam/Penicillin รุนแรง) | Aztreonam 2 g IV q8h + Vanco 15–20 mg/kg | IV (เพิ่ม Metronidazole 500 mg q8h หากเป็น Intra-abdomen) | แพ้ Penicillin/Cephalosporin รุนแรง (Anaphylaxis/SJS) — Aztreonam คลุม Gram-negative/*Pseudomonas* โดยไม่แพ้ข้ามกลุ่ม (ยกเว้นแพ้ Ceftazidime; ปรับเมื่อ CrCl < 30) |
| Ciprofloxacin (หรือ Levofloxacin) + Vancomycin | Alternative (แพ้ Beta-lactam และไม่มี Aztreonam) | Cipro 400 mg IV q8–12h (หรือ Levo 750 mg OD) | IV (± Metronidazole หาก Intra-abdomen) | แพ้ Beta-lactam รุนแรงใน รพ.ที่ไม่มี Aztreonam (ระวังอัตราเชื้อดื้อ FQ สูงในไทย พิจารณาเสริม Amikacin 1 dose หากช็อกรุนแรง) |

#### Vasopressors & Corticosteroids (SSC 2026; 1 แถว = 1 รายการ)
| รายการ | Line of Therapy | ขนาดยา / เป้าหมาย | ข้อควรระวัง | เหมาะกับผู้ป่วยกลุ่มไหน (Patient-Specific Selection) |
|---|---|---|---|---|
| Norepinephrine | 1st-Line (Vasopressor) | 0.05–0.5+ mcg/kg/min IV *(4 mg in D5W 100 mL = 40 mcg/mL)* | Target **MAP ≥ 65 mmHg** (ให้ทาง Peripheral IV ชั่วคราวได้) | Septic shock ทุกราย (**อายุ ≥ 65 ปี พิจารณาเป้า MAP 60–65 mmHg** — SSC 2026) |
| Vasopressin | 2nd-Line (Vasopressor) | 0.03 units/min fixed dose | ไม่เพิ่มขนาดเกิน 0.03–0.04 U/min (เสี่ยง ischemia) | เมื่อ Norepinephrine ≥ **0.25–0.5 mcg/kg/min** แล้วยังไม่ได้เป้า MAP |
| Hydrocortisone | Adjunctive (Refractory Shock) | 200 mg/day IV (50 mg IV q6h หรือ drip) | ระวัง Hyperglycemia / Hypernatremia | Septic shock ที่ต้องใช้ Norepinephrine **≥ 0.25 mcg/kg/min นาน ≥ 4 ชม.** |

### 3. Non-Pharmacologic & Procedures
- **Urgent Source Control (ภายใน 6–12 ชม.)**: ประสานใส่ **Ureteric stent / PCN** (Obstructive pyelonephritis), **ERCP / PTBD** (Ascending cholangitis), **Surgical debridement / drainage** (Necrotizing fasciitis / Abscess) หรือถอดสาย Central line / Foley เดิมที่ติดเชื้อ
- **Active De-resuscitation (Recovery Phase — SSC 2026)**: หยุดสารน้ำส่วนเกินและขับปัสสาวะหรือ UF (Furosemide หรือ RRT) เมื่อพ้นระยะช็อกและ Hemodynamic คงที่แล้ว

### 4. Supportive Care
- **Balanced Crystalloid (LRS / Acetar)**: 30 mL/kg ใน 3 ชม. แรกสำหรับ Hypoperfusion/Lactate ≥ 4 (ลด Hyperchloremic acidosis ได้ดีกว่า NSS; ระวัง overload ใน HFrEF/ESRD)
- **Glycemic Control (Insulin)**: เริ่มเมื่อ Blood glucose **≥ 180 mg/dL** (เป้า 144–180 mg/dL) พร้อมเฝ้าระวัง Hypoglycemia (< 70 mg/dL)
- **Post-Sepsis Rehabilitation**: ประเมินภาวะอ่อนแรง ซึมเศร้า และ Cognitive decline ก่อนจำหน่าย

### 5. Monitoring & Lab Follow-up
- **Serial Lactate & Bedside Perfusion**: เจาะ Lactate ซ้ำทุก **2–4 ชม.** หากค่าแรก > 2.0 mmol/L และติดตาม **Capillary Refill Time (CRT ≤ 3 วินาที)**
- **Dynamic Fluid Responsiveness**: ประเมิน Passive Leg Raise หรือ IVC/Lung US ก่อนให้ Fluid bolus เพิ่มทุกครั้ง
- **Daily Antibiotic Time-Out**: ทบทวนผลเพาะเชื้อทุกวันเพื่อ **De-escalate** ยาให้แคบลง (หยุด Vancomycin ใน 48 ชม. หากไม่มี MRSA; ใช้ Procalcitonin ร่วมประเมินหยุดยาใน 5–7 วันหาก Source control ดี) และปรับ Maintenance dose หลัง 24 ชม. แรกตาม CrCl

## Red Flags & Immediate Stabilization

- **Hour-1 Bundle (เริ่มทันทีที่สงสัย Sepsis / Septic Shock)**:
  1. เจาะ **Serum Lactate** ทันที (และเจาะซ้ำใน 2–4 ชม. หากค่าแรก > 2 mmol/L)
  2. เจาะ **Hemoculture อย่างน้อย 2 sets** ก่อนให้ยาปฏิชีวนะ *(โดยไม่ทำให้การให้ยาล่าช้าเกิน 45 นาที)*
  3. ให้ **Broad-spectrum IV Antibiotics**:
     - **Septic Shock หรือ Definite/Probable Sepsis**: ให้ภายใน **≤ 1 ชั่วโมง**
     - **Possible Sepsis (ไม่มี Shock)**: ประเมินหาสาเหตุอย่างรวดเร็วและให้ภายใน **≤ 3 ชั่วโมง**
  4. **Fluid Resuscitation**: ให้ **Balanced Crystalloid** (เช่น Acetar / Lactated Ringer's / Plasma-Lyte) ในผู้ป่วยที่มี hypoperfusion หรือ hypotension (แนวทางตั้งต้น **30 mL/kg** ใน 3 ชม. แรก พร้อมประเมิน dynamic fluid responsiveness เป็นระยะ — ระวัง overload ใน HF/ESRD)
  5. **Early Vasopressor (Norepinephrine)**: หาก MAP < 65 mmHg ระหว่างหรือหลังให้สารน้ำ ให้เริ่ม **Norepinephrine** ทันที (สามารถให้ทาง Peripheral IV เส้นใหญ่ชั่วคราวก่อนได้ โดยไม่ต้องรอเปิด Central Line)

## Disposition & Follow-up

- **ICU / Intermediate Ward**: ผู้ป่วย Septic shock ทุกราย, ผู้ที่ต้องใช้ Vasopressor, มี Respiratory failure หรือ Lactate ไม่ลดลง
- **Daily Reassessment (Antibiotic Time-Out)**: ทบทวนผลเพาะเชื้อทุกวันเพื่อ **De-escalate** ยาให้แคบลง และใช้ Procalcitonin ร่วมกับอาการทางคลินิกช่วยตัดสินใจหยุดยา (ทั่วไป 5–7 วันหาก Source control ดี)
- **Post-Sepsis Care (SSC 2026)**: ก่อนจำหน่ายควรประเมินภาวะ Post-Sepsis Syndrome (อ่อนแรง ซึมเศร้า cognitive decline) และวางแผนกายภาพบำบัดหรือนัดติดตาม

## What's New & Changelog

- **Surviving Sepsis Campaign (SSC) 2026 Updates**:
  - รวม 129 statements (มี 46 statements ใหม่ที่เพิ่มเติมจากฉบับ 2021)
  - **Personalized MAP Target**: ผู้ป่วย Septic shock อายุ **≥ 65 ปี** แนะนำตั้งเป้า MAP เริ่มต้นที่ **60–65 mmHg** (conditional recommendation) แทนการดันความดันสูงเกินจำเป็น
  - **Active Fluid Removal (De-resuscitation)**: เพิ่มคำแนะนำอย่างเป็นทางการเรื่องการระบายน้ำส่วนเกินหลังพ้นระยะกู้ชีพ
  - **Prolonged Beta-Lactam Infusions**: สนับสนุนให้หยดยา Beta-lactam แบบ prolonged/continuous infusion หลัง loading dose แรก
  - **Post-Discharge Rehabilitation**: เน้นการฟื้นฟูร่างกาย สติปัญญา และจิตใจหลังรอดชีวิตจาก Sepsis

## Thai CPG & Local Context

- **Tropical Sepsis Mimics**: ในไทยผู้ป่วยไข้สูงร่วมกับช็อก อาจเป็น **Severe Dengue (DSS)**, **Leptospirosis**, **Scrub Typhus**, **Melioidosis** หรือ **Severe Malaria** ควรซักประวัติอาชีพ พื้นที่อาศัย แผลถลอก eschar และส่ง CBC/Dengue NS1/Rapid test ตามบริบท
- **Peripheral Norepinephrine Safety**: ใน ER หรือ รพช. ที่ยังเปิด Central line ไม่ทัน สามารถให้ Norepinephrine ผ่าน Peripheral IV ขนาด ≥ 18–20G บริเวณ proximal arm ได้ชั่วคราว โดยตรวจตำแหน่งฉีดทุก 1 ชม. เพื่อเฝ้าระวัง extravasation ดีกว่าปล่อยให้ผู้ป่วยช็อกรอเปิดสาย

## Clinical Pearls & Pitfalls

- **Pearl**: การประเมิน **Capillary Refill Time (CRT ≤ 3 วินาที)** ควบคู่กับ Lactate ในการติดตาม tissue perfusion ข้างเตียง (ANDROMEDA-SHOCK) ทำได้ง่ายและรวดเร็วในทุกโรงพยาบาล
- **Pitfall 1**: การโหลด NSS 30 mL/kg ซ้ำๆ จนผู้ป่วยน้ำท่วมปอด (โดยเฉพาะในผู้ป่วย ESRD/HFrEF) ควรประเมิน fluid responsiveness (เช่น Passive Leg Raise, IVC/lung US) ก่อนให้ bolus เพิ่มทุกครั้ง
- **Pitfall 2**: การลดขนาดยาปฏิชีวนะใน **24 ชั่วโมงแรก** เพียงเพราะ Cr สูงจาก AKI ในช่วง 24–48 ชม. แรกควรให้ **Full loading dose** เพื่อให้ได้ระดับยาฆ่าเชื้อเร็วที่สุด แล้วจึงปรับ maintenance dose ตามค่าไต
