---
id: acute-ischemic-stroke
slug: acute-ischemic-stroke
title: "Acute Ischemic Stroke (AIS)"
titleTh: "โรคหลอดเลือดสมองตีบหรืออุดตันเฉียบพลัน"
specialty: neurology
aliases: ["AIS", "Stroke", "CVA", "Fast Track", "rt-PA", "Alteplase", "Tenecteplase", "EVT", "อัมพฤกษ์", "อัมพาต", "ปากเบี้ยว", "แขนขาอ่อนแรง"]
setting: ["ER", "IPD", "ICU"]
urgency: emergency
guidelineOrg: "AHA/ASA 2026 • Thai Stroke Society"
guidelineYear: 2026
thaiCpg: "Thai Stroke Society Acute Ischemic Stroke CPG"
thaiCpgYear: 2023
lastReviewed: "2026-12-13"
nextReviewDue: "2027-12-08"
status: current
calculators: ["cha2ds2-va", "crcl"]
drugs: ["Tenecteplase (TNK)", "Alteplase (rt-PA)", "Aspirin", "Clopidogrel", "Nicardipine", "Labetalol", "Atorvastatin"]
labs: ["Non-Contrast CT Brain (≤20 min)", "CTA Head & Neck", "DTX (STAT!)", "CBC + Platelet", "PT/INR & aPTT", "12-Lead ECG", "Electrolytes & Troponin"]
symptoms: ["hemiparesis", "aphasia", "facial droop", "แขนขาอ่อนแรงครึ่งซีก", "ปากเบี้ยว", "พูดไม่ชัด", "เดินเซ"]
summary: "แนวทาง Stroke Fast Track แยกชัดเจนระหว่าง AHA/ASA 2026 (Tenecteplase Class I, Disabling vs Nondisabling, ขยาย EVT Large Core) กับ Thai Stroke Fast Track (Tele-stroke & Drip-and-Ship)"
sources:
  - id: aha-asa-2026-ais
    label: "AHA/ASA 2026"
    org: "AHA / ASA"
    year: 2026
    title: "2026 Guideline for the Early Management of Patients With Acute Ischemic Stroke"
    url: "https://www.ahajournals.org/journal/str"
    region: international
  - id: thai-stroke-2023
    label: "Thai Stroke Society"
    org: "สมาคมโรคหลอดเลือดสมองไทย (Thai Stroke Society)"
    year: 2023
    title: "แนวทางการรักษาโรคหลอดเลือดสมองตีบหรืออุดตันสำหรับแพทย์ (Thai Stroke Society)"
    url: "https://thaistrokesociety.org/"
    region: thai
changelog:
  - year: 2026
    summary: "AHA/ASA 2026 แทนฉบับ 2018/2019: รับรอง Tenecteplase (0.25 mg/kg) Class I เทียบเท่า Alteplase ใน 4.5 ชม., ย้ำหลัก 'Treat disabling deficits ไม่ยึดเลข NIHSS ต่ำ', แนะนำ DAPT ใน minor nondisabling stroke และขยายเกณฑ์ EVT รวม Large core / Basilar occlusion"
references: []
---

<!-- source: aha-asa-2026-ais -->

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **แนวทางวินิจฉัย**: ประเมินอาการทางระบบประสาทเฉียบพลัน (**BE-FAST**) ร่วมกับ **Last Known Well (LKW)**, **Bedside DTX STAT**, **Non-Contrast CT Brain (≤ 20 นาที)** เพื่อแยก ICH และ **CTA Head & Neck** เพื่อหา LVO
- **ค่าตัดตัดสินสำคัญ (AHA/ASA 2026)**:
  - **Rule Out Hypoglycemia**: **DTX < 60 mg/dL**
  - **IVT Eligibility**: **LKW ≤ 4.5 ชม.** + Disabling deficit (ไม่ยึดเฉพาะตัวเลข NIHSS ต่ำ) + **BP < 185/110 mmHg** + Plt ≥ 100,000, INR ≤ 1.7
  - **EVT Eligibility**: LVO (ICA, M1, Basilar) ที่ **0–24 ชม.** รวมถึง **Large Core (ASPECTS 3–5)**

