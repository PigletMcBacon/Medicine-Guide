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
lastReviewed: "2026-12-08"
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

## Red Flags & Immediate Stabilization

- **กฎทอง ("Tap Every Admitted Cirrhotic with Ascites!")**: เจาะ **Diagnostic Paracentesis ภายใน ≤ 12 ชม.** ในผู้ป่วยตับแข็งที่มีท้องมานและ Admit ทุกราย (กว่า 30% ไม่มีไข้และไม่ปวดท้อง!)
- **ไม่ต้องให้ FFP หรือ Platelet ก่อนเจาะ Paracentesis!** ความเสี่ยงเลือดออก < 0.1% แม้ INR > 2.0 (ยกเว้นมี DIC ชัดเจน)
- **แยก Secondary Bacterial Peritonitis (ลำไส้ทะลุ — ต้องผ่าตัด!)**: สงสัยเมื่อ Ascitic fluid เข้า **Runyon's Criteria ≥ 2 ข้อ**: `Glucose < 50 mg/dL`, `Total protein > 1 g/dL`, `LDH > serum ULN` หรือเพาะเชื้อขึ้นหลายตัว (Polymicrobial) → ส่ง CT Abdomen + ปรึกษาศัลยแพทย์ทันที!

## Diagnostic Criteria & Differential Diagnosis

### เกณฑ์วินิจฉัย SBP
- **Ascitic Fluid PMN ≥ 250 cells/µL** (แม้ผลเพาะเชื้อเป็นลบ = Culture-Negative Neutrocytic Ascites ก็ต้องรักษาเหมือน SBP ทันที!)
- **Traumatic Tap Correction**: หากเจาะปนเลือด (RBC สูง) ให้หัก PMN ออก **1 cell ต่อทุก 250 RBC** (`Corrected PMN = PMN - RBC/250`)
- **SAAG ≥ 1.1 g/dL**: ยืนยัน Portal Hypertension (ตับแข็ง/หัวใจล้มเหลว)

## Lab & Imaging Workup

- [ ] **Diagnostic Paracentesis (ก่อนให้ยาปฏิชีวนะ!)** — ฉีดน้ำช่องท้อง 10 mL ลงขวด **Hemoculture** ข้างเตียงทันทีเพื่อเพิ่มความไว > 80% + ส่ง Cell count/Diff, Albumin, Total protein (และ Glucose/LDH หากสงสัย Secondary)
- [ ] **Hemoculture 2 Sets** — ส่งคู่กันเพื่อจับ Bacteremia ร่วม
- [ ] **BUN / Cr + Electrolytes (Na⁺, K⁺)** — คัดกรอง Hepatorenal Syndrome (HRS-AKI) ซึ่งเป็นตัวชี้วัดสำคัญในการให้ IV Albumin
- [ ] **LFT + Serum Albumin + PT/INR + CBC** — คำนวณ Child-Pugh และ MELD-Na

## Treatment & Practical Order Set

### ยาปฏิชีวนะและ IV Albumin สำหรับ SBP (Adult — 1 แถว = 1 ยา)
| ยา (Drug) | ขนาดยา (Dose) | วิธีให้ / ระยะเวลา | ข้อบ่งชี้ / หมายเหตุ |
|---|---|---|---|
| Cefotaxime | 2 g | IV q8h × 5 วัน | First-line สำหรับ Community-acquired SBP |
| Ceftriaxone | 2 g | IV OD × 5 วัน | First-line ทางเลือกที่สะดวกใน Community-acquired SBP |
| Meropenem | 1 g | IV q8h × 5–7 วัน | First-line ใน Nosocomial SBP, Septic shock หรือเสี่ยง ESBL สูง |
| Piperacillin-Tazobactam | 4.5 g | IV q6h × 5–7 วัน | ทางเลือกใน Nosocomial SBP (ปรับขนาดตาม CrCl) |
| 20% Human Albumin (Day 1) | 1.5 g/kg (max 100 g) | IV ภายใน 6 ชม. แรก | ป้องกัน HRS และลดอัตราตาย (ชัดสุดเมื่อ Cr >1, BUN >30 หรือ Bili >4) |
| 20% Human Albumin (Day 3) | 1.0 g/kg | IV ในวันที่ 3 | ให้ครบตามโปรโตคอล (20% Albumin 50 mL = โปรตีน 10 g) |

### การติดตามและการป้องกันการกลับเป็นซ้ำ (Secondary Prophylaxis)
- **Repeat Paracentesis ที่ 48 ชม.**: ทำเมื่ออาการไม่ดีขึ้นหรือเป็น Nosocomial SBP (หาก PMN ลดลง < 25% → เปลี่ยนยาให้กว้างขึ้นและหา Secondary peritonitis)
- **หยุด Non-selective Beta-blocker ชั่วคราว** หาก SBP < 90, MAP < 65, Na⁺ < 130 หรือเกิด AKI
- **Secondary Prophylaxis (ตลอดชีวิตหลังหาย SBP!)**: **Norfloxacin 400 mg PO OD** หรือ **Ciprofloxacin 500 mg PO OD** หรือ **TMP-SMX 1 DS OD**

## Disposition & Follow-up

- **ICU**: SBP with Septic shock หรือ HRS-AKI รุนแรง
- **Transplant Referral**: ผู้ป่วยที่เคยเกิด SBP ทุกรายควรได้รับการประเมินส่งต่อ Liver Transplant Clinic

## Clinical Pearls & Pitfalls

- **Pearl**: ใน Large Volume Paracentesis (**LVP > 5 ลิตร**) ให้ **IV Albumin 6–8 g ต่อน้ำที่เจาะออกทุกลิตร** เพื่อป้องกัน Post-paracentesis circulatory dysfunction
- **Pitfall**: รีบสั่ง Ceftriaxone ให้ผู้ป่วยตับแข็งมีไข้ก่อนเจาะ Paracentesis → ทำให้ผลเพาะเชื้อไม่ขึ้นและพลาดเชื้อดื้อยา ESBL
