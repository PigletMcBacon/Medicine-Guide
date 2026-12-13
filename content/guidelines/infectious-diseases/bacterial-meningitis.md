---
id: bacterial-meningitis
slug: bacterial-meningitis
title: "Acute Bacterial Meningitis"
titleTh: "โรคเยื่อหุ้มสมองอักเสบจากแบคทีเรียเฉียบพลัน"
specialty: infectious-diseases
aliases: ["Meningitis", "Bacterial Meningitis", "S. suis", "LP", "CSF", "เยื่อหุ้มสมองอักเสบ", "ไข้หูดับ", "คอแข็ง"]
setting: ["ER", "IPD", "ICU"]
urgency: emergency
guidelineOrg: "ESCMID & IDSA"
guidelineYear: 2024
thaiCpg: "IDAT / Neurological Society of Thailand Bacterial Meningitis CPG"
thaiCpgYear: 2022
lastReviewed: "2026-12-13"
nextReviewDue: "2027-12-08"
status: current
calculators: ["crcl"]
drugs: ["Dexamethasone", "Ceftriaxone (Meningeal Dose)", "Vancomycin", "Ampicillin", "Meropenem", "Cefepime"]
labs: ["Hemoculture 2 sets (ก่อนให้ ATB!)", "Lumbar Puncture (OP, Cell Count/Diff, Glucose + Paired DTX, Protein, Gram Stain, C/S, PCR)", "Non-Contrast CT Brain (เฉพาะเข้าเกณฑ์ IDSA)", "CBC, BUN/Cr, Electrolytes (SIADH!), Coagulogram"]
symptoms: ["fever", "severe headache", "neck stiffness", "photophobia", "altered mental status", "hearing loss", "ไข้สูง", "ปวดหัวรุนแรง", "คอแข็ง", "ซึมสับสน", "หูดับ (S. suis)"]
summary: "ภาวะฉุกเฉินทางระบบประสาท: Door-to-ATB ≤1 ชม., ฉีด Dexamethasone 10 mg IV ก่อน/พร้อม ATB โดสแรก, เกณฑ์ทำ CT ก่อน LP, สูตร Ceftriaxone 2 g q12h + Vancomycin ± Ampicillin และบริบทไข้หูดับ (S. suis) ในไทย"
sources:
  - id: escmid-meningitis
    label: "ESCMID Guideline"
    org: "ESCMID"
    year: 2016
    title: "ESCMID Guideline: Diagnosis and Treatment of Acute Bacterial Meningitis"
    url: "https://pubmed.ncbi.nlm.nih.gov/27062097/"
    region: international
  - id: idsa-meningitis
    label: "IDSA Guideline"
    org: "IDSA"
    year: 2017
    title: "IDSA Clinical Practice Guidelines for Healthcare-Associated & Community Bacterial Meningitis"
    url: "https://pubmed.ncbi.nlm.nih.gov/28203777/"
    region: international
changelog:
  - year: 2024
    summary: "ย้ำ Door-to-ATB ≤1 ชม. โดยห้ามรอผล CT/LP, สนับสนุน Multiplex Meningitis PCR Panel และย้ำบทบาท Dexamethasone ลดอัตราหูหนวกถาวรใน S. pneumoniae และ S. suis ในไทย"
references: []
---

## Red Flags & Immediate Stabilization

- **Door-to-Antibiotic ≤ 1 ชั่วโมง**: ห้ามชะลอยาปฏิชีวนะเพื่อรอทำ CT Brain หรือ Lumbar Puncture เด็ดขาด
- **ลำดับเมื่อต้องทำ CT ก่อน LP**: เจาะ Hemoculture 2 sets → ฉีด `Dexamethasone 10 mg IV` → สตาร์ท `Ceftriaxone + Vancomycin` (± Ampicillin) ทันที แล้วค่อยไป CT และเจาะ LP
- **จังหวะให้ Dexamethasone**: ฉีดก่อน (15–20 นาที) หรือพร้อมกับยาปฏิชีวนะโดสแรกเสมอ เพื่อลดอัตราตายและภาวะหูหนวกถาวร
- **Droplet Isolation**: แยกห้องทันทีใน 24 ชม. แรก หากสงสัย *N. meningitidis* (เช่น มีผื่นจุดเลือดออก Petechiae/Purpura)

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **วินิจฉัยจากอะไร**: อาการไข้ + ปวดศีรษะรุนแรง + คอแข็ง/ซึมสับสน ยืนยันด้วย **Lumbar Puncture (CSF Analysis, Gram Stain, Culture, Multiplex PCR)** และ **Hemoculture 2 sets** (บวก 50–80%)
- **ค่า Cutoff ยืนยันโรค**: **CSF WBC > 500–1,000 cells/µL (PMN > 80%)**, **CSF Glucose < 40 mg/dL** (**CSF/Blood Glucose Ratio < 0.4**), **CSF Protein > 100–500 mg/dL**, Opening Pressure **> 20–30 cmH₂O**