### 1. เกณฑ์ประเมินทางคลินิกและภาพถ่ายสมอง: BE-FAST, NIHSS & ASPECTS (AHA/ASA 2026)
- **หลักการของ AHA/ASA 2026 ("Treat the Patient, Not the Number")**: ตัดสินใจให้ IVT จาก Disabling vs Nondisabling Deficit ไม่ใช่ดูเฉพาะคะแนน NIHSS

| เครื่องมือ / เกณฑ์ | ค่าตัดตัดสิน (Exact Cutoffs) | การแปลผลและการตัดสินใจรักษา |
|---|---|---|
| **NIHSS Severity** | **0**: ไม่มีอาการ; **1–4**: Minor; **5–15**: Moderate; **16–20**: Mod-Severe; **21–42**: Severe | Disabling deficit (พูดไม่ได้, ตามองไม่เห็น, ใช้มือไม่ได้) แม้ NIHSS ต่ำ → ให้ IVT ≤ 4.5 ชม. |
| **Minor Nondisabling Stroke** | **NIHSS ≤ 5** และไม่กระทบการทำงานหรือชีวิตประจำวัน (เช่น ชาอย่างเดียว) | ไม่แนะนำ IVT → ให้ Short-term **DAPT 21 วัน** (ARAMIS trial) |
| **ASPECTS (Non-Contrast CT — 0 ถึง 10)** | **ASPECTS ≥ 6**: Small/Standard Core; **ASPECTS 3–5**: Large Core | AHA/ASA 2026 ขยายข้อบ่งชี้ **EVT** ครอบคลุมทั้ง Standard Core และ Large Core (ASPECTS 3–5) รวมถึง Basilar occlusion |
| **IVT Lab Contraindication Cutoffs** | **Platelet < 100,000/µL**, **INR > 1.7**, aPTT สูง, หรือกิน **DOAC ภายใน 48 ชม.** (เว้นผลตรวจเฉพาะปกติ/Reverse ได้) | ไม่ควรหน่วงเวลา IVT เพื่อรอผล Lab ในผู้ที่ไม่ได้กิน Anticoagulant และไม่มีประวัติเลือดออก |

### 2. แผนผัง Stroke Fast Track (AHA/ASA 2026 Diagnostic & Reperfusion Flowchart)
```mermaid
flowchart TD
    A["Sudden BE-FAST Deficit: Check LKW + Bedside DTX STAT"] --> B{"DTX < 60 mg/dL?"}
    B -->|"Yes"| C["Give IV Dextrose -> Reassess Neuro Deficit"]
    B -->|"No"| D["Non-Contrast CT Brain <= 20 min + CTA Head and Neck"]
    D --> E{"ICH or Non-Stroke Lesion on CT?"}
    E -->|"Yes"| F["Manage ICH / Tumor / Subdural Hematoma"]
    E -->|"No - Confirmed AIS"| G{"LKW <= 4.5h and Disabling Deficit?"}
    G -->|"Yes"| H{"BP < 185/110 and No IVT Contraindication?"}
    H -->|"Yes"| I["Give IV Tenecteplase 0.25 mg/kg or Alteplase 0.9 mg/kg"]
    H -->|"No"| J["Lower BP < 185/110 with IV Nicardipine / Labetalol First"]
    G -->|"No - Minor Nondisabling or > 4.5h"| K["No IVT: Permissive HTN up to 220/120 + ASA or 21-Day DAPT"]
    I --> L{"LVO on CTA: ICA / M1 / Basilar within 0-24h?"}
    K --> L
    L -->|"Yes"| M["Immediate Mechanical Thrombectomy EVT - Do NOT Wait for IVT Response"]
    L -->|"No"| N["Admit Stroke Unit + Neuro/BP Checks + Repeat CT at 24h"]
    M --> N
```

