---
id: acs
slug: acs
title: "Acute Coronary Syndrome (STEMI & NSTE-ACS)"
titleTh: "ภาวะกล้ามเนื้อหัวใจขาดเลือดเฉียบพลัน"
specialty: cardiology
aliases: ["ACS", "STEMI", "NSTEMI", "NSTE-ACS", "Unstable Angina", "MI", "เจ็บหน้าอก", "กล้ามเนื้อหัวใจตาย"]
setting: ["ER", "IPD", "ICU"]
urgency: emergency
guidelineOrg: "ACC/AHA 2025 • ESC 2023 • Thai Heart"
guidelineYear: 2025
thaiCpg: "Thai Heart Association ACS Guideline"
thaiCpgYear: 2020
lastReviewed: "2026-12-13"
nextReviewDue: "2027-12-08"
status: current
calculators: ["heart-score", "crcl"]
drugs: ["Aspirin", "Ticagrelor", "Clopidogrel", "Prasugrel", "Enoxaparin", "UFH", "Fondaparinux", "Atorvastatin", "Rosuvastatin", "Nitroglycerin", "Tenecteplase", "Streptokinase"]
labs: ["12-Lead ECG (≤10 min)", "hs-cTnI / hs-cTnT", "CBC", "Electrolytes (K+, Mg2+)", "BUN/Cr", "Coagulogram", "Lipid Profile", "HbA1c", "CXR"]
symptoms: ["chest pain", "เจ็บหน้าอก", "แน่นหน้าอก", "เหนื่อย", "เหงื่อแตก", "syncope"]
summary: "แนวทางจัดการ STEMI & NSTE-ACS แยกฉบับชัดเจนระหว่าง ACC/AHA 2025, ESC 2023 และ Thai Heart CPG พร้อมตารางยา 1 แถวต่อ 1 ยาและลิงก์ต้นฉบับทุกฉบับ"
sources:
  - id: acc-aha-2025
    label: "ACC/AHA 2025"
    org: "ACC/AHA/ACEP/NAEMSP/SCAI"
    year: 2025
    title: "2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients With Acute Coronary Syndromes"
    url: "https://pubmed.ncbi.nlm.nih.gov/40014670/"
    region: international
  - id: esc-2023
    label: "ESC 2023"
    org: "European Society of Cardiology (ESC)"
    year: 2023
    title: "2023 ESC Guidelines for the Management of Acute Coronary Syndromes"
    url: "https://pubmed.ncbi.nlm.nih.gov/37622654/"
    region: international
  - id: thai-heart-2020
    label: "Thai Heart CPG"
    org: "สมาคมแพทย์โรคหัวใจแห่งประเทศไทยฯ (Thai Heart)"
    year: 2020
    title: "แนวทางเวชปฏิบัติในการดูแลผู้ป่วยโรคหัวใจขาดเลือดในประเทศไทย ฉบับปรับปรุง"
    url: "http://www.thaiheart.org/"
    region: thai
changelog:
  - year: 2025
    summary: "ACC/AHA 2025 รวม STEMI & NSTE-ACS ไว้ในฉบับเดียว, อัปเกรด IVUS/OCT เป็น Class I, ย้ำ Radial access & Complete revascularization, และแนะนำเพิ่ม non-statin เมื่อ LDL-C ≥ 70 mg/dL"
  - year: 2023
    summary: "ESC 2023 เน้น 0h/1h hs-cTn algorithm, ไม่แนะนำ routine P2Y12 pretreatment ใน NSTE-ACS ที่ทำ early invasive ≤24 ชม., และตั้งเป้า LDL-C < 55 mg/dL"
references: []
---

<!-- source: acc-aha-2025 -->

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **วินิจฉัยจากอะไร**: อาการเจ็บหน้าอกหรืออาการเทียบเท่า (Anginal equivalent) ร่วมกับ **12-Lead ECG ภายใน 10 นาที** (ทำ V3R–V4R ใน Inferior MI และ V7–V9 เมื่อพบ STD ที่ V1–V3) และ **Serial hs-cTn (0h และ 1–2h)** โดยไม่ควรรอผล Troponin ในผู้ป่วย STEMI
- **ค่า Cutoff ยืนยันโรค**:
  - **STEMI**: New J-point STE ใน ≥ 2 contiguous leads — V2–V3 ชาย ≥ 40 ปี **≥ 2.0 mm**, ชาย < 40 ปี **≥ 2.5 mm**, หญิง **≥ 1.5 mm**; Leads อื่น **≥ 1.0 mm**; V3R–V4R **≥ 0.5 mm** (≥ 1.0 mm ชาย < 30 ปี); V7–V9 **≥ 0.5 mm**; หรือ Modified Sgarbossa **ST/S ≤ −0.25**
  - **NSTEMI**: อาการกล้ามเนื้อหัวใจขาดเลือด ± STD ≥ 0.5 mm / TWI ร่วมกับ **hs-cTn > 99th percentile URL** ที่มีลักษณะ Rise/Fall ชัดเจน
  - **Unstable Angina**: อาการกล้ามเนื้อหัวใจขาดเลือด (Rest / New-onset / Crescendo) โดย **Serial hs-cTn ≤ 99th percentile URL**

