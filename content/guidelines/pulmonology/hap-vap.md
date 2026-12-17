---
id: hap-vap
slug: hap-vap
title: "Hospital-Acquired & Ventilator-Associated Pneumonia (HAP / VAP)"
titleTh: "โรคปอดอักเสบในโรงพยาบาลและปอดอักเสบที่สัมพันธ์กับเครื่องช่วยหายใจ"
specialty: pulmonology
aliases: ["HAP", "VAP", "Nosocomial Pneumonia", "CRAB", "CRE", "MRSA Pneumonia", "ปอดอักเสบในโรงพยาบาล", "ปอดติดเชื้อจากเครื่องช่วยหายใจ"]
setting: ["IPD", "ICU"]
urgency: emergency
guidelineOrg: "IDSA / ATS & ERS / ESICM"
guidelineYear: 2024
thaiCpg: "IDAT / Thoracic Society of Thailand HAP/VAP CPG"
thaiCpgYear: 2022
lastReviewed: "2026-12-13"
nextReviewDue: "2027-12-08"
status: current
calculators: ["crcl"]
drugs: ["Piperacillin-Tazobactam", "Cefepime", "Meropenem", "Ceftazidime", "Vancomycin", "Linezolid", "Colistin", "Sulbactam (Ampicillin-Sulbactam)", "Levofloxacin", "Amikacin"]
labs: ["CXR (New/Progressive Infiltrate)", "Endotracheal Aspirate (ETA) / Sputum Gram Stain & C/S", "Hemoculture 2 sets", "CBC", "BUN/Cr", "ABG / PaO2:FiO2", "Serum Lactate", "Procalcitonin"]
symptoms: ["new fever in ward", "purulent tracheal secretion", "hypoxemia", "ไข้ในหอผู้ป่วย", "เสมหะขุ่นเขียวมากขึ้น", "ออกซิเจนตก", "ต้องเพิ่ม FiO2"]
summary: "แนวทางวินิจฉัย HAP (≥48 ชม. หลัง Admit) และ VAP (≥48 ชม. หลังใส่ท่อ), การเลือก Empirical Anti-pseudomonal + MRSA Coverage ตามความเสี่ยงและ Antibiogram รพ.ไทย (รวม CRAB/CRE), ระยะยา 7 วัน และการ De-escalate"
changelog:
  - year: 2024
    summary: "แนวทางร่วม IDSA/ATS + IDSA AMR Guidance 2024: ย้ำระยะเวลารักษา 7 วันสำหรับ HAP/VAP ส่วนใหญ่ (รวม P. aeruginosa หากตอบสนองดี), เน้น Prolonged Beta-lactam infusion, การใช้ Local Antibiogram และแนวทางจำเพาะสำหรับ CRAB (High-dose Ampicillin-Sulbactam / Sulbactam-based combination) ในบริบท ICU ไทย"
references:
  - title: "Management of Adults With Hospital-acquired and Ventilator-associated Pneumonia (IDSA/ATS)"
    org: "IDSA / ATS"
    year: 2016
    url: "https://pubmed.ncbi.nlm.nih.gov/27418577/"
  - title: "IDSA 2024 Guidance on the Treatment of Antimicrobial Resistant Gram-Negative Infections (CRAB, CRE, DTR-P. aeruginosa)"
    org: "IDSA"
    year: 2024
    url: "https://pubmed.ncbi.nlm.nih.gov/39108079/"
sources:
  - id: idsa-amr-2024
    label: "IDSA 2024 AMR"
    org: "Infectious Diseases Society of America"
    year: 2024
    title: "IDSA 2024 Guidance on the Treatment of Antimicrobial Resistant Gram-Negative Infections"
    url: "https://pubmed.ncbi.nlm.nih.gov/39108079/"
    region: international
  - id: idsa-ats-hap-vap
    label: "IDSA/ATS HAP/VAP"
    org: "IDSA / ATS"
    year: 2016
    title: "Management of Adults With Hospital-Acquired and Ventilator-Associated Pneumonia"
    url: "https://pubmed.ncbi.nlm.nih.gov/27418577/"
    region: international
