---
id: cap
slug: cap
title: "Community-Acquired Pneumonia (CAP)"
titleTh: "โรคปอดอักเสบชุมชน"
specialty: pulmonology
aliases: ["CAP", "Pneumonia", "ปอดอักเสบ", "ปอดบวม", "ติดเชื้อทางเดินหายใจส่วนล่าง"]
setting: ["ER", "IPD", "ICU", "OPD"]
urgency: urgent
guidelineOrg: "ATS / IDSA"
guidelineYear: 2025
thaiCpg: "Thoracic Society of Thailand CAP CPG"
thaiCpgYear: 2022
lastReviewed: "2026-12-08"
nextReviewDue: "2027-12-08"
status: current
calculators: ["curb65", "crcl"]
drugs: ["Amoxicillin", "Amoxicillin-Clavulanate", "Azithromycin", "Doxycycline", "Ceftriaxone", "Levofloxacin", "Piperacillin-Tazobactam", "Meropenem", "Ceftazidime", "Hydrocortisone"]
labs: ["CXR", "Lung Ultrasound", "CBC", "BUN/Cr", "Electrolytes", "Sputum Gram stain & C/S", "Hemoculture", "Influenza/COVID-19 Swab"]
symptoms: ["cough", "fever", "dyspnea", "ไอมีเสมหะ", "ไข้", "หอบเหนื่อย", "เจ็บหน้าอกเวลาหายใจ"]
summary: "แนวทางประเมินความรุนแรงด้วย CURB-65 / ATS Severe CAP, เลือกยาปฏิชีวนะตามกลุ่มเสี่ยง (รวม Melioidosis ในไทย), ระยะเวลาสั้น <5 วัน และการใช้ Steroid ตาม 2025 ATS Update"
changelog:
  - year: 2025
    summary: "ATS 2025 CAP Update รองรับ Lung Ultrasound โดยผู้มีประสบการณ์, แนะนำระยะยาปฏิชีวนะสั้นลง (<5 วัน ขั้นต่ำ 3 วัน) ใน Nonsevere CAP ที่อาการคงที่, พิจารณา Corticosteroids ใน Severe CAP เท่านั้น และไม่ให้ยาปฏิชีวนะในผู้ป่วยนอกแข็งแรงที่ตรวจพบเชื้อไวรัสชัด"
references:
  - title: "Diagnosis and Management of Community-Acquired Pneumonia: An Official ATS Clinical Practice Guideline Update"
    org: "ATS"
    year: 2025
    url: "https://www.atsjournals.org/"
  - title: "Diagnosis and Treatment of Adults with Community-acquired Pneumonia (ATS/IDSA)"
    org: "ATS/IDSA"
    year: 2019
    url: "https://www.idsociety.org/"
---

## Red Flags & Immediate Stabilization

- **Hypoxemia / Respiratory Failure**: SpO₂ < 92% (หรือ < 88% ใน COPD), RR ≥ 30/min, ใช้กล้ามเนื้อช่วยหายใจ, ซึม → ให้ O₂ ทันที (Target SpO₂ 92–96% หรือ 88–92% ใน COPD), พิจารณา HFNC / Intubation หากไม่ดีขึ้น
- **Septic Shock**: SBP < 90 mmHg หรือ MAP < 65 mmHg ที่ต้องใช้ Vasopressor → จัดการตาม **Sepsis Hour-1 Bundle** และให้ยาปฏิชีวนะทางหลอดเลือดภายใน 1 ชั่วโมง
- **Severe CAP (IDSA/ATS Criteria — 1 Major หรือ ≥ 3 Minor → พิจารณา ICU)**:
  - **Major**: Septic shock ที่ต้องใช้ Vasopressor หรือ Respiratory failure ที่ต้องใช้ Mechanical ventilation
  - **Minor**: RR ≥ 30, PaO₂/FiO₂ ≤ 250, Multilobar infiltrates, Confusion, BUN ≥ 20 mg/dL, WBC < 4,000, Plt < 100,000, Temp < 36°C, Hypotension ที่ต้องให้สารน้ำกู้ชีพ

## Diagnostic Criteria & Differential Diagnosis

### เกณฑ์วินิจฉัย
- อาการติดเชื้อทางเดินหายใจส่วนล่างเฉียบพลัน (ไข้ ไอมีเสมหะ เหนื่อย เจ็บหน้าอก pleuritic) + ตรวจร่างกายพบ crackles/consolidation **ร่วมกับ** ภาพถ่ายรังสีทรวงอก (CXR) พบ **New pulmonary infiltrate** *(หรือ Lung Ultrasound พบ consolidation/dynamic air bronchogram โดยแพทย์ผู้ชำนาญ — ATS 2025)*