### 1. เกณฑ์วินิจฉัย Fourth Universal Definition of MI & ACS (ACC/AHA 2025)
| ภาวะ (Entity) | เกณฑ์ ECG / Biomarker ชัดเจน | ข้อสังเกตสำคัญ |
|---|---|---|
| **STEMI (Anterior V2–V3)** | ST-elevation ใหม่ที่ J-point ใน ≥ 2 contiguous leads: ชาย ≥40 ปี **≥ 2.0 mm**, ชาย <40 ปี **≥ 2.5 mm**, หญิง **≥ 1.5 mm** | ไม่ควรรอผล Troponin ให้เปิด Reperfusion ทันที |
| **STEMI (Leads อื่น / V3R–V4R / V7–V9)** | Leads อื่น **≥ 1.0 mm**; Right-sided V3R–V4R **≥ 0.5 mm** (≥ 1.0 mm ในชาย <30 ปี); Posterior V7–V9 **≥ 0.5 mm** | ทำ V3R–V4R เสมอใน Inferior MI และ V7–V9 เมื่อพบ ST depression ที่ V1–V3 |
| **STEMI Equivalents** | Posterior MI (STD V1–V3), De Winter T-waves, New LBBB ที่เข้าเกณฑ์ **Modified Sgarbossa** (ST/S ratio ≤ −0.25) | จัดการตามแนวทาง STEMI Fast Track ทันที |
| **NSTEMI (Type 1 MI)** | อาการขาดเลือด + ECG ปกติ / STD ≥ 0.5 mm / TWI + **hs-cTn > 99th percentile URL** ร่วมกับมี Rise/Fall ชัดเจน | แยกจาก **Type 2 MI** (เช่น Sepsis, Severe anemia, Tachyarrhythmia) ที่ต้องรักษาที่สาเหตุ |
| **Unstable Angina (UA)** | อาการเจ็บหน้าอกขาดเลือด (Rest / New-onset / Crescendo) โดย **Serial hs-cTn ≤ 99th percentile URL** | ประเมินความเสี่ยงด้วย **HEART Score** (0–3 Low, 4–6 Mod, ≥ 7 High) |

### 2. แผนผังการวินิจฉัยและคัดแยก (Diagnostic Algorithm)
```mermaid
flowchart TD
    A["Chest Pain or Anginal Equivalent + 12-Lead ECG <= 10 min"] --> B{"Persistent STE or STEMI Equivalent?"}
    B -->|"Yes"| C["STEMI: Do NOT wait for hs-cTn"]
    C --> D{"Primary PCI <= 120 min?"}
    D -->|"Yes"| E["Primary PCI <= 90 min / <= 120 min Transfer"]
    D -->|"No"| F["Fibrinolysis <= 30 min then Pharmaco-invasive PCI 2-24h"]
    B -->|"No"| G["Serial hs-cTn 0h and 1-2h + HEART or GRACE Score"]
    G --> H{"hs-cTn > 99th URL with Rise/Fall?"}
    H -->|"Yes"| I["NSTEMI: Check Very High-Risk Features"]
    I --> J{"Shock / Refractory Pain / Arrhythmia / Acute HF?"}
    J -->|"Yes"| K["Immediate Invasive < 2h"]
    J -->|"No"| L["Early Invasive < 24h if GRACE > 140 or Dynamic ECG"]
    H -->|"No"| M{"Ischemic Symptoms or Dynamic ECG?"}
    M -->|"Yes"| N["Unstable Angina: Risk Stratify + Medical Therapy"]
    M -->|"No"| O["Rule Out ACS / Evaluate Non-Cardiac Causes"]
```

