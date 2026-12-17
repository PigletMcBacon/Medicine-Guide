---
id: febrile-neutropenia
slug: febrile-neutropenia
title: "Febrile Neutropenia (FN)"
titleTh: "ภาวะไข้ร่วมกับเม็ดเลือดขาวนิวโทรฟิลต่ำ"
specialty: hematology
aliases: ["FN", "Febrile Neutropenia", "Neutropenic Fever", "ANC", "Chemotherapy fever", "เม็ดเลือดขาวต่ำมีไข้"]
setting: ["ER", "IPD", "ICU"]
urgency: emergency
guidelineOrg: "NCCN / IDSA / ASCO / ESMO"
guidelineYear: 2025
thaiCpg: "Thai Society of Hematology / IDAT FN Recommendations"
thaiCpgYear: 2022
lastReviewed: "2026-12-13"
nextReviewDue: "2027-12-08"
status: current
calculators: ["anc-mascc", "crcl"]
drugs: ["Cefepime", "Piperacillin-Tazobactam", "Meropenem", "Ceftazidime", "Vancomycin", "Amikacin", "Ciprofloxacin", "Amoxicillin-Clavulanate", "Filgrastim (G-CSF)", "Voriconazole", "Amphotericin B"]
labs: ["CBC + Manual Diff (ANC)", "Hemoculture 2 sets (Peripheral + Line)", "BUN/Cr", "Electrolytes", "LFT", "Serum Lactate", "Urinalysis + C/S", "CXR"]
symptoms: ["fever", "ไข้หลังให้คีโม", "หนาวสั่น", "เจ็บคอ", "แผลในปาก", "ท้องเสีย", "mucositis"]
summary: "ภาวะฉุกเฉินทางโลหิตวิทยา: เกณฑ์ ANC <500 + ไข้, การแยก High-Risk vs Low-Risk ด้วย MASCC Score, การให้ IV Anti-pseudomonal Beta-lactam ภายใน ≤1 ชั่วโมง และข้อบ่งชี้เพิ่ม Vancomycin / Antifungal"
changelog:
  - year: 2025
    summary: "NCCN 2025/2026 Prevention and Treatment of Cancer-Related Infections & IDSA/ESMO updates: เน้น Door-to-Antibiotic ≤ 1 ชม., Extended beta-lactam infusion ในผู้ป่วยวิกฤต, Antibiotic stewardship (หยุดยาปฏิชีวนะได้เร็วขึ้นเมื่อไข้ลง ≥48 ชม. และเพาะเชื้อไม่ขึ้นในผู้ป่วยอาการคงที่บางกลุ่มตาม ECIL)"
references:
  - title: "NCCN Clinical Practice Guidelines in Oncology: Prevention and Treatment of Cancer-Related Infections"
    org: "NCCN"
    year: 2025
    url: "https://www.nccn.org/guidelines/guidelines-detail?category=3&id=1457"
  - title: "Outpatient Management of Fever and Neutropenia in Adults Treated for Malignancy (ASCO/IDSA Update)"
    org: "ASCO / IDSA"
    year: 2018
    url: "https://pubmed.ncbi.nlm.nih.gov/29461916/"
sources:
  - id: nccn-fn-2025
    label: "NCCN 2025 FN"
    org: "National Comprehensive Cancer Network"
    year: 2025
    title: "NCCN Guidelines: Prevention and Treatment of Cancer-Related Infections"
    url: "https://www.nccn.org/guidelines/guidelines-detail?category=3&id=1457"
    region: international
  - id: idsa-asco-fn
    label: "ASCO / IDSA FN"
    org: "ASCO / IDSA"
    year: 2018
    title: "Outpatient Management of Fever and Neutropenia in Adults Treated for Malignancy"
    url: "https://pubmed.ncbi.nlm.nih.gov/29461916/"
    region: international
