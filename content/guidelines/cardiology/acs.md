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
lastReviewed: "2026-12-08"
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

## Red Flags & Immediate Stabilization

- **Door-to-ECG ≤ 10 นาที**: ทำ 12-Lead ECG ทันทีในผู้ป่วยเจ็บหน้าอกหรืออาการเทียบเท่า (เหนื่อย จุกลิ้นปี่ หน้ามืดในผู้สูงอายุ/เบาหวาน)
- **ห้ามให้ Nitroglycerin** หากมี Inferior STEMI ร่วมกับ **RV infarction** (ทำ V3R–V4R เสมอ!), SBP < 90 mmHg, HR < 50 หรือ > 100/min หรือใช้ยา PDE-5 inhibitor ใน 24–48 ชม.
- **Oxygen**: ให้เฉพาะเมื่อ `SpO₂ < 90%` หรือมี respiratory distress เท่านั้น (ไม่ให้ routine O₂ เมื่อ SpO₂ ปกติ)
- **Cardiogenic Shock / Malignant Arrhythmia**: ติด defibrillator pads พร้อมทันทีและ Activate Cath Lab เร่งด่วน

## Diagnostic Criteria & Differential Diagnosis

### เกณฑ์วินิจฉัย Type 1 ACS (ACC/AHA 2025 Unified Document)
- **STEMI**: ST-elevation ใหม่ที่ J-point ใน ≥ 2 contiguous leads (`V2–V3`: ชาย ≥40y ≥2.0 mm, ชาย <40y ≥2.5 mm, หญิง ≥1.5 mm; leads อื่น ≥1.0 mm)
- **STEMI Equivalents**: Posterior MI (ST depression V1–V3 → ทำ V7–V9), De Winter pattern, New LBBB ที่เข้าเกณฑ์ Modified Sgarbossa
- **NSTEMI vs Unstable Angina**: อาการ ischemic + ECG ปกติ/STD/TWI แยก NSTEMI ด้วยการขึ้น-ลงของ **hs-cTn > 99th percentile URL**

### Differential Diagnosis ที่อันตรายถึงชีวิต (Do Not Miss)
| โรคที่ต้องแยกออก | จุดสังเกตและการตรวจแยก |
|---|---|
| Acute Aortic Dissection | เจ็บฉีกขาดทะลุหลัง, BP แขน 2 ข้างต่าง >20 mmHg → **ห้ามให้ Anticoagulant!** ส่ง CTA |
| Pulmonary Embolism (PE) | เหนื่อยเฉียบพลัน, Hypoxemia, Tachycardia → Wells PE / CTPA |
| Tension Pneumothorax | เสียงปอดหายข้างเดียว, Trachea เบี่ยง, ช็อก → Needle decompression |
| Acute Pericarditis | เจ็บมากเวลานอนหงาย ดีขึ้นเวลาโน้มตัว, Diffuse concave STE + PR depression |

## Lab & Imaging Workup

- [ ] **12-Lead ECG (ภายใน ≤ 10 นาที)** — ทำซ้ำทุก 15–30 นาทีหากยังเจ็บหน้าอก + ทำ V3R–V4R (Inferior MI) และ V7–V9 (Posterior MI)
- [ ] **Serial High-Sensitivity Troponin (hs-cTnI/T)** — ตรวจที่ 0 ชม. และ 1–2 ชม. (อย่ารอ Troponin ใน STEMI!)
- [ ] **CBC + Platelet** — ตรวจ Baseline Hb/Plt ก่อนให้ DAPT และ Anticoagulant
- [ ] **BUN / Cr + Electrolytes (Na⁺, K⁺, Mg²⁺)** — คำนวณ CrCl ปรับขนาด Enoxaparin และคง K⁺ > 4.0, Mg²⁺ > 2.0
- [ ] **Coagulogram (PT/INR, aPTT)** — สำคัญในผู้ป่วยกิน Warfarin/DOAC หรือวางแผน Fibrinolysis
- [ ] **Lipid Profile + FPG / HbA1c** — เจาะภายใน 24 ชม. แรกเพื่อวางแผน Lipid-lowering
- [ ] **Portable CXR** — ดู Pulmonary congestion และคัดกรอง Widened mediastinum โดยต้องไม่หน่วงเวลา Reperfusion

