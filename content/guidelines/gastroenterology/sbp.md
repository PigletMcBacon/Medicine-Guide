---
id: sbp
slug: sbp
title: "Spontaneous Bacterial Peritonitis (SBP)"
titleTh: "ภาวะเยื่อบุช่องท้องอักเสบติดเชื้อเองในผู้ป่วยตับแข็ง"
specialty: gastroenterology
aliases: ["SBP", "Ascites Infection", "Paracentesis", "ท้องมานติดเชื้อ", "ตับแข็งติดเชื้อในท้อง"]
setting: ["ER", "IPD", "ICU"]
urgency: emergency
guidelineOrg: "AASLD & EASL"
guidelineYear: 2024
thaiCpg: "THASL (Thai Association for the Study of the Liver) Ascites & SBP CPG"
thaiCpgYear: 2022
lastReviewed: "2026-12-13"
nextReviewDue: "2027-12-08"
status: current
calculators: ["child-pugh", "crcl"]
drugs: ["Cefotaxime", "Ceftriaxone", "Meropenem", "Piperacillin-Tazobactam", "20% Human Albumin", "Norfloxacin", "Ciprofloxacin"]
labs: ["Diagnostic Paracentesis (PMN ≥250, Culture in Blood Culture Bottle, SAAG)", "Hemoculture 2 sets", "BUN/Cr + Electrolytes", "LFT / Albumin / INR", "CBC"]
symptoms: ["ascites", "abdominal pain", "fever", "worsening encephalopathy", "new AKI", "ท้องโตท้องมาน", "ปวดท้องมีไข้", "ตับแข็งซึมลง"]
summary: "กฎเหล็ก: ผู้ป่วยตับแข็งที่มีท้องมานและ Admit รพ.ต้องเจาะ Paracentesis ทุกราย! เกณฑ์ PMN ≥250 → ให้ Cefotaxime/Ceftriaxone (หรือ Meropenem ใน Nosocomial) + IV Albumin Day 1 & Day 3 และ Secondary Prophylaxis ตลอดชีวิต"
sources:
  - id: aasld-sbp
    label: "AASLD Ascites & SBP"
    org: "AASLD"
    year: 2021
    title: "AASLD Practice Guidance: Diagnosis, Evaluation, and Management of Ascites, SBP, and HRS"
    url: "https://pubmed.ncbi.nlm.nih.gov/33942342/"
    region: international
  - id: easl-cirrhosis
    label: "EASL Decompensated Cirrhosis"
    org: "EASL"
    year: 2018
    title: "EASL Clinical Practice Guidelines for the Management of Patients with Decompensated Cirrhosis"
    url: "https://pubmed.ncbi.nlm.nih.gov/29653741/"
    region: international
changelog:
  - year: 2024
    summary: "ย้ำไม่ต้องให้ FFP/Platelet ก่อนเจาะ Paracentesis แม้ INR สูง, ฉีดน้ำช่องท้อง 10 mL ลงขวด Hemoculture ข้างเตียงทันที และเลือก Meropenem ใน Nosocomial SBP ที่ความชุก ESBL สูงในไทย"
