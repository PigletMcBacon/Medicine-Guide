---
id: status-epilepticus
slug: status-epilepticus
title: "Convulsive Status Epilepticus (SE)"
titleTh: "ภาวะชักต่อเนื่องเฉียบพลัน"
specialty: neurology
aliases: ["Status Epilepticus", "SE", "Seizure", "Refractory Status Epilepticus", "ชักต่อเนื่อง", "ลมชักไม่หยุด"]
setting: ["ER", "IPD", "ICU"]
urgency: emergency
guidelineOrg: "AES (American Epilepsy Society) & NCS"
guidelineYear: 2024
thaiCpg: "Epilepsy Society of Thailand Status Epilepticus CPG"
thaiCpgYear: 2022
lastReviewed: "2026-12-13"
nextReviewDue: "2027-12-08"
status: current
calculators: ["crcl", "corrected-ca"]
drugs: ["Midazolam (IM/IV)", "Diazepam (IV)", "Lorazepam (IV)", "Levetiracetam (Keppra)", "Sodium Valproate (Depakine)", "Phenytoin (Dilantin)", "Thiamine (Vit B1)", "50% Glucose", "Propofol", "Magnesium Sulfate (Eclampsia)"]
labs: ["Bedside DTX (STAT!)", "Electrolytes (Na, K, Ca, Mg)", "BUN/Cr, LFT", "CBC", "Antiepileptic Drug (AED) Levels", "Urine Pregnancy Test (หญิงวัยเจริญพันธุ์!)", "CT Brain (หลังคุมชักได้)", "Lumbar Puncture (หากมีไข้/สงสัย CNS infection)", "EEG (หากไม่ตื่นหลังชักหยุด)"]
symptoms: ["prolonged seizure", "generalized tonic-clonic", "post-ictal unresponsiveness", "ชักเกร็งกระตุกไม่หยุด", "ชักซ้ำไม่ฟื้นคืนสติ"]
summary: "แนวทางกู้ชีพ Status Epilepticus ตามนาที (0–5 นาที Stabilization + DTX/Thiamine → 5–20 นาที Full-dose Benzodiazepine → 20–40 นาที Levetiracetam/Valproate/Phenytoin ตาม ESETT → 40+ นาที Anesthetic Drip)"
changelog:
  - year: 2024
    summary: "แนวทางร่วม AES / NCS + ESETT Trial: ยืนยันว่า Levetiracetam (60 mg/kg), Valproate (40 mg/kg) และ Fosphenytoin/Phenytoin (20 mg/kg) มีประสิทธิภาพหยุดชักเท่ากัน (~45–47%) แต่ Levetiracetam ปลอดภัยและไม่มี drug interaction/hypotension จึงนิยมเป็นตัวเลือกแรกบนวอร์ด พร้อมย้ำห้ามให้ Benzodiazepine ต่ำกว่าขนาดมาตรฐาน!"
references:
  - title: "Evidence-Based Guideline: Treatment of Convulsive Status Epilepticus in Children and Adults"
    org: "American Epilepsy Society (AES)"
    year: 2016
    url: "https://pubmed.ncbi.nlm.nih.gov/26900382/"
  - title: "ESETT Trial: Randomized Trial of Three Anticonvulsant Medications for Status Epilepticus"
    org: "NEJM"
    year: 2019
    url: "https://pubmed.ncbi.nlm.nih.gov/31774955/"
sources:
  - id: aes-se
    label: "AES Guideline"
    org: "American Epilepsy Society"
    year: 2016
    title: "Evidence-Based Guideline: Treatment of Convulsive Status Epilepticus in Children and Adults"
    url: "https://pubmed.ncbi.nlm.nih.gov/26900382/"
    region: international
  - id: esett-2019
    label: "ESETT Trial (NEJM)"
    org: "New England Journal of Medicine"
    year: 2019
    title: "Randomized Trial of Three Anticonvulsant Medications for Status Epilepticus (ESETT)"
    url: "https://pubmed.ncbi.nlm.nih.gov/31774955/"
    region: international