### 3. Differential Diagnosis ที่อันตรายถึงชีวิต (Do Not Miss)
| โรคที่ต้องแยกออก | จุดสังเกตและการตรวจแยก |
|---|---|
| Acute Aortic Dissection | เจ็บฉีกขาดทะลุหลัง, BP แขน 2 ข้างต่างกัน > 20 mmHg — หลีกเลี่ยง Anticoagulant และส่งตรวจ CTA Chest |
| Pulmonary Embolism (PE) | เหนื่อยเฉียบพลัน, Hypoxemia, Tachycardia — ประเมินด้วย Wells PE, Age-adjusted D-dimer หรือ CTPA |
| Tension Pneumothorax | เสียงปอดหายข้างเดียว, Trachea เบี่ยง, ช็อก — ทำ Needle decompression ร่วมกับใส่ ICD |
| Acute Pericarditis | เจ็บมากเวลานอนหงายและดีขึ้นเมื่อโน้มตัวไปข้างหน้า, Diffuse concave STE ร่วมกับ PR depression |

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **12-Lead ECG (ภายใน ≤ 10 นาที)** — ตรวจซ้ำทุก 15–30 นาทีหากยังเจ็บหน้าอก พร้อมทำ V3R–V4R (Inferior MI: STE ≥ 0.5 mm) และ V7–V9 (Posterior MI: STE ≥ 0.5 mm)
- [ ] **Serial High-Sensitivity Troponin (hs-cTnI / hs-cTnT)** — เจาะที่ 0 ชม. และ 1–2 ชม. (Cutoff > 99th percentile URL + rise/fall; ไม่ควรรอผลใน STEMI)
- [ ] **Bedside DTX & Vital Signs (BP แขน 2 ข้าง + SpO₂)** — คัดกรอง Hypoglycemia, Aortic dissection (BP ต่าง > 20 mmHg) และ Hypoxemia (SpO₂ < 90%)

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **Portable Chest X-Ray** — ประเมิน Pulmonary congestion และคัดกรอง Widened mediastinum / Pneumothorax โดยต้องไม่หน่วงเวลา Reperfusion
- [ ] **Bedside Echocardiogram (TTE)** — ส่งเมื่ออาการไม่ชัดเจน หรือสงสัย Mechanical complication (VSR, Papillary muscle rupture, Tamponade) และ Cardiogenic shock

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **CBC + Platelet** — ตรวจ Baseline Hb (< 8–10 g/dL เสี่ยง Type 2 MI) และ Platelet ก่อนเริ่ม DAPT / Anticoagulant
- [ ] **BUN / Cr (คำนวณ CrCl) + Electrolytes (Na⁺, K⁺, Mg²⁺)** — ปรับขนาด Enoxaparin (CrCl < 30 mL/min) และรักษาระดับ K⁺ > 4.0 mEq/L, Mg²⁺ > 2.0 mg/dL
- [ ] **Coagulogram (PT/INR, aPTT)** — จำเป็นในผู้ป่วยที่ใช้ Warfarin/DOAC หรือวางแผนให้ Fibrinolysis
- [ ] **Lipid Profile + FPG / HbA1c** — เจาะภายใน 24 ชม. แรกเพื่อประเมิน LDL-C เป้าหมาย (ACC/AHA 2025: < 70 mg/dL) และคัดกรองเบาหวาน

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **Anti-ischemic & Antiplatelet (0–10 นาที)**: ให้เคี้ยว **Aspirin 300–325 mg** ทันที (หรือ P2Y12 inhibitor หากแพ้ ASA รุนแรง) ร่วมกับ **Nitroglycerin** เพื่อบรรเทาอาการเจ็บหน้าอก (หลังคัดกรองว่าไม่มี RV MI, SBP < 90 mmHg, HR < 50 หรือ > 100/min และไม่ได้ใช้ PDE-5i ใน 24–48 ชม.)
- **STEMI Reperfusion**: ทำ **Primary PCI ≤ 90 นาที** (หรือ ≤ 120 นาทีกรณีส่งต่อ) หรือให้ **Fibrinolysis ≤ 30 นาที** แล้วส่งทำ Pharmaco-invasive PCI ภายใน **2–24 ชม.**
- **NSTE-ACS Anticoagulation & Risk Timing**: เริ่ม **UFH** หรือ **Enoxaparin** ร่วมกับประเมินเวลาส่งทำ Invasive ได้แก่ Immediate Invasive (**< 2 ชม.** ใน Shock/Refractory pain/Arrhythmia/Acute HF) และ Early Invasive (**< 24 ชม.** เมื่อ GRACE > 140)
- **เตรียม Cath Lab กรณีแพ้สารทึบแสง**: ใน **STEMI** ไม่ควรชะลอ Primary PCI ให้ฉีด **IV Hydrocortisone 200 mg + Antihistamine** ระหว่างนำเข้า Cath Lab และเลือก Iso-osmolar contrast ส่วนใน **NSTE-ACS** ที่รอได้ ให้ Prednisolone 50 mg PO (13h, 7h, 1h ก่อนทำ) ร่วมกับ Diphenhydramine

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
- **หมายเหตุกรณีแพ้ยา Aspirin**: หากเป็นเพียงผื่นเล็กน้อยหรือ AERD และอาการคงที่สามารถทำ **Rapid Aspirin Desensitization** ได้ แต่หากมีประวัติ **Anaphylaxis หรือ Angioedema รุนแรง** ให้ใช้ **P2Y12 Inhibitor (Clopidogrel หรือ Ticagrelor)** ทันที

