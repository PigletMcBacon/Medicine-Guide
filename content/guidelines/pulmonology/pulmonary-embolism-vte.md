---
id: pulmonary-embolism-vte
slug: pulmonary-embolism-vte
title: "Acute Pulmonary Embolism (PE) & DVT (VTE)"
titleTh: "ภาวะลิ่มเลือดอุดกั้นในปอดและหลอดเลือดดำส่วนลึก"
specialty: pulmonology
aliases: ["PE", "DVT", "VTE", "Pulmonary Embolism", "Deep Vein Thrombosis", "CTPA", "Wells Score", "ลิ่มเลือดอุดกั้นในปอด", "ขาบวมข้างเดียว"]
setting: ["ER", "IPD", "ICU", "OPD"]
urgency: emergency
guidelineOrg: "ESC / ERS & CHEST / ASH"
guidelineYear: 2024
thaiCpg: "Thoracic Society of Thailand / Thai Heart VTE CPG"
thaiCpgYear: 2022
lastReviewed: "2026-12-13"
nextReviewDue: "2027-12-08"
status: current
calculators: ["wells", "crcl"]
drugs: ["Enoxaparin", "UFH", "Apixaban", "Rivaroxaban", "Edoxaban", "Dabigatran", "Warfarin", "Alteplase (rt-PA)"]
labs: ["CT Pulmonary Angiography (CTPA)", "Age-Adjusted D-dimer", "Compression Venous Ultrasound", "12-lead ECG", "hs-cTn", "NT-proBNP / BNP", "Bedside Echocardiogram (RV strain)", "CBC / Cr / Coag"]
symptoms: ["sudden dyspnea", "pleuritic chest pain", "hemoptysis", "syncope", "unilateral leg swelling", "เหนื่อยเฉียบพลัน", "เจ็บหน้าอกเวลาหายใจ", "วูบหมดสติ", "ขาบวมข้างเดียว"]
summary: "แนวทางประเมิน Pretest Probability (Wells + PERC + Age-Adjusted D-dimer), การแบ่งความเสี่ยง PE (High / Intermediate-High / Low), ข้อบ่งชี้ Systemic Thrombolysis และสูตร Anticoagulation (DOAC / LMWH)"
changelog:
  - year: 2024
    summary: "แนวทางร่วม ESC / CHEST / ASH: ยืนยันการใช้ Age-adjusted D-dimer (Age × 10 ng/mL ในอายุ >50 ปี) และ YEARS algorithm เพื่อลดการทำ CTPA เกินจำเป็น, เลือก DOAC เป็น First-line (รวมถึง Cancer-associated VTE ที่เลือก Apixaban/Edoxaban/Rivaroxaban แทน LMWH ได้ ยกเว้นมะเร็ง GI ที่เสี่ยงเลือดออกสูง)"
references:
  - title: "2019 ESC Guidelines for the Diagnosis and Management of Acute Pulmonary Embolism (with Contemporary VTE Updates)"
    org: "ESC / ERS"
    year: 2024
    url: "https://pubmed.ncbi.nlm.nih.gov/31504429/"
  - title: "Antithrombotic Therapy for VTE Disease: Second Update of the CHEST Guideline"
    org: "CHEST"
    year: 2021
    url: "https://pubmed.ncbi.nlm.nih.gov/34352278/"
sources:
  - id: esc-pe-2019
    label: "ESC / ERS PE"
    org: "European Society of Cardiology / ERS"
    year: 2019
    title: "2019 ESC Guidelines for the Diagnosis and Management of Acute Pulmonary Embolism"
    url: "https://pubmed.ncbi.nlm.nih.gov/31504429/"
    region: international
  - id: chest-vte-2021
    label: "CHEST VTE Guideline"
    org: "CHEST"
    year: 2021
    title: "Antithrombotic Therapy for VTE Disease: Second Update of the CHEST Guideline"
    url: "https://pubmed.ncbi.nlm.nih.gov/34352278/"
    region: international
