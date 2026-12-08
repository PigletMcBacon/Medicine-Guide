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
lastReviewed: "2026-12-08"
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

## Red Flags & Immediate Stabilization

- **Oncologic Emergency — Door-to-Antibiotic ≤ 1 ชั่วโมง!**
  - ผู้ป่วยที่ได้ยาเคมีบำบัดในช่วง 7–14 วันก่อนหน้า (Nadir period) แล้วมีไข้ → **อย่ารอผล CBC นานเกิน 30–60 นาที** หากอาการไม่ดีหรือช็อก ให้เจาะเลือดแล้วสตาร์ท IV Anti-pseudomonal antibiotic ทันที!
- **ห้ามทำ Digital Rectal Exam (DRE), ห้ามเหน็บยาทางทวาร และห้ามวัดไข้ทางทวารหนัก** (เสี่ยงเยื่อบุฉีกขาดและเกิด Gram-negative bacteremia รุนแรง!) — ให้ **ดูด้วยตาเปล่า (Visual inspection)** บริเวณ perianal ว่ามีแดง/บวม/กดเจ็บ (Perianal cellulitis) แทน
- **Septic Shock / Hypotension**: จัดการตาม Sepsis Hour-1 Bundle + พิจารณาเพิ่ม **Vancomycin** และ **Aminoglycoside (Amikacin)** หรือใช้ **Meropenem** เป็นแกนหลัก

## Diagnostic Criteria & Differential Diagnosis

### เกณฑ์วินิจฉัย Febrile Neutropenia (IDSA / NCCN)
1. **Fever**: อุณหภูมิทางปากครั้งเดียว **≥ 38.3°C (101°F)** หรือ **≥ 38.0°C (100.4°F)** ต่อเนื่องนาน **≥ 1 ชั่วโมง**
2. **Neutropenia**: **ANC < 500 cells/µL** *(หรือ ANC < 1,000 ที่คาดว่าจะลดลงต่ำกว่า 500 ภายใน 48 ชั่วโมง)*
   - $\text{ANC} = \text{WBC} \times \frac{\%\text{Neutrophils} + \%\text{Bands}}{100}$
   - **Profound Neutropenia**: `ANC < 100 cells/µL` (ความเสี่ยงติดเชื้อและเสียชีวิตสูงมาก!)

### Risk Stratification (แยกกลุ่ม Admit IV vs พิจารณา OPD)
| เกณฑ์ | High-Risk (ต้อง Admit + IV ATB ทุกราย) | Low-Risk (พิจารณา PO + 4h Obs เฉพาะเมื่อครบทุกข้อ) |
|---|---|---|
| **MASCC Score** | **< 21 คะแนน** | **≥ 21 คะแนน** (และ CISNE low risk ใน solid tumor) |
| **คาดการณ์ระยะ Neutropenia** | **> 7 วัน** และ/หรือ **ANC ≤ 100** | ≤ 7 วัน |
| **อาการร่วม / โรคมะเร็ง** | Acute leukemia, Post-HSCT, Hypotension, Pneumonia, Severe mucositis, Abdominal pain, Neuro change, CrCl < 30, ตับวาย | Solid tumor, สัญญาณชีพปกติ, กินยาได้, มีญาติดูแลและมา รพ.ได้ใน 1 ชม. |

## Lab & Imaging Workup

- [ ] **CBC with Manual Differential (คำนวณ ANC)** — ยืนยันภาวะ Neutropenia และดูระดับ Hb/Platelet (อาจต้องเติมเลือด/เกล็ดเลือด)
- [ ] **Hemoculture 2 Sets (ก่อนให้ยาปฏิชีวนะ)** — หากมี Central line / Port-a-Cath ให้เจาะ **1 set จากสาย + 1 set จาก Peripheral** เพื่อคำนวณ Differential Time to Positivity (DTTP)
- [ ] **BUN / Cr, Electrolytes, LFT (AST/ALT/TB)** — ประเมิน Organ dysfunction และคำนวณ CrCl ปรับขนาดยา
- [ ] **Serum Lactate** — ส่งทุกรายที่มี Tachycardia, Hypotension หรือดูซึม/เหนื่อย
- [ ] **Urinalysis & Urine Culture** — *หมายเหตุ: ผู้ป่วย Neutropenia อาจ **ไม่มี Pyuria (WBC ในปัสสาวะน้อย)** แม้จะมี UTI จริง!*
- [ ] **Chest X-Ray** — ส่งเมื่อมีอาการทางเดินหายใจหรือในผู้ป่วย High-risk ที่ Admit *(CXR อาจปกติในระยะแรกเพราะไม่มีเม็ดเลือดขาวไปสร้าง infiltrate — หากสงสัยให้พิจารณา CT Chest)*
- [ ] **Targeted Cultures** — Sputum, Stool (*C. difficile* หากท้องเสีย), Skin lesion swab/biopsy, Respiratory viral panel