---

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **แนวทางวินิจฉัย**: ประเมินอุณหภูมิกายคู่กับ ANC จาก CBC + Manual Diff (`WBC × (%Neutrophils + %Bands) / 100`) และคัดกรองความเสี่ยงด้วย **MASCC Score** เพื่อแยก High-Risk และ Low-Risk
- **ค่าตัดตัดสินสำคัญ**: Fever ใช้ Oral Temp **≥ 38.3°C** ครั้งเดียว หรือ **≥ 38.0°C นาน ≥ 1 ชม.**; Neutropenia ใช้ **ANC < 500 cells/µL** (หรือ `< 1,000` ที่คาดลด `< 500` ใน 48 ชม.; Profound `< 100`); High-Risk ใช้ **MASCC < 21** หรือ **ANC ≤ 100 > 7 วัน**

### 1. เกณฑ์วินิจฉัย Febrile Neutropenia (IDSA / NCCN 2025)
| องค์ประกอบ | เกณฑ์ตัวเลข (Formal Cutoff) | รายละเอียดและสูตรคำนวณ |
|---|---|---|
| **Fever (ไข้)** | Oral Temp **≥ 38.3°C (101°F)** ครั้งเดียว หรือ **≥ 38.0°C (100.4°F)** นาน **≥ 1 ชั่วโมง** | หลีกเลี่ยงการวัดไข้ทางทวารหนัก |
| **Neutropenia** | **ANC < 500 cells/µL** (หรือ `< 1,000` ที่คาดว่าจะลด `< 500` ใน 48 ชม.) | `ANC = WBC × (%Neutrophils + %Bands) / 100` |
| **Profound Neutropenia** | **ANC < 100 cells/µL** | ความเสี่ยง Bacteremia และอัตราเสียชีวิตสูง จัดเป็น High-Risk เสมอ |

### 2. Risk Stratification (แยกกลุ่ม Admit IV vs พิจารณา OPD)
| เกณฑ์ | High-Risk (Admit + IV ATB ทุกราย) | Low-Risk (พิจารณา PO + 4h Obs เมื่อครบทุกข้อ) |
|---|---|---|
| **MASCC Score** | **< 21 คะแนน** | **≥ 21 คะแนน** (และ CISNE low risk ใน solid tumor) |
| **คาดการณ์ระยะ Neutropenia** | **> 7 วัน** และ/หรือ **ANC ≤ 100 cells/µL** | **≤ 7 วัน** |
| **อาการร่วม / โรคมะเร็ง** | Acute leukemia, Post-HSCT, Hypotension, Pneumonia, Severe mucositis, Abdominal pain, Neuro change, CrCl < 30, ตับวาย | Solid tumor, สัญญาณชีพปกติ, กินยาได้, มีผู้ดูแลและสามารถมา รพ.ได้ภายใน 1 ชม. |