### Differential Diagnosis ที่ต้องคิดถึงในไทย
| ภาวะที่คล้าย CAP | จุดสังเกตแยกโรค |
|---|---|
| **Pulmonary Tuberculosis (TB)** | ไอเรื้อรัง > 2 สัปดาห์, น้ำหนักลด, ไข้ต่ำๆ ตอนบ่าย, Upper lobe cavitary/fibronodular → ส่ง **Sputum AFB / GeneXpert** เสมอหากสงสัย! |
| **Pulmonary Melioidosis (*B. pseudomallei*)** | ผู้ป่วยเบาหวาน/ไตวาย/ชาวนาภาคอีสาน ไข้สูงช็อกเร็ว มีฝีในปอด/ตับ/ม้าม → ต้องคลุมด้วย **Ceftazidime** หรือ **Meropenem** |
| **Acute Decompensated Heart Failure** | ไม่มีไข้, Orthopnea/PND, Bilateral perihilar congestion, Cardiomegaly, BNP สูง |
| **Pulmonary Embolism (PE)** | เหนื่อยเฉียบพลัน, Hypoxemia ไม่สมดุลกับ CXR ปกติ |

## Lab & Imaging Workup

- [ ] **Chest X-Ray (PA/Lateral หรือ Portable)** — ยืนยัน infiltration, ดู multilobar involvement, pleural effusion หรือ cavitation (Lung US เป็นทางเลือกได้ในมือผู้ชำนาญ)
- [ ] **Pulse Oximetry / ABG** — วัด SpO₂ ทุกราย; เจาะ ABG หาก SpO₂ < 92%, ซึม หรือเป็น COPD สงสัย hypercapnia
- [ ] **CBC, BUN/Cr, Electrolytes** — ใช้คำนวณ **CURB-65** และปรับขนาดยาปฏิชีวนะตาม CrCl
- [ ] **Hemoculture 2 Sets + Sputum Gram Stain & Culture** — ส่งในผู้ป่วย **Severe CAP**, ผู้ป่วยที่ต้องคลุม MRSA/Pseudomonas หรือกลุ่มเสี่ยง Melioidosis ในไทย *(ไม่จำเป็นต้องส่ง routine ในผู้ป่วยนอกอาการน้อย)*
- [ ] **Respiratory Viral Testing (Influenza / COVID-19 ATK/PCR)** — จำเป็นช่วงระบาด เพื่อพิจารณา Oseltamivir หรืองดยาปฏิชีวนะในผู้ป่วยนอกแข็งแรง (ATS 2025)
- [ ] **Sputum AFB / GeneXpert** — ส่งทุกรายที่มีประวัติไอเรื้อรัง น้ำหนักลด หรือ CXR เข้าได้กับ TB (**ห้ามให้ Fluoroquinolone เดี่ยวๆ ก่อน rule out TB!**)

## Treatment & Practical Order Set

### 1. การเลือก Empirical Antibiotic ตามกลุ่มผู้ป่วย
| กลุ่มผู้ป่วย | สูตรยาแนะนำ (First-Line) | ทางเลือก / บริบท รพ.ไทย |
|---|---|---|
| **OPD แข็งแรง ไม่มีโรคร่วม** | **Amoxicillin 1 g PO TID** หรือ **Doxycycline 100 mg PO BID** | หากตรวจพบเชื้อไวรัสชัดและไม่มีภาวะแทรกซ้อน พิจารณา **งดยาปฏิชีวนะ** (ATS 2025) |
| **OPD มีโรคร่วม** (DM, ไต, ตับ, หัวใจ, COPD, ได้ ATB ใน 90 วัน) | **Amox-Clav 875/125 mg PO BID** + (**Azithromycin 500 mg OD × 3d** หรือ **Doxycycline 100 mg BID**) | ทางเลือก: Respiratory FQ (Levofloxacin 750 mg OD) *ระวังบดบัง TB!* |
| **IPD Non-Severe CAP** | **Ceftriaxone 1–2 g IV OD** + **Azithromycin 500 mg PO/IV OD** (หรือ Doxycycline) | หรือ **Ampicillin-Sulbactam** + Macrolide; เปลี่ยนเป็นยากินเมื่อไข้ลงและอาการคงที่ |
| **IPD Severe CAP (ICU)** | **Ceftriaxone 2 g IV OD** + (**Azithromycin 500 mg IV OD** หรือ **Levofloxacin 750 mg IV OD**) | **สงสัย *Pseudomonas***: Pip-Tazo 4.5 g q6h หรือ Cefepime 2 g q8h หรือ Meropenem 1 g q8h + Azithro/Levo<br>**สงสัย MRSA**: เพิ่ม Vancomycin หรือ Linezolid<br>**สงสัย Melioidosis (ไทย)**: **Ceftazidime 2 g IV q8h** หรือ **Meropenem 1 g IV q8h** |