### 3. Stroke Mimics ที่ต้องแยกออก (Differential Diagnosis)
| ภาวะที่คล้าย AIS | จุดสังเกตและการตรวจแยก |
|---|---|
| Hypoglycemia (`DTX < 60 mg/dL`) | เกิดแขนขาอ่อนแรงครึ่งซีกหรือพูดไม่ชัดคล้าย Stroke จึงต้องเจาะ DTX ทันที |
| Post-ictal Todd's Paralysis | มีประวัติชักนำมาก่อน อ่อนแรงดีขึ้นเองภายใน 24–48 ชม. |
| Hemiplegic Migraine / Aura | อายุน้อย อาการค่อยๆ ลาม (Marching) 5–20 นาที ร่วมกับปวดศีรษะ |
| Intracerebral Hemorrhage (ICH) | แยกจาก AIS ด้วยอาการไม่ได้ทั้งหมด จึงต้องทำ Non-contrast CT Brain เสมอ |

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **Bedside DTX (STAT)** — ผลเลือดเพียงอย่างเดียวที่ต้องรอก่อนให้ IVT เพื่อตัด Hypoglycemia (`< 60 mg/dL`)
- [ ] **Non-Contrast CT Brain (Door-to-CT ≤ 20 นาที)** — แยก ICH และประเมิน **ASPECTS (0–10)**
- [ ] **CTA Head & Neck (ไม่ต้องรอค่า Cr หากสงสัย LVO)** — คัดกรอง Large Vessel Occlusion (ICA, M1, Basilar) เพื่อทำ EVT (กรณีแพ้สารทึบแสงรุนแรงพิจารณา Non-contrast CT + MRA หรือ Premedication ตามนโยบายศูนย์)

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **CBC + Platelet, PT/INR, aPTT** — ตรวจหาข้อห้าม IVT (**Plt < 100,000, INR > 1.7**) โดยไม่หน่วงเวลา IVT ในผู้ที่ไม่ได้กิน Anticoagulant
- [ ] **12-Lead ECG + Cardiac Monitoring** — คัดกรอง Atrial Fibrillation และ Acute MI ร่วม

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **Electrolytes, BUN/Cr, hs-Troponin** — ประเมินโรคร่วมและภาวะหัวใจขาดเลือด
- [ ] **Lipid Profile + FPG / HbA1c** — วางแผน Secondary prevention (High-intensity statin + คุมเบาหวาน)
- [ ] **Repeat CT Brain ที่ 24 ชม. หลัง IVT (หรือ STAT หากอาการทรุด)** — ยืนยันไม่มี Hemorrhagic transformation ก่อนเริ่ม Antiplatelet

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **Stroke Fast Track (Door-to-CT ≤ 20 นาที / Door-to-Needle ≤ 45–60 นาที)**: เจาะ Bedside DTX และทำ Non-Contrast CT Brain แยก ICH ทันที
- **ความดันโลหิตก่อนให้ IVT**: ลด BP ให้ **< 185/110 mmHg** ด้วย IV Nicardipine หรือ Labetalol ก่อนให้ยา และคง **< 180/105 mmHg** ใน 24 ชม. แรก
- **Permissive Hypertension (กรณีไม่ได้ IVT)**: ไม่ลด BP ในช่วงแรก โดยยอมให้สูงได้ถึง **220/120 mmHg** ใน 24–48 ชม. แรก
- **Reperfusion**: ให้ **Tenecteplase** หรือ **Alteplase** (Class I เท่ากัน) ภายใน **≤ 4.5 ชม.** ใน Disabling AIS และส่งทำ **EVT** ทันทีหากพบ LVO โดยไม่รอดูผล IVT

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
| ยา / หัตถการ | ระดับการเลือก (Line) | ขนาดยาและวิธีให้ (Adult) | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวัง / ทางเลือกกรณีแพ้ยา |
|---|---|---|---|---|
| **IV Tenecteplase (TNK)** | 1st-Line (Class I) | **0.25 mg/kg (max 25 mg)** IV single bolus ใน 5–10 วินาที (≤ 4.5 ชม.) | Disabling AIS ≤ 4.5 ชม. โดยเฉพาะรายที่ต้องส่งต่อทำ EVT (Drip-and-Ship) | ระวังสับสนกับขนาด STEMI (50 mg) — Stroke ใช้สูงสุด **25 mg** เท่านั้น |
| **IV Alteplase (rt-PA)** | 1st-Line (Class I) | **0.9 mg/kg (max 90 mg)**: 10% bolus 1 นาที + 90% drip 60 นาที (≤ 4.5 ชม.) | Disabling AIS ≤ 4.5 ชม. ที่ไม่มีข้อห้ามเลือดออก | ห้ามให้ ASA/Anticoagulant ใน 24 ชม. แรกจนกว่า Repeat CT ปกติ |
| **Nicardipine IV** | 1st-Line (คุม BP ก่อน/หลัง IVT) | **5 mg/hr → max 15 mg/hr** (เพิ่มทีละ 2.5 mg/hr ทุก 5–15 นาที) | ผู้ป่วยที่ต้องลด BP `< 185/110` ก่อน IVT และ `< 180/105` หลัง IVT โดยเฉพาะรายมี Asthma/Bradycardia | ระวังความดันโลหิตตกเร็วเกินไป |
| **Labetalol IV** | 1st-Line Alternative (คุม BP) | **10–20 mg IV bolus** over 1–2 min ซ้ำได้ 1 ครั้ง หรือ drip **0.5–2 mg/min** | ผู้ป่วยที่ต้องลด BP ก่อน/หลัง IVT และไม่มี Asthma/Bradycardia/ADHF | ห้ามใช้ใน Severe Asthma, HR < 50, AV block |
| **DAPT (Aspirin + Clopidogrel)** | 1st-Line (Minor Nondisabling / High-Risk TIA) | **ASA 300→81 mg + Clopidogrel 300→75 mg PO OD × 21 วัน** → Single antiplatelet | Non-cardioembolic Minor Nondisabling AIS (`NIHSS ≤ 3–5`) หรือ High-risk TIA (`ABCD² ≥ 4`) ที่ไม่ได้ IVT | หยุดเหลือตัวเดียวหลัง 21 วันเพื่อลดความเสี่ยงเลือดออก |
| **Aspirin (ASA)** | 1st-Line (AIS ทั่วไปไม่ได้ IVT) | **160–325 mg → 81 mg PO OD** (เริ่มภายใน 24–48 ชม.) | AIS ทั่วไปที่ไม่ได้ IVT (หรือหลัง Repeat CT 24 ชม. ปกติในรายที่ได้ IVT) | หากแพ้ Aspirin รุนแรง ให้เปลี่ยนเป็น **Clopidogrel 75 mg PO OD** (loading 300 mg) แทน |
| **Atorvastatin** | 1st-Line (Secondary Prevention) | **40–80 mg PO OD** | Atherosclerotic AIS ทุกราย | เป้า `LDL-C < 70 mg/dL` (หรือ `< 55 mg/dL` ในเสี่ยงสูงมาก) |

