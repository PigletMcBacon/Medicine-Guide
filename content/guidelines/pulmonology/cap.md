---
id: cap
slug: cap
title: "Community-Acquired Pneumonia (CAP)"
titleTh: "โรคปอดอักเสบชุมชน"
specialty: pulmonology
aliases: ["CAP", "Pneumonia", "ปอดอักเสบ", "ปอดบวม"]
setting: ["ER", "IPD", "ICU", "OPD"]
urgency: urgent
guidelineOrg: "ATS 2025 / IDSA • Thai Thoracic Society"
guidelineYear: 2025
thaiCpg: "Thoracic Society of Thailand CAP CPG"
thaiCpgYear: 2022
lastReviewed: "2026-12-13"
nextReviewDue: "2027-12-08"
status: current
calculators: ["curb65", "crcl"]
drugs: ["Amoxicillin", "Amoxicillin-Clavulanate", "Azithromycin", "Doxycycline", "Ceftriaxone", "Levofloxacin", "Ceftazidime", "Meropenem", "Hydrocortisone"]
labs: ["CXR", "Lung Ultrasound", "CBC", "BUN/Cr", "Electrolytes", "Sputum Gram Stain & C/S", "Hemoculture 2 sets", "Influenza/COVID-19 Test", "Sputum AFB / GeneXpert"]
symptoms: ["cough", "fever", "dyspnea", "ไอมีเสมหะ", "ไข้", "หอบเหนื่อย"]
summary: "แนวทางรักษา CAP แยกฉบับชัดเจนระหว่าง ATS 2025 Update (ระยะสั้น 3–4 วัน, Lung US, Steroid ใน Severe CAP) กับ Thai CAP CPG (บริบท Melioidosis และ TB ในไทย)"
sources:
  - id: ats-2025-cap
    label: "ATS 2025 / IDSA"
    org: "American Thoracic Society (ATS) & IDSA"
    year: 2025
    title: "Diagnosis and Management of Community-Acquired Pneumonia: An Official ATS Clinical Practice Guideline Update (2025)"
    url: "https://www.atsjournals.org/journal/ajrccm"
    region: international
  - id: thai-cap-cpg
    label: "Thai Thoracic CPG"
    org: "สมาคมอุรเวชช์แห่งประเทศไทยฯ"
    year: 2022
    title: "แนวทางเวชปฏิบัติการดูแลรักษาผู้ป่วยโรคปอดอักเสบชุมชนในประเทศไทย"
    url: "https://www.thaichest.net/"
    region: thai
changelog:
  - year: 2025
    summary: "ATS 2025 CAP Update: รองรับ Lung Ultrasound, แนะนำระยะยาปฏิชีวนะสั้นลง (<5 วัน ขั้นต่ำ 3 วัน) ใน Nonsevere CAP ที่อาการคงที่, พิจารณา Corticosteroid เฉพาะ Severe CAP และงด ATB ในผู้ป่วยนอกแข็งแรงที่ตรวจพบเชื้อไวรัสชัด"
references: []
---

<!-- source: ats-2025-cap -->

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **วินิจฉัยจากอะไร**: อาการติดเชื้อทางเดินหายใจส่วนล่างเฉียบพลัน (ไข้, ไอมีเสมหะ, หอบ, เสียง crepitations) ร่วมกับ **CXR พบ New pulmonary infiltrate** (หรือ **Lung Ultrasound** โดยผู้ชำนาญ — ATS 2025) และประเมินความรุนแรงด้วย **CURB-65** และ **IDSA/ATS Severe CAP**
- **ค่า Cutoff ยืนยันโรค**:
  - **CURB-65**: Confusion, BUN > 19–20 mg/dL, RR ≥ 30, BP < 90/60, อายุ ≥ 65 → **0–1** OPD, **2** IPD, **≥ 3** ประเมิน ICU
  - **IDSA/ATS Severe CAP**: **≥ 1 Major** (Septic shock ต้องใช้ Vasopressor / Respiratory failure ใส่ท่อ) หรือ **≥ 3 Minor** (RR ≥ 30, PaO₂/FiO₂ ≤ 250, Multilobar, Confusion, BUN ≥ 20, WBC < 4,000, Plt < 100,000, T < 36°C, Hypotension ต้องโหลดน้ำ)