---

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **วินิจฉัยจากอะไร**: ระยะเวลาการนอน รพ. หรือใส่ท่อช่วยหายใจ ร่วมกับ **CXR พบ New/Progressive pulmonary infiltrate** (เกณฑ์บังคับ) และอาการทางคลินิก ≥ 2 ใน 3 ข้อ พร้อมเก็บเสมหะ/ETA และ Hemoculture ก่อนเริ่มยา
- **ค่า Cutoff ยืนยันโรค**:
  - **ระยะเวลา**: **HAP ≥ 48 ชม.** หลัง Admit; **VAP ≥ 48 ชม.** หลังใส่ท่อช่วยหายใจ
  - **Clinical Criteria (≥ 2/3 ข้อ)**: ไข้ **> 38.0°C หรือ < 36.0°C**, **WBC > 12,000 หรือ < 4,000 cells/µL**, **Purulent secretions** ± ออกซิเจนแย่ลง
  - **Good-Quality Sputum/ETA**: **PMN > 25** และ **Squamous epithelial cells < 10/LPF**

### 1. เกณฑ์วินิจฉัย Formal HAP & VAP Criteria (IDSA / ATS)
| องค์ประกอบเกณฑ์วินิจฉัย | เกณฑ์ตัดตัดสิน (Exact Cutoffs) | ข้อควรระวังในการแปลผล |
|---|---|---|
| **ระยะเวลาการเกิดโรค** | **HAP**: เกิด **≥ 48 ชม. หลัง Admit**; **VAP**: เกิด **≥ 48 ชม. หลังใส่ท่อช่วยหายใจ** | ต้องไม่ได้อยู่ในระยะฟักตัวก่อนเข้า รพ. |
| **ภาพรังสีทรวงอก (เกณฑ์บังคับ)** | **CXR พบ New หรือ Progressive pulmonary infiltrate** | แยกจาก Atelectasis, Pulmonary edema, ARDS, Effusion (หากไม่มี infiltrate ไม่เข้าเกณฑ์ HAP/VAP) |
| **อาการแสดงทางคลินิก (≥ 2 ใน 3 ข้อ)** | (1) ไข้ **> 38.0°C** หรือ **< 36.0°C**, (2) **WBC > 12,000** หรือ **< 4,000 cells/µL**, (3) **Purulent secretions** ± ออกซิเจนแย่ลง (ต้องเพิ่ม FiO₂/PEEP) | ผลเสมหะที่เชื่อถือได้ควรมี **PMN > 25** และ **Squamous epithelial cells < 10/LPF** |

### 2. ปัจจัยเสี่ยงเชื้อดื้อยาหลายขนาน (MDR Pathogens Risk Factors)
| กลุ่มเชื้อดื้อยา (Pathogen) | ปัจจัยเสี่ยงสำคัญที่ต้องเพิ่มยาคลุม |
|---|---|
| **MDR Gram-Negative (*P. aeruginosa*, ESBL, CRAB)** | ได้ **IV Antibiotics ใน 90 วันก่อนหน้า**, **Septic shock**, **ARDS** นำมาก่อน, นอน รพ. **≥ 5 วัน**, กำลังทำ **Acute RRT**, หรือ ICU มีความชุก ESBL/CRAB สูง |
| **MRSA** | ได้ **IV Antibiotics ใน 90 วันก่อนหน้า**, ICU ที่ความชุก **MRSA > 10–20%** (หรือไม่ทราบความชุก), หรือมีประวัติ MRSA colonization/infection |