| ยา (Drug) | ระดับการเลือก (Line) | ขนาดยา Loading → Maintenance | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวัง / ปรับไต |
|---|---|---|---|---|
| Aspirin (ASA) | 1st-Line | 300–325 mg เคี้ยว → 81 mg PO OD | ผู้ป่วย ACS ทุกรายที่ไม่มีข้อห้ามเลือดออกรุนแรง | ไม่ต้องปรับไต; ใช้คู่ PPI ในกลุ่มเสี่ยงเลือดออก GI |
| Ticagrelor | 1st-Line (P2Y12 ใน PCI) | 180 mg PO load → 90 mg PO BID ≥ 12 เดือน | STEMI/NSTE-ACS ที่ทำ PCI; ทางเลือกกรณีแพ้ Aspirin รุนแรง (Anaphylaxis) โดยใช้เป็น P2Y12 monotherapy | ห้าม load คู่ Fibrinolysis; หลีกเลี่ยงในประวัติ ICH หรือผู้ที่ใช้ OAC |
| Prasugrel | 1st-Line (P2Y12 หลังรู้ Anatomy) | 60 mg PO load → 10 mg PO OD ≥ 12 เดือน | ผู้ป่วย PCI ที่ทราบ Coronary anatomy แล้ว (ลดเหลือ 5 mg OD ถ้านน. < 60 kg หรืออายุ ≥ 75 ปี) | ห้ามใช้ในผู้ที่มีประวัติ Stroke หรือ TIA |
| Clopidogrel | 2nd-Line / Alternative (Fibrinolysis / แพ้ ASA) | 300–600 mg PO load → 75 mg PO OD ≥ 12 เดือน | ใช้คู่ **Fibrinolysis** (300 mg; อายุ >75 ปีให้ 75 mg ไม่ load), ผู้ป่วยกิน OAC (AFib), High Bleeding Risk, หรือแพ้ Aspirin รุนแรง | หลีกเลี่ยง Omeprazole/Esomeprazole เพราะลดฤทธิ์ยา |
| Unfractionated Heparin (UFH) | 1st-Line (PCI / CKD) | 60 U/kg (max 4,000 U) IV → 12 U/kg/hr (max 1,000 U/hr) | **Primary PCI**, **CrCl < 30 mL/min**, หรือผู้ป่วยเสี่ยงเลือดออกสูงที่อาจต้องหยุดหรือ reverse เร็ว | ปรับตาม aPTT 1.5–2× (50–70 วินาที); ไม่ต้องปรับไต |
| Enoxaparin | 1st-Line (Conservative / Fibrinolysis) | 1 mg/kg SC q12h (STEMI <75y: +30 mg IV bolus) | NSTE-ACS ที่ไม่ได้ทำ Cath ทันที หรือคู่ Fibrinolysis (อายุ ≥75y ลดเป็น 0.75 mg/kg SC q12h ไม่ bolus) | **CrCl < 30 mL/min**: ลดเหลือ 1 mg/kg SC **q24h** หรือเปลี่ยนเป็น UFH |
| Atorvastatin | 1st-Line | 40–80 mg PO OD (เริ่มทันที) | ผู้ป่วย ACS ทุกราย regardless of baseline LDL-C | **ACC/AHA 2025**: หาก LDL-C ยัง **≥ 70 mg/dL** ให้เพิ่ม Ezetimibe/PCSK9i |
| Ezetimibe | 2nd-Line (Add-on Non-Statin) | 10 mg PO OD | ผู้ป่วยที่ LDL-C ยัง ≥ 70 mg/dL แม้ได้ High-intensity statin สูงสุด หรือทน Statin ไม่ได้ | ปลอดภัยใน CKD ทุก Stage |
| Nitroglycerin (ISDN SL / NTG IV) | 1st-Line (Anti-ischemic) | ISDN 5 mg SL q5min (max 3) หรือ NTG 5–10 mcg/min IV drip | เจ็บหน้าอกต่อเนื่อง, HTN, หรือ Acute Pulmonary Edema | หลีกเลี่ยงใน **RV Infarction**, SBP < 90 mmHg, HR < 50 หรือ > 100/min และผู้ที่ใช้ PDE-5i ใน 24–48 ชม. |
| Pantoprazole | 1st-Line (GI Protection) | 40 mg PO OD ตลอดช่วง DAPT | ผู้ป่วย DAPT ที่อายุ ≥ 65 ปี, ประวัติแผลกระเพาะ/GI bleed, กิน OAC/Steroid/NSAIDs | ปลอดภัยเมื่อใช้คู่ Clopidogrel (ไม่ยับยั้ง CYP2C19) |

### 3. Non-Pharmacologic & Procedures
- **Primary PCI (ACC/AHA 2025 Class I)**: เลือก **Radial access** เป็นหลัก ใช้ **Intracoronary imaging (IVUS/OCT)** นำทางใน Complex PCI และพิจารณา **Complete revascularization** ใน Multivessel disease
- **Pharmaco-invasive / Rescue PCI**: หลัง Fibrinolysis ให้ประเมินซ้ำที่ **60–90 นาที** หากหลอดเลือดยังไม่เปิดให้ส่งทำ Rescue PCI ทันที แต่หากเปิดได้ให้ส่งทำ Angiography ภายใน **2–24 ชม.**
- **Cardiac Rehabilitation & Lifestyle**: ส่งเข้าโปรแกรม Cardiac Rehab, งดสูบบุหรี่เด็ดขาด และปรับอาหารลดไขมันอิ่มตัว/โซเดียม

### 4. Supportive Care
- **Oxygen Therapy**: ให้เฉพาะเมื่อ **`SpO₂ < 90%`** หรือมี Respiratory distress เท่านั้น (ไม่ให้ routine O₂ เมื่อ SpO₂ ปกติ)
- **GDMT & Secondary Prevention**: เริ่ม **Beta-blocker** และ **ACEi/ARB** (ใน LVEF ≤ 40%, HTN, DM หรือ Anterior MI) เมื่อ Hemodynamic คงที่ภายใน 24 ชม.
- **GI & Bleeding Protection**: ให้ Pantoprazole 40 mg PO OD คู่ DAPT ในกลุ่มเสี่ยงสูง (อายุ ≥ 65 ปี, ประวัติ UGIB/PUD, ใช้ OAC/NSAIDs/Steroid)