---

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **วินิจฉัยจากอะไร**: ประเมินความคงที่ทางระบบไหลเวียนโลหิต ร่วมกับ **Wells Score (PE)**, **PERC Rule** (ใน Low risk) และ **Age-Adjusted D-dimer** แล้วยืนยันด้วย **CTPA** (หรือ **Bedside Echo RV strain** ใน High-Risk PE / **Compression Venous US** ขาเมื่อทำ CTPA ไม่ได้)
- **ค่า Cutoff ยืนยันโรค**:
  - **Wells PE (2-Tier)**: **≤ 4** = PE Unlikely; **> 4** = PE Likely (ส่ง CTPA เลย)
  - **Age-Adjusted D-dimer**: อายุ ≤ 50 ปี **< 500 ng/mL**; อายุ > 50 ปี **< Age × 10 ng/mL**
  - **ESC Risk Classification**: High-Risk = **Shock / SBP < 90**; Intermediate-High = **sPESI ≥ 1 + RV strain (RV/LV > 0.9–1.0) + hs-cTn สูง**; Low-Risk = **sPESI = 0**

### 1. Formal Pretest Probability: Wells Score (PE), PERC Rule & Age-Adjusted D-dimer
| เกณฑ์ประเมิน (Diagnostic Criteria) | รายละเอียดและค่าตัดตัดสิน (Exact Cutoffs) | การแปลผล |
|---|---|---|
| **Wells Score for PE (2-Tier)** | อาการ DVT (+3), PE น่าจะเป็นที่สุด (+3), HR > 100 (+1.5), ผ่าตัด/นอนติดเตียง 4 สัปดาห์ (+1.5), ประวัติ VTE (+1.5), ไอเป็นเลือด (+1), มะเร็ง (+1) | **≤ 4 = PE Unlikely**; **> 4 = PE Likely** (ส่ง CTPA โดยไม่ต้องรอ D-dimer) |
| **PERC Rule (8 ข้อ — ใช้เฉพาะ Low Risk)** | อายุ < 50, HR < 100, SpO₂ ≥ 95%, ไม่บวมขาข้างเดียว, ไม่ไอเป็นเลือด, ไม่ผ่าตัด/อุบัติเหตุ 4 สัปดาห์, ไม่เคยเป็น VTE, ไม่ใช้ฮอร์โมนเอสโตรเจน | ครบทั้ง 8 ข้อ = **Rule Out PE** ไม่ต้องเจาะ D-dimer |
| **Age-Adjusted D-dimer (FEU)** | อายุ **≤ 50 ปี**: Cutoff **`< 500 ng/mL`**; อายุ **> 50 ปี**: Cutoff **`< Age × 10 ng/mL`** (เช่น อายุ 70 ปี → `< 700 ng/mL`) | หากต่ำกว่า Cutoff (ใน PE Unlikely) = **Rule Out PE**; หากสูงกว่า = ส่ง **CTPA** |

### 2. แผนผังการวินิจฉัยและแบ่งระดับความเสี่ยง PE (ESC Diagnostic Flowchart)
```mermaid
flowchart TD
    A["Suspected Acute PE: Sudden Dyspnea / Pleuritic Pain / Syncope / Hypoxemia"] --> B{"Hemodynamic Instability? SBP < 90 or Shock"}
    B -->|"Yes - High-Risk PE"| C["Bedside Echo RV Strain + STAT IV UFH"]
    C --> D{"CTPA Feasible Immediately?"}
    D -->|"Yes"| E["CTPA -> Confirm PE -> Systemic Thrombolysis / PERT"]
    D -->|"No - Too Unstable"| F["RV Dysfunction on Echo -> Treat High-Risk PE Immediately"]
    B -->|"No - Stable"| G["Calculate Wells Score for PE"]
    G --> H{"Wells > 4 PE Likely?"}
    H -->|"Yes"| I["CTPA Directly or Compression US / VQ Scan if Contrast Allergy / Severe CKD"]
    H -->|"No - Wells <= 4"| J{"Low Clinical Risk & Passes All 8 PERC?"}
    J -->|"Yes"| K["PE Ruled Out - No Further Testing"]
    J -->|"No"| L["Age-Adjusted D-dimer: < 500 or < Age x 10 if > 50y"]
    L --> M{"D-dimer Elevated?"}
    M -->|"No"| N["PE Ruled Out"]
    M -->|"Yes"| I
    I --> O["Confirmed PE: Stratify Risk with sPESI + Echo/CT RV + Troponin"]
```