---

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **แนวทางวินิจฉัย**: ประเมินอาการชักทางคลินิก ร่วมกับ **Bedside DTX STAT**, **Urine Pregnancy Test** (ในหญิงวัยเจริญพันธุ์) และตรวจหาสาเหตุที่แก้ไขได้ (Na⁺, Ca²⁺, Mg²⁺, AED levels, CT Brain, LP และ EEG หากไม่ตื่น)
- **ค่าตัดตัดสินสำคัญ (ILAE / AES)**:
  - **Status Epilepticus (`t₁`)**: ชักเกร็งกระตุกต่อเนื่อง **≥ 5 นาที** หรือชัก **≥ 2 ครั้ง** โดยไม่ฟื้นคืนสติระหว่างครั้ง (เริ่มยา Stage 1 ทันที)
  - **Neuronal Injury Risk (`t₂`)**: ชักนาน **≥ 30 นาที**
  - **Non-Convulsive SE (NCSE)**: ไม่ตื่นหรือสับสนต่อเนื่อง **> 30–60 นาที** หลังหยุดชักเกร็ง (ยืนยันด้วย **EEG**)

### 1. เกณฑ์วินิจฉัย Operational Criteria (ILAE / AES Status Epilepticus)
| ระยะ / นิยาม (Operational Definition) | เกณฑ์เวลาและนิยามชัดเจน (Exact Cutoffs) | ความสำคัญทางคลินิก |
|---|---|---|
| **Convulsive Status Epilepticus (`t₁ = 5 นาที`)** | ชักเกร็งกระตุกต่อเนื่อง **≥ 5 นาที** หรือชัก **≥ 2 ครั้ง** โดยไม่ฟื้นคืนสติระหว่างครั้ง | จุดเริ่มให้ยา Stage 1 (Benzodiazepine) ทันที |
| **Risk of Neuronal Injury (`t₂ = 30 นาที`)** | ชักต่อเนื่องนาน **≥ 30 นาที** | เกิดความเสียหายถาวรต่อเซลล์สมองและภาวะแทรกซ้อนรุนแรง |
| **Refractory Status Epilepticus (RSE)** | ยังไม่หยุดชักแม้ได้ **Full-dose BZD (Stage 1)** + **Second-line AED (Stage 2)** ครบขนาด | เข้าสู่ Stage 3 (ICU + Intubation + Anesthetic Drip + Continuous EEG) |
| **Super-Refractory SE (SRSE)** | ชักต่อเนื่องหรือกลับมาชักซ้ำหลังเริ่ม Anesthetic drip นาน **≥ 24 ชม.** | ปรึกษา Neurologist/ICU ปรับยาเฉพาะทางและหาสาเหตุภูมิคุ้มกัน (Autoimmune encephalitis) |
| **Non-Convulsive SE (NCSE)** | ไม่ตื่นหรือสับสนต่อเนื่อง **> 30–60 นาที** หลังหยุดชักเกร็ง ± ตากระตุก/มุมปากกระตุก | ยืนยันด้วย EEG Monitoring |

### 2. แผนผังการกู้ชีพตามนาที (AES / ESETT Time-Critical Flowchart)
```mermaid
flowchart TD
    A["0-5 min: Seizure >= 5 min or Repeated Without Recovery"] --> B["Airway / O2 / Suction + Bedside DTX STAT + Check Pregnancy"]
    B --> C{"DTX < 60 or Pregnant Eclampsia or INH Overdose?"}
    C -->|"DTX < 60"| D["Thiamine 100 mg IV + 50% Glucose 50 mL IV"]
    C -->|"Eclampsia"| E["IV MgSO4 4-6 g over 15-20 min then 1-2 g/hr"]
    C -->|"INH Overdose"| F["IV Pyridoxine Vitamin B6 5 g"]
    C -->|"No / Still Seizing"| G["5-20 min Stage 1: Full-Dose Benzodiazepine"]
    G --> H{"IV Access Available?"}
    H -->|"No IV"| I["Midazolam 10 mg IM or 5 mg if < 40 kg"]
    H -->|"IV Ready"| J["Diazepam 10 mg IV or Lorazepam 4 mg IV - May Repeat x1 in 5 min"]
    I --> K{"Seizure Continues at 20 min?"}
    J --> K
    K -->|"No - Stopped"| L["Post-Ictal Care + CT / Lab / LP + Check Awakening for NCSE"]
    K -->|"Yes - 20-40 min Stage 2"| M["Full-Dose IV AED: Levetiracetam 60 mg/kg or Valproate 40 mg/kg or Phenytoin 20 mg/kg"]
    M --> N{"Still Seizing at 40+ min - Refractory SE?"}
    N -->|"Yes"| O["ICU + Intubate + Midazolam or Propofol Drip + Continuous EEG"]
    N -->|"No"| L
```

