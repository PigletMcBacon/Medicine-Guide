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
lastReviewed: "2026-12-08"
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
    url: "https://www.idsociety.org/"
  - title: "IDSA 2024 Guidance on the Treatment of Antimicrobial Resistant Gram-Negative Infections (CRAB, CRE, DTR-P. aeruginosa)"
    org: "IDSA"
    year: 2024
    url: "https://www.idsociety.org/"
---

## Red Flags & Immediate Stabilization

- **Septic Shock / Rapidly Worsening Hypoxemia (ARDS)**:
  - เจาะ **Hemoculture 2 sets + เก็บเสมหะ (Sputum / Endotracheal Aspirate — ETA)** ทันที แล้วให้ **Empirical Broad-Spectrum IV Antibiotics ภายใน ≤ 1 ชั่วโมง!**
  - ประเมิน **PaO₂/FiO₂ ratio**, ปรับ Ventilator แบบ **Lung-protective ventilation (Vt 6 mL/kg IBW, Plateau pressure < 30 cmH₂O)** หากเข้าเกณฑ์ ARDS
- **ห้ามใช้แค่ผล Gram stain เสมหะเป็นข้ออ้างในการชะลอยาใน Septic Shock** — แต่ผล **Good-quality Sputum/ETA** มีความสำคัญมากในการ De-escalate ยาในอีก 48–72 ชม.!

## Diagnostic Criteria & Differential Diagnosis

### เกณฑ์วินิจฉัย (IDSA / ATS)
- **HAP**: ปอดอักเสบที่เกิด **≥ 48 ชั่วโมงหลัง Admit** (และไม่ได้อยู่ในระยะฟักตัวก่อนเข้า รพ.)
- **VAP**: ปอดอักเสบที่เกิด **≥ 48 ชั่วโมงหลังใส่ท่อช่วยหายใจ (Endotracheal Intubation)**
- **Criteria**: **CXR พบ New หรือ Progressive pulmonary infiltrate** ร่วมกับ **≥ 2 ใน 3 ข้อ**:
  1. ไข้ **> 38.0°C** (หรืออุณหภูมิต่ำ < 36.0°C)
  2. เม็ดเลือดขาว **> 12,000** หรือ **< 4,000 cells/µL**
  3. **Purulent respiratory secretions** (เสมหะขุ่น/เขียวมากขึ้น) ± ออกซิเจนแย่ลง (ต้องเพิ่ม FiO₂ / PEEP)

### ปัจจัยเสี่ยงเชื้อดื้อยาหลายขนาน (MDR Pathogens Risk Factors)
- ได้รับ **IV Antibiotics ภายใน 90 วันก่อนหน้า** *(ปัจจัยเสี่ยงสำคัญที่สุด!)*
- **Septic shock** ขณะวินิจฉัย VAP หรือมี **ARDS** นำมาก่อน
- นอน รพ. **≥ 5 วัน** ก่อนเกิด VAP หรือกำลังทำ **Acute RRT**
- อยู่ในหอผู้ป่วย/ICU ที่มีความชุกของ **MRSA > 10–20%** หรือ **CRAB / CRE** สูง (พบบ่อยมากใน ICU รพ.รัฐในไทย!)

## Lab & Imaging Workup

- [ ] **Portable Chest X-Ray** — เปรียบเทียบกับฟิล์มก่อนหน้าเพื่อยืนยัน New/Progressive infiltrate และแยก Atelectasis/Pulmonary edema/Effusion
- [ ] **Respiratory Tract Culture (ก่อนเริ่ม/เปลี่ยนยา!)** — ส่ง **Non-invasive Endotracheal Aspirate (ETA)** (ใน VAP) หรือ Sputum Gram stain & C/S (ใน HAP) *(ดูคุณภาพเสมหะ: PMN > 25, Squamous epithelial cell < 10/LPF)*
- [ ] **Hemoculture 2 Sets** — ส่งทุกรายเพื่อตรวจหา Bacteremia และแหล่งติดเชื้อร่วม (เช่น CRBSI)
- [ ] **ABG / VBG + Serum Lactate** — คำนวณ PaO₂/FiO₂ ratio และประเมินความรุนแรงของ Sepsis
- [ ] **CBC, BUN/Cr, Electrolytes, LFT** — คำนวณ CrCl ปรับขนาดยาปฏิชีวนะ (โดยเฉพาะ Vancomycin, Cefepime, Meropenem, Colistin)
- [ ] **Procalcitonin (Optional)** — **ไม่ใช้ตัดสินใจเริ่มยา** แต่ใช้ช่วย **หยุดยาปฏิชีวนะ** ได้เมื่ออาการดีขึ้นและค่าลดลง > 80% หรือ < 0.5 ng/mL