### Diagnostic & Triage Flowchart (IDSA / ESCMID)
```mermaid
flowchart TD
    A["Suspected Acute Bacterial Meningitis"] --> B["STAT Hemoculture 2 sets + Check IDSA CT Criteria"]
    B --> C{"Any IDSA CT Criterion? GCS < 15 / Focal Deficit / Papilledema / New Seizure / Immunocompromised / CNS History"}
    C -->|"No"| D["Immediate Lumbar Puncture + Paired Blood Glucose"]
    D --> E["Dexamethasone 10 mg IV + Empiric Meningeal ATB within 1 hr"]
    C -->|"Yes"| F["STAT Dexamethasone 10 mg IV + Empiric Meningeal ATB FIRST"]
    F --> G["Non-Contrast CT Brain"]
    G --> H{"Mass Effect or Herniation?"}
    H -->|"No"| I["Perform Lumbar Puncture"]
    H -->|"Yes"| J["Defer LP + Neuro ICU / Neurosurgery Consult"]
    I --> K{"CSF: PMN > 80% / Glucose < 40 / Ratio < 0.4 / Protein > 100"}
    E --> K
    K -->|"Yes"| L["Continue Targeted Meningeal ATB + Tailor by C/S & PCR"]
    K -->|"No - Lymphocytic"| M["Evaluate Viral HSV/JE vs TB vs Fungal Meningitis"]
```

### ข้อบ่งชี้ที่ต้องทำ CT Brain ก่อน Lumbar Puncture (IDSA Formal Criteria)
| ข้อบ่งชี้ (IDSA Criteria) | เกณฑ์จำเพาะ | การจัดการก่อนทำ CT |
|---|---|---|
| ภูมิคุ้มกันบกพร่องรุนแรง | HIV/AIDS, ได้ยากดภูมิคุ้มกัน, Post-transplant | ให้ Dexamethasone + IV ATB ทันทีก่อนส่ง CT |
| ประวัติโรคทางสมองเดิม | Mass lesion, Stroke, Focal CNS infection | ให้ Dexamethasone + IV ATB ทันทีก่อนส่ง CT |
| ชักใหม่ (New-onset Seizure) | ชักภายใน 1 สัปดาห์ก่อนมารพ. | คุมชัก + ให้ Dexamethasone + IV ATB ก่อน CT |
| Papilledema | ตรวจ Fundus พบ Optic disc บวม | ให้ Dexamethasone + IV ATB ก่อน CT |
| ระดับความรู้สึกตัวผิดปกติ | GCS < 15 หรือซึมสับสนชัดเจน | ปกป้องทางเดินหายใจ + ให้ยา ก่อน CT |
| Focal Neurologic Deficit | แขนขาอ่อนแรงครึ่งซีก, Cranial nerve palsy, Gaze palsy | ให้ Dexamethasone + IV ATB ก่อน CT |