### 3. หาสาเหตุที่แก้ไขได้ทันที (Reversible Etiologies) & แยก PNES
| กลุ่มสาเหตุ / Mimic | ตัวอย่างและค่าตัดตัดสินสำคัญ |
|---|---|
| **Metabolic (แก้ได้ทันที)** | **Hypoglycemia (< 60 mg/dL)**, **Severe Hyponatremia (< 115–120 mEq/L)**, Hypocalcemia, Hypomagnesemia, Uremia, Hepatic failure |
| **Drugs / Toxins** | ขาดยากันชัก (พบบ่อยสุด), Alcohol withdrawal, **Isoniazid (INH) overdose** (แก้ด้วย **Pyridoxine [Vit B6] IV**), Tramadol, Cefepime neurotoxicity, ยาบ้า/Cocaine |
| **Structural / CNS Infection** | Stroke (AIS/ICH), Brain tumor, Meningitis / Encephalitis / Brain abscess, Trauma |
| **Mimic: PNES (Psychogenic)** | หลับตาแน่นต้านการเปิดตา, ส่ายหัวซ้ายขวา, ขาถีบสลับข้าง, ไม่เขียว, ไม่มี post-ictal confusion นาน (ระวังอย่าใส่ท่อช่วยหายใจโดยไม่จำเป็น) |

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **Bedside DTX (STAT — ภายใน 2 นาทีแรก)** — ตัด Hypoglycemia (`DTX < 60 mg/dL`) ทันที
- [ ] **Urine Pregnancy Test (หญิงวัยเจริญพันธุ์ทุกราย)** — คัดกรอง Eclampsia (ต้องให้ **MgSO₄** และหลีกเลี่ยง **Valproate**)
- [ ] **Electrolytes (Na⁺, K⁺, Ca²⁺, Mg²⁺)** — คัดกรอง Severe Hyponatremia (`< 115–120 mEq/L`), Hypocalcemia และ Hypomagnesemia

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **Non-Contrast CT Brain (ทำทันทีหลังคุมชักได้)** — ส่งใน New-onset seizure, ไข้, อุบัติเหตุศีรษะ, Focal deficit, มะเร็ง หรือภูมิคุ้มกันต่ำ
- [ ] **Lumbar Puncture (หากมีไข้ คอแข็ง หรือสงสัย CNS Infection)** — เริ่ม **Ceftriaxone + Acyclovir IV** ทันทีหากสงสัยโดยไม่รอผล LP
- [ ] **EEG Monitoring** — จำเป็นหากผู้ป่วยยังไม่ฟื้นคืนสติภายใน **30–60 นาที** หลังหยุดชักเกร็ง เพื่อยืนยันหรือตัด Non-Convulsive Status Epilepticus (NCSE)

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **CBC, BUN/Cr (CrCl), LFT** — คัดกรอง Uremia/Hepatic failure (ห้ามใช้ Valproate ในโรคตับรุนแรง) และใช้ปรับขนาด Maintenance Levetiracetam
- [ ] **AED Drug Levels (Phenytoin / Valproate / Carbamazepine)** — ส่งเฉพาะผู้ป่วยที่กินยาเดิมอยู่เพื่อยืนยันระดับ Subtherapeutic
- [ ] **Serum Lactate / VBG** — หมายเหตุ: หลังชักเกร็งกระตุก Lactate จะสูงขึ้นมาก (`> 10 mmol/L`) และลดลงเองภายใน 1–2 ชม. หลังหยุดชัก

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **0–5 นาที (Stabilization & Reversible Antidotes)**: จัดท่านอนตะแคง ดูดเสมหะ ให้ออกซิเจน (ไม่ควรใช้ของแข็งงัดปาก), เจาะ **DTX STAT** (หาก `< 60` ให้ **Thiamine 100 mg IV + 50% Glucose 50 mL IV**), ประเมิน Eclampsia (ให้ **IV MgSO₄ 4–6 g**) และ INH overdose (ให้ **IV Pyridoxine 5 g**)
- **5–20 นาที (Stage 1 — Full-Dose Benzodiazepine)**: ให้ยาเต็มขนาด ไม่ควร under-dose โดยใช้ **IM Midazolam 10 mg** (หากยังไม่มี IV) หรือ **IV Diazepam 10 mg / Lorazepam 4 mg** (ซ้ำได้ 1 ครั้งใน 5 นาที)
- **20–40 นาที (Stage 2 — ESETT IV AED)**: หากยังไม่หยุดชัก ให้โหลด **Levetiracetam 60 mg/kg** (Preferred), **Valproate 40 mg/kg** หรือ **Phenytoin 20 mg/kg** เต็มขนาด

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
| ยา (Drug) | ระยะ & ระดับการเลือก (Stage / Line) | ขนาดยาที่ถูกต้อง (Adult) | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวัง / ข้อห้าม / บริบทไทย |
|---|---|---|---|---|
| **Midazolam IM** | Stage 1 (5–20 น.) — 1st-Line (ไม่มี IV) | **10 mg IM** (นน. < 40 kg ใช้ **5 mg IM**) | ผู้ป่วยที่ยังเปิดเส้น IV ไม่ได้ภายใน 1–2 นาทีแรก (RAMPART trial) | เตรียม BVM และ Suction ข้างเตียงเสมอ |
| **Diazepam IV** | Stage 1 (5–20 น.) — 1st-Line (มี IV — นิยมสุดในไทย) | **10 mg IV ช้าๆ (2–5 mg/min)** ซ้ำได้ 1 ครั้งใน 5 นาที (max 20 mg) | ผู้ป่วยที่มีเส้น IV พร้อม (มีทุก รพ.ไทย) | เฝ้าระวัง Respiratory depression / Hypotension; ไม่ควร under-dose เหลือ 2–5 mg |
| **Lorazepam IV** | Stage 1 (5–20 น.) — 1st-Line (หากมียา) | **4 mg IV** (ซ้ำได้ 1 ครั้งใน 5 นาที) | ผู้ป่วยที่มีเส้น IV และ รพ.มียา (ออกฤทธิ์คุมชักยาวกว่า Diazepam) | ต้องเก็บแช่เย็นใน รพ. |
| **Levetiracetam (Keppra) IV** | Stage 2 (20–40 น.) — 1st-Line Preferred | **60 mg/kg IV (3,000–4,500 mg, max 4,500 mg)** หยดใน 15 นาที | ตัวเลือกแรกในผู้สูงอายุ, โรคตับ, หญิงตั้งครรภ์/วัยเจริญพันธุ์, ความดันต่ำ, กินยาหลายชนิด | ปลอดภัยสุด ไม่กดหัวใจ/ความดัน (ESETT ~47%); โหลดเต็มขนาดได้ใน CKD แล้วปรับ Maintenance ตาม CrCl |
| **Sodium Valproate (Depakine) IV** | Stage 2 (20–40 น.) — 1st-Line Alternative | **40 mg/kg IV (max 3,000 mg)** หยดใน 10–15 นาที | ผู้ชาย/หญิงหมดประจำเดือนที่ไม่มีโรคตับและต้องการเลี่ยง Phenytoin (ดีใน Generalized epilepsy) | ห้ามใช้ในหญิงตั้งครรภ์/วัยเจริญพันธุ์ หรือโรคตับรุนแรง/Mitochondrial disease |
| **Phenytoin (Dilantin) IV** | Stage 2 (20–40 น.) — 1st-Line Alternative (มีทุก รพ.) | **20 mg/kg IV (max 1,500 mg)** ผสม **NSS เท่านั้น** หยด **≤ 50 mg/min** | รพช./รพท. ที่ไม่มี Levetiracetam/Valproate ในผู้ป่วยอายุน้อยที่หัวใจปกติ | ห้ามผสม D5W; หยด ≤ 25 mg/min ในผู้สูงอายุ; ห้ามใช้ใน Alcohol withdrawal / Toxin-induced seizure; ระวัง Arrhythmia/Hypotension/Purple glove |
| **Midazolam IV Infusion** | Stage 3 (40+ น. — Refractory SE) — 1st-Line | Load **0.2 mg/kg** → **0.05–2 mg/kg/hr** | Refractory SE ใน ICU ที่ใส่ท่อช่วยหายใจ (ทำให้ BP ต่ำน้อยกว่า Propofol) | ต้องใส่ท่อช่วยหายใจ + Continuous EEG + ให้คู่ Maintenance AED |
| **Propofol IV Infusion** | Stage 3 (40+ น. — Refractory SE) — 1st-Line Alternative | Load **1–2 mg/kg** → **20–200 mcg/kg/min** | Refractory SE ที่ต้องการออกฤทธิ์และตื่นเร็ว (BP ปกติ) | ระวัง Propofol Infusion Syndrome (PRIS) หากให้ขนาดสูง > 48 ชม. (ตรวจ Lactate/CK/TG); ทางเลือกอื่นคือ Ketamine |
| **Magnesium Sulfate (MgSO₄) IV** | Specific 1st-Line (Eclampsia) | **4–6 g IV over 15–20 min** → **1–2 g/hr** | หญิงตั้งครรภ์ / หลังคลอด ≤ 6 สัปดาห์ (Eclampsia) | ติดตาม DTR, RR และ Urine output (ระวังพิษ Mg²⁺ ในไตวาย) |
| **Pyridoxine (Vitamin B6) IV** | Specific 1st-Line (INH Toxicity) | เท่าขนาด INH ที่กิน (หรือไม่ทราบขนาดให้ **5 g IV over 5–10 min**) | สงสัย Isoniazid (INH) Overdose (ชักไม่หยุดแม้ได้ BZD) | ให้ซ้ำได้หากยังชักต่อ |