### 3. ESC Risk Stratification & sPESI Score (กำหนด Admit / ICU / Thrombolysis)
- **sPESI (1 คะแนนต่อข้อ)**: อายุ > 80 ปี, ประวัติมะเร็ง, โรคปอด/หัวใจเรื้อรัง, HR ≥ 110 bpm, SBP < 100 mmHg, SpO₂ < 90% (**0 = Low Risk**, **≥ 1 = Intermediate/High**)

| ระดับความเสี่ยง (ESC Risk) | Hemodynamic Instability | sPESI ≥ 1 | RV Dysfunction (Echo / CT RV/LV > 0.9–1.0) | Elevated hs-cTn | แนวทางหลัก |
|---|---|---|---|---|---|
| **High-Risk (Massive)** | **มี** (Shock / SBP < 90) | ≥ 1 | มี | มี | **ICU + Systemic Thrombolysis** + UFH |
| **Intermediate-High** | ไม่มี | ≥ 1 | **มี** | **มี** | **ICU/Step-down Telemetry + LMWH/UFH** (เฝ้าระวัง Rescue Thrombolysis หากทรุดลง) |
| **Intermediate-Low** | ไม่มี | ≥ 1 | มีอย่างใดอย่างหนึ่ง หรือไม่มีทั้งคู่ | อย่างใดอย่างหนึ่ง หรือปกติ | Admit General Ward + Anticoagulation (DOAC/LMWH) |
| **Low-Risk** | ไม่มี | **0** | ไม่มี | ปกติ | พิจารณา **Early discharge / OPD** + DOAC |

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **Wells Score (PE / DVT) + 12-Lead ECG + SpO₂** — แยก PE Unlikely (≤ 4) vs Likely (> 4); ECG มักพบ Sinus tachycardia, S1Q3T3, New RBBB หรือ TWI V1–V4 (RV strain)
- [ ] **Bedside Echocardiogram (ในรายช็อก/SBP < 90 หรือ Intermediate-High)** — ตรวจ **RV dilation (RV/LV > 1.0), McConnell's sign, D-shaped LV** เพื่อตัดสินใจกู้ชีพทันที

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **Age-Adjusted D-dimer (เฉพาะ PE Unlikely และไม่ผ่าน PERC)** — Cutoff **500 ng/mL** (อายุ ≤ 50 ปี) หรือ **Age × 10 ng/mL** (อายุ > 50 ปี)
- [ ] **CT Pulmonary Angiography (CTPA)** — Gold standard ยืนยัน PE และวัด **RV/LV ratio > 0.9–1.0** *(กรณีแพ้สารทึบแสงรุนแรง / eGFR < 30 / ตั้งครรภ์ ให้ใช้ Compression US ขา หรือ V/Q Scan แทน)*
- [ ] **Compression Venous Ultrasound (ขาทั้ง 2 ข้าง)** — ยืนยัน Proximal DVT (ช่วยมากเมื่อทำ CTPA ไม่ได้ หากพบ Proximal DVT สามารถเริ่ม Anticoagulation ได้ทันที)

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **hs-Troponin + NT-proBNP / BNP** — จำเป็นสำหรับแยก **Intermediate-High** (Troponin สูง + RV strain) vs Intermediate-Low Risk PE
- [ ] **CBC + Platelet, BUN/Cr (คำนวณ CrCl), LFT, Coagulogram** — เลือกและปรับขนาด DOAC/LMWH *(ไม่ควรส่ง Thrombophilia panel ช่วง Acute VTE เพราะผลจะคลาดเคลื่อน)*
- [ ] **Urine Pregnancy Test (หญิงวัยเจริญพันธุ์)** — กำหนดแนวทาง Imaging (เลี่ยงรังสีเกินจำเป็น) และเลือก **LMWH เท่านั้น** หากตั้งครรภ์

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **Hemodynamic Support (จำกัดการให้สารน้ำ)**: ใน RV failure จาก PE ควรหลีกเลี่ยงการโหลด NSS เกิน 500 mL (ให้เฉพาะเมื่อมีภาวะขาดน้ำชัดเจน) และเลือกใช้ **Norepinephrine** เพื่อคง Coronary perfusion ของ RV แทน
- **Immediate Anticoagulation**: เริ่ม **IV UFH** ทันทีใน High-Risk PE หรือให้ **Empirical LMWH/UFH** ระหว่างรอ CTPA หาก Pretest probability สูง (> 4) และไม่มีข้อห้ามเลือดออก
- **Reperfusion (High-Risk PE)**: ให้ **Alteplase 100 mg IV in 2 hr** (หรือปรึกษา PERT ทำ Catheter/Surgical thrombectomy หากมีข้อห้ามเลือดออก)

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
#### 2.1 Anticoagulation Regimens (Adult)
| ยา (Drug) | ระดับการเลือก (Line) | ขนาดยาสำหรับ Acute VTE (PE / DVT) | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวัง / ปรับไต / ทางเลือกกรณีแพ้ยา |
|---|---|---|---|---|
| Apixaban | 1st-Line (Single-drug DOAC) | **10 mg PO BID × 7 วัน** → **5 mg PO BID** (หลัง 6 เดือนลดเป็น 2.5 mg BID เพื่อป้องกันซ้ำได้) | Acute PE/DVT ส่วนใหญ่, **Cancer-associated VTE** (ปลอดภัยต่อ GI bleed กว่า Rivaroxaban), CrCl ≥ 15 | ไม่ต้องฉีด LMWH นำ; ห้ามใช้ใน **Pregnancy** หรือ **APS** |
| Rivaroxaban | 1st-Line (Single-drug DOAC) | **15 mg PO BID × 21 วัน** (พร้อมอาหาร) → **20 mg PO OD** | Acute PE/DVT ที่ต้องการกินวันละ 1 ครั้ง (ระยะยาว) | ห้ามใช้หาก **CrCl < 15**, Child-Pugh B/C, Pregnancy, APS หรือมะเร็ง GI ที่ยังไม่ผ่าตัด |
| Enoxaparin (LMWH) | 1st-Line (Parenteral / Pregnancy / GI Cancer) | **1 mg/kg SC q12h** (หรือ 1.5 mg/kg SC OD) | **Intermediate-High PE**, **หญิงตั้งครรภ์ (ตัวเลือกอันดับ 1)**, มะเร็ง GI/GU, หรือนำก่อน Edoxaban/Dabigatran/Warfarin | **CrCl 15–29**: ลดเหลือ **1 mg/kg SC q24h**; ห้ามใช้หากมีประวัติ **HIT (Heparin-Induced Thrombocytopenia)** |
| Unfractionated Heparin (UFH) | 1st-Line (High-Risk PE / ESRD) | **80 U/kg IV bolus** → **18 U/kg/hr** (ปรับ aPTT 1.5–2.5×) | **High-Risk PE** (เผื่อให้ Thrombolysis/หัตถการ), **CrCl < 15 mL/min**, หรือเสี่ยงเลือดออกสูงที่ต้อง reverse เร็ว | ห้ามใช้หากสงสัยหรือมีประวัติ **HIT** (เปลี่ยนเป็น Fondaparinux หรือ Argatroban/DOAC) |
| Fondaparinux | Alternative (ประวัติ HIT / แพ้ Heparin) | **7.5 mg SC OD** (<50 kg: 5 mg; >100 kg: 10 mg) | **ผู้ป่วยที่มีประวัติ HIT หรือแพ้ Heparin/LMWH** (ไม่มี cross-reactivity กับ HIT antibodies) | ห้ามใช้หาก **CrCl < 30 mL/min** |
| Warfarin | 1st-Line (APS / ESRD) / Alternative | เริ่ม 2–5 mg OD + **Bridge ด้วย LMWH/UFH ≥ 5 วัน** จน **INR 2.0–3.0 ต่อเนื่อง ≥ 24 ชม.** | **ตัวเลือกเดียวใน Antiphospholipid Syndrome (APS)**, ESRD (CrCl < 15), หรือข้อจำกัดสิทธิยา | ไม่หยุด Heparin ก่อน INR ได้เป้า; ห้ามใช้ใน **หญิงตั้งครรภ์ไตรมาส 1** (Teratogen) |