### 3. Non-Pharmacologic & Procedures
- **Mechanical Thrombectomy (EVT — Class I)**: ทำสายสวนลากลิ่มเลือด (ICA, M1, Basilar) ภายใน **0–6 ชม.** (รวม Large core `ASPECTS 3–5`) และ **6–24 ชม.** (เมื่อมี Mismatch) โดยไม่รอดูผล IVT ก่อนส่งทำ EVT
- **DVT Prophylaxis**: สวม **IPC (Intermittent Pneumatic Compression)** ในผู้ป่วยที่ขยับขาไม่ได้ และงดให้ Heparin ใน 24 ชม. แรกหลัง IVT

### 4. Supportive Care
- **Dysphagia & Aspiration Prevention**: **NPO** จนกว่าจะผ่านการประเมินการกลืน (Dysphagia screen) เสมอ
- **Metabolic & Airway**: คุมน้ำตาล (**140–180 mg/dL**), ลดไข้ และให้ออกซิเจนเฉพาะเมื่อ `SpO₂ < 94%`

### 5. Monitoring & Lab Follow-up
- **Post-IVT / EVT Monitoring**: ตรวจ Neuro sign + BP ถี่ตามโปรโตคอล (**`q15min × 2h → q30min × 6h → q1h × 16h`**)
- **Repeat CT Brain at 24 Hours**: ทำเพื่อยืนยันไม่มี Hemorrhagic transformation ก่อนเริ่ม Antiplatelet (หรือส่ง STAT ทันทีหากอาการทรุด — หากพบ Symptomatic ICH หลัง IVT ให้หยุดยา + เตรียม **Cryoprecipitate 10 U + Tranexamic Acid**)