### 1. เกณฑ์วินิจฉัย CAP & การประเมินความรุนแรง (CURB-65 และ IDSA/ATS Severe CAP)
- **เกณฑ์วินิจฉัย**: อาการติดเชื้อทางเดินหายใจส่วนล่างเฉียบพลัน (ไข้, ไอมีเสมหะ, หอบ, เสียง crepitations) **ร่วมกับ** **CXR พบ New pulmonary infiltrate** *(ATS 2025: รองรับ **Lung Ultrasound** โดยแพทย์ผู้ชำนาญเป็นทางเลือกหรือใช้เสริม CXR)*
- **Viral-Positive Outpatient CAP (ATS 2025)**: ผู้ป่วยนอกที่แข็งแรง ไม่มีโรคร่วม และตรวจพบเชื้อไวรัสทางเดินหายใจชัดเจน พิจารณา **ชะลอหรืองดยาปฏิชีวนะ** (แต่ยังต้องให้หากมีโรคร่วม, Admit หรือ CXR เข้าได้กับ bacterial)

| เครื่องมือประเมิน (Score / Criteria) | เกณฑ์คะแนนและ Cutoffs ชัดเจน | การแปลผล / แนวทางส่งต่อ |
|---|---|---|
| **CURB-65 (5 ข้อ, ข้อละ 1 คะแนน)** | **C**onfusion, **U**rea/BUN > 19–20 mg/dL, **R**R ≥ 30/min, **B**P < 90/60 mmHg, Age **≥ 65** | **0–1**: OPD; **2**: Admit IPD; **≥ 3**: ประเมิน ICU / Severe CAP |
| **IDSA/ATS Severe CAP — Major (≥ 1 ข้อ)** | Septic shock ต้องใช้ Vasopressor หรือ Respiratory failure ต้องใส่ท่อช่วยหายใจ | **Admit ICU ทันที** + Severe CAP Regimen + พิจารณา Hydrocortisone |
| **IDSA/ATS Severe CAP — Minor (≥ 3 ข้อ)** | RR ≥ 30, **PaO₂/FiO₂ ≤ 250**, Multilobar infiltrates, Confusion, **BUN ≥ 20**, **WBC < 4,000**, **Plt < 100,000**, **Temp < 36°C**, Hypotension ต้องโหลดน้ำ | **Admit ICU / High-Dependency** + ส่ง Hemoculture 2 sets + Sputum C/S |