### 3. แผนผังการวินิจฉัยและเลือก Empirical Antibiotics (HAP/VAP Flowchart)
```mermaid
flowchart TD
    A["Hospital >= 48h HAP or Intubated >= 48h VAP: Fever / Purulent Secretions / Hypoxemia"] --> B{"CXR Shows New or Progressive Infiltrate + >= 2/3 Clinical Criteria?"}
    B -->|"No"| C["Evaluate Colonization / Tracheobronchitis / Atelectasis / Edema / CRBSI"]
    B -->|"Yes - Confirmed HAP/VAP"| D["Collect ETA or Sputum C/S + Hemoculture x2 Before Antibiotics"]
    D --> E{"Septic Shock / High Mortality Risk / IV ATB in 90d?"}
    E -->|"No - Low Risk HAP"| F["Single Anti-Pseudomonal Beta-Lactam: Pip-Tazo or Cefepime or Meropenem"]
    E -->|"Yes - High Risk / VAP / Shock"| G["Anti-Pseudomonal Beta-Lactam + 2nd GNB Agent Amikacin / Levofloxacin / Colistin"]
    G --> H{"MRSA Risk or ICU Prevalence > 10-20%?"}
    H -->|"Yes"| I["Add Vancomycin or Linezolid if AKI"]
    H -->|"No"| J["No MRSA Agent Needed"]
    F --> K["48-72h Antibiotic Time-Out: De-escalate by Culture + Treat 7 Days"]
    I --> K
    J --> K
```

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **Portable Chest X-Ray** — เปรียบเทียบกับฟิล์มก่อนหน้าเพื่อยืนยัน New/Progressive infiltrate และแยก Atelectasis / Pulmonary edema / Effusion
- [ ] **Respiratory Tract Culture (ก่อนเริ่มหรือเปลี่ยนยา)** — ส่ง **Non-invasive Endotracheal Aspirate (ETA)** (ใน VAP) หรือ Sputum Gram stain & C/S (ใน HAP) โดยเช็กคุณภาพเสมหะ (**PMN > 25, Squamous epithelial cells < 10/LPF**)
- [ ] **Hemoculture 2 Sets** — ส่งทุกรายเพื่อตรวจหา Bacteremia และคัดกรองแหล่งติดเชื้อร่วม (เช่น CRBSI)
- [ ] **ABG / VBG + Serum Lactate** — คำนวณ **PaO₂/FiO₂ ratio** (ARDS ≤ 300) และประเมิน Sepsis (**Lactate > 2.0 mmol/L**)

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **CBC with Differential** — ตรวจเกณฑ์ **WBC > 12,000 หรือ < 4,000 cells/µL** และติดตามแนวโน้ม
- [ ] **Local Hospital / ICU Antibiogram Review** — ตรวจสอบอัตราเชื้อดื้อยา **MRSA, ESBL, CRAB และ CRE** ประจำหอผู้ป่วยก่อนสั่งยา

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **BUN / Cr (คำนวณ CrCl) + Electrolytes + LFT** — ปรับขนาดยาตามไต (Vancomycin, Cefepime, Pip-Tazo, Meropenem, Colistin) และเฝ้าระวัง Drug-induced AKI
- [ ] **Procalcitonin (Optional — ใช้ช่วยหยุดยาเท่านั้น)** — ไม่ใช้ตัดสินใจเริ่มยา แต่ช่วยสนับสนุนการหยุดยาเมื่ออาการดีขึ้นและค่าลดลง **> 80%** หรือ **< 0.5 ng/mL**

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **Cultures & ≤ 1-Hour Empirical IV ATB**: เก็บ **ETA/Sputum + Hemoculture 2 sets** แล้วเริ่ม **Extended-Infusion Anti-Pseudomonal Beta-Lactam** ภายใน ≤ 1 ชม. หากมี Septic shock (ไม่ควรรอผล Gram stain ในผู้ป่วยช็อก)
- **Risk-Stratified Coverage**: เพิ่ม **2nd GNB** (Amikacin/Levofloxacin) หากมี Septic shock / VAP / เสี่ยง MDR และเพิ่ม **Vancomycin/Linezolid** หากเสี่ยง MRSA หรือ ICU prevalence > 10–20%

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
#### 2.1 Empirical IV Antibiotic Selection (Adult)
| ยา (Drug) | ระดับการเลือก (Line) | ขนาดยาและวิธีให้ (Adult) | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวัง / ปรับไต / ทางเลือกกรณีแพ้ยา |
|---|---|---|---|---|
| Piperacillin-Tazobactam | 1st-Line (HAP/VAP เสี่ยง ESBL ต่ำ) | **4.5 g IV q6h** (Extended infusion 3–4 ชม. หลัง loading dose) | HAP เสี่ยงต่ำ–ปานกลาง ที่ความชุก ESBL ไม่สูง | ปรับไตหาก CrCl < 40; ระวัง AKI เพิ่มขึ้นเมื่อให้คู่ Vancomycin |
| Cefepime | 1st-Line (Anti-pseudomonal) | **2 g IV q8h** (Extended infusion 3 ชม.) | HAP/VAP ที่ต้องการเลี่ยง Pip-Tazo + Vancomycin nephrotoxicity | ปรับไตเคร่งครัดหาก CrCl < 60 (เสี่ยง Cefepime neurotoxicity/ชักใน CKD) |
| Meropenem | 1st-Line (เสี่ยง ESBL สูง / Septic Shock) | **1 g IV q8h** (Extended infusion 3 ชม.) | HAP/VAP ใน ICU/วอร์ดไทยที่มีความชุก **ESBL สูง** หรือ Septic shock | ปรับไตหาก CrCl ≤ 50 (CrCl 26–50: 1 g q12h) |
| Aztreonam | Alternative (แพ้ Penicillin/Beta-lactam รุนแรง) | **2 g IV q8h** (ให้คู่ Vancomycin หรือ Linezolid เสมอ) | ผู้ป่วย **Anaphylaxis ต่อ Penicillin/Cephalosporin** (Aztreonam ไม่มี cross-reactivity ยกเว้น Ceftazidime) | ไม่มีฤทธิ์คลุม Gram-positive หรือ Anaerobes ต้องให้คู่ Vancomycin/Linezolid เสมอ |
| Amikacin (2nd GNB) | 1st-Line Add-on (Double GNB ในช็อก) | **15–20 mg/kg IV OD** | VAP / Septic shock ที่ต้องคลุม Double GNB ระหว่างรอผลเพาะเชื้อ (หลีกเลี่ยงใน AKI) | **หยุดภายใน 48–72 ชม.** หากไม่พบ MDR; ระวัง Nephrotoxicity/Ototoxicity |
| Levofloxacin (2nd GNB) | 1st-Line Alternative Add-on (Double GNB) | **750 mg IV OD** | VAP / Septic shock ที่มี **AKI** (เลี่ยง Aminoglycoside) หรือแพ้ Beta-lactam | ปรับไตหาก CrCl < 50 (750 mg q48h); เช็ก QTc และประวัติ TB |
| Vancomycin IV | 1st-Line (MRSA — ไตปกติ) | **25–30 mg/kg IV load** → **15–20 mg/kg q8–12h** (เป้า AUC/MIC 400–600) | เสี่ยง MRSA ที่การทำงานของไตปกติ | หยุดใน 48–72 ชม. หากไม่พบ MRSA; ติดตาม Cr และระดับยา |
| Linezolid IV | 1st-Line Alternative (MRSA + AKI) | **600 mg IV q12h** | เสี่ยง MRSA ในผู้ป่วย **AKI / CKD / ใช้ Pip-Tazo อยู่** หรือแพ้ Vancomycin | แทรกซึมเนื้อปอดดี ไม่เป็นพิษต่อไต; ระวัง Thrombocytopenia หากให้ > 14 วัน และ Serotonin syndrome |