## Treatment & Practical Order Set

### 1. Initial Empirical IV Monotherapy (High-Risk FN — ภายใน ≤ 1 ชั่วโมง)
| ยา First-Line (เลือก 1 ตัว) | ขนาดยา (Adult — Normal Renal Function) | จุดเด่น / ข้อควรระวัง |
|---|---|---|
| **Cefepime** *(Preferred ในหลายสถาบัน)* | **2 g IV q8h** (Extended infusion 3 ชม. ในรายวิกฤต) | คลุม *Pseudomonas* ดีมาก; **ระวัง Cefepime neurotoxicity (ซึม/ชัก)** หากไม่ปรับขนาดใน CrCl < 60! |
| **Piperacillin-Tazobactam** | **4.5 g IV q6h** (Extended infusion 3–4 ชม.) | คลุม Anaerobes ดีเยี่ยม → **เหมาะมากหากมีช่องท้อง/Perianal/Severe mucositis** |
| **Meropenem** | **1 g IV q8h** (Extended infusion 3 ชม.) | เลือกใช้ทันทีหาก **Septic shock**, มีประวัติติดเชื้อ **ESBL**, หรือสงสัย **Melioidosis** |
| **Ceftazidime** *(ทางเลือกใน รพ.ไทย)* | **2 g IV q8h** | คลุม Gram-positive ได้น้อยกว่าตัวอื่น — ระวังหากสงสัย Viridans streptococci / Mucositis |

### 2. ข้อบ่งชี้ในการเพิ่ม Vancomycin ตั้งแต่แรก (ห้ามให้ Routine ทุกราย!)
เพิ่ม **Vancomycin 25–30 mg/kg IV loading → 15–20 mg/kg q8–12h** เฉพาะเมื่อมีข้อใดข้อหนึ่ง:
1. Hemodynamic instability / Septic shock
2. สงสัย **Catheter-related infection** (บวมแดงหนองรอบ Port/PICC/Central line หรือหนาวสั่นหลังล้างสาย)
3. **Skin / Soft tissue infection** หรือ **Severe mucositis**
4. Pneumonia ที่รุนแรง หรือมีประวัติ **MRSA colonization** / ผลเบื้องต้นขึ้น Gram-positive cocci
*(หากผล Hemoculture 48 ชม. ไม่พบ MRSA/Resistant Gram-positive → **ต้องหยุด Vancomycin ทันที!**)*

### 3. Low-Risk Oral Regimen (เฉพาะ MASCC ≥ 21 ที่ผ่านเกณฑ์ครบ)
- **Ciprofloxacin 500–750 mg PO q12h** + **Amoxicillin-Clavulanate 875/125 mg PO q12h** (สังเกตอาการใน ER อย่างน้อย **4 ชั่วโมง** หลังกินยาเม็ดแรก!)

### 4. การดูแลกรณีไข้ไม่ลง (Persistent Fever ≥ 4–7 วัน) & G-CSF
- **ไข้ไม่ลงที่ 48–72 ชม. แต่อาการคงที่**: **ไม่ต้องรีบเปลี่ยนยาปฏิชีวนะ** หากไม่มีหลักฐานการติดเชื้อใหม่ (ค่าเฉลี่ยไข้ลงใน FN ใช้เวลา 2–5 วัน!)
- **ไข้ไม่ลง ≥ 4–7 วัน (ใน High-risk prolonged neutropenia)**: ส่ง **HRCT Chest** + **Serum Galactomannan** และเริ่ม **Empirical Antifungal** (เช่น Voriconazole / Liposomal Amphotericin B / Caspofungin)
- **Therapeutic G-CSF (Filgrastim 5 mcg/kg SC OD)**: ไม่แนะนำให้ routine ใน FN ทุกราย พิจารณาเฉพาะกลุ่มเสี่ยงสูงต่อภาวะแทรกซ้อน (เช่น ANC < 100 คาดว่าจะนาน > 10 วัน, อายุ > 65 ปี, Pneumonia, Hypotension, Invasive fungal infection)