### ตารางแปลผลน้ำไขสันหลังและเกณฑ์ตัด (CSF Interpretation Cutoffs)
| พารามิเตอร์ | Normal | Bacterial Meningitis | Viral Meningitis | TB / Fungal Meningitis |
|---|---|---|---|---|
| Opening Pressure | 10–20 cmH₂O | สูงมาก (> 20–30 cmH₂O) | ปกติ–สูงเล็กน้อย (< 25 cmH₂O) | สูงมาก (> 25–30 cmH₂O) |
| WBC (cells/µL) | 0–5 | > 500–1,000+ (PMN > 80%) | 10–500 (Lymphocyte เด่น) | 50–500 (Lymphocyte เด่น) |
| CSF Glucose (mg/dL) | ≥ 45 | ต่ำมาก (< 40 mg/dL) | ปกติ (≥ 45 mg/dL) | ต่ำ (< 40 mg/dL) |
| CSF/Blood Glucose Ratio | ≥ 0.6 | < 0.4 (จำเพาะสูง!) | ≥ 0.5 | < 0.4 |
| CSF Protein (mg/dL) | 15–45 | สูงมาก (> 100–500 mg/dL) | 50–100 mg/dL | สูงมาก (> 100–500 mg/dL) |

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **Hemoculture 2 Sets (เจาะก่อนให้ ATB ทุกราย!)** — บวกถึง 50–80% ช่วยยืนยันเชื้อแม้ต้องให้ยาก่อนเจาะ LP
- [ ] **Paired Blood Glucose (DTX) พร้อมเจาะ LP** — ใช้คำนวณ CSF/Blood Glucose ratio (Bacterial < 0.4)
- [ ] **Non-Contrast CT Brain (เฉพาะเข้าเกณฑ์ IDSA 6 ข้อ)** — ห้ามชะลอ IV Dexamethasone และ ATB เพื่อรอผล CT

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **Lumbar Puncture (CSF Full Panel)** — วัด Opening Pressure (ปกติ 10–20 cmH₂O), Cell Count/Diff (Bacterial WBC > 500–1,000, PMN > 80%), Glucose (< 40; Ratio < 0.4), Protein (> 100–500), Gram Stain, Bacterial C/S และ Multiplex Meningitis PCR
- [ ] **CSF AFB / GeneXpert MTB/RIF & CSF CrAg** — ส่งเพิ่มเมื่อ CSF เป็น Lymphocytic predominance หรือผู้ป่วย HIV/ภูมิคุ้มกันต่ำ

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **CBC + Platelet & Coagulogram (PT/INR, aPTT)** — ประเมินความปลอดภัยก่อน LP (เป้าหมาย Plt ≥ 50,000/µL, INR ≤ 1.5) และคัดกรอง DIC
- [ ] **BUN / Cr + Electrolytes (Na⁺)** — คัดกรอง SIADH (Na⁺ < 135) และคำนวณ CrCl เพื่อปรับขนาด Vancomycin / Beta-lactam

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **นาทีที่ 0–15**: เจาะ **Hemoculture 2 sets** + ประเมิน **IDSA CT Criteria 6 ข้อ**
- **ภายใน ≤ 60 นาที**: ฉีด **Dexamethasone 10 mg IV** ก่อน (15–20 นาที) หรือพร้อมกับ **Empirical Meningeal-Dose IV Antibiotics** โดสแรกทันที (ห้ามรอผล CT หรือ LP!)
- **Droplet Isolation**: แยกผู้ป่วยใน 24 ชม. แรกหากสงสัย *N. meningitidis* (มี Petechiae/Purpura)

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
#### Empirical CNS Penetration Order Set (Adult — ต้องใช้ Meningeal Dose! 1 แถว = 1 ยา)
| ยา (Drug) | Line of Therapy | ขนาดยา (Meningeal Dose) | วิธีให้ / ระยะเวลา | เหมาะกับผู้ป่วยกลุ่มไหน (Patient-Specific Selection) |
|---|---|---|---|---|
| Dexamethasone | Adjunctive (1st-Line) | 10 mg | IV q6h × 4 วัน | ผู้ใหญ่ทุกราย (ให้ก่อน/พร้อม ATB โดสแรก; หยุดถ้าไม่ใช่ *S. pneumoniae / S. suis / H. influenzae*) |
| Ceftriaxone | 1st-Line | 2 g | IV q12h (7–14 วันตามเชื้อ) | Community-acquired ทุกราย คลุม *S. pneumoniae*, *N. meningitidis*, *S. suis* (ไม่ต้องปรับใน CKD) |
| Vancomycin | 1st-Line (คู่ Ceftriaxone) | 15–20 mg/kg (load 25–30) | IV q8–12h (Trough 15–20) | ทุกรายที่สงสัย Pneumococcal/MRSA (ปรับ interval ตาม CrCl และเช็ก trough ก่อนโดส 4) |
| Ampicillin | 1st-Line (Add-on) | 2 g | IV q4h (21 วันหากเป็น *Listeria*) | **บังคับเพิ่ม** ในอายุ ≥ 50 ปี, ตั้งครรภ์, ดื่มสุราหนัก หรือภูมิคุ้มกันต่ำ (ปรับขนาดเมื่อ CrCl < 50) |
| Cefepime | 1st-Line (Healthcare-Assoc.) | 2 g | IV q8h | Post-neurosurgery, Shunt, Head trauma คลุม *P. aeruginosa* (ปรับขนาดตาม CrCl ระวัง Neurotoxicity!) |
| Meropenem | 1st-Line (Healthcare-Assoc.) / 2nd-Line | 2 g | IV q8h | Post-neurosurgery, ESBL risk หรือแพ้ Penicillin แบบไม่รุนแรง (คลุม *Listeria* ได้ด้วย; ปรับตาม CrCl) |
| Moxifloxacin | Alternative (หากแพ้ยา Beta-lactam รุนแรง) | 400 mg | IV OD (คู่ Vancomycin) | แพ้ Penicillin/Cephalosporin รุนแรง (Anaphylaxis/SJS) — ใช้แทน Ceftriaxone คลุม *S. pneumoniae / N. meningitidis* |
| Aztreonam | Alternative (หากแพ้ยา Beta-lactam รุนแรง) | 2 g | IV q6–8h (คู่ Vancomycin) | แพ้ Penicillin รุนแรง (ยกเว้นแพ้ Ceftazidime) — คลุม Gram-negative / *N. meningitidis* (ปรับเมื่อ CrCl < 30) |
| TMP-SMX (Co-trimoxazole) | Alternative (หากแพ้ Penicillin + เสี่ยง *Listeria*) | 5 mg/kg (ส่วน TMP) | IV q6–8h × 21 วัน | แทน Ampicillin ในผู้ป่วยอายุ ≥ 50 ปี/ภูมิคุ้มกันต่ำที่แพ้ Penicillin รุนแรง (ปรับเมื่อ CrCl < 30; หลีกเลี่ยงไตรมาส 1/3 ของการตั้งครรภ์) |