### 3. Non-Pharmacologic & Procedures
- **Airway Protection & Intubation (Stage 3)**: เตรียม BVM และ Suction ข้างเตียง; หากเข้าสู่ Refractory SE (40+ นาที) ต้องใส่ท่อช่วยหายใจใน ICU และติด Continuous EEG
- **Etiology Workup (หลังคุมชักได้)**: ส่ง Non-contrast CT Brain, ทำ LP หากมีไข้หรือสงสัย CNS infection (เริ่ม **Ceftriaxone + Acyclovir IV** ทันทีโดยไม่รอผล LP) และแยก PNES เพื่อหลีกเลี่ยงการใส่ท่อช่วยหายใจเกินจำเป็น

### 4. Supportive Care
- **Electrolyte Correction & Maintenance AED**: แก้ Severe Hyponatremia (`< 115–120`), Hypocalcemia, Hypomagnesemia และให้ Maintenance AED คู่ไปกับ Anesthetic drip ใน ICU
- **CNS Infection Empiric Cover**: หากสงสัย Meningitis/Encephalitis ให้ ATB และ Antiviral ทันที

### 5. Monitoring & Lab Follow-up
- **เฝ้าระวัง NCSE หลังหยุดชักเกร็ง**: หากผู้ป่วยยังไม่ฟื้นคืนสติภายใน **30–60 นาที** หลังหยุดชักเกร็ง ให้ส่ง **EEG** เพื่อตรวจจับ Non-Convulsive Status Epilepticus
- **PRIS & Drug Level Monitoring**: ติดตาม Lactate, CK, Triglycerides หากใช้ Propofol > 48 ชม., ติดตาม DTR/RR/UOP ในผู้ได้ MgSO₄ และเจาะระดับยา AED ในรายที่กินยาเดิมอยู่