### 2. ระยะเวลาการรักษาและ Adjunctive Steroid (ATS 2025)
- **Non-Severe CAP**: ให้สั้นลงเหลือ **3–5 วัน** (< 5 วัน ขั้นต่ำ 3 วัน) หากอาการทางคลินิกคงที่ครบ 48 ชม. (ไข้ลง, HR ≤ 100, RR ≤ 24, SBP ≥ 90, SpO₂ ≥ 90%)
- **Severe CAP**: ให้ **≥ 5 วัน** (โดยทั่วไป 5–7 วัน หรือ 14 วันขึ้นไปใน Melioidosis/MRSA/Empyema)
- **Systemic Corticosteroid (ATS 2025)**:
  - **Severe CAP (ICU/High inflammation)**: พิจารณา **Hydrocortisone 200 mg/day IV continuous infusion** (ตาม CAPE COD trial) นาน 4–7 วันแล้วค่อยลดขนาด *(เลี่ยงใน Influenza pneumonia!)*
  - **Non-Severe CAP**: **ไม่แนะนำ** ให้ Steroid โดยทั่วไป

## Disposition & Follow-up

- **OPD (CURB-65 = 0–1)**: กลับบ้านได้หาก SpO₂ ≥ 92% กินยาได้และมีคนดูแล นัดประเมินซ้ำใน 48–72 ชม.
- **IPD (CURB-65 = 2 หรือ Hypoxemia / โรคร่วมไม่คงที่)**: Admit ให้ IV antibiotics และติดตามสัญญาณชีพ
- **ICU (CURB-65 ≥ 3 หรือเข้าเกณฑ์ IDSA/ATS Severe CAP)**: รับไว้ ICU ใกล้ชิด
- **Follow-up CXR**: ไม่จำเป็นต้องทำซ้ำทุกรายในคนอายุน้อยที่หายสนิท แต่ควรนัดทำ CXR ซ้ำใน **6–8 สัปดาห์** ในผู้สูบบุหรี่หรืออายุ > 50 ปี เพื่อคัดกรองมะเร็งปอดที่ซ่อนอยู่

## What's New & Changelog

- **ATS 2025 CAP Clinical Practice Guideline Update**:
  1. **Lung Ultrasound**: ยอมรับเป็นเครื่องมือวินิจฉัย CAP ทดแทน/เสริม CXR ได้เมื่อทำโดยแพทย์ที่มีความชำนาญ
  2. **Viral-Positive Outpatient CAP**: ในผู้ป่วยนอกที่แข็งแรงดี ไม่มีโรคร่วม และตรวจพบเชื้อไวรัสทางเดินหายใจ แนะนำให้ **ชะลอ/งดยาปฏิชีวนะ** (แต่ยังต้องให้หากมีโรคร่วม, Admit หรือ CXR ชัดว่าเป็น bacterial)
  3. **Short-Course Therapy (< 5 days)**: ลดระยะเวลาการให้ยาปฏิชีวนะใน Nonsevere CAP ที่อาการคงที่เหลือ 3–4 วัน (ขั้นต่ำ 3 วัน) ลดเชื้อดื้อยาและผลข้างเคียง
  4. **Corticosteroids**: สนับสนุนเฉพาะ **Severe CAP** และแนะนำคัดค้านใน Nonsevere CAP

## Thai CPG & Local Context

- **Melioidosis Alert**: ในภาคอีสานหรือผู้ป่วยเบาหวาน/ไตวายที่เข้า รพ.ด้วย Severe CAP + Septic shock ต้องนึกถึง *Burkholderia pseudomallei* เสมอ เพราะเชื้อดื้อต่อ Ceftriaxone และ Macrolide → ต้องสตาร์ท **Ceftazidime 2 g IV q8h** หรือ **Meropenem 1 g IV q8h** ทันที
- **TB Precaution**: ประเทศไทยมีความชุกของวัณโรคสูง ควรหลีกเลี่ยงการใช้ **Levofloxacin/Moxifloxacin** เป็น first-line หากยังไม่ได้ rule out TB เพราะจะทำให้อาการทุเลาชั่วคราว วินิจฉัยล่าช้า และก่อให้เกิดวัณโรคดื้อยา (XDR-TB)

## Clinical Pearls & Pitfalls

- **Pearl**: Azithromycin 500 mg OD มักให้แค่ 3–5 วันก็เพียงพอเพราะมี tissue half-life ยาวมาก
- **Pitfall 1**: ลืมทำ Thoracentesis ในผู้ป่วยที่มี **Parapneumonic pleural effusion** (> 1–2 cm บน lateral decubitus/US) ทำให้พลาด Empyema ที่ต้องใส่ ICD
- **Pitfall 2**: ไม่ได้ตรวจ QTc ก่อนให้ Azithromycin ร่วมกับ Levofloxacin ในผู้สูงอายุหรือผู้ที่มี Hypokalemia/Hypomagnesemia เสี่ยง Torsades de Pointes