## Disposition & Follow-up

- **Reverse Isolation / Infection Control**: ล้างมือเคร่งครัด, หลีกเลี่ยงอาหารดิบ/ผักผลไม้สดที่ไม่ปอกเปลือก, แยกห้องหากมีผู้ป่วยติดเชื้อระบบทางเดินหายใจใกล้เคียง
- **การหยุดยาปฏิชีวนะ**:
  - แบบมาตรฐาน (IDSA/NCCN): ให้ต่อจน **ANC ≥ 500** และไม่มีไข้ ≥ 48 ชม. (หรือครบ course ของแหล่งติดเชื้อที่พบ)
  - แนวทาง Stewardship (ECIL / NCCN updated): ในผู้ป่วย **Unexplained fever** ที่อาการคงที่, เพาะเชื้อไม่ขึ้น และไข้ลงสนิท ≥ 72 ชม. อาจพิจารณาหยุด IV ATB (หรือ step-down เป็น prophylaxis) แม้ ANC ยัง < 500 ภายใต้การดูแลใกล้ชิดของแพทย์โลหิตวิทยา

## What's New & Changelog

- **NCCN 2025/2026 & ECIL Stewardship Updates**:
  - ย้ำความสำคัญของ **Time-to-antibiotic ≤ 1 ชม.** และการให้ Beta-lactam แบบ **Prolonged infusion** ในผู้ป่วยวิกฤต
  - ส่งเสริม **Antimicrobial Stewardship**: หยุด Vancomycin ภายใน 48 ชม. หากไม่พบเชื้อดื้อยา และพิจารณา De-escalation/หยุดยาเร็วขึ้นในกลุ่ม Unexplained FN ที่ไข้ลงและอาการคงที่ เพื่อลดเชื้อดื้อยาและ *C. difficile*

## Thai CPG & Local Context

- ประเทศไทยมีอัตราการดื้อยาของ Gram-negative (**ESBL-producing *E. coli* / *K. pneumoniae***) ค่อนข้างสูง — ในผู้ป่วย FN ที่มีประวัติเคยติดเชื้อ ESBL หรือมาด้วย **Septic shock** แนะนำเลือก **Meropenem** เป็นด่านแรกแทน Cefepime/Ceftazidime
- ผู้ป่วยที่ทำเคมีบำบัดใน รพ.ไทยหลายรายจะได้รับ "บัตรเตือนเม็ดเลือดขาวต่ำ" (Neutropenia Alert Card) — หากผู้ป่วยยื่นบัตรนี้ที่จุดคัดกรอง ER ต้องจัดเข้า **Fast Track** เจาะเลือดและให้ยาภายใน 1 ชม. ทันที!

## Clinical Pearls & Pitfalls

- **Pearl**: ในผู้ป่วย Neutropenia อาการแสดงของการอักเสบ (บวม แดง หนอง CXR infiltrate, Pyuria) จะ **น้อยกว่าคนปกติมาก** เพราะไม่มีเม็ดเลือดขาว — บางครั้ง **"ไข้"** หรือ **"เจ็บเพียงเล็กน้อย"** อาจเป็นสัญญาณเดียวของ Necrotizing infection หรือ Typhlitis (Neutropenic enterocolitis)!
- **Pitfall 1**: มัวรอผล CBC จากห้องแล็บนาน 2 ชั่วโมงกว่าจะสั่งยาปฏิชีวนะ ทำให้ผู้ป่วยเข้าสู่ Septic shock — หากประวัติชัดเจนว่าเพิ่งได้คีโมมา 7–14 วันและมีไข้ ให้เจาะ Hemoculture แล้วสตาร์ท IV ATB ภายใน 1 ชม. ทันที
- **Pitfall 2**: ลืมตรวจช่องปาก (Severe mucositis), บริเวณสายสวน (Port/PICC) และดูบริเวณ Perianal (ห้ามล้วง DRE!) ซึ่งเป็น 3 แหล่งติดเชื้อที่ถูกมองข้ามบ่อยที่สุด