## Red Flags & Immediate Stabilization

- **นิยามการรักษาเร่งด่วน**: ชักต่อเนื่องนาน **≥ 5 นาที** หรือชัก ≥ 2 ครั้งติดกันโดยไม่ฟื้นคืนสติระหว่างครั้ง ให้เริ่มโปรโตคอล Status Epilepticus ทันที
- **นาทีที่ 0–5 (Stabilization Phase — ทำควบคู่กัน)**:
  1. **Airway & Oxygen**: จัดท่านอนตะแคง (Recovery position), ดูดเสมหะ, ใส่ Nasal airway / High-flow O₂ และไม่ใช้วัสดุแข็งงัดปากหรือยัดใส่ปากผู้ป่วย
  2. **Bedside DTX ทันที**: หาก `DTX < 60 mg/dL` ให้ฉีด **Thiamine 100 mg IV** ตามด้วย **50% Glucose 50 mL IV** ทันที
  3. **หญิงตั้งครรภ์ / หลังคลอด ≤ 6 สัปดาห์ (Eclampsia)**: ให้ **Magnesium Sulfate (MgSO₄) 4–6 g IV over 15–20 min** → **1–2 g/hr** แทนการพึ่ง Benzodiazepine อย่างเดียว
  4. **หลีกเลี่ยงการให้ Benzodiazepine ต่ำกว่าขนาดมาตรฐาน**: สาเหตุสำคัญที่ชักไม่หยุดคือการฉีด Diazepam ขนาดต่ำเกินไป (เช่น 2–5 mg)