#### 2.2 Systemic Thrombolysis (High-Risk PE หรือ Rescue ใน Intermediate-High ที่ทรุดลง)
| ยา (Thrombolytic) | ระดับการเลือก (Line) | ขนาดยาและวิธีให้ | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวัง / ข้อห้าม |
|---|---|---|---|---|
| Alteplase (rt-PA) | 1st-Line (High-Risk PE) | **100 mg IV infusion over 2 hours** (หรือ 50 mg IV bolus ใน Cardiac arrest) | **High-Risk (Massive) PE** หรือ Intermediate-High PE ที่เริ่มช็อก/ความดันตก | ห้ามใช้ในประวัติ ICH, Active bleeding, ผ่าตัดใหญ่/Stroke ใน 3 เดือน → ส่ง PERT ทำ **Catheter/Surgical Thrombectomy** แทน |

### 3. Non-Pharmacologic & Procedures
- **PERT / Thrombectomy**: ส่งทำ Catheter-directed หรือ Surgical thrombectomy ใน High-Risk PE ที่มีข้อห้าม Thrombolysis
- **IVC Filter (ไม่ทำ Routine)**: พิจารณาเฉพาะ Acute Proximal DVT/PE ที่มี **Absolute Contraindication ต่อ Anticoagulation** (เช่น ICH หรือ Active GI bleed) และต้องนัดเอาออกทันทีที่เริ่มยาได้