references: []
---

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **แนวทางวินิจฉัย**: เจาะ **Diagnostic Paracentesis ภายใน ≤ 12 ชม.** ในผู้ป่วยตับแข็งมีท้องมานที่ Admit ทุกราย ส่ง Cell count/Diff, Albumin/Protein และฉีดน้ำท้อง **10 mL ลงขวด Hemoculture ข้างเตียง**
- **ค่า Cutoff สำคัญ**: **Ascitic PMN ≥ 250 cells/µL** (แม้เพาะเชื้อลบ = CNNA ก็รักษาครบคอร์ส); Traumatic tap: `Corrected PMN = PMN - (RBC / 250)`; **SAAG ≥ 1.1 g/dL**; แยก **Secondary Peritonitis** (Runyon's ≥ 2/3: Glucose < 50, Protein > 1, LDH > serum ULN)

### เกณฑ์วินิจฉัย SBP และแยก Secondary Bacterial Peritonitis (AASLD / EASL Formal Cutoffs)
| เกณฑ์การวินิจฉัย | ตัวเลข Cutoff จำเพาะ | การแปลผลและการดำเนินการ |
|---|---|---|
| **Definitive SBP / CNNA** | **Ascitic Fluid PMN ≥ 250 cells/µL** | เริ่ม IV Antibiotics ทันที (แม้ผลเพาะเชื้อเป็นลบ = Culture-Negative Neutrocytic Ascites ก็ต้องรักษาครบคอร์ส) |
| **Traumatic Tap Correction** | **`Corrected PMN = PMN - (RBC / 250)`** | ใช้เมื่อเจาะปนเลือด (หัก PMN ออก 1 cell ต่อทุก 250 RBC) |
| **SAAG (Serum-Ascites Albumin Gradient)** | **`SAAG ≥ 1.1 g/dL`** (`Serum Albumin - Ascitic Albumin`) | ยืนยัน **Portal Hypertension** (ตับแข็ง / หัวใจล้มเหลว) |
| **Secondary Peritonitis (Runyon's ≥ 2/3)** | `Glucose < 50 mg/dL` • `Total Protein > 1 g/dL` • `LDH > serum ULN` (หรือ Polymicrobial) | ส่ง CT Abdomen + เพิ่ม Anaerobic coverage + ปรึกษาศัลยแพทย์ |
| **48-Hour Treatment Response** | Repeat Paracentesis: **PMN ลดลง ≥ 25%** จากค่าเริ่มต้น | หากลดลง **< 25%** ให้ปรับยาให้กว้างขึ้น (ESBL/MDR) และตรวจหา Secondary peritonitis |

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **Diagnostic Paracentesis (ภายใน ≤ 12 ชม. และก่อนให้ยาปฏิชีวนะ)** — ฉีดน้ำช่องท้อง **10 mL ลงขวด Hemoculture ข้างเตียงทันที** (เพิ่มความไว > 80%) + ส่ง Cell count/Diff (`PMN ≥ 250`), Albumin, Total protein
- [ ] **Hemoculture 2 Sets (ก่อนให้ IV ATB)** — คัดกรอง Bacteremia ร่วม

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **Ascitic Fluid Glucose, LDH และ Gram Stain** — ส่งเพิ่มเติมเมื่อสงสัย Secondary Bacterial Peritonitis (Runyon's criteria ≥ 2/3)
- [ ] **Repeat Paracentesis ที่ 48 ชม.** — ทำเมื่ออาการไม่ดีขึ้น, เป็น Nosocomial SBP หรือสงสัยเชื้อดื้อยา (ตรวจดู PMN ลดลง ≥ 25%)

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **BUN / Cr + Electrolytes (Na⁺, K⁺)** — คัดกรอง HRS-AKI (`Cr > 1.0`, `BUN > 30`) ซึ่งเป็นตัวชี้วัดสำคัญในการให้ IV Albumin และหยุด NSBB ชั่วคราว
- [ ] **LFT + Serum Albumin + PT/INR + CBC** — คำนวณ SAAG (`≥ 1.1`), Child-Pugh และ MELD-Na (ดู `TBili > 4 mg/dL` สำหรับเกณฑ์ Albumin)

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **Tap First Within 12 Hours**: เจาะ **Diagnostic Paracentesis** ก่อนให้ยาปฏิชีวนะ (ไม่จำเป็นต้องให้ FFP หรือ Platelet ก่อนเจาะแม้ INR > 2.0 ยกเว้นมี DIC)
- **Immediate IV Antibiotics**: เมื่อ **PMN ≥ 250 cells/µL** เริ่ม **Cefotaxime / Ceftriaxone** (Community-acquired) หรือ **Meropenem** (Nosocomial / Septic shock / ESBL risk) ทันที
- **Rule Out Perforation**: หากเข้า **Runyon's Criteria ≥ 2/3** หรือขึ้น Polymicrobial ให้ส่ง CT Abdomen + เพิ่ม Anaerobic coverage + ปรึกษาศัลยแพทย์

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
#### ยาปฏิชีวนะและ Secondary Prophylaxis สำหรับ SBP (Adult — 1 แถว = 1 ยา)
| ยา (Drug) | Line of Therapy | ขนาดยา (Dose) | วิธีให้ / ระยะเวลา | เหมาะกับผู้ป่วยกลุ่มไหน (Patient-Specific Selection) |
|---|---|---|---|---|
| Cefotaxime | 1st-Line (Community-Acquired) | 2 g | IV q8h × 5 วัน | Community-acquired SBP ที่ไม่มีเสี่ยง ESBL (ปรับขนาดเมื่อ CrCl < 20) |
| Ceftriaxone | 1st-Line (Community-Acquired) | 2 g | IV OD × 5 วัน | Community-acquired SBP (ไม่ต้องปรับใน CKD — หลีกเลี่ยงใน Nosocomial/ESBL risk) |
| Meropenem | 1st-Line (Nosocomial / Severe / ESBL) | 1 g | IV q8h × 5–7 วัน | **Nosocomial SBP (Admit > 48–72 ชม.), Septic shock, ได้ Beta-lactam ใน 90 วัน หรือเสี่ยง ESBL สูงในไทย** (ปรับตาม CrCl) |
| Piperacillin-Tazobactam | 2nd-Line (Nosocomial — Low ESBL) | 4.5 g | IV q6h × 5–7 วัน | Nosocomial SBP ในพื้นที่ที่ความชุก ESBL ต่ำ (ปรับขนาดตาม CrCl) |
| Levofloxacin หรือ Ciprofloxacin (IV) | Alternative (แพ้ Beta-lactam รุนแรง) | Levo 750 mg IV OD หรือ Cipro 400 mg IV q12h | IV × 5–7 วัน (ปรับตาม CrCl) | แพ้ Penicillin/Cephalosporin รุนแรง ที่ **ไม่ได้กิน FQ prophylaxis มาก่อน** และไม่มีช็อก (ระวังเชื้อดื้อ FQ ในไทย — เจาะซ้ำที่ 48 ชม.) |
| Aztreonam + Vancomycin | Alternative (แพ้ Beta-lactam + เสี่ยงดื้อ FQ/ช็อก) | Aztreonam 2 g q8h + Vanco 15–20 mg/kg | IV × 5–7 วัน (ปรับตาม CrCl) | แพ้ Penicillin/Cephalosporin รุนแรงที่เคยได้ FQ prophylaxis หรือมีอาการรุนแรง (Vancomycin คลุม Gram-positive ที่ Aztreonam ไม่คลุม) |
| Norfloxacin / Ciprofloxacin (Secondary Prophylaxis) | 1st-Line (Lifelong Prevention) | Norfloxacin 400 mg OD หรือ Cipro 500 mg OD | PO OD **ตลอดชีวิต**หลังหาย SBP | ผู้ป่วยตับแข็งที่เคยเป็น SBP ทุกราย (ทางเลือกหากแพ้/ทน FQ ไม่ได้: **TMP-SMX 1 DS PO OD**) |

### 3. Non-Pharmacologic & Procedures
- **Bedside Culture Inoculation**: ฉีดน้ำท้อง **10 mL ลงขวด Hemoculture ข้างเตียงทันที** เพื่อเพิ่มความไว > 80%
- **Large Volume Paracentesis (LVP > 5 ลิตร)**: ให้ **IV Albumin 6–8 g ต่อน้ำที่เจาะออกทุกลิตร** เพื่อป้องกัน Post-paracentesis circulatory dysfunction
- **Hold NSBB & Diuretics ชั่วคราว**: หยุด Non-selective Beta-blocker และ Diuretics หาก SBP < 90, MAP < 65, Na⁺ < 130 หรือเกิด AKI

### 4. Supportive Care
#### IV Albumin Protocol เพื่อป้องกัน HRS-AKI (1 แถว = 1 โดส)
| ยา (Drug) | Line of Therapy | ขนาดยา (Dose) | วิธีให้ / ระยะเวลา | เหมาะกับผู้ป่วยกลุ่มไหน (Patient-Specific Selection) |
|---|---|---|---|---|
| 20% Human Albumin (Day 1) | 1st-Line (HRS Prevention) | 1.5 g/kg (max 100 g) | IV ภายใน 6 ชม. แรก *(20% Alb 50 mL = 10 g)* | SBP ทุกราย โดยเฉพาะ **Cr > 1.0, BUN > 30 หรือ Total Bilirubin > 4 mg/dL** (ช่วยลด HRS และอัตราตายชัดเจน) |
| 20% Human Albumin (Day 3) | 1st-Line (HRS Prevention) | 1.0 g/kg | IV ในวันที่ 3 | ให้ครบคู่กับ Day 1 ตามโปรโตคอล (เฝ้าระวัง Fluid overload ใน HF) |

- **Secondary Prophylaxis**: จ่าย **Norfloxacin 400 mg OD** หรือ **Ciprofloxacin 500 mg OD** (**TMP-SMX 1 DS OD** หากแพ้/ทน FQ ไม่ได้) ต่อเนื่องตลอดชีวิตหลังหาย SBP

### 5. Monitoring & Lab Follow-up
- **Repeat Paracentesis ที่ 48 ชม.**: ทำเมื่ออาการไม่ดีขึ้น, เป็น Nosocomial SBP หรือสงสัยเชื้อดื้อยา — **PMN ต้องลดลง ≥ 25%** จากค่าเริ่มต้น (หากลด < 25% ให้ขยายยาคลุม ESBL/MDR และตรวจหา Secondary peritonitis)
- **Renal & Electrolyte Watch**: ติดตาม BUN/Cr, Na⁺, K⁺ ทุกวันเพื่อตรวจจับ HRS-AKI
- **Liver Transplant Evaluation**: ประสานส่งต่อประเมินปลูกถ่ายตับในผู้ป่วยที่เคยเกิด SBP ทุกราย

## Red Flags & Immediate Stabilization

- **หลักปฏิบัติสำคัญ ("Tap Every Admitted Cirrhotic with Ascites")**: เจาะ **Diagnostic Paracentesis ภายใน ≤ 12 ชม.** ในผู้ป่วยตับแข็งที่มีท้องมานและ Admit ทุกราย (กว่า 30% ไม่มีไข้และไม่ปวดท้อง)
- **ไม่ต้องให้ FFP หรือ Platelet ก่อนเจาะ Paracentesis**: ความเสี่ยงเลือดออก < 0.1% แม้ INR > 2.0 (ยกเว้นมี DIC ชัดเจน)
- **แยก Secondary Bacterial Peritonitis (ลำไส้ทะลุ — ต้องผ่าตัด)**: สงสัยเมื่อ Ascitic fluid เข้า **Runyon's Criteria ≥ 2 ข้อ**: `Glucose < 50 mg/dL`, `Total protein > 1 g/dL`, `LDH > serum ULN` หรือเพาะเชื้อขึ้นหลายตัว (Polymicrobial) ให้ส่ง CT Abdomen และปรึกษาศัลยแพทย์ทันที

## Disposition & Follow-up

- **ICU**: SBP with Septic shock หรือ HRS-AKI รุนแรง
- **Transplant Referral**: ผู้ป่วยที่เคยเกิด SBP ทุกรายควรได้รับการประเมินส่งต่อ Liver Transplant Clinic

## Clinical Pearls & Pitfalls

- **Pearl**: ใน Large Volume Paracentesis (**LVP > 5 ลิตร**) ควรให้ **IV Albumin 6–8 g ต่อน้ำที่เจาะออกทุกลิตร** เพื่อป้องกัน Post-paracentesis circulatory dysfunction
- **Pitfall**: การรีบสั่ง Ceftriaxone ให้ผู้ป่วยตับแข็งมีไข้ก่อนเจาะ Paracentesis อาจทำให้ผลเพาะเชื้อไม่ขึ้นและพลาดเชื้อดื้อยา ESBL
