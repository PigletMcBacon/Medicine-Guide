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
lastReviewed: "2026-12-08"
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

## Red Flags & Immediate Stabilization

- **Hour-1 Bundle (เริ่มทันทีที่สงสัย Sepsis / Septic Shock)**:
  1. เจาะ **Serum Lactate** ทันที (และเจาะซ้ำใน 2–4 ชม. หากค่าแรก > 2 mmol/L)
  2. เจาะ **Hemoculture อย่างน้อย 2 sets** ก่อนให้ยาปฏิชีวนะ *(ต้องไม่ทำให้การให้ยาล่าช้าเกิน 45 นาที!)*
  3. ให้ **Broad-spectrum IV Antibiotics**:
     - **Septic Shock หรือ Definite/Probable Sepsis**: ให้ภายใน **≤ 1 ชั่วโมง**
     - **Possible Sepsis (ไม่มี Shock)**: ประเมินหาสาเหตุอย่างรวดเร็วและให้ภายใน **≤ 3 ชั่วโมง**
  4. **Fluid Resuscitation**: ให้ **Balanced Crystalloid** (เช่น Acetar / Lactated Ringer's / Plasma-Lyte) ในผู้ป่วยที่มี hypoperfusion หรือ hypotension (แนวทางตั้งต้น **30 mL/kg** ใน 3 ชม. แรก พร้อมประเมิน dynamic fluid responsiveness เป็นระยะ — ระวัง overload ใน HF/ESRD!)
  5. **Early Vasopressor (Norepinephrine)**: หาก MAP < 65 mmHg ระหว่างหรือหลังให้สารน้ำ ให้เริ่ม **Norepinephrine** ทันที (สามารถให้ทาง **Peripheral IV เส้นใหญ่** ชั่วคราวก่อนได้ ไม่ต้องรอเปิด Central Line!)

## Diagnostic Criteria & Differential Diagnosis

### Sepsis-3 Definitions (ยังคงใช้เป็นมาตรฐาน)
- **Sepsis**: ภาวะติดเชื้อร่วมกับ Life-threatening organ dysfunction วัดจาก **SOFA score เพิ่มขึ้น ≥ 2 คะแนน**
- **Septic Shock**: Sepsis ที่ต้องใช้ **Vasopressor เพื่อคง MAP ≥ 65 mmHg** ร่วมกับ **Serum Lactate > 2 mmol/L** แม้ให้สารน้ำเพียงพอแล้ว
- **Screening**: ใช้ NEWS2 / SIRS / MEWS ร่วมกับ Clinical judgement *(ไม่แนะนำใช้ qSOFA เพียงอย่างเดียวเป็น screening tool เพราะ sensitivity ต่ำ)*

### Source Control Check (ห้ามลืม!)
| แหล่งติดเชื้อที่ต้องทำ Source Control เร่งด่วน | หัตถการที่ต้องประสาน |
|---|---|
| Obstructive pyelonephritis / Infected stone | Urgent Ureteric stent / PCN (ปรึกษา Uro) |
| Ascending cholangitis | Urgent ERCP / PTBD (ปรึกษา GI/Surg) |
| Necrotizing fasciitis / Intra-abdominal abscess | Emergent surgical debridement / drainage |
| Catheter-related bloodstream infection (CRBSI) | ถอดสาย Central line / Foley เดิมที่ติดเชื้อ |

## Lab & Imaging Workup

- [ ] **Serum Lactate (Venous หรือ Arterial)** — ประเมิน tissue hypoperfusion และติดตาม lactate clearance ทุก 2–4 ชม.
- [ ] **Hemoculture 2 Sets (Aerobic + Anaerobic จาก 2 ตำแหน่ง)** — เจาะก่อนให้ยาปฏิชีวนะเสมอ (ถ้ามี Central line เจาะคู่กับ peripheral)
- [ ] **Site-Specific Cultures** — Urine C/S, Sputum C/S, Wound/Pus C/S ตามแหล่งที่สงสัย
- [ ] **CBC + Platelet** — ตรวจหา Leukocytosis/Leukopenia และ Thrombocytopenia (ส่วนหนึ่งของ SOFA)
- [ ] **BUN / Cr / Electrolytes + LFT (Total Bilirubin)** — คำนวณ SOFA score และปรับขนาดยาปฏิชีวนะ
- [ ] **Coagulogram (PT/INR, aPTT, D-dimer/Fibrinogen หากสงสัย DIC)** — ประเมิน sepsis-induced coagulopathy
- [ ] **ABG / VBG** — ประเมิน PaO₂/FiO₂ ratio และภาวะ Metabolic acidosis
- [ ] **Imaging หาแหล่งติดเชื้อ** — CXR, Bedside US abdomen/KUB หรือ CT ตามอาการนำ

## Treatment & Practical Order Set

### 1. Empirical Broad-Spectrum Antibiotics (เน้น Prolonged Infusion — SSC 2026)
> **SSC 2026 Highlight**: หลังให้ Loading dose แรกแบบ bolus แล้ว แนะนำให้ยา Beta-lactam แบบ **Prolonged Infusion** (หยดนาน 3–4 ชม. หรือ continuous) เพื่อเพิ่มโอกาสบรรลุเป้าหมาย PK/PD และลดอัตราตาย!

| สถานการณ์ทางคลินิก | สูตร Empirical IV Antibiotic (Adult) | หมายเหตุบริบท รพ.ไทย |
|---|---|---|
| **Community-acquired (No MDR risk)** | **Ceftriaxone 2 g IV OD** *(เพิ่ม Metronidazole 500 mg q8h หากเป็น Intra-abdominal)* | หากสงสัย **Melioidosis** (DM/CKD/อีสาน/มีฝีในอวัยวะ) → ใช้ **Ceftazidime 2 g q8h** หรือ **Meropenem 1 g q8h** |
| **Hospital-acquired / Septic Shock / MDR risk** | **Piperacillin-Tazobactam 4.5 g IV q6h** หรือ **Cefepime 2 g IV q8h** หรือ **Meropenem 1 g IV q8h** | Loading dose แรกหยด 30 นาที จากนั้นหยดแบบ **extended infusion 3 ชม.** (ปรับขนาดตาม CrCl หลัง 24 ชม. แรก) |
| **MRSA Risk** (มีสายสวน, ฝี, เคยติด MRSA, ช็อกรุนแรง) | เพิ่ม **Vancomycin 25–30 mg/kg IV loading** → 15–20 mg/kg q8–12h (ติดตาม trough/AUC) | หยุด Vancomycin ใน 48 ชม. หากผลเพาะเชื้อไม่พบ MRSA |

### 2. Hemodynamic Support & Adjunctive Therapy
| รายการ | ขนาดยา / เป้าหมาย | ข้อควรระวัง |
|---|---|---|
| **1st-line Vasopressor: Norepinephrine** | 0.05–0.5+ mcg/kg/min IV titrate *(สูตรไทย: 4 mg in D5W 100 mL = 40 mcg/mL)* | **Target MAP ≥ 65 mmHg** *(อายุ ≥ 65 ปี พิจารณา **60–65 mmHg** เพื่อลด arrhythmia/ischemia — SSC 2026)* |
| **2nd-line Vasopressor: Vasopressin** | **0.03 units/min** fixed dose | เริ่มเมื่อ Norepinephrine ขึ้นถึง **0.25–0.5 mcg/kg/min** แล้วยังไม่ได้เป้า MAP |
| **Refractory Shock Steroid** | **Hydrocortisone 200 mg/day IV** (50 mg IV q6h หรือ continuous infusion) | เริ่มเมื่อต้องการ Norepinephrine ≥ 0.25 mcg/kg/min นาน ≥ 4 ชม. |
| **Active De-resuscitation (SSC 2026)** | หยุดสารน้ำส่วนเกิน + พิจารณา Diuretic (Furosemide) หรือ Ultrafiltration | ทำเมื่อพ้นระยะช็อกและ hemodynamic คงที่แล้ว เพื่อลด fluid overload และเวลาใส่เครื่องช่วยหายใจ |
| **Glycemic Control** | เริ่ม Insulin เมื่อ Blood glucose **≥ 180 mg/dL** (Target 144–180 mg/dL) | ระวัง Hypoglycemia (< 70 mg/dL) |

## Disposition & Follow-up

- **ICU / Intermediate Ward**: ผู้ป่วย Septic shock ทุกราย, ผู้ที่ต้องใช้ Vasopressor, มี Respiratory failure หรือ Lactate ไม่ลดลง
- **Daily Reassessment (Antibiotic Time-Out)**: ทบทวนผลเพาะเชื้อทุกวันเพื่อ **De-escalate** ยาให้แคบลง และใช้ Procalcitonin ร่วมกับอาการช่วยตัดสินใจหยุดยา (ทั่วไป 5–7 วันหาก Source control ดี)
- **Post-Sepsis Care (SSC 2026)**: ก่อนจำหน่ายควรประเมินภาวะ Post-Sepsis Syndrome (อ่อนแรง ซึมเศร้า cognitive decline) และวางแผนกายภาพบำบัด/นัดติดตาม

## What's New & Changelog

- **Surviving Sepsis Campaign (SSC) 2026 Updates**:
  - รวม 129 statements (มี 46 statements ใหม่ที่เพิ่มเติมจากฉบับ 2021)
  - **Personalized MAP Target**: ผู้ป่วย Septic shock อายุ **≥ 65 ปี** แนะนำตั้งเป้า MAP เริ่มต้นที่ **60–65 mmHg** (conditional recommendation) แทนการดันความดันสูงเกินจำเป็น
  - **Active Fluid Removal (De-resuscitation)**: เพิ่มคำแนะนำอย่างเป็นทางการเรื่องการระบายน้ำส่วนเกินหลังพ้นระยะกู้ชีพ
  - **Prolonged Beta-Lactam Infusions**: สนับสนุนหนักแน่นยิ่งขึ้นให้หยดยา Beta-lactam แบบ prolonged/continuous infusion หลัง loading dose แรก
  - **Post-Discharge Rehabilitation**: เน้นการฟื้นฟูร่างกาย สติปัญญา และจิตใจหลังรอดชีวิตจาก Sepsis

## Thai CPG & Local Context

- **Tropical Sepsis Mimics**: ในไทยผู้ป่วยไข้สูง+ช็อก อาจเป็น **Severe Dengue (DSS)**, **Leptospirosis**, **Scrub Typhus**, **Melioidosis** หรือ **Severe Malaria** — ซักประวัติอาชีพ พื้นที่อาศัย แผลถลอก eschar และตรวจ CBC/Dengue NS1/Rapid test เสมอ
- **Peripheral Norepinephrine Safety**: ใน ER/รพช. ที่ยังเปิด Central line ไม่ทัน สามารถให้ Levophed ผ่าน Peripheral IV ขนาด ≥ 18–20G บริเวณ proximal arm ได้ชั่วคราว (เช็กตำแหน่งฉีดทุก 1 ชม. เฝ้าระวัง extravasation) ดีกว่าปล่อยให้ผู้ป่วยช็อกรอเปิดสาย

## Clinical Pearls & Pitfalls

- **Pearl**: ใช้ **Capillary Refill Time (CRT ≤ 3 วินาที)** ควบคู่กับ Lactate ในการประเมิน tissue perfusion ข้างเตียง (ANDROMEDA-SHOCK) ทำได้ฟรีและเร็วในทุก รพ.!
- **Pitfall 1**: โหลด NSS 30 mL/kg ซ้ำๆ จนผู้ป่วยน้ำท่วมปอด (โดยเฉพาะผู้ป่วย ESRD/HFrEF) — ต้องประเมิน fluid responsiveness (เช่น Passive Leg Raise, IVC/lung US) ก่อนให้ bolus เพิ่มทุกครั้ง
- **Pitfall 2**: ลดขนาดยาปฏิชีวนะใน **24 ชั่วโมงแรก** เพียงเพราะ Cr สูงจาก AKI — 24–48 ชม. แรกควรให้ **Full loading dose** เพื่อให้ได้ระดับยาฆ่าเชื้อเร็วที่สุด แล้วค่อยปรับ maintenance dose ตามค่าไต