## Disposition & Follow-up

- **ICU**: สำหรับ Refractory Status Epilepticus, ผู้ที่ใส่ท่อช่วยหายใจ หรือผู้ที่ยังไม่ตื่นหลังหยุดชักซึ่งสงสัย NCSE
- **General Med Ward**: สำหรับผู้ที่หยุดชักได้ด้วย Stage 1–2 และฟื้นคืนสติกลับมาปกติ แต่ยังต้องสืบค้นหาสาเหตุ (CT/LP/Lab) และปรับขนาด Maintenance AED

## What's New & Changelog

- **ESETT Trial & Modern SE Standards**:
  - ยืนยันว่า **Levetiracetam (60 mg/kg max 4.5 g)**, **Valproate (40 mg/kg)** และ **Fosphenytoin/Phenytoin (20 mg/kg)** มีประสิทธิภาพหยุดชักเท่ากัน แต่ **Levetiracetam** เกิดความดันตกหรือหัวใจเต้นผิดจังหวะน้อยกว่า Phenytoin และให้เสร็จได้ใน 15 นาที จึงนิยมเป็น Second-line drug อันดับแรก
  - เน้นการใช้ **Full-dose IM Midazolam (10 mg)** ทันทีหากยังเปิด IV ไม่ได้ภายใน 1–2 นาทีแรก (RAMPART trial)

## Thai CPG & Local Context

- **บริบท รพช./รพท. ที่ยา IV Levetiracetam มีจำกัด**: สูตร **IV Diazepam 10 mg → IV Phenytoin 20 mg/kg** (ผสม NSS หยด ≤ 50 mg/min) หรือ **IV Sodium Valproate** ยังคงเป็นสูตรมาตรฐานที่มีใช้ทุก รพ. ทั้งนี้ต้องระวังไม่ใช้ **Phenytoin** ใน Alcohol withdrawal หรือ Toxin-induced seizure และห้ามใช้ **Valproate** ในหญิงตั้งครรภ์

## Clinical Pearls & Pitfalls

- **Pearl**: ผู้ป่วยที่หยุดชักเกร็งไปแล้วแต่ผ่านไป **45–60 นาที** แล้วยังไม่ฟื้น หรือมีตากระตุก/มุมปากกระตุกเล็กน้อย ไม่ควรสรุปว่าเป็นเพียง Post-ictal ควรสงสัย **Non-Convulsive Status Epilepticus (NCSE)** และส่งตรวจ EEG
- **Pitfall 1**: การสั่ง **Levetiracetam** เพียง 500–1,000 mg IV ใน Status Epilepticus เป็นขนาดที่ต่ำเกินไป ขนาด Loading ที่ถูกต้องใน SE คือ **60 mg/kg (3,000–4,500 mg)**
- **Pitfall 2**: การฉีด **Phenytoin** IV push เร็วเกิน **50 mg/min** หรือผสมใน D5W ทำให้ยาตกตะกอนในสายและเสี่ยงเกิด Bradycardia หรือ Cardiac arrest ได้