## Treatment & Practical Order Set

### 1. Reperfusion Strategy ใน STEMI (ACC/AHA 2025)
- **Primary PCI (Preferred — Class I)**: ทำภายใน **≤ 90 นาที** (รพ.มี Cath Lab) หรือ **≤ 120 นาที** (ส่งต่อ) โดยเน้น **Radial Access (Class I)**, **Intravascular Imaging (IVUS/OCT — Class I)** และ **Complete Revascularization** ใน Multivessel disease ที่ไม่มี shock
- **Fibrinolysis**: หากส่งไป PCI ไม่ทัน 120 นาที → ให้ยาละลายลิ่มเลือดภายใน **≤ 30 นาที** แล้วส่งทำ Pharmaco-invasive PCI ภายใน 2–24 ชม.

### 2. ยาและขนาดยาหลัก (Adult — 1 แถว = 1 ยา)
| ยา (Drug) | ขนาดยา Loading → Maintenance | วิธีให้ / ระยะเวลา | ข้อควรระวัง / ปรับไต |
|---|---|---|---|
| Aspirin (ASA) | 300–325 mg → 81 mg | เคี้ยวทันที → PO OD ตลอดชีวิต | ให้ทุกรายที่ไม่มีข้อห้ามเลือดออกรุนแรง |
| Ticagrelor | 180 mg → 90 mg | PO load → PO BID ≥ 12 เดือน | Preferred P2Y12 ใน PCI; **ห้าม load คู่ Fibrinolysis** |
| Prasugrel | 60 mg → 10 mg | PO load → PO OD ≥ 12 เดือน | ใช้หลังรู้ผล Coronary anatomy; **ห้ามใช้หากมีประวัติ Stroke/TIA** |
| Clopidogrel | 300–600 mg → 75 mg | PO load → PO OD ≥ 12 เดือน | ใช้เมื่อทำ Fibrinolysis (300 mg; อายุ >75y ให้ 75 mg ไม่ต้อง load) |
| Enoxaparin | 1 mg/kg (STEMI <75y: +30 mg IV bolus) | SC q12h (≥75y: 0.75 mg/kg ไม่ bolus) | **CrCl < 30**: ลดเหลือ 1 mg/kg SC **q24h** หรือเปลี่ยนเป็น UFH |
| Unfractionated Heparin (UFH) | 60 U/kg (max 4,000 U) → 12 U/kg/hr | IV bolus → IV drip (max 1,000 U/hr) | ปรับตาม aPTT 1.5–2×; เหมาะใน CrCl < 30 หรือ Primary PCI |
| Atorvastatin | 40–80 mg | PO OD (เริ่มทันทีทุกราย) | **ACC/AHA 2025**: หาก LDL-C ยัง **≥ 70 mg/dL** ให้เพิ่ม non-statin (Ezetimibe/PCSK9i) |
| Nitroglycerin (ISDN SL / NTG IV) | ISDN 5 mg SL q5min (max 3) หรือ NTG 5–10 mcg/min | SL หรือ IV drip titrate ลดอาการเจ็บ | **ห้ามให้ใน RV Infarction, SBP < 90, หรือใช้ PDE-5i** |
| Pantoprazole (GI Protection) | 40 mg | PO OD ตลอดช่วง DAPT | แนะนำทุกรายที่เสี่ยงเลือดออก GI (เลี่ยง Omeprazole คู่ Clopidogrel) |

## Disposition & Follow-up

- **CCU / ICU**: STEMI ทุกราย และ NSTE-ACS ที่มีความเสี่ยงสูง (Refractory angina, Shock, Arrhythmia, Acute HF)
- **Discharge**: DAPT อย่างน้อย 12 เดือน (ลดระยะได้ใน High Bleeding Risk), High-intensity statin + นัดเช็ก Lipid ใน 4–8 สัปดาห์, Beta-blocker, ACEi/ARB และ Cardiac Rehab