### 2. แผนผังการวินิจฉัยและคัดแยก CAP (Diagnostic & Management Flowchart)
```mermaid
flowchart TD
    A["Acute Cough / Fever / Dyspnea + CXR or Lung US"] --> B{"New Pulmonary Infiltrate?"}
    B -->|"No"| C["Evaluate Acute Bronchitis / Asthma / COPD / PE / HF"]
    B -->|"Yes - Confirmed CAP"| D["Assess Severity: IDSA/ATS Severe Criteria + CURB-65"]
    D --> E{"1 Major or >= 3 Minor Criteria?"}
    E -->|"Yes - Severe CAP"| F["ICU + H/C x2 + Sputum C/S + Beta-Lactam + Macrolide/FQ + Consider Hydrocortisone"]
    E -->|"No - Non-Severe"| G{"CURB-65 >= 2 or SpO2 < 92% or Unstable?"}
    G -->|"Yes - Admit IPD"| H["Ceftriaxone + Azithromycin or Levofloxacin if Beta-Lactam Allergy"]
    G -->|"No - OPD"| I{"Healthy + Viral Positive Only?"}
    I -->|"Yes"| J["Consider Withholding Antibiotics + Supportive / Antiviral"]
    I -->|"No"| K{"Comorbidities Present?"}
    K -->|"No"| L["Amoxicillin 1g TID or Doxycycline 100mg BID for 3-4d"]
    K -->|"Yes"| M["Amox-Clav + Azithromycin or Levofloxacin for 3-5d"]
```

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **SpO₂ (+ ABG หาก SpO₂ < 92% หรือหอบหนัก)** — คัดกรอง Respiratory failure และคำนวณ **PaO₂/FiO₂ ≤ 250** (Minor criterion)
- [ ] **Chest X-Ray (หรือ Lung Ultrasound โดยผู้ชำนาญ)** — ยืนยัน New pulmonary infiltrate, ดู Multilobar involvement, Pleural effusion หรือ Cavitation

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **Hemoculture 2 Sets + Sputum Gram Stain & Culture** — ส่งใน **Severe CAP**, ผู้ป่วยที่ต้องคลุม MRSA/*Pseudomonas* หรือเคยได้ IV ATB ใน 90 วัน (เก็บก่อนเริ่มยา แต่ไม่ควรหน่วงเวลาใน Septic shock)
- [ ] **Influenza / COVID-19 Rapid Test หรือ PCR** — เพื่อพิจารณา Oseltamivir หรืองด ATB ในผู้ป่วยนอกแข็งแรงที่ติดเชื้อไวรัสชัดเจน

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **CBC + Platelet, BUN/Cr (CrCl), Electrolytes** — คำนวณ **CURB-65 (BUN ≥ 20)**, เช็กเกณฑ์ Severe CAP (**WBC < 4,000, Plt < 100,000**) และปรับขนาดยาตามไต
- [ ] **12-Lead ECG (ก่อนให้ Macrolide / Fluoroquinolone)** — เช็ก **QTc** (< 480–500 ms) ในผู้สูงอายุหรือผู้ป่วยโรคหัวใจ

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **Oxygen & Sepsis Bundle**: คง **SpO₂ 92–96%** (**88–92%** ใน COPD), เตรียม HFNC/Intubation หาก RR ≥ 30 หรือ Hypoxemia ดื้อต่อ O₂
- **Cultures & 1-Hour IV ATB**: เก็บ Hemoculture 2 sets + Sputum C/S ใน **Severe CAP** แล้วเริ่ม IV Antibiotics **ภายใน ≤ 1 ชม.** หากมี Septic shock
- **Viral-Positive Outpatient (ATS 2025)**: ผู้ป่วยนอกแข็งแรง ไม่มีโรคร่วม และตรวจพบเชื้อไวรัสทางเดินหายใจชัดเจน พิจารณา **ชะลอหรืองดยาปฏิชีวนะ** (แต่ยังต้องให้หากมีโรคร่วม/Admit/CXR เข้าได้กับ bacterial)

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
| ยา / สูตรยา (Regimen) | ระดับการเลือก (Line) | ขนาดยาและระยะเวลา (Adult) | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวัง / ปรับไต |
|---|---|---|---|---|
| Amoxicillin | 1st-Line (OPD แข็งแรง) | **1 g PO TID** × 3–4 วัน (ขั้นต่ำ 3 วันเมื่อคงที่) | OPD แข็งแรง ไม่มีโรคร่วม ไม่แพ้ Penicillin | ปลอดภัยในหญิงตั้งครรภ์ |
| Doxycycline | 1st-Line Alternative (แพ้ Penicillin) | **100 mg PO BID** × 3–4 วัน | OPD แข็งแรงที่ **แพ้ Penicillin/Beta-lactam** หรือต้องการคลุม Atypical | ห้ามใช้ในหญิงตั้งครรภ์; ดื่มน้ำตามมากๆ ป้องกันหลอดอาหารอักเสบ |
| Amox-Clav + Azithromycin | 1st-Line (OPD มีโรคร่วม) | Amox-Clav 875/125 mg BID + Azithromycin 500 mg OD × 3 วัน (รวม 3–5 วัน) | OPD ที่มีโรคร่วม (DM, CKD, โรคหัวใจ/ตับ/ปอด/มะเร็ง) และหญิงตั้งครรภ์ | เช็ก QTc ก่อนให้ Azithromycin; ปรับ Amox-Clav หาก CrCl < 30 |
| Levofloxacin (Respiratory FQ) | Alternative (แพ้ Beta-lactam รุนแรง) | **750 mg PO/IV OD** × 3–5 วัน (IPD/OPD มีโรคร่วม) | ผู้ป่วย **แพ้ Penicillin/Cephalosporin รุนแรง (Anaphylaxis)** ทั้ง OPD และ IPD | **ปรับไตหาก CrCl < 50** (750 mg q48h); ห้ามใช้ในตั้งครรภ์ และระวังบดบัง TB ในไทย |
| Ceftriaxone + Azithromycin | 1st-Line (IPD Non-Severe & Severe CAP) | Ceftriaxone **1–2 g IV OD** + Azithromycin **500 mg PO/IV OD** (Non-severe: 3–4d; Severe: ≥ 5d) | IPD Non-severe และ Severe CAP (ICU) ที่ไม่มีความเสี่ยง MRSA/*Pseudomonas*; ปลอดภัยใน CKD (ไม่ต้องปรับไต) และตั้งครรภ์ | เช็ก QTc; หากแพ้ Macrolide เปลี่ยน Azithromycin เป็น Doxycycline 100 mg BID (ใน Non-severe) |
| Hydrocortisone IV (Adjunctive — CAPE COD) | 1st-Line Adjunctive (Severe CAP เท่านั้น) | **200 mg/day IV continuous infusion** × 4–7 วัน | **เฉพาะ Severe CAP (ICU)** ที่ไม่มี Influenza หรือ Fungal infection | ห้ามให้ใน Non-severe CAP หรือ Influenza Pneumonia; ติดตามระดับน้ำตาล |

### 3. Non-Pharmacologic & Procedures
- **Respiratory Support**: ใช้ **HFNC** หรือ **Intubation + Lung-protective ventilation** ใน Severe CAP ที่มี ARDS / Respiratory failure
- **De-escalation & Short-Course Rule**: หยุดยาปฏิชีวนะเมื่ออาการคงที่ **≥ 48 ชม.** (**3–4 วัน** ใน Non-severe CAP ตาม ATS 2025; **≥ 5 วัน** ใน Severe CAP)

### 4. Supportive Care
- **Antiviral & VTE Prophylaxis**: ให้ **Oseltamivir** หากตรวจพบ Influenza และให้ VTE prophylaxis (LMWH/UFH) ในผู้ป่วย Admit ที่นอนติดเตียง

### 5. Monitoring & Lab Follow-up
- **Clinical Stability Check (48–72 ชม.)**: ประเมินไข้ HR RR SpO₂ และความดัน เพื่อลดระดับจาก IV เป็น PO หรือหยุดยาใน **3–4 วัน**
- **OPD & Follow-up CXR**: นัดประเมินใน **48–72 ชม.** สำหรับ OPD; ส่ง **Follow-up CXR ที่ 6–8 สัปดาห์** เฉพาะผู้สูบบุหรี่หรืออายุ > 50 ปีเพื่อคัดกรองมะเร็งปอด

## Disposition & Follow-up

- **OPD (CURB-65 0–1)**: กลับบ้านได้หาก SpO₂ ≥ 92% และรับประทานยาได้ นัดประเมินใน 48–72 ชม.
- **IPD (CURB-65 = 2)** / **ICU (CURB-65 ≥ 3 หรือ Severe CAP)**
- **Follow-up CXR (6–8 สัปดาห์)**: เฉพาะผู้สูบบุหรี่หรืออายุ > 50 ปีเพื่อคัดกรองมะเร็งปอด

## Red Flags & Immediate Stabilization

- **Hypoxemia / Respiratory Failure**: SpO₂ < 92% (หรือ < 88% ใน COPD), RR ≥ 30/min ให้ O₂ (เป้า 92–96% หรือ 88–92% ใน COPD) และเตรียม HFNC / Intubation
- **Severe CAP (IDSA/ATS Criteria — 1 Major หรือ ≥ 3 Minor → พิจารณา ICU)**:
  - **Major**: Septic shock ที่ต้องใช้ Vasopressor หรือ Respiratory failure ต้องใส่ท่อช่วยหายใจ
  - **Minor**: RR ≥ 30, PaO₂/FiO₂ ≤ 250, Multilobar infiltrates, Confusion, BUN ≥ 20 mg/dL, WBC < 4,000, Plt < 100,000, Temp < 36°C, Hypotension ที่ต้องให้สารน้ำกู้ชีพ

<!-- source: thai-cap-cpg -->

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **วินิจฉัยจากอะไร**: อาการทางคลินิก + CXR + คัดกรองความเสี่ยงเฉพาะถิ่นในไทย (**Melioidosis** และ **Pulmonary TB**) ตั้งแต่แรกรับ
- **ค่า Cutoff / เกณฑ์คัดกรองสำคัญ**:
  - **Melioidosis Risk**: เบาหวาน / CKD / เกษตรกร / ภาคอีสาน + Severe CAP/Shock → หลีกเลี่ยง Ceftriaxone เดี่ยว (ควรใช้ **Ceftazidime** หรือ **Meropenem**)
  - **TB Precaution**: ไอเรื้อรัง **> 2 สัปดาห์**, น้ำหนักลด, CXR Upper lobe/Cavitation → ส่ง **Sputum AFB / GeneXpert** ก่อนให้ Fluoroquinolone

### 1. การคัดกรองปัจจัยเสี่ยงเฉพาะถิ่น (Thai CAP Context)
- **ประวัติและถิ่นอาศัย**: ซักประวัติพื้นที่อาศัย อาชีพเกษตรกร (เสี่ยง **Melioidosis** โดยเฉพาะเบาหวาน/CKD/ฤดูฝน)
- **คัดกรองวัณโรค (TB)**: ซักประวัติไอเรื้อรัง > 2 สัปดาห์, น้ำหนักลด, ประวัติสัมผัส TB และตรวจ CXR ร่วมเสมอ

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **CXR + SpO₂** — ยืนยันปอดอักเสบและคัดกรองเงาผิดปกติ Upper lobe / Cavitation (TB) หรือ Necrotizing pneumonia (Melioidosis)

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **Sputum AFB / GeneXpert MTB/RIF** — ส่งทุกรายที่มีประวัติไอ > 2 สัปดาห์ น้ำหนักลด หรือ CXR สงสัยวัณโรคก่อนเลือกใช้ Fluoroquinolone
- [ ] **Hemoculture 2 Sets + Sputum C/S** — ส่งในผู้ป่วยเบาหวาน/Severe CAP เพื่อจับ *Burkholderia pseudomallei* และเชื้อดื้อยา

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **CBC, BUN/Cr (CrCl), Electrolytes, FPG/HbA1c** — คัดกรองเบาหวานแฝง (ปัจจัยเสี่ยงหลักของ Melioidosis) และปรับขนาด Ceftazidime/Meropenem
- [ ] **Ultrasound Abdomen** — ส่งทุกรายเมื่อผลเพาะเชื้อขึ้น *B. pseudomallei* เพื่อตรวจหาฝีในตับและม้าม

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **Screen Local Risks (Melioidosis & TB)**: ถามประวัติเบาหวาน/ไตวาย/ภาคอีสาน และไอเรื้อรัง > 2 สัปดาห์ก่อนเลือกยา
- **Melioidosis Shock Cover**: หากเป็น Severe CAP + Septic shock ในผู้ป่วยเบาหวาน/CKD/ภาคอีสาน ให้เริ่ม **Ceftazidime 2 g IV q8h** หรือ **Meropenem 1 g IV q8h** ทันที (ไม่ใช้ Ceftriaxone เดี่ยว)

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
| ยา (Drug) | ระดับการเลือก (Line) | ขนาดยา (Adult) | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวังเฉพาะไทย / ปรับไต |
|---|---|---|---|---|
| Ceftriaxone + Azithromycin | 1st-Line (IPD CAP ทั่วไป) | Ceftriaxone 2 g IV OD + Azithromycin 500 mg PO OD × 3–5 วัน | IPD CAP ทั่วไปที่ไม่มีความเสี่ยง Melioidosis / *Pseudomonas* | เช็ก QTc ก่อนให้ Azithromycin; หากแพ้ Beta-lactam รุนแรงใช้ Levofloxacin หลัง Rule out TB |
| Ampicillin-Sulbactam (หรือ Amox-Clav IV) | 1st-Line (Aspiration CAP) | Amp-Sulbactam 3 g IV q6h หรือ Amox-Clav 1.2 g IV q8h | สงสัย **Aspiration pneumonia** (สำลัก, กลืนลำบาก, ฟันผุมาก) | ไม่ต้องเพิ่ม Metronidazole ซ้ำซ้อน; ปรับไตหาก CrCl < 30 |
| Ceftazidime (+ Azithromycin) | 1st-Line (เสี่ยง Melioidosis) | **2 g IV q8h** (+ Azithromycin 500 mg OD) | **Severe CAP ในผู้ป่วยเบาหวาน / CKD / ภาคอีสาน** (เสี่ยง *B. pseudomallei*) | **ปรับขนาดตาม CrCl** (CrCl 31–50: 2 g q12h; 16–30: 2 g q24h) |
| Meropenem (+ Azithromycin) | 1st-Line (Melioidosis + Septic Shock / ICU) | **1 g IV q8h** (Extended infusion 3 ชม.) | Severe CAP เสี่ยง **Melioidosis ร่วมกับ Septic Shock / ICU** หรือแพ้ Ceftazidime | ปรับขนาดตาม CrCl (CrCl 26–50: 1 g q12h; 10–25: 500 mg q12h) |
| Piperacillin-Tazobactam หรือ Cefepime | 1st-Line (เสี่ยง *Pseudomonas*) | Pip-Tazo 4.5 g IV q6h หรือ Cefepime 2 g IV q8h | ผู้ป่วย Bronchiectasis, Severe COPD, หรือเคยติดเชื้อ *P. aeruginosa* | ให้แบบ Extended infusion 3–4 ชม.; หากแพ้ Beta-lactam รุนแรงใช้ Aztreonam + Levofloxacin (หลังคัดกรอง TB) |

### 3. Non-Pharmacologic & Procedures
- **Abscess Screening & Aspiration Care**: ส่ง **Ultrasound Abdomen** ทุกรายเมื่อเพาะเชื้อขึ้น *B. pseudomallei* เพื่อตรวจหาฝีในตับ/ม้าม และประเมินการกลืนใน Aspiration CAP

### 4. Supportive Care
- **Eradication Phase (Melioidosis)**: หากเพาะเชื้อขึ้น *B. pseudomallei* ต้องให้ IV Intensive phase **≥ 10–14 วัน** ตามด้วย Oral **TMP-SMX** Eradication นาน **3–6 เดือน**

### 5. Monitoring & Lab Follow-up
- **Culture Review & Renal Adjustment**: ติดตาม Hemoculture / Sputum C/S / GeneXpert TB ภายใน 48–72 ชม. เพื่อ De-escalate และปรับขนาด Ceftazidime/Meropenem ตาม CrCl ต่อเนื่อง

## Red Flags & Immediate Stabilization

- **Melioidosis Alert ในประเทศไทย**: ผู้ป่วยเบาหวาน / ไตวาย / ภาคอีสาน ที่มาด้วย Severe CAP ร่วมกับ Septic shock หลีกเลี่ยงการใช้ Ceftriaxone เดี่ยว เพราะ *B. pseudomallei* ดื้อต่อ Ceftriaxone ควรเริ่ม **Ceftazidime 2 g IV q8h** หรือ **Meropenem 1 g IV q8h** ทันที
- **Pulmonary TB Precaution**: ไทยมีความชุกวัณโรคสูง จึงควรหลีกเลี่ยงการจ่าย Fluoroquinolone (Levofloxacin/Moxifloxacin) ก่อนคัดกรอง TB ในผู้ป่วยที่ไอเรื้อรัง > 2 สัปดาห์ น้ำหนักลด หรือ CXR สงสัย TB

<!-- source: comparison -->

## Key Differences (ATS 2025 vs Thai CAP CPG)

| ประเด็นเปรียบเทียบ | ATS 2025 / IDSA | บริบทประเทศไทย (Thai CAP CPG) |
|---|---|---|
| Respiratory Fluoroquinolone | ใช้เป็นทางเลือก Monotherapy ได้ใน OPD มีโรคร่วม / IPD | **ควรหลีกเลี่ยงเป็น First-line** ก่อน Rule out Pulmonary TB (กันบดบังและดื้อยา XDR-TB) |
| เชื้อเฉพาะถิ่นใน Severe CAP | เน้น *S. pneumoniae*, MRSA, *P. aeruginosa* | ต้องคัดกรองและคลุม **Melioidosis (*B. pseudomallei*)** ในผู้ป่วยเบาหวาน/ภาคอีสานด้วย Ceftazidime/Meropenem |
| ระยะเวลารักษา Nonsevere CAP | **< 5 วัน (ขั้นต่ำ 3 วัน)** เมื่ออาการคงที่ ≥48 ชม. | เริ่มประยุกต์ใช้ 5 วัน (หรือ 3–5 วันในรายตอบสนองดี ไม่มีฝี/Melioidosis) |