## Red Flags & Immediate Stabilization

- **Stroke Fast Track Targets**: Door-to-CT **≤ 20 นาที** และ Door-to-Needle **≤ 45–60 นาที**
- **ประเมิน 2 อย่างทันทีที่ถึง ER**: (1) **Last Known Well (LKW)** และ (2) **Bedside DTX** เพื่อตัด Hypoglycemia (`< 60 mg/dL`)
- **BP Before IVT**: ต้องลด BP ให้ **< 185/110 mmHg** ก่อนให้ยา และคง **< 180/105** ใน 24 ชม. แรก
- **Permissive Hypertension (กรณีไม่ได้ IVT)**: ไม่ลด BP โดยยอมให้สูงได้ถึง **220/120 mmHg** ใน 24–48 ชม. แรก
- **NPO จนกว่าจะผ่าน Dysphagia Screen**: เพื่อป้องกัน Aspiration pneumonia

## Disposition & Follow-up

- **Stroke Unit / ICU**: หลัง IVT/EVT ต้องติดตาม Neuro sign + BP (`q15min × 2h → q30min × 6h → q1h × 16h`) และทำ Repeat CT ที่ 24 ชม. ก่อนเริ่ม Antiplatelet
- **Symptomatic ICH หลัง IVT**: หยุดยา IVT ทันที + STAT CT Brain + เตรียม **Cryoprecipitate 10 units + Tranexamic Acid**

<!-- source: thai-stroke-2023 -->

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **แนวทางวินิจฉัย**: ใช้เกณฑ์ BE-FAST + NIHSS + LKW ร่วมกับส่งภาพ **Non-Contrast CT Brain ผ่านเครือข่าย Tele-Stroke** ภายใน 20–25 นาที
- **ค่าตัดตัดสินสำคัญ**: Window & BP ใช้ **LKW ≤ 4.5 ชม.**, **BP < 185/110 mmHg**, **DTX ≥ 60 mg/dL**, **Plt ≥ 100,000**, **INR ≤ 1.7**