<!-- source: esc-2023 -->

## Red Flags & Immediate Stabilization

- **Door-to-ECG ≤ 10 นาที**: ประเมินทันทีเพื่อแยก STEMI vs NSTE-ACS ในกรอบ Continuum เดียวกัน
- **Immediate Invasive Strategy (< 2 ชม.)** ใน Very High-Risk NSTE-ACS: Hemodynamic instability, Refractory chest pain, Life-threatening arrhythmia, Mechanical complication, Acute HF

## Diagnostic Criteria & Differential Diagnosis

### ESC 0h/1h hs-cTn Algorithm (Preferred — Class I)
- ใช้การตรวจ **hs-cTn ที่ 0 ชม. และ 1 ชม.** (หรือ 0h/2h) เพื่อ Rule-out / Rule-in NSTEMI อย่างรวดเร็วและปลอดภัย
- **Early Invasive Strategy (< 24 ชม.)** ใน High-Risk NSTE-ACS: Confirmed NSTEMI, Dynamic ST/T changes, Transient ST elevation, GRACE score > 140

## Lab & Imaging Workup

- [ ] **12-Lead ECG (≤ 10 นาที)** — พร้อม V3R–V4R และ V7–V9 เมื่อสงสัย
- [ ] **hs-cTn (0h / 1h Algorithm)** — แนวทางหลักของ ESC 2023 เพื่อลดระยะเวลารอใน ER
- [ ] **CBC, BUN/Cr, Electrolytes, Lipid Profile, HbA1c** — ประเมินความเสี่ยงเลือดออก (ARC-HBR) และ LDL-C เป้าหมาย

## Treatment & Practical Order Set

### จุดเน้นเฉพาะของ ESC 2023 (1 แถว = 1 ยา)
| ยา (Drug) | ขนาดยา (Dose) | วิธีให้ / แนวทาง ESC 2023 | ข้อควรระวัง |
|---|---|---|---|
| Aspirin | 150–300 mg → 75–100 mg | PO load → PO OD | ให้ทันทีทุกราย |
| P2Y12 Inhibitor (Prasugrel / Ticagrelor) | Prasugrel 60→10 mg หรือ Ticagrelor 180→90 mg BID | **ไม่แนะนำ Routine Pretreatment ใน NSTE-ACS** ที่วางแผนทำ Cath ≤ 24 ชม.! | ESC 2023 ให้ **Prasugrel เหนือกว่า Ticagrelor** (Class IIa) ในผู้ป่วย NSTE-ACS ที่ไปทำ PCI |
| Fondaparinux | 2.5 mg | SC OD | Preferred Anticoagulant ใน NSTE-ACS ที่ไม่ได้ทำ Cath ทันที (ต้องเสริม UFH bolus ตอนทำ PCI!) |
| High-Intensity Statin ± Ezetimibe | Atorvastatin 80 mg หรือ Rosuvastatin 40 mg | PO OD (เริ่มทันที) | **ESC Target**: **LDL-C < 55 mg/dL** และลดลง ≥ 50% จาก baseline! |

## Disposition & Follow-up

- **DAPT Duration (ESC 2023)**: Default **12 เดือน**; พิจารณา **Abbreviated DAPT (1–3 เดือน)** แล้วต่อ P2Y12 monotherapy (เช่น Ticagrelor/Clopidogrel) ในผู้ป่วย High Bleeding Risk (HBR)

<!-- source: thai-heart-2020 -->

## Red Flags & Immediate Stabilization

- **เครือข่าย STEMI Fast Track ประเทศไทย**: หากอยู่ รพช./รพท. ที่ไม่สามารถส่งต่อไปทำ Primary PCI ได้ภายใน **120 นาที** → ให้ **Fibrinolysis ทันทีภายใน ≤ 30 นาที** (Door-to-needle) แล้วส่งต่อไปทำ **Pharmaco-invasive PCI** ภายใน 2–24 ชม.
- **ห้ามให้ Streptokinase ซ้ำ** ในผู้ป่วยที่เคยได้รับ Streptokinase มาก่อนในชีวิต (เสี่ยงแพ้รุนแรงและดื้อยาจากแอนติบอดี!)