### 4. Supportive Care
- **Duration of Anticoagulation**: **Provoked VTE = 3 เดือน**; **Unprovoked VTE = ≥ 3 เดือน → Indefinite** (ประเมิน Bleeding risk ร่วม); **Active Cancer = ต่อเนื่อง**
- **Oxygen & Analgesia**: ให้ O₂ เมื่อ SpO₂ < 90% และระงับอาการปวด Pleuritic chest pain

### 5. Monitoring & Lab Follow-up
- **48-Hour Telemetry (Intermediate-High)**: เฝ้าระวังใกล้ชิดเผื่อทรุดลงต้องทำ Rescue Thrombolysis
- **3-Month Follow-up**: นัดตรวจประเมินอาการหอบค้าง (คัดกรอง **CTEPH** ด้วย Echo หากยังเหนื่อย), คัดกรองมะเร็งตามวัยใน Unprovoked VTE และติดตาม INR 2.0–3.0 / CrCl ต่อเนื่อง

## Disposition & Follow-up

- **ICU**: High-Risk PE ทุกราย และ Intermediate-High Risk PE (เฝ้าระวังใกล้ชิด 48 ชม. แรก เผื่อต้องทำ Rescue Thrombolysis)
- **General Ward**: Intermediate-Low Risk PE หรือ Proximal DVT ที่ปวดบวมมากหรือต้องเริ่ม LMWH
- **Follow-up**: นัดติดตามที่ **3 เดือน** เพื่อประเมินอาการหอบค้าง (คัดกรอง **CTEPH** ด้วย Echo หากยังเหนื่อย) และตัดสินใจว่าจะหยุดหรือให้ยาต่อระยะยาว ร่วมกับคัดกรองมะเร็งตามวัย (Age-appropriate cancer screening) ใน Unprovoked VTE

## Red Flags & Immediate Stabilization