### 1. เกณฑ์ประเมินและซักประวัติในบริบทไทย
- ใช้เกณฑ์ **BE-FAST** และ **NIHSS** เช่นเดียวกับสากล พร้อมซักประวัติการใช้ยา Anticoagulant (Warfarin/DOAC) รวมถึงยาสมุนไพรหรือยาลูกกลอนอย่างละเอียด

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **Bedside DTX (STAT) + Non-Contrast CT Brain + ส่ง Tele-Stroke เครือข่าย** — ยืนยันไม่มี Hypoglycemia (`< 60`) และไม่มี ICH ภายใน 20–25 นาที

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **CBC + Platelet, PT/INR, aPTT** — ประเมินข้อห้ามเลือดออกก่อนให้ยาละลายลิ่มเลือด (`Plt < 100,000` หรือ `INR > 1.7`)

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **12-Lead ECG + BUN/Cr + Electrolytes + Lipid/HbA1c** — คัดกรอง AFib และวางแผนส่งต่อรวมถึงการป้องกันการเกิดซ้ำ

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **Tele-Stroke & DTX/CT (≤ 20–25 นาที)**: ประเมิน LKW, DTX, NIHSS และส่งภาพ CT Brain ปรึกษา Neurologist เครือข่าย
- **Drip-and-Ship**: ฉีด **Alteplase** หรือ **Tenecteplase** ที่ รพช./รพท. ทันทีหากเข้าเกณฑ์ แล้วรีบส่งต่อ รพ.ศูนย์เพื่อทำ EVT โดยไม่ต้องรอให้ยาหมด

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
| ยา / มาตรการ | ระดับการเลือก (Line) | ขนาดยาและวิธีใช้ (Thai Stroke Society) | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | หมายเหตุบริบทไทย |
|---|---|---|---|---|
| **IV Alteplase (rt-PA)** | 1st-Line (มาตรฐานหลักไทย) | **0.9 mg/kg (max 90 mg)** (10% bolus + 90% drip 60 นาที) | Disabling AIS ≤ 4.5 ชม. ทั่วไป (พิจารณา **0.6 mg/kg** เฉพาะผู้สูงอายุมาก/เสี่ยงเลือดออกสูงมากภายใต้ดุลยพินิจ Neurologist) | มีพร้อมในเครือข่าย Stroke Fast Track ทั่วประเทศ |
| **IV Tenecteplase (TNK)** | 1st-Line (ศูนย์ที่พร้อม / Drip-and-Ship) | **0.25 mg/kg (max 25 mg)** IV single bolus | ผู้ป่วยที่ต้องส่งต่อจาก รพช./รพท. ไปทำ EVT ที่ รพ.ศูนย์ | ไม่ต้องห้อย infusion pump ระหว่างรถ Ambulance |

### 3. Non-Pharmacologic & Procedures
- **IPC (Intermittent Pneumatic Compression)**: สวมที่ขาทั้ง 2 ข้างทันทีในผู้ป่วย AIS ที่เดินไม่ได้ โดยเฉพาะ 24 ชม. แรกหลัง IVT ที่ห้ามให้ Heparin
- **Dysphagia Screening**: คัดกรองการกลืนก่อนให้อาหารและยาทางปากทุกราย

### 4. Supportive Care
- **BP & Airway Control ระหว่างส่งต่อ**: คุม BP `< 180/105 mmHg` ระหว่างรถส่งต่อหากได้รับ IVT และเฝ้าระวังอาการซึมหรือสำลัก

### 5. Monitoring & Lab Follow-up
- **Stroke Unit Monitoring**: ติดตาม Neuro sign + BP ใกล้ชิด ตรวจ ECG คัดกรอง AFib และ Repeat CT ที่ 24 ชม. ก่อนเริ่ม Antiplatelet

## Red Flags & Immediate Stabilization

- **เครือข่าย Stroke Fast Track & Tele-Stroke ประเทศไทย**: รพช./รพท. ให้ส่งภาพ CT Brain ปรึกษา Neurologist เครือข่ายเพื่อตัดสินใจให้ IVT ทันที (**Drip-and-Ship**) ก่อนส่งต่อ รพ.ศูนย์เพื่อทำ EVT

<!-- source: comparison -->

## Key Differences (AHA/ASA 2026 vs Thai Stroke Fast Track)

| ประเด็นเปรียบเทียบ | AHA/ASA 2026 | Thai Stroke Society (บริบทไทย) |
|---|---|---|
| IV Thrombolysis | Alteplase และ Tenecteplase เท่ากันเป็น Class I | Alteplase 0.9 mg/kg เป็นหลัก และขยายใช้ TNK 0.25 mg/kg ในศูนย์ที่พร้อม |
| Minor Nondisabling Stroke | แนะนำ DAPT (21 วัน) แทน IVT | สอดคล้องกัน — ประเมินความพิการจริง (Disabling vs Nondisabling) ร่วมกับ Tele-stroke |
| ระบบส่งต่อ EVT | Direct-to-EVT center หากไม่มีระบบส่งต่อที่เร็ว | ใช้ระบบ **Drip-and-Ship** (ให้ IVT ที่ รพช./รพท. ก่อนแล้วรีบส่งต่อ รพ.ศูนย์) |