### 5. Monitoring & Lab Follow-up
- **Continuous ECG & Defibrillator Pads**: เฝ้าระวัง VF/VT, Complete AV block และ Hemodynamic instability ตลอด 24–48 ชม. แรก
- **Serial hs-cTn & Repeat ECG**: ตรวจซ้ำทุก 15–30 นาทีหากยังเจ็บหน้าอก และตรวจหลัง Reperfusion (60–90 นาที) เพื่อดู ST-segment resolution ≥ 50%
- **Electrolytes & Lipid Target**: คง **K⁺ > 4.0 mEq/L**, **Mg²⁺ > 2.0 mg/dL** และนัดตรวจ **Lipid Profile ใน 4–8 สัปดาห์** (ACC/AHA 2025: เพิ่ม non-statin หาก LDL-C ≥ 70 mg/dL)

## Disposition & Follow-up

- **CCU / ICU**: STEMI ทุกราย และ NSTE-ACS ที่มีความเสี่ยงสูง (Refractory angina, Shock, Arrhythmia, Acute HF)
- **Discharge**: DAPT อย่างน้อย 12 เดือน (พิจารณาปรับลดระยะได้ใน High Bleeding Risk), High-intensity statin พร้อมนัดตรวจ Lipid ใน 4–8 สัปดาห์, Beta-blocker, ACEi/ARB และ Cardiac Rehab

## Red Flags & Immediate Stabilization

- **Door-to-ECG ≤ 10 นาที**: ทำ 12-Lead ECG ทันทีในผู้ป่วยเจ็บหน้าอกหรืออาการเทียบเท่า (เหนื่อย จุกลิ้นปี่ หน้ามืดในผู้สูงอายุหรือเบาหวาน)
- **ข้อควรระวังก่อนให้ Nitroglycerin**: หลีกเลี่ยงใน Inferior STEMI ที่มี **RV infarction** (ควรทำ V3R–V4R เสมอ), SBP < 90 mmHg, HR < 50 หรือ > 100/min และผู้ที่ใช้ PDE-5 inhibitor ใน 24–48 ชม.
- **Oxygen**: ให้เฉพาะเมื่อ `SpO₂ < 90%` หรือมี respiratory distress เท่านั้น (ไม่ให้ routine O₂ เมื่อ SpO₂ ปกติ)
- **Cardiogenic Shock / Malignant Arrhythmia**: ติด defibrillator pads ให้พร้อมและ Activate Cath Lab โดยเร็ว

<!-- source: esc-2023 -->

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **วินิจฉัยจากอะไร**: อาการเจ็บหน้าอกขาดเลือด ร่วมกับ **12-Lead ECG ≤ 10 นาที**, **ESC 0h/1h hs-cTn Algorithm** (Class I), คำนวณ **GRACE Score** และประเมิน **ARC-HBR**
- **ค่า Cutoff ยืนยันโรค**:
  - **Rule-Out (0h/1h)**: hs-cTnT 0h **< 5 ng/L** (เมื่อเจ็บ > 3 ชม.) หรือ 0h **< 12 ng/L** + Δ1h **< 3 ng/L**
  - **Rule-In (0h/1h)**: hs-cTnT 0h **≥ 52 ng/L** หรือ Δ1h **≥ 5 ng/L**
  - **High-Risk NSTE-ACS**: Confirmed NSTEMI, Dynamic ST/T changes, Transient STE, หรือ **GRACE Score > 140**