- **High-Risk (Massive) PE — มี Hemodynamic Instability** (Cardiac arrest, Obstructive shock: SBP < 90 mmHg หรือลดลง ≥ 40 mmHg นาน > 15 นาที, หรือต้องใช้ Vasopressor):
  1. ทำ **Bedside Echocardiogram** ทันที (หากทำ CTPA ไม่ได้เพราะผู้ป่วยไม่คงที่ การพบ **RV dilation / McConnell's sign / D-shaped LV** เพียงพอสำหรับตัดสินใจรักษา High-risk PE)
  2. ให้ **IV UFH bolus** ทันที และพิจารณา **Systemic Thrombolysis (Alteplase 100 mg IV in 2 hr)** หากไม่มีข้อห้าม (หรือ Surgical/Catheter thrombectomy โดย PERT team)
  3. **ระวัง Fluid Overload**: ใน RV failure จาก PE ควรหลีกเลี่ยงการโหลดสารน้ำมากเกินไป (ให้ได้ไม่เกิน ≤ 500 mL ในผู้ป่วยที่ดูขาดน้ำชัดเจน เพราะน้ำส่วนเกินจะดัน RV โป่งไปกด LV ทำให้ช็อกหนักขึ้น) และเลือกใช้ **Norepinephrine** เพื่อคง coronary perfusion ของ RV แทน
- **Pre-test Probability สูง (PE Likely) แต่ต้องรอ CTPA นาน**: ให้ **Empirical Anticoagulation** (เช่น Enoxaparin หรือ UFH) ทันทีระหว่างรอผลหากไม่มีข้อห้ามเลือดออก

## What's New & Changelog

- **ESC / CHEST / ASH Modern VTE Framework**:
  - รับรอง **DOAC** เป็นตัวเลือกแรกเหนือ Warfarin และใช้ทดแทน LMWH ได้ในผู้ป่วย **Cancer-Associated VTE** ส่วนใหญ่ (Caravaggio / Hokusai-VTE / SELECT-D) ยกเว้นมะเร็งทางเดินอาหาร/ทางเดินปัสสาวะที่ยังมีแผลเลือดออก
  - ย้ำการใช้ **Age-Adjusted D-dimer** (`Age × 10` ในอายุ > 50 ปี) ลด False-positive CTPA ในผู้สูงอายุได้ถึง 20–30%

## Thai CPG & Local Context

- **ผู้ป่วยไทยที่มีความเสี่ยง VTE สูงที่มักถูกมองข้าม**: ผู้ป่วยมะเร็ง, ผู้ป่วยนอนติดเตียง/หลังผ่าตัดกระดูกสะโพก-เข่า, ผู้ป่วย Nephrotic syndrome, หญิงที่ใช้ยาคุมกำเนิดชนิดฮอร์โมนรวม (COC) และผู้ป่วย SLE (Antiphospholipid Syndrome — **APS ไม่ควรใช้ DOAC ให้ใช้ Warfarin เท่านั้น**)
- **IVC Filter**: ไม่แนะนำให้ใส่ Routine พิจารณาเฉพาะกรณี **Acute Proximal DVT/PE ที่มี Absolute Contraindication ต่อ Anticoagulation** (เช่น มีเลือดออกในสมองหรือ Active GI bleed) และต้องนัดเอาออกทันทีที่เริ่มยาได้

## Clinical Pearls & Pitfalls

- **Pearl**: ในผู้ป่วย **APS (Antiphospholipid Syndrome)** ที่เกิด DVT/PE หลีกเลี่ยงการจ่าย DOAC (Rivaroxaban/Apixaban) เนื่องจาก TRAPS trial พบอัตราการเกิดลิ่มเลือดซ้ำสูงกว่า Warfarin อย่างมาก จึงควรใช้ **Warfarin (INR 2–3)** เท่านั้น
- **Pitfall 1**: การส่งตรวจ **Thrombophilia workup (Protein C, Protein S, Antithrombin III)** ในช่วงที่ผู้ป่วยกำลังมี Acute clot หรือกำลังได้รับ Warfarin/DOAC จะทำให้ค่าต่ำปลอม จึงควรรอหลังหยุดยาอย่างน้อย 2–4 สัปดาห์ (และมักไม่จำเป็นหากเป็น Provoked VTE)
- **Pitfall 2**: การโหลด NSS ปริมาณมาก (เช่น 2 ลิตร) ในผู้ป่วย High-Risk PE ที่ความดันต่ำ จะยิ่งทำให้ RV โป่งเบียด LV และเร่งให้เกิด Cardiac arrest เร็วขึ้น