### 3. Non-Pharmacologic & Procedures
- **Lumbar Puncture (LP)**: เจาะทันทีหากไม่เข้าเกณฑ์ IDSA CT Criteria; หากเข้าเกณฑ์ให้ทำ **Non-Contrast CT Brain** หลังฉีดยาแล้วเพื่อคัดกรอง Mass effect ก่อนเจาะ LP
- **Neurosurgery Consult**: ปรึกษาด่วนหาก CT พบ Mass effect/Herniation, Brain abscess หรือต้องถอด/เปลี่ยน Shunt ที่ติดเชื้อ
- **Infection Control**: Droplet isolation 24 ชม. แรกหลังได้ยาสำหรับ *N. meningitidis*

### 4. Supportive Care
- **Chemoprophylaxis (*N. meningitidis*)**: ให้ **Ciprofloxacin 500 mg PO single dose** (หรือ **Ceftriaxone 250 mg IM single dose** ในหญิงตั้งครรภ์) แก่ผู้สัมผัสใกล้ชิด/บุคลากรที่สัมผัสเสมหะโดยไม่สวมหน้ากาก
- **Increased ICP & Airway Care**: ยกหัวเตียง 30 องศา, คุมไข้, ใส่ท่อช่วยหายใจหาก GCS ≤ 8–12 หรือมีชัก/ทางเดินหายใจไม่ปลอดภัย
- **Electrolytes & Fluid**: เฝ้าระวังและแก้ SIADH (Hyponatremia) อย่างระมัดระวัง

### 5. Monitoring & Lab Follow-up
- **Targeted De-escalation**: ปรับยาให้จำเพาะตามผล CSF Gram Stain, Culture และ Multiplex PCR ทันทีที่ผลออก
- **หยุด Dexamethasone**: หยุดทันทีหากเชื้อไม่ใช่ *S. pneumoniae / S. suis / H. influenzae*
- **Vancomycin TDM & Renal Panel**: เจาะ Vancomycin Trough ก่อนโดสที่ 4 (เป้า **15–20 mcg/mL**) และติดตาม BUN/Cr/Electrolytes
- **Hearing Screen (Audiometry)**: ตรวจการได้ยินในผู้ป่วย *S. pneumoniae* และ ***S. suis* (ไข้หูดับ)** ทุกรายก่อน/หลังจำหน่าย

## Disposition & Follow-up

- **ICU**: GCS ≤ 12, ชัก, Septic shock หรือสงสัยความดันในกะโหลกสูง
- **Hearing Screen (Audiometry)**: ตรวจการได้ยินในผู้ป่วย *S. pneumoniae* และ ***S. suis* (ไข้หูดับ)** ทุกรายก่อน/หลังจำหน่าย

## Thai CPG & Local Context

- **ไข้หูดับ (*Streptococcus suis*)**: พบบ่อยมากในภาคเหนือ/อีสานของไทยจากประวัติ **กินลาบหมูดิบ/ลู่/สัมผัสหมูดิบ** มักมาด้วยเยื่อหุ้มสมองอักเสบ + หูอื้อ/หูดับเฉียบพลัน → ตอบสนองดีมากต่อ **Ceftriaxone 2 g IV q12h × 14 วัน + Dexamethasone 10 mg IV q6h × 4 วัน**

## Clinical Pearls & Pitfalls

- **Pearl**: แม้จะให้ IV Ceftriaxone ไปแล้ว 1–2 ชม. ก่อนเจาะ LP แต่ค่า CSF WBC/Glucose/Protein ยังคงบอก Bacterial meningitis ชัดเจน และ PCR/Hemoculture ยังจับเชื้อได้ → อย่าชะลอยาเพื่อรอ LP!
- **Pitfall 1**: สั่ง Ceftriaxone 2 g OD (ขนาด CAP) แทน **2 g IV q12h** (Meningeal dose)
- **Pitfall 2**: ลืมเพิ่ม **Ampicillin** (หรือ **TMP-SMX** หากแพ้ Penicillin รุนแรง) ในผู้ป่วยอายุ ≥ 50 ปี (Ceftriaxone + Vancomycin ไม่คลุม *Listeria*!)