### 1. ESC 0h/1h hs-cTn Algorithm & Risk Stratification (Class I)
| กลุ่มความเสี่ยง (ESC 2023) | เกณฑ์วินิจฉัย / Cutoffs | แนวทางและระยะเวลาทำ Invasive |
|---|---|---|
| **Rule-Out (0h/1h Algorithm)** | hs-cTn 0h ต่ำมาก (เช่น hs-cTnT < 5 ng/L เมื่อเจ็บ >3 ชม.) หรือ 0h ต่ำ (< 12 ng/L) + Δ1h < 3 ng/L | สามารถ Rule-out NSTEMI ได้อย่างปลอดภัย และประเมินสาเหตุอื่น |
| **Rule-In (0h/1h Algorithm)** | hs-cTn 0h สูง (เช่น hs-cTnT ≥ 52 ng/L) หรือ Δ1h ≥ 5 ng/L | ยืนยัน NSTEMI และส่งเข้าแผน Invasive |
| **Very High-Risk NSTE-ACS** | Shock, Refractory angina, Malignant arrhythmia, Acute HF, Dynamic ST/T ร่วมกับ STE ชั่วคราว | **Immediate Invasive < 2 ชม.** |
| **High-Risk NSTE-ACS** | Confirmed NSTEMI, Dynamic ST/T changes, Transient STE, **GRACE Score > 140** | **Early Invasive < 24 ชม.** |

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **12-Lead ECG (≤ 10 นาที)** — พร้อม V3R–V4R และ V7–V9 เมื่อสงสัย Inferior/Posterior MI
- [ ] **hs-cTn (0h / 1h Algorithm — Class I)** — เจาะทันทีที่ 0 ชม. และซ้ำที่ 1 ชม. เพื่อลดระยะเวลารอใน ER

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **GRACE Risk Score & Bedside Echo** — คำนวณ GRACE (> 140 = Early invasive < 24 ชม.) และตรวจ RWMA หากผลยังไม่ชัดเจน

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **CBC, BUN/Cr (CrCl), Electrolytes, Coagulogram** — ประเมินความเสี่ยงเลือดออกตามเกณฑ์ **ARC-HBR** และปรับขนาดยา Anticoagulant
- [ ] **Lipid Profile + HbA1c** — กำหนดเป้าหมาย **LDL-C < 55 mg/dL** และลดลง ≥ 50% จาก baseline

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **Stabilization & Anti-Ischemic**: เคี้ยว **Aspirin 150–300 mg** ทันที ร่วมกับ Anti-ischemic therapy และประเมิน **ARC-HBR bleeding risk**
- **Invasive Timing Strategy**: Very High-Risk NSTE-ACS ส่ง **Immediate Invasive < 2 ชม.**; High-Risk (GRACE > 140 / Confirmed NSTEMI) ส่ง **Early Invasive < 24 ชม.**
- **P2Y12 Pretreatment Rule (ESC 2023 Class III)**: ไม่แนะนำให้ Routine P2Y12 Pretreatment ใน NSTE-ACS ที่วางแผนทำ Coronary angiography **≤ 24 ชม.**

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
| ยา (Drug) | ระดับการเลือก (Line) | ขนาดยา (Dose) | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวัง |
|---|---|---|---|---|
| Aspirin | 1st-Line | 150–300 mg PO load → 75–100 mg PO OD | ผู้ป่วย ACS ทุกราย | หากแพ้ ASA รุนแรง ให้ใช้ P2Y12 monotherapy |
| Prasugrel | 1st-Line (Preferred เหนือ Ticagrelor ใน NSTE-ACS PCI) | 60 mg load → 10 mg PO OD | NSTE-ACS ที่ไปทำ PCI หลังรู้ Anatomy (ESC 2023 Class IIa เหนือ Ticagrelor) | ห้ามใช้ในผู้ที่มีประวัติ Stroke/TIA; ลดเหลือ 5 mg ถ้านน. <60 kg หรืออายุ ≥75y |
| Ticagrelor | 1st-Line | 180 mg load → 90 mg PO BID | STEMI/NSTE-ACS ที่ทำ PCI หรือรักษาด้วยยา (Conservative) | ไม่ให้ Routine pretreatment ใน NSTE-ACS ที่ทำ Cath ≤ 24 ชม. |
| Clopidogrel | 2nd-Line / Alternative | 300–600 mg load → 75 mg PO OD | ผู้ป่วย High Bleeding Risk (ARC-HBR), สูงอายุ ≥ 70 ปี, กิน OAC, หรือแพ้ยาอื่น | หลีกเลี่ยง Omeprazole |
| Fondaparinux | 1st-Line (NSTE-ACS รอ Cath > 24 ชม.) | 2.5 mg SC OD | NSTE-ACS ที่ไม่ได้ทำ Cath ทันที (เสี่ยงเลือดออกต่ำสุด) | ห้ามใช้หาก **eGFR < 20 mL/min** และต้องเสริม **UFH bolus** ขณะทำ PCI |
| High-Intensity Statin (Atorvastatin / Rosuvastatin) | 1st-Line | Atorvastatin 80 mg หรือ Rosuvastatin 40 mg PO OD | ACS ทุกราย; เพิ่ม **Ezetimibe 10 mg** ทันทีหากเดิมกิน Statin อยู่แล้ว LDL-C ยัง ≥ 55 | **ESC Target: LDL-C < 55 mg/dL** และลดลง ≥ 50% จาก baseline |

### 3. Non-Pharmacologic & Procedures
- **PCI & Access**: เลือก Radial access และพิจารณา Complete revascularization ใน Multivessel disease ตามความเหมาะสม
- **De-escalation / Abbreviated DAPT**: พิจารณา **Abbreviated DAPT (1–3 เดือน)** แล้วต่อ P2Y12 monotherapy ในผู้ป่วย High Bleeding Risk (ARC-HBR)

### 4. Supportive Care
- **Oxygen**: ให้เฉพาะเมื่อ `SpO₂ < 90%` หรือมี Hypoxemia
- **PPI Gastroprotection**: ให้คู่ DAPT ตลอดระยะเวลารักษาในผู้ป่วยเสี่ยงเลือดออก GI

### 5. Monitoring & Lab Follow-up
- **0h/1h hs-cTn & ARC-HBR**: ติดตามอาการและ ECG ต่อเนื่อง พร้อมประเมิน Bleeding risk
- **Lipid Profile Follow-up (4–6 สัปดาห์)**: เป้าหมาย **LDL-C < 55 mg/dL** และลดลง **≥ 50%** จาก baseline (เพิ่ม Ezetimibe/PCSK9i หากไม่ถึงเป้า)

## Disposition & Follow-up