### แผนภูมิวินิจฉัยและคัดกรองความเสี่ยง Febrile Neutropenia (NCCN / IDSA)
```mermaid
flowchart TD
    A["ผู้ป่วยเคมีบำบัดมีไข้ >= 38.3C หรือ >= 38.0C นาน >= 1 ชม."] --> B["เจาะ CBC Diff + Hemoculture 2 sets ทันที - เป้า Door-to-ATB <= 1 ชม."]
    B --> C{"ANC < 500 หรือคาดว่าจะ < 500 ใน 48 ชม.?"}
    C -->|"ไม่ใช่ / No"| D["ประเมินการติดเชื้อทั่วไปตามระบบ - ไม่ใช่ FN"]
    C -->|"ใช่ / Yes"| E{"High-Risk: MASCC < 21 หรือ ANC <= 100 > 7 วัน หรือ Shock / Leukemia / Organ Dysfunction?"}
    E -->|"ใช่ / Yes"| F{"แพ้ Beta-Lactam รุนแรง Anaphylaxis / SJS?"}
    F -->|"ไม่ใช่ / No"| G["Admit + IV Monotherapy: Cefepime / Pip-Tazo / Meropenem +/- Vancomycin ตามข้อบ่งชี้"]
    F -->|"ใช่ / Yes"| H["Admit + Aztreonam + Vancomycin หรือ Ciprofloxacin + Clindamycin / Vancomycin"]
    E -->|"ไม่ใช่ / No"| I["Low-Risk MASCC >= 21: Ciprofloxacin + Amox-Clav PO หรือ Cipro + Clinda หากแพ้ Penicillin + สังเกตอาการ >= 4 ชม."]
```

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **CBC with Manual Differential (คำนวณ ANC)** — ยืนยัน `ANC < 500 cells/µL` (`< 100` = Profound) พร้อมดูระดับ Hb/Platelet (ไม่ควรรอผลนานเกิน 30–60 นาทีก่อนเริ่มยาในรายอาการหนัก)
- [ ] **Hemoculture 2 Sets (เจาะก่อนให้ ATB ทันที)** — หากมี Central line หรือ Port-a-Cath ให้เจาะ 1 set จากสายและ 1 set จาก Peripheral เพื่อคำนวณ Differential Time to Positivity (DTTP)
- [ ] **Serum Lactate + VBG** — ส่งในทุกรายที่มี Tachycardia, Hypotension, ซึม หรือหายใจเหนื่อย

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **Chest X-Ray** — ส่งเมื่อมีอาการทางเดินหายใจหรือกลุ่ม High-Risk ที่ Admit (CXR อาจยังปกติในระยะแรกเพราะไม่มีเม็ดเลือดขาวสร้าง infiltrate หากไข้ไม่ลงพิจารณา HRCT Chest)
- [ ] **Urinalysis & Urine Culture** — ผู้ป่วย Neutropenia อาจไม่พบ Pyuria แม้จะมีการติดเชื้อทางเดินปัสสาวะจริง
- [ ] **Targeted Cultures** — ส่ง Sputum, Stool (*C. difficile* หากท้องเสีย), Skin lesion swab/biopsy และ Respiratory viral panel ตามอาการ

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **BUN / Cr (คำนวณ CrCl), Electrolytes, LFT (AST/ALT/TB)** — ประเมิน Organ dysfunction และปรับขนาด **Cefepime** / **Vancomycin** ตามค่าไต (ลดเสี่ยง Cefepime neurotoxicity เมื่อ `CrCl < 60`)
- [ ] **HRCT Chest + Serum Galactomannan** — ส่งเมื่อไข้ยังไม่ลงนาน ≥ 4–7 วัน เพื่อคัดกรอง Invasive Fungal Infection (Aspergillosis)

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **Door-to-Antibiotic ≤ 1 ชั่วโมง**: เจาะ Hemoculture 2 sets + CBC แล้วเริ่ม **IV Anti-pseudomonal Beta-lactam** ทันที (ไม่ควรรอผล CBC นานเกิน 30–60 นาทีในผู้ที่เพิ่งได้รับคีโม 7–14 วันและอาการไม่ดี)
- **หลีกเลี่ยงหัตถการทางทวารหนัก**: ห้ามทำ DRE, เหน็บยา หรือวัดไข้ทางทวารหนัก ให้ใช้การตรวจดูภายนอก (Visual inspection) บริเวณ perianal แทน เพื่อลดเสี่ยง Gram-negative bacteremia
- **กรณีแพ้ Beta-Lactam รุนแรง (Anaphylaxis / SJS)**: เลือกใช้ **Aztreonam + Vancomycin** (หรือ **Ciprofloxacin + Clindamycin/Vancomycin** หากไม่มี Aztreonam) ทันที

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
#### Initial Empirical Antibiotics — High-Risk IV & Low-Risk Oral (NCCN 2025 / IDSA)
| ยา / สูตรยา | ระดับคำแนะนำ (Line of Therapy) | ขนาดยา (Adult — Normal Renal Function) | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวังสำคัญ |
|---|---|---|---|---|
| **Cefepime** | 1st-Line (High-Risk IV) | **2 g IV q8h** (Extended infusion 3 ชม. ในรายวิกฤต) | High-Risk FN ทั่วไป คลุม *Pseudomonas* ได้ดี | ปรับขนาดเมื่อ `CrCl < 60` เพื่อป้องกัน Cefepime neurotoxicity (ซึม/ชัก) |
| **Piperacillin-Tazobactam** | 1st-Line (High-Risk IV) | **4.5 g IV q6h** (Extended infusion 3–4 ชม.) | High-Risk FN ที่มีอาการช่องท้อง (Typhlitis), Perianal cellulitis หรือ Severe mucositis | ระวังความเสี่ยง AKI เมื่อใช้ร่วมกับ Vancomycin |
| **Meropenem** | 1st-Line (Shock / ESBL) | **1 g IV q8h** (Extended infusion 3 ชม.) | Septic shock, ประวัติติดเชื้อ ESBL หรือสงสัย Melioidosis ในไทย | ปรับขนาดเมื่อ `CrCl < 50` |
| **Ceftazidime** | 2nd-Line / Thai Option (IV) | **2 g IV q8h** | บริบท รพ.ไทยที่ไม่มี Cefepime/Pip-Tazo และไม่มี mucositis | คลุม Gram-positive ได้น้อย (ระวัง Viridans streptococci ใน severe mucositis) |
| **Aztreonam + Vancomycin** | Alternative (แพ้ Beta-Lactam รุนแรง — IV) | **Aztreonam 2 g IV q8h** + **Vancomycin 15–20 mg/kg q8–12h** (load **25–30**) | High-Risk ที่แพ้ Penicillin / Beta-lactam แบบรุนแรง (Anaphylaxis / SJS) | หลีกเลี่ยง Aztreonam เฉพาะกรณีแพ้ Ceftazidime (side chain เหมือนกัน); ติดตาม Vanco trough/AUC |
| **Ciprofloxacin + Clindamycin (หรือ + Vancomycin)** | Alternative (แพ้ Beta-Lactam — IV) | **Ciprofloxacin 400 mg IV q8–12h** + **Clindamycin 600 mg IV q8h** (หรือ Vancomycin) | แพ้ Beta-lactam รุนแรง เมื่อไม่มี Aztreonam และไม่ได้กิน FQ prophylaxis อยู่เดิม | ห้ามใช้หากผู้ป่วยกิน Fluoroquinolone prophylaxis อยู่ก่อน |
| **Vancomycin (Adjunct)** | Conditional 1st-Line (เสริมตามข้อบ่งชี้) | **25–30 mg/kg IV load** → **15–20 mg/kg q8–12h** | เฉพาะเมื่อมี Shock, Catheter infection, SSTI/Severe mucositis, Severe pneumonia, ประวัติ MRSA/GPC | ไม่ควรให้เป็นประจำทุกราย และให้หยุดภายใน **48 ชม.** หากผลเพาะเชื้อไม่พบ MRSA/Resistant GPC |
| **Ciprofloxacin + Amoxicillin-Clavulanate** | 1st-Line (Low-Risk Oral) | **Cipro 500–750 mg PO q12h** + **Amox-Clav 875/125 mg PO q12h** | Low-Risk (`MASCC ≥ 21`) Solid tumor, V/S ปกติ, กินยาได้, ไม่ได้กิน FQ prophylaxis | สังเกตอาการใน ER อย่างน้อย **4 ชั่วโมง** หลังกินยาเม็ดแรก |
| **Ciprofloxacin + Clindamycin (PO)** | Alternative (Low-Risk Oral แพ้ Penicillin) | **Cipro 500–750 mg PO q12h** + **Clindamycin 300–450 mg PO q8h** | Low-Risk (`MASCC ≥ 21`) ที่แพ้ Penicillin | เฝ้าระวังท้องเสีย/*C. difficile* และห้ามใช้หากกิน FQ prophylaxis อยู่เดิม |

#### Persistent Fever ≥ 4–7 วัน (Empirical Antifungal)
| รายการ | ระดับคำแนะนำ (Line of Therapy) | ขนาดยา / แนวทาง (Adult) | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวังสำคัญ |
|---|---|---|---|---|
| **Empirical Antifungal (Voriconazole / L-AmB / Caspofungin)** | 1st-Line (ไข้ไม่ลง ≥ 4–7 วัน) | เริ่มตามผล HRCT/Galactomannan (ปรึกษา ID/Heme) | High-Risk Prolonged Neutropenia ที่ไข้ไม่ลง ≥ 4–7 วันหลังได้ IV ATB | หากไข้ไม่ลงที่ 48–72 ชม. แต่อาการคงที่ ยังไม่จำเป็นต้องรีบเปลี่ยน ATB (ค่าเฉลี่ยไข้ลง 2–5 วัน) |

### 3. Non-Pharmacologic & Procedures
- **Reverse Isolation & Hygiene**: ล้างมือเคร่งครัด หลีกเลี่ยงอาหารดิบหรือผักผลไม้สดที่ไม่ปอกเปลือก และแยกห้องหากมีผู้ป่วยติดเชื้อทางเดินหายใจใกล้เคียง
- **Catheter / Source Removal**: พิจารณาถอดสายสวน (Port/PICC) หากติดเชื้อรุนแรง เกิด Septic shock เชื้อรา หรือ *S. aureus*
- **Low-Risk ER Observation**: ผู้ป่วย Low-Risk ที่ได้รับยา PO ต้องสังเกตอาการใน ER **อย่างน้อย 4 ชั่วโมง** หลังกินยาเม็ดแรก

### 4. Supportive Care
- **Therapeutic Filgrastim (G-CSF — ไม่ให้ Routine)**: ขนาด **5 mcg/kg SC OD** จน ANC ฟื้นตัว พิจารณาเฉพาะกลุ่มเสี่ยงสูง ได้แก่ `ANC < 100` คาดนาน `> 10 วัน`, อายุ `> 65 ปี`, Pneumonia, Septic shock หรือ Invasive fungal infection
- **Sepsis Resuscitation & Renal Dosing**: ให้สารน้ำ/Vasopressor ตาม Sepsis Bundle และปรับขนาด **Cefepime** (`CrCl < 60`), **Meropenem** (`CrCl < 50`) และ **Vancomycin** ตามค่าไตเสมอ

### 5. Monitoring & Lab Follow-up
- **48-Hour Stewardship Review**: หยุด **Vancomycin** ภายใน **48 ชม.** หากเพาะเชื้อไม่พบ MRSA/GPC และหากไข้ยังไม่ลงที่ 48–72 ชม. แต่อาการคงที่ ไม่ต้องรีบเปลี่ยน ATB
- **4–7 Day Persistent Fever Workup**: ส่ง **HRCT Chest + Serum Galactomannan** หากไข้ยังสูงต่อเนื่อง ≥ 4–7 วันในกลุ่ม High-Risk
- **เกณฑ์หยุดยาปฏิชีวนะ**: หยุดยาเมื่อ `ANC ≥ 500` และไม่มีไข้ `≥ 48 ชม.` หรือตามแนวทาง ECIL/NCCN พิจารณาหยุดใน Unexplained fever ที่อาการคงที่ เพาะเชื้อไม่ขึ้น และไข้ลงสนิท `≥ 72 ชม.` ภายใต้การดูแลใกล้ชิดของ Hematology

## Red Flags & Immediate Stabilization

- **Oncologic Emergency — Door-to-Antibiotic ≤ 1 ชั่วโมง**: ผู้ป่วยที่ได้รับยาเคมีบำบัดในช่วง 7–14 วันก่อนหน้า (Nadir period) แล้วมีไข้ ไม่ควรรอผล CBC นานเกิน 30–60 นาที หากอาการไม่ดีหรือช็อก ให้เจาะเลือดแล้วเริ่ม IV Anti-pseudomonal antibiotic ทันที
- **ห้ามทำ Digital Rectal Exam (DRE), เหน็บยา หรือวัดไข้ทางทวารหนัก**: เสี่ยงต่อเยื่อบุฉีกขาดและเกิด Gram-negative bacteremia รุนแรง ให้ใช้วิธีตรวจดูด้วยตาเปล่า (Visual inspection) บริเวณ perianal ว่ามีบวม แดง หรือกดเจ็บ (Perianal cellulitis) แทน
- **Septic Shock / Hypotension**: จัดการตาม Sepsis Hour-1 Bundle และพิจารณาเพิ่ม **Vancomycin** กับ **Aminoglycoside (Amikacin)** หรือใช้ **Meropenem** เป็นแกนหลัก

## Disposition & Follow-up

- **Reverse Isolation / Infection Control**: ล้างมือเคร่งครัด หลีกเลี่ยงอาหารดิบและผักผลไม้สดไม่ปอกเปลือก แยกห้องหากมีผู้ติดเชื้อทางเดินหายใจใกล้เคียง
- **การหยุดยาปฏิชีวนะ**:
  - **แบบมาตรฐาน (IDSA/NCCN)**: ให้ต่อจน **ANC ≥ 500** และไม่มีไข้ ≥ 48 ชม. หรือครบระยะการรักษาของแหล่งติดเชื้อที่พบ
  - **แนวทาง Stewardship (ECIL / NCCN updated)**: ในกลุ่ม Unexplained fever ที่อาการคงที่ เพาะเชื้อไม่ขึ้น และไข้ลงสนิท ≥ 72 ชม. อาจพิจารณาหยุด IV ATB หรือ step-down เป็น prophylaxis แม้ ANC ยัง < 500 ภายใต้การดูแลของแพทย์โลหิตวิทยา

## What's New & Changelog

- **NCCN 2025/2026 & ECIL Stewardship Updates**:
  - ย้ำเป้าหมาย **Time-to-antibiotic ≤ 1 ชม.** และการให้ Beta-lactam แบบ Prolonged infusion ในผู้ป่วยวิกฤต
  - ส่งเสริม Antimicrobial Stewardship โดยหยุด Vancomycin ภายใน 48 ชม. หากไม่พบเชื้อดื้อยา และพิจารณา De-escalation หรือหยุดยาเร็วขึ้นในกลุ่ม Unexplained FN ที่ไข้ลงและอาการคงที่ เพื่อลดเชื้อดื้อยาและ *C. difficile*

## Thai CPG & Local Context

- **เชื้อดื้อยาในไทย**: ประเทศไทยมีอัตราการดื้อยาของ Gram-negative (ESBL-producing *E. coli* / *K. pneumoniae*) ค่อนข้างสูง ในผู้ป่วย FN ที่มีประวัติเคยติดเชื้อ ESBL หรือมาด้วย Septic shock แนะนำให้เลือก **Meropenem** เป็นด่านแรกแทน Cefepime หรือ Ceftazidime
- **บัตรเตือนเม็ดเลือดขาวต่ำ (Neutropenia Alert Card)**: ผู้ป่วยเคมีบำบัดใน รพ.ไทยหลายรายมีบัตรเตือนนี้ หากผู้ป่วยยื่นบัตรที่จุดคัดกรอง ER ต้องจัดเข้า Fast Track เจาะเลือดและให้ยาภายใน 1 ชม. ทันที

## Clinical Pearls & Pitfalls

- **Pearl**: ในผู้ป่วย Neutropenia อาการแสดงของการอักเสบ เช่น บวม แดง หนอง CXR infiltrate หรือ Pyuria จะน้อยกว่าคนปกติมากเนื่องจากไม่มีเม็ดเลือดขาว บางครั้งอาการไข้หรือเจ็บเพียงเล็กน้อยอาจเป็นสัญญาณเดียวของ Necrotizing infection หรือ Typhlitis (Neutropenic enterocolitis)
- **Pitfall 1**: การรอผล CBC จากห้องแล็บนานถึง 2 ชั่วโมงก่อนสั่งยาปฏิชีวนะอาจทำให้ผู้ป่วยเข้าสู่ Septic shock หากประวัติชัดเจนว่าเพิ่งได้คีโมมา 7–14 วันและมีไข้ ให้เจาะ Hemoculture แล้วเริ่ม IV ATB ภายใน 1 ชม. ทันที
- **Pitfall 2**: การลืมตรวจช่องปาก (Severe mucositis), บริเวณสายสวน (Port/PICC) และดูบริเวณ Perianal (โดยไม่ทำ DRE) เป็น 3 แหล่งติดเชื้อที่มักถูกมองข้ามได้บ่อย