#### 2.2 การจัดการเชื้อดื้อยาที่พบบ่อยใน ICU ไทย (IDSA 2024 AMR Guidance)
| เชื้อดื้อยา (Confirmed Culture) | ระดับการเลือก (Line) | สูตรยาและขนาดยา (Adult) | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวัง / ปรับไต |
|---|---|---|---|---|
| **CRAB** (*Carbapenem-resistant A. baumannii*) | 1st-Line (IDSA 2024 ในบริบทไทย) | **High-dose Ampicillin-Sulbactam** (รวม Sulbactam **6–9 g/day**, เช่น 3 g IV q4h หรือ 9 g q8h extended infusion 4 ชม.) **+ ยาตัวที่ 2** (Colistin หรือ High-dose Tigecycline) | Confirmed CRAB HAP/VAP ใน ICU ไทย *(หากมี **Sulbactam-Durlobactam** เป็น Preferred ใน IDSA 2024)* | ไม่ให้ Colistin เดี่ยวๆ; ปรับ Sulbactam และ Colistin ตาม CrCl (Colistin: Load 300 mg CBA ทุกรายแม้ไตวาย → 150 mg CBA q12h ปรับไต) |
| **CRE (KPC / OXA-48)** | 1st-Line (IDSA 2024) | **Ceftazidime-Avibactam** 2.5 g IV q8h (infusion 2–3 ชม.) | Confirmed CRE ที่ตรวจพบกลไก KPC หรือ OXA-48 | ปรับขนาดตาม CrCl (CrCl 31–50: 1.25 g q8h) |
| **CRE (NDM / MBL — พบบ่อยในไทย)** | 1st-Line (IDSA 2024) | **Ceftazidime-Avibactam** 2.5 g IV q8h **+ Aztreonam** 2 g IV q8h (หยดพร้อมกัน) | Confirmed NDM / Metallo-β-lactamase CRE (พบบ่อยใน รพ.ไทย) | ปรับขนาดตาม CrCl; หากไม่มียาพิจารณา Colistin/Fosfomycin combination |