- **DAPT Duration (ESC 2023)**: ระยะมาตรฐาน **12 เดือน**; พิจารณา **Abbreviated DAPT (1–3 เดือน)** แล้วต่อ P2Y12 monotherapy (เช่น Ticagrelor/Clopidogrel) ในผู้ป่วย High Bleeding Risk (ARC-HBR)

## Red Flags & Immediate Stabilization

- **Door-to-ECG ≤ 10 นาที**: ประเมินทันทีเพื่อแยก STEMI และ NSTE-ACS ในกรอบ Continuum เดียวกัน
- **Immediate Invasive Strategy (< 2 ชม.)** ใน Very High-Risk NSTE-ACS: Hemodynamic instability, Refractory chest pain, Life-threatening arrhythmia, Mechanical complication, Acute HF

<!-- source: thai-heart-2020 -->

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **วินิจฉัยจากอะไร**: อาการเจ็บหน้าอกขาดเลือด ร่วมกับ **12-Lead ECG (≤ 10 นาที)** ส่งเข้าเครือข่าย **Tele-ECG STEMI Fast Track** พร้อมตรวจเช็กข้อห้ามก่อนให้ Fibrinolysis
- **ค่า Cutoff ยืนยันโรค**:
  - **STEMI**: J-point STE **≥ 1.0 mm** ใน ≥ 2 contiguous leads (V2–V3 ชาย **≥ 2.0 mm** / หญิง **≥ 1.5 mm**) โดยไม่ควรรอผล hs-cTn ก่อนให้ยาละลายลิ่มเลือด
  - **NSTEMI**: อาการขาดเลือด ร่วมกับผล **hs-cTnI / hs-cTnT** สูงกว่า 99th URL

### 1. เกณฑ์ Tele-ECG และข้อห้ามก่อนให้ Fibrinolysis
- **Tele-ECG Fast Track**: ใช้เกณฑ์ ECG STEMI (J-point ≥ 1.0 mm ใน ≥ 2 leads; V2–V3 ชาย ≥ 2.0 mm / หญิง ≥ 1.5 mm) และ NSTEMI สากลร่วมกับระบบส่งภาพ ECG ปรึกษาอายุรแพทย์โรคหัวใจประจำเครือข่ายจังหวัด
- **Absolute Contraindications ก่อน Fibrinolysis ทุกราย**: ประวัติ ICH ตลอดชีวิต, Ischemic stroke ใน 3 เดือน, Active internal bleeding, สงสัย Aortic dissection, Brain tumor/AVM, อุบัติเหตุศีรษะรุนแรงใน 3 เดือน

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **12-Lead ECG + ส่งเข้ากลุ่ม Tele-ECG เครือข่าย รพ.ศูนย์ (≤ 10 นาที)** — ยืนยัน STEMI และตัดสินใจ Primary PCI vs Fibrinolysis ทันที
- [ ] **Bedside DTX & BP แขน 2 ข้าง** — คัดกรองข้อห้าม Fibrinolysis (สงสัย Aortic dissection, Severe uncontrolled HTN > 180/110)

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **hs-cTnI / hs-cTnT** — ส่งเพื่อยืนยัน NSTEMI (ไม่ควรรอผลก่อนให้ยาละลายลิ่มเลือดใน STEMI)
- [ ] **Portable CXR** — คัดกรอง Widened mediastinum โดยไม่หน่วง Door-to-needle time ≤ 30 นาที

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **CBC + Platelet, BUN/Cr (CrCl), Electrolytes, Coagulogram (PT/INR, aPTT)** — ตรวจเช็กข้อห้ามเลือดออกและปรับขนาด Enoxaparin (CrCl < 30)
- [ ] **Lipid Profile + FPG / HbA1c** — วางแผนควบคุมปัจจัยเสี่ยงหลังส่งต่อ

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **Tele-ECG & Dual Antiplatelet**: เคี้ยว **Aspirin 300 mg** ร่วมกับ **Clopidogrel 300 mg** (หรือ **75 mg** หากอายุ > 75 ปี) และตรวจสอบ Fibrinolytic checklist
- **Fibrinolysis ≤ 30 นาที (Door-to-Needle)**: หากส่งต่อไปทำ Primary PCI ไม่ทัน **120 นาที** ให้ฉีด **Tenecteplase** (Preferred) หรือ **Streptokinase** พร้อม **Enoxaparin/UFH** ทันที (ไม่ควรใช้ Streptokinase ซ้ำในผู้ป่วยที่เคยได้รับมาก่อน)

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
| ยา (Drug) | ระดับการเลือก (Line) | ขนาดยา (Dose) | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวังในบริบทไทย |
|---|---|---|---|---|
| Tenecteplase (TNK) | 1st-Line (Fibrin-specific) | 30–50 mg ตามน้ำหนัก (0.5 mg/kg) IV bolus ใน 5–10 วิ | ผู้ป่วย STEMI ที่ส่ง PCI ไม่ทัน 120 นาที โดยเฉพาะผู้เคยได้ SK มาก่อน | ลดขนาดลง 50% หากอายุ ≥ 75 ปี |
| Streptokinase (SK) | 2nd-Line / Alternative (รพช.) | 1.5 million units IV drip ใน 60 นาที | ใช้เมื่อไม่มี TNK/Alteplase ใน รพช. และไม่เคยได้รับ SK มาก่อน | ระวัง Hypotension และ Allergic reaction และห้ามใช้ซ้ำในผู้ป่วยที่เคยได้รับมาก่อน |
| Clopidogrel (คู่ Fibrinolysis) | 1st-Line (P2Y12 คู่ยาละลายลิ่มเลือด) | 300 mg PO load → 75 mg OD (อายุ >75y: 75 mg ไม่ load) | ผู้ป่วย STEMI ที่ได้ Fibrinolysis ทุกราย (หรือแพ้ Aspirin ใช้เดี่ยว) | ไม่แนะนำให้ load Ticagrelor หรือ Prasugrel คู่กับ Fibrinolysis |
| Enoxaparin (คู่ Fibrinolysis) | 1st-Line (Anticoagulant) | <75y: 30 mg IV bolus + 1 mg/kg SC q12h | ผู้ป่วย STEMI ที่ได้ Fibrinolysis และ CrCl ≥ 30 (อายุ ≥75y: 0.75 mg/kg SC ไม่ bolus) | **CrCl < 30 mL/min**: ลดเป็น 1 mg/kg SC q24h หรือเปลี่ยนเป็น UFH |