## Treatment & Practical Order Set

### 1. Empirical IV Antibiotic Selection (Adult — ปรับตามความเสี่ยง MDR & Local Antibiogram)
| กลุ่มผู้ป่วย | สูตร Empirical IV Antibiotic | หมายเหตุสำคัญ |
|---|---|---|
| **HAP ไม่มีปัจจัยเสี่ยงตายสูง / ไม่ได้ IV ATB ใน 90 วัน** | เลือก **1 ตัว** (คลุม *P. aeruginosa* + MSSA):<br>- **Piperacillin-Tazobactam 4.5 g IV q6h**<br>- **Cefepime 2 g IV q8h**<br>- **Meropenem 1 g IV q8h** (หากความชุก ESBL สูง) | ให้แบบ **Extended Infusion (3–4 ชม.)** หลัง loading dose แรก |
| **VAP หรือ HAP เสี่ยงสูง (Septic Shock / ได้ IV ATB ใน 90 วัน / อยู่ ICU นาน)** | **Anti-pseudomonal Beta-lactam** (Meropenem / Pip-Tazo / Cefepime)<br>**+** *(พิจารณา Double GNB coverage หากช็อก/เสี่ยง MDR สูง)*: **Amikacin 15–20 mg/kg IV OD** หรือ **Levofloxacin 750 mg IV OD** *(หรือ **Colistin** หาก ICU ไทยมี CRAB ชุกมาก!)*<br>**+ MRSA Coverage** (หากเสี่ยง MRSA): **Vancomycin** หรือ **Linezolid** | **หยุดตัวที่ 2 (Amikacin/FQ) และ Vancomycin ทันทีใน 48–72 ชม.** หากผลเพาะเชื้อไม่พบ MDR/MRSA! |
| **MRSA Coverage (เฉพาะเมื่อมีความเสี่ยง)** | **Vancomycin 25–30 mg/kg IV load → 15–20 mg/kg q8–12h** (เป้า AUC/MIC 400–600)<br>หรือ **Linezolid 600 mg IV q12h** *(แทรกซึมเนื้อปอดดีกว่าและไม่เป็นพิษต่อไต!)* | เลือก **Linezolid** ในผู้ป่วยที่มี AKI หรือไตเสื่อมอยู่เดิม |

### 2. การจัดการเชื้อดื้อยาที่พบบ่อยใน ICU ไทย (IDSA 2024 AMR Guidance)
| เชื้อดื้อยา (Confirmed Culture) | แนวทางการรักษาหลัก (บริบทไทย) |
|---|---|
| **CRAB** (*Carbapenem-resistant A. baumannii*) | **IDSA 2024**: แนะนำ **Sulbactam-based regimen** — ใช้ **High-dose Ampicillin-Sulbactam** (รวม Sulbactam **6–9 g/day**, เช่น Amp-Sulbactam 3 g IV q4h หรือ 9 g q8h extended infusion 4 ชม.) **ร่วมกับ** ยาตัวที่ 2 ตามความไว เช่น **Colistin** (Loading 300 mg CBA → 150 mg CBA q12h ปรับตามไต) หรือ **Tigecycline** (High-dose 200 mg load → 100 mg q12h) *(หากมี Sulbactam-Durlobactam เป็น preferred)* |
| **CRE** (*Carbapenem-resistant Enterobacterales*) | ปรับตามกลไก Carbapenemase: **Ceftazidime-Avibactam** (KPC/OXA-48) หรือ **Ceftazidime-Avibactam + Aztreonam** (NDM/MBL — พบบ่อยในไทย!) หรือ Colistin/Fosfomycin combination |