### 3. Non-Pharmacologic & Procedures
- **Lung-Protective Ventilation**: หากเข้าเกณฑ์ ARDS ตั้ง **Vt 6 mL/kg IBW** และคุม **Plateau pressure < 30 cmH₂O**
- **VAP Prevention Bundle**: ยกหัวเตียง **30°–45°**, ทำ **Daily Sedation Vacation + SBT** ทุกวัน, ดูแลความสะอาดช่องปาก และดูดเสมหะเหนือ cuff (Subglottic suction)

### 4. Supportive Care
- **Short-Course Duration (7 Days)**: ระยะเวลามาตรฐาน **7 วัน** สำหรับ HAP/VAP ส่วนใหญ่ที่ตอบสนองดี (รวม *P. aeruginosa* และ *A. baumannii*)
- **PPI Stewardship**: หลีกเลี่ยงการใช้ Stress ulcer prophylaxis (PPI) โดยไม่มีข้อบ่งชี้เพราะเพิ่มความเสี่ยง VAP

### 5. Monitoring & Lab Follow-up
- **48–72 Hour Antibiotic Time-Out**: ทบทวนผลเพาะเชื้อเพื่อ De-escalate — หยุด **Vancomycin/Linezolid** หากไม่ขึ้น MRSA และหยุดยา GNB ตัวที่ 2 เมื่ออาการคงที่
- **Renal & Procalcitonin Check**: ตรวจ Cr ทุก 1–2 วันเมื่อได้ Vancomycin/Colistin; ใช้ Procalcitonin ช่วยยืนยันการหยุดยาเมื่อลดลง **> 80%** หรือ **< 0.5 ng/mL**

## Disposition & Follow-up

- **VAP Prevention Bundle (สำหรับผู้ป่วยใส่ท่อช่วยหายใจทุกราย)**:
  1. ยกหัวเตียงสูง **30°–45°**
  2. **Daily Sedation Vacation** และประเมินความพร้อมถอดท่อช่วยหายใจ (**Spontaneous Breathing Trial — SBT**) ทุกวัน
  3. ดูแลความสะอาดช่องปากและดูดเสมหะเหนือ cuff (Subglottic suction)
  4. หลีกเลี่ยงการใช้ PPI/Stress ulcer prophylaxis โดยไม่มีข้อบ่งชี้ (PPI เพิ่มความเสี่ยง VAP)