### 3. Non-Pharmacologic & Procedures
- **Pharmaco-invasive Transfer (2–24 ชม.)**: ส่งต่อผู้ป่วยที่เปิดหลอดเลือดสำเร็จไปยัง รพ.ศูนย์ เพื่อทำ Coronary angiography ภายใน **2–24 ชม.**
- **Rescue PCI**: ส่งต่อทำ PCI ฉุกเฉินทันทีหากประเมินไม่ตอบสนองต่อ Fibrinolysis ที่ 60–90 นาที

### 4. Supportive Care
- **Oxygen & Hemodynamic Monitoring**: ให้ O₂ เฉพาะเมื่อ `SpO₂ < 90%`; เตรียม Atropine และ IV fluid กรณีเกิด Hypotension ระหว่างให้ Streptokinase
- **Anti-ischemic & Statin**: ให้ High-intensity statin และ PPI ร่วมด้วยตั้งแต่แรกรับ

### 5. Monitoring & Lab Follow-up
- **Reperfusion Check (60–90 นาทีหลัง Fibrinolysis)**: ทำ 12-Lead ECG ซ้ำ หาก ST ลดลง **< 50%** หรือยังเจ็บหน้าอก ควรส่งทำ **Rescue PCI** ทันที
- **Bleeding & Renal Check**: เฝ้าระวัง ICH/GI bleed และประเมิน CrCl เพื่อปรับขนาด Enoxaparin (ลดเป็น q24h เมื่อ CrCl < 30 mL/min)

## Red Flags & Immediate Stabilization

- **เครือข่าย STEMI Fast Track ประเทศไทย**: หากอยู่ รพช./รพท. ที่ไม่สามารถส่งต่อไปทำ Primary PCI ได้ภายใน **120 นาที** ให้เริ่ม **Fibrinolysis ภายใน ≤ 30 นาที** (Door-to-needle) แล้วส่งต่อไปทำ **Pharmaco-invasive PCI** ภายใน 2–24 ชม.
- **ข้อควรระวัง Streptokinase**: หลีกเลี่ยงการให้ Streptokinase ซ้ำในผู้ป่วยที่เคยได้รับมาก่อน เนื่องจากเสี่ยงต่ออาการแพ้รุนแรงและฤทธิ์ยาลดลงจากแอนติบอดี

<!-- source: comparison -->

## Key Differences (ACC/AHA 2025 vs ESC 2023 vs Thai Heart)

| ประเด็นเปรียบเทียบ | ACC/AHA 2025 | ESC 2023 | Thai Heart (บริบท รพ.ไทย) |
|---|---|---|---|
| เป้าหมาย LDL-C หลัง ACS | เพิ่ม non-statin เมื่อ **≥ 70 mg/dL** (พิจารณาได้แม้ 55–69) | **< 55 mg/dL** และลด ≥ 50% จาก baseline | ยึดเป้า < 55–70 mg/dL ตามความเสี่ยง |
| P2Y12 Pretreatment ใน NSTE-ACS | ไม่แนะนำ routine หากทำ PCI ≤ 24 ชม. | คัดค้าน routine pretreatment (Class III) หากทำ PCI ≤ 24 ชม. | ปรับตามระยะเวลารอคิว Cath Lab ในแต่ละ รพ. |
| ทางเลือก P2Y12 ใน PCI | Ticagrelor หรือ Prasugrel (เท่ากัน) | แนะนำ Prasugrel เหนือ Ticagrelor (Class IIa) ใน NSTE-ACS | Clopidogrel ยังใช้บ่อยในกลุ่ม Fibrinolysis และข้อจำกัดสิทธิ |
| Fibrinolysis ใน รพ.ห่างไกล | Tenecteplase / Alteplase (Fibrin-specific) | Tenecteplase (ลดครึ่งขนาดใน ≥75 ปี) | ใช้ทั้ง Tenecteplase และ Streptokinase (ไม่ใช้ SK ซ้ำ) |