## Diagnostic Criteria & Differential Diagnosis

- ใช้เกณฑ์ ECG STEMI และ NSTEMI สากลร่วมกับระบบส่งภาพ ECG ปรึกษาอายุรแพทย์โรคหัวใจประจำเครือข่ายจังหวัด (Tele-ECG STEMI Fast Track)

## Lab & Imaging Workup

- [ ] **12-Lead ECG + ส่งเข้ากลุ่ม Tele-ECG เครือข่าย รพ.ศูนย์** — ยืนยัน STEMI และตัดสินใจ Primary PCI vs Fibrinolysis
- [ ] **CBC, Cr, Electrolytes, Coagulogram** — เช็กข้อห้ามเลือดออกก่อนให้ยาละลายลิ่มเลือด (Absolute contraindications: ประวัติ ICH, Ischemic stroke <3 เดือน, Active bleeding, สงสัย Aortic dissection)

## Treatment & Practical Order Set

### ยาละลายลิ่มเลือด (Fibrinolytics) ที่มีใช้จริงใน รพ.ไทย (1 แถว = 1 ยา)
| ยา (Drug) | ขนาดยา (Dose) | วิธีให้ | ข้อควรระวังในบริบทไทย |
|---|---|---|---|
| Tenecteplase (TNK) | 30–50 mg (ตามน้ำหนักตัว 0.5 mg/kg) | IV Single Bolus ใน 5–10 วินาที | สะดวกและปลอดภัยกว่า SK (ลดขนาดลง 50% หากอายุ ≥ 75 ปี!) |
| Streptokinase (SK) | 1.5 million units | IV infusion ใน 60 นาที | มีใน รพช.ทุกแห่ง; ระวัง Hypotension และ **ห้ามให้ซ้ำในชีวิต!** |
| Clopidogrel (คู่ Fibrinolysis) | 300 mg (อายุ >75 ปี ให้ 75 mg ไม่ต้อง load) | PO ทันทีคู่กับ Aspirin 300 mg | ห้าม load Ticagrelor คู่ Fibrinolysis |
| Enoxaparin (คู่ Fibrinolysis) | <75y: 30 mg IV + 1 mg/kg SC q12h | ปรับลดใน ≥75y (0.75 mg/kg ไม่ bolus) | CrCl < 30 เปลี่ยนเป็น q24h หรือ UFH |

<!-- source: comparison -->

## Key Differences (ACC/AHA 2025 vs ESC 2023 vs Thai Heart)

| ประเด็นเปรียบเทียบ | ACC/AHA 2025 | ESC 2023 | Thai Heart (บริบท รพ.ไทย) |
|---|---|---|---|
| เป้าหมาย LDL-C หลัง ACS | เพิ่ม non-statin เมื่อ **≥ 70 mg/dL** (พิจารณาได้แม้ 55–69) | **< 55 mg/dL** และลด ≥ 50% จาก baseline | ยึดเป้า < 55–70 mg/dL ตามความเสี่ยง |
| P2Y12 Pretreatment ใน NSTE-ACS | ไม่แนะนำ routine หากทำ PCI ≤ 24 ชม. | คัดค้าน routine pretreatment (Class III) หากทำ PCI ≤ 24 ชม. | ปรับตามระยะเวลารอคิว Cath Lab ในแต่ละ รพ. |
| ทางเลือก P2Y12 ใน PCI | Ticagrelor หรือ Prasugrel (เท่ากัน) | แนะนำ Prasugrel เหนือ Ticagrelor (Class IIa) ใน NSTE-ACS | Clopidogrel ยังใช้บ่อยในกลุ่ม Fibrinolysis และข้อจำกัดสิทธิ |
| Fibrinolysis ใน รพ.ห่างไกล | Tenecteplase / Alteplase (Fibrin-specific) | Tenecteplase (ลดครึ่งขนาดใน ≥75 ปี) | ใช้ทั้ง Tenecteplase และ Streptokinase (ห้ามให้ SK ซ้ำ!) |