## Red Flags & Immediate Stabilization

- **Septic Shock / Rapidly Worsening Hypoxemia (ARDS)**:
  - เจาะ **Hemoculture 2 sets + เก็บเสมหะ (Sputum / Endotracheal Aspirate — ETA)** ทันที แล้วให้ **Empirical Broad-Spectrum IV Antibiotics ภายใน ≤ 1 ชั่วโมง**
  - ประเมิน **PaO₂/FiO₂ ratio**, ปรับ Ventilator แบบ **Lung-protective ventilation (Vt 6 mL/kg IBW, Plateau pressure < 30 cmH₂O)** หากเข้าเกณฑ์ ARDS
- **ข้อควรระวังเรื่อง Gram stain**: ไม่ควรใช้ผล Gram stain เสมหะเป็นเหตุผลในการชะลอยาปฏิชีวนะในภาวะ Septic Shock อย่างไรก็ตาม การเก็บ **Good-quality Sputum/ETA** มีความสำคัญมากในการใช้ De-escalate ยาในอีก 48–72 ชม.

## What's New & Changelog

- **IDSA 2024 AMR Guidance (สำคัญมากสำหรับ ICU ไทย)**:
  - สำหรับ **CRAB**: เน้น **High-dose Sulbactam (6–9 g/day)** เป็นแกนหลักร่วมกับยาอีกอย่างน้อย 1 ตัว (แทนการให้ Colistin เดี่ยวๆ ซึ่งแทรกซึมเนื้อปอดไม่ดีและเป็นพิษต่อไตสูง)
  - สำหรับ **7-Day Duration**: ย้ำการให้ยา **7 วัน** ใน HAP/VAP ที่ตอบสนองดี เพื่อลดการคัดเลือกเชื้อดื้อยาซ้ำซ้อนใน ICU

## Thai CPG & Local Context

- **เช็ก Antibiogram ของ รพ.ตัวเองเสมอ**: อัตราเชื้อ **CRAB** (*A. baumannii* ดื้อ Carbapenem) และ **ESBL / CRE** ในหอผู้ป่วยอายุรกรรมและ ICU รพ.รัฐไทยสูงมาก ควรเปิดดู Antibiogram ประจำปีของ รพ. ก่อนเลือก Empirical antibiotic เสมอ
- **Colistin Nephrotoxicity**: ต้องคำนวณ Loading dose (300 mg CBA ≈ 9 MU) **ทุกรายแม้ไตวาย** แล้วค่อยปรับ Maintenance dose ตาม CrCl พร้อมตรวจ Cr ทุก 1–2 วัน

## Clinical Pearls & Pitfalls

- **Pearl**: เมื่อผล ETA ขึ้น *Candida spp.* ในผู้ป่วย VAP เกือบทั้งหมดมักเป็นเพียง **Colonization** ไม่ใช่ Candida Pneumonia จึงไม่ควรสั่ง Fluconazole หรือ Amphotericin B รักษาเพียงเพราะผลเสมหะขึ้น *Candida*
- **Pitfall 1**: การสั่ง Meropenem + Vancomycin เมื่อผู้ป่วยมีไข้และเสมหะขุ่นบนหอผู้ป่วย โดยไม่ได้เก็บ Sputum/ETA และ Hemoculture ก่อน จะทำให้ไม่สามารถวางแผน De-escalate ได้อย่างเหมาะสมในอีก 3 วันต่อมา
- **Pitfall 2**: การให้ Colistin เพื่อรักษาภาวะ **Tracheobronchitis / Colonization** (CXR ไม่มี infiltrate ใหม่ ออกซิเจนปกติ มีเพียงผลเสมหะขึ้น CRAB) อาจทำให้ผู้ป่วยเกิด AKI โดยไม่ได้ประโยชน์ทางคลินิก