### 3. ระยะเวลาการรักษา & Antibiotic Time-Out
- **ระยะเวลามาตรฐาน**: **7 วัน** สำหรับ HAP/VAP ส่วนใหญ่ (รวมถึง *P. aeruginosa* และ *A. baumannii* หากผู้ป่วยอาการดีขึ้นชัดและไม่มีภาวะแทรกซ้อน เช่น Lung abscess/Empyema!)
- **De-escalation ที่ 48–72 ชม.**: ทบทวนผล ETA/Hemoculture ทุกเคสเพื่อ **ลดสเปกตรัมยาให้แคบลงทันที!**

## Disposition & Follow-up

- **VAP Prevention Bundle (ห้ามลืมสั่งในผู้ป่วยใส่ท่อช่วยหายใจทุกราย!)**:
  1. ยกหัวเตียงสูง **30°–45°**
  2. **Daily Sedation Vacation** และประเมินความพร้อมถอดท่อช่วยหายใจ (**Spontaneous Breathing Trial — SBT**) ทุกวัน
  3. ดูแลความสะอาดช่องปากและดูดเสมหะเหนือ cuff (Subglottic suction)
  4. หลีกเลี่ยงการใช้ PPI/Stress ulcer prophylaxis โดยไม่มีข้อบ่งชี้ (PPI เพิ่มความเสี่ยง VAP!)

## What's New & Changelog

- **IDSA 2024 AMR Guidance (สำคัญมากสำหรับ ICU ไทย)**:
  - สำหรับ **CRAB**: เน้น **High-dose Sulbactam (6–9 g/day)** เป็นแกนหลักร่วมกับยาอีกอย่างน้อย 1 ตัว (แทนการให้ Colistin เดี่ยวๆ ซึ่งแทรกซึมเนื้อปอดไม่ดีและเป็นพิษต่อไตสูง)
  - สำหรับ **7-Day Duration**: ตอกย้ำการให้ยาแค่ **7 วัน** ใน HAP/VAP ที่ตอบสนองดี เพื่อลดการคัดเลือกเชื้อดื้อยาซ้ำซ้อนใน ICU

## Thai CPG & Local Context

- **เช็ก Antibiogram ของ รพ.ตัวเองเสมอ!**: อัตราเชื้อ **CRAB** (*A. baumannii* ดื้อ Carbapenem) และ **ESBL / CRE** ในหอผู้ป่วยอายุรกรรมและ ICU รพ.รัฐไทยสูงมาก — Intern ควรเปิดดู Antibiogram ประจำปีของ รพ. ก่อนเลือก Empirical antibiotic เสมอ
- **Colistin Nephrotoxicity**: ต้องคำนวณ Loading dose (300 mg CBA ≈ 9 MU) **ทุกรายแม้ไตวาย** แล้วค่อยปรับ Maintenance dose ตาม CrCl และตรวจ Cr ทุก 1–2 วัน!

## Clinical Pearls & Pitfalls

- **Pearl**: เจอผล ETA ขึ้น *Candida spp.* ในผู้ป่วย VAP → **เกือบ 100% เป็น Colonization ไม่ใช่ Candida Pneumonia!** ห้ามสั่ง Fluconazole/Amphotericin B รักษาเพียงเพราะผลเสมหะขึ้น *Candida*!
- **Pitfall 1**: เห็นผู้ป่วยไข้ขึ้น + เสมหะขุ่นบนหอผู้ป่วยแล้วสั่ง Meropenem + Vancomycin โดยไม่ได้ส่ง Sputum/ETA และ Hemoculture ก่อน → 3 วันต่อมาไม่รู้จะ De-escalate ยังไง!
- **Pitfall 2**: รักษา **Tracheobronchitis / Colonization** (CXR ไม่มี infiltrate ใหม่, ออกซิเจนปกติ, แค่ผลเสมหะขึ้น CRAB) ด้วย Colistin → ทำให้ผู้ป่วยเกิด AKI โดยไม่ได้ประโยชน์!
