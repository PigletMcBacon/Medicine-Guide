---
id: dengue
slug: dengue
title: "Dengue Fever, DHF & Dengue Shock Syndrome (DSS)"
titleTh: "โรคไข้เลือดออกเดงกีและภาวะช็อกจากการรั่วของพลาสมา"
specialty: infectious-diseases
aliases: ["Dengue", "DF", "DHF", "DSS", "Dengue Shock", "ไข้เลือดออก", "เกล็ดเลือดต่ำ", "Hct ขึ้น"]
setting: ["ER", "IPD", "ICU", "OPD"]
urgency: emergency
guidelineOrg: "WHO & Thai Department of Medical Services (DMS)"
guidelineYear: 2024
thaiCpg: "แนวทางการวินิจฉัยและดูแลรักษาผู้ป่วยโรคไข้เลือดออก (กรมการแพทย์ / กทม. / สธ.)"
thaiCpgYear: 2023
lastReviewed: "2026-12-13"
nextReviewDue: "2027-12-08"
status: current
calculators: ["crcl"]
drugs: ["Paracetamol", "0.9% NaCl", "Lactated Ringer's / Acetar", "Dextran-40", "5% Albumin", "PRC (ห้ามให้ Platelet Routine!)", "NSAIDs (ห้ามใช้!)", "Aspirin (ห้ามใช้!)"]
labs: ["Serial CBC + Hct & Platelet", "Dengue NS1 Ag (Day 1–5)", "Dengue IgM / IgG (Day ≥5)", "LFT (AST > ALT)", "Electrolytes & Glucose (ABCS)", "Serum Lactate", "CXR Right Lateral Decubitus / Bedside US (Plasma Leakage)", "Type & Crossmatch (ในรายช็อก/เลือดออก)"]
symptoms: ["high fever", "myalgia", "petechiae", "abdominal pain", "persistent vomiting", "ไข้สูงลอย", "ปวดกระบอกตา", "ปวดท้องชายโครงขวา", "อาเจียนมาก", "เลือดกำเดาไหล", "ซึม"]
summary: "แนวทางดูแลไข้เลือดออกในผู้ใหญ่ไทย (3 ระยะ: Febrile → Critical Plasma Leakage 24–48 ชม. → Recovery), Warning Signs, สูตรปรับสารน้ำตาม Hct & UOP (0.5 mL/kg/hr), ABCS ในช็อกดื้อยา และกฎห้ามให้ NSAIDs / Prophylactic Platelet"
changelog:
  - year: 2024
    summary: "แนวทาง WHO & กรมการแพทย์ไทย (2023–2024): ย้ำการใช้ Ideal Body Weight (IBW) คำนวณสารน้ำในผู้ใหญ่อ้วนเพื่อป้องกันน้ำท่วมปอด, เน้นการเฝ้าระวัง 48 ชม. แรกหลังไข้ลง (Critical phase), ห้ามให้ Prophylactic Platelet transfusion แม้ Plt < 10,000 หากไม่มีเลือดออกรุนแรง และใช้หลัก ABCS (Acidosis, Bleeding, Calcium, Sugar) เมื่อช็อกไม่ฟื้น"
references:
  - title: "แนวทางการวินิจฉัยและดูแลรักษาผู้ป่วยโรคไข้เลือดออก (ฉบับปรับปรุง)"
    org: "กรมการแพทย์ กระทรวงสาธารณสุข (Thailand DMS)"
    year: 2023
    url: "https://www.dms.go.th/"
  - title: "WHO Guidelines for Clinical Management of Dengue and Severe Dengue"
    org: "WHO"
    year: 2024
    url: "https://www.who.int/health-topics/dengue-and-severe-dengue"
sources:
  - id: thai-dms-dengue
    label: "กรมการแพทย์ (ไทย)"
    org: "กรมการแพทย์ กระทรวงสาธารณสุข"
    year: 2023
    title: "แนวทางการวินิจฉัยและดูแลรักษาผู้ป่วยโรคไข้เลือดออก (ประเทศไทย)"
    url: "https://www.dms.go.th/"
    region: thai
  - id: who-dengue-2024
    label: "WHO Dengue"
    org: "World Health Organization"
    year: 2024
    title: "WHO Guidelines for Clinical Management of Dengue and Severe Dengue"
    url: "https://www.who.int/health-topics/dengue-and-severe-dengue"
    region: international
---

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **แนวทางวินิจฉัย**: ประเมินจากไข้สูงเฉียบพลัน 2–7 วัน ร่วมกับอาการปวดเมื่อย หน้าแดง หรือ Tourniquet test (+) และยืนยันด้วย **Dengue NS1 Ag** (วันไข้ 1–5) หรือ **Dengue IgM/IgG** (วันไข้ ≥ 5) พร้อมติดตาม **Serial CBC** และ **Bedside US** เพื่อตรวจหา Plasma leakage
- **ค่า Cutoff สำคัญ**: **WBC < 5,000/µL**, **Plt < 100,000/µL**, **Hct เพิ่ม ≥ 10–20%** จาก baseline และเกณฑ์ **Severe Dengue (Group C)**: **Pulse Pressure ≤ 20 mmHg** หรือ **SBP < 90 mmHg**, Major bleeding หรือ **AST/ALT ≥ 1,000 U/L**

### Dengue Triage & Management Flowchart (WHO / Thai DMS)
```mermaid
flowchart TD
    A["Suspected Dengue: Fever 2-7d + Myalgia / Leukopenia / NS1 Positive"] --> B{"Severe Dengue? DSS / PP <= 20 / Major Bleeding / AST or ALT >= 1000 / Encephalitis"}
    B -->|"Yes - Group C"| C["ICU + Immediate Crystalloid Bolus 10-20 mL/kg IBW"]
    C --> D{"Improved After Bolus?"}
    D -->|"Yes"| E["Step Down IV by Hct & UOP 0.5 mL/kg/hr"]
    D -->|"No - Check Hct"| F{"Hct Trend?"}
    F -->|"Hct Still High"| G["Switch to Colloid Dextran-40 or 5% Albumin 10-20 mL/kg"]
    F -->|"Hct Dropped"| H["Occult Bleeding: Give PRC 5-10 mL/kg + Check ABCS"]
    B -->|"No"| I{"Any Warning Sign or Comorbidity? Pregnancy / Elderly / DM / CKD / Obese"}
    I -->|"Yes - Group B"| J["Admit IPD + Isotonic IV 5-7 mL/kg/hr IBW + Serial Hct q4-6h"]
    I -->|"No - Group A"| K["OPD: ORS + Paracetamol + Daily CBC until Afebrile 48 hr"]
```

### 3 ระยะของโรคไข้เลือดออกและเกณฑ์จำแนกความรุนแรง (WHO / Thai DMS Cutoffs)
| ระยะ / กลุ่ม | ช่วงเวลา / เกณฑ์ตัวเลขสำคัญ | ลักษณะสำคัญทางคลินิก |
|---|---|---|
| **1. Febrile Phase** | วันไข้ที่ 1–3; WBC < 5,000, NS1 (+) วัน 1–5 | ไข้สูงลอย 39–40°C หน้าแดง ปวดเมื่อย Tourniquet test (+) โดยยังไม่มี Plasma leakage (เน้นดื่ม ORS และ Paracetamol ไม่จำเป็นต้องโหลด IV เกินความจำเป็น) |
| **2. Critical Phase (Plasma Leakage)** | **24–48 ชม. หลังไข้ลง** (Day 3–7); Hct เพิ่ม ≥ 10–20%, Plt < 100,000 | เป็นระยะที่ต้องเฝ้าระวังใกล้ชิดที่สุด แม้ไข้จะลงแล้ว เกิด Plasma leakage, Pleural effusion/Ascites เสี่ยง **DSS (Pulse pressure ≤ 20 mmHg)** และ **Severe bleeding** |
| **3. Recovery Phase** | 48–72 ชม. ถัดมา; UOP > 1 mL/kg/hr | มีการดูดซึมน้ำกลับ (Reabsorption) ทำให้ Hct ลดลง พบ Convalescent rash ("เกาะสีขาวในทะเลสีแดง") และ **Sinus bradycardia** ควรหยุด IV เพื่อป้องกันน้ำท่วมปอด |
| **Severe Dengue (Group C)** | PP ≤ 20 / SBP < 90, Major bleed, AST/ALT ≥ 1,000, GCS < 15 | ภาวะช็อกจากการรั่วของพลาสมา เลือดออกรุนแรง หรืออวัยวะล้มเหลว (ตับ สมอง กล้ามเนื้อหัวใจ) |

### Differential Diagnosis ในไทย
| โรคที่คล้ายกัน | เกณฑ์/ลักษณะช่วยแยกจากไข้เลือดออก |
|---|---|
| Scrub Typhus | มักพบแผล **Eschar** (สะเก็ดดำไม่เจ็บ), WBC มักปกติหรือสูง |
| Leptospirosis | ปวดน่องเด่น, ตาแดงไม่มีขี้ตา, Direct Bilirubin สูง, AKI ร่วมกับ Hypokalemia |
| Influenza / COVID-19 | ไอ น้ำมูก เจ็บคอเด่น ตรวจ Rapid Ag หรือ PCR |
| Malaria | ประวัติเข้าป่า/ชายแดน หนาวสั่นเป็นรอบ ตรวจ Thick/Thin blood film |
| Acute HIV / Chikungunya | ปวดข้อเด่นมาก (Chikungunya) หรือผื่นและต่อมน้ำเหลืองโต (Acute HIV) |

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **Serial CBC + Hct & Platelet (STAT และซ้ำ q4–6h ใน Critical Phase / q1–2h ใน DSS)** — ติดตาม **Hct rise ≥ 10–20%** จาก baseline และ **Plt < 100,000/µL** เพื่อปรับอัตรา IV fluid
- [ ] **Bedside DTX (Blood Glucose) + VBG/Lactate + Serum Calcium** — ประเมิน **"ABCS"** (Acidosis, Bleeding, Calcium, Sugar) ทันทีในผู้ป่วย DSS หรือช็อกที่ไม่ตอบสนองต่อสารน้ำ
- [ ] **Type & Crossmatch (จอง PRC)** — เตรียมพร้อมในรายที่เป็น DSS หรือมีเลือดออกตามเยื่อบุ

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **Dengue NS1 Ag (วันไข้ 1–5) / Dengue IgM & IgG (วันไข้ ≥ 5)** — ใช้ยืนยันการวินิจฉัย (หาก NS1 ลบในวันหลังๆ ยังไม่สามารถตัดโรคไข้เลือดออกได้)
- [ ] **Bedside Ultrasound (Right Pleural / Morrison's Pouch / Gallbladder Wall Thickening > 3 mm)** — มีความไวกว่า CXR ในการตรวจหา Plasma leakage

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **LFT (AST, ALT, Albumin)** — มักพบ **AST > ALT** สูง 2–5 เท่า (หาก **AST/ALT ≥ 1,000 U/L** จัดเป็น Severe Dengue / Acute liver failure)
- [ ] **BUN / Cr + Electrolytes + Coagulogram (ในรายรุนแรง)** — ประเมิน AKI, Hyponatremia และ Coagulopathy ร่วม

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **Triage Group A / B / C & IBW Calculation**: คำนวณสารน้ำด้วย **Ideal Body Weight (IBW)** ในผู้ใหญ่น้ำหนักเกิน เพื่อป้องกันภาวะน้ำท่วมปอด
- **Group B (Warning Signs)**: เริ่ม **Isotonic Crystalloid (NSS / LRS / Acetar) 5–7 mL/kg/hr** (ลดอัตราในผู้สูงอายุ, HF หรือ CKD)
- **Group C (DSS)**: Compensated shock ให้ Crystalloid **5–10 mL/kg/hr**; Hypotensive shock ให้ bolus **10–20 mL/kg** ใน 15–30 นาที
- **Refractory Shock (ABCS Check)**: หากช็อกไม่ฟื้นและ **Hct ยังสูง** ให้เปลี่ยนเป็น **Colloid (Dextran-40 / 5% Albumin) 10–20 mL/kg**; หาก **Hct ลดลง** ให้ **PRC / Fresh Whole Blood 5–10 mL/kg** ทันที พร้อมตรวจเช็ก **ABCS** (Acidosis, Bleeding, Calcium, Sugar)

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
#### ยาลดไข้และการคุมอาการ (1 แถว = 1 รายการ)
| รายการ | Line of Therapy | ขนาดยา / แนวทางที่ถูกต้อง | ข้อห้าม / ข้อควรระวัง | เหมาะกับผู้ป่วยกลุ่มไหน (Patient-Specific Selection) |
|---|---|---|---|---|
| Paracetamol | 1st-Line (ลดไข้) | 500 mg PO q6h (max 3–4 g/day) + เช็ดตัว | หลีกเลี่ยงการใช้ NSAIDs / Aspirin / Metamizole | ผู้ป่วยทุกรายที่มีไข้สูง (ลดขนาด **≤ 2 g/day** หรือเลี่ยงหาก AST/ALT สูงมาก หรือมีภาวะตับแข็ง) |
| Norethisterone (Primolut-N) | Adjunctive (Severe Menorrhagia) | ปรึกษา OB-GYN พิจารณาระงับประจำเดือนชั่วคราว | ใช้เฉพาะผู้หญิงที่ประจำเดือนมามากจนเสี่ยงช็อก | ผู้ป่วยหญิงไทยที่มี Severe Menorrhagia ช่วง Critical phase |

### 3. Non-Pharmacologic & Procedures
- **เช็ดตัวลดไข้ & Oral Rehydration (ORS)**: ใช้ใน Group A และระยะ Febrile phase โดยหลีกเลี่ยงการโหลด IV เกินจำเป็นหากผู้ป่วยยังดื่มน้ำได้ดี
- **Bedside Ultrasound**: ตรวจประเมิน Pleural effusion, Ascites, GB wall thickening (> 3 mm) และ IVC เพื่อช่วยปรับสารน้ำ
- **หลีกเลี่ยงการฉีดยาเข้ากล้ามเนื้อ (No IM Injection)** และหัตถการที่รุกล้ำร่างกายโดยไม่จำเป็นในช่วงเกล็ดเลือดต่ำ

### 4. Supportive Care
#### สูตรปรับสารน้ำและการให้ส่วนประกอบโลหิต (ใช้ IBW ในคนอ้วน — 1 แถว = 1 รายการ)
| รายการสารน้ำ / ส่วนประกอบเลือด | Line of Therapy | อัตราการให้ / เกณฑ์สั่ง | เกณฑ์การปรับ / ข้อห้าม | เหมาะกับผู้ป่วยกลุ่มไหน (Patient-Specific Selection) |
|---|---|---|---|---|
| Isotonic Crystalloid (NSS / LRS / Acetar) — Warning Signs | 1st-Line (Group B) | 5–7 mL/kg/hr (~300–400 mL/hr) | 1–2 ชม. → ลดเป็น 3–5 → 2–3 mL/kg/hr | DHF with Warning Signs ที่กินไม่ได้หรือ Hct เริ่มขึ้น (ใช้ IBW ในคนอ้วน; ลด rate ในผู้สูงอายุ/HF/CKD) |
| Isotonic Crystalloid — Compensated Shock | 1st-Line (Group C) | 5–10 mL/kg/hr | หยดใน 1 ชม. แล้วประเมิน V/S + Hct ซ้ำ | DSS ที่ PP ≤ 20 mmHg แต่ SBP ยัง ≥ 90 mmHg |
| Isotonic Crystalloid — Hypotensive Shock | 1st-Line (Group C) | 10–20 mL/kg bolus | หยดเร็วใน 15–30 นาที | Profound DSS (SBP < 90 mmHg หรือวัด BP ไม่ได้) |
| Colloid (Dextran-40 หรือ 5% Albumin) | 2nd-Line (Refractory DSS) | 10–20 mL/kg | หยดใน 30–60 นาที | DSS ที่ไม่ตอบสนองต่อ Crystalloid และ **Hct ยังสูง** (เลือก 5% Albumin ใน CKD หรือกลุ่มเสี่ยงเลือดออก) |
| PRC / Fresh Whole Blood | 1st-Line (Major/Occult Bleed) | 5–10 mL/kg IV | ไม่ควรรอจน Hb ตกมากเมื่อมีช็อกร่วมกับ Hct ลดลง | **DSS ที่ช็อกไม่ฟื้นร่วมกับ Hct ลดลง** หรือมี Active Major GI/Menorrhagia bleeding |
| Platelet Transfusion | Conditional Only (ไม่ให้ Routine) | ให้เฉพาะเมื่อมี Active Major Bleeding หรือต้องทำหัตถการด่วน | ไม่แนะนำให้ Prophylactic Platelet แม้ Plt < 10,000 | เฉพาะ Active Major Bleeding (GI bleed, ICH) เนื่องจากไม่ช่วยลดเลือดออกและเพิ่มความเสี่ยง Fluid overload |
| ABCS Resuscitation Bundle | Adjunctive (Refractory Shock) | แก้ Acidosis, Bleeding, Calcium, Sugar | ตรวจซ้ำทุกครั้งเมื่อช็อกไม่ฟื้น | Refractory DSS / Severe Dengue with Liver Failure |
| Off IV Fluid (Recovery Phase) | Step-Down (Mandatory) | หยุดสารน้ำทางหลอดเลือดดำ | เมื่อกินได้ + UOP > 1 mL/kg/hr + ครบ 48 ชม. leakage | ผู้ป่วยทุกรายที่เข้าสู่ระยะ Recovery เพื่อป้องกันน้ำท่วมปอด |

### 5. Monitoring & Lab Follow-up
- **Vital Signs & Pulse Pressure**: วัดทุก 15–30 นาทีใน DSS และทุก 1–4 ชม. ใน IPD Group B พร้อมบันทึก Strict I/O (เป้า UOP **0.5 mL/kg/hr**; ใน Recovery มัก > 1 mL/kg/hr)
- **Serial Hct & CBC**: เจาะทุก **1–2 ชม.** ใน DSS และทุก **4–6 ชม.** ใน Critical Phase; ผู้ป่วย OPD นัดตรวจ **CBC ทุกวัน** จนไข้ลงครบ **48 ชม.**
- **หยุด IV Fluid ทันทีใน Recovery Phase**: เมื่อพ้น Critical phase 48 ชม. และเข้าสู่ระยะดูดซึมน้ำกลับ เพื่อป้องกัน Pulmonary Edema (Sinus bradycardia ช่วง Recovery เป็นภาวะปกติ ไม่จำเป็นต้องให้ Atropine)

## Red Flags & Immediate Stabilization

- **7 Warning Signs (เข้าสู่ระยะวิกฤต — ควร Admit)**: ปวดท้องรุนแรงหรือกดเจ็บชายโครงขวา, อาเจียนต่อเนื่อง, Clinical fluid accumulation (Pleural effusion/Ascites), เลือดออกตามเยื่อบุ, ซึมหรือกระสับกระส่าย, ตับโต > 2 cm และ Hct พุ่งเร็วร่วมกับ Platelet ลดลงมาก
- **Compensated Shock (PP ≤ 20 mmHg, CRT > 2 วิ)**: โหลด **Isotonic Crystalloid (NSS / LRS / Acetar) `5–10 mL/kg/hr` (IBW)** ใน 1 ชม. แล้วตรวจ Hct และสัญญาณชีพซ้ำทันที
- **Hypotensive / Profound Shock (SBP < 90 mmHg หรือวัด BP ไม่ได้)**: โหลด **Isotonic Crystalloid `10–20 mL/kg` (IBW)** ใน 15–30 นาที หากไม่ดีขึ้นและ Hct ยังสูงให้เปลี่ยนเป็น **Colloid `10–20 mL/kg`** ใน 30–60 นาที; **หาก Hct ตกลงกะทันหันให้นึกถึง Occult Bleeding และให้ PRC / Fresh Whole Blood ทันที**
- **ยาที่ควรหลีกเลี่ยง**: หลีกเลี่ยง **NSAIDs, Aspirin และ Steroid** (เสี่ยง Reye syndrome และ Massive GI bleed) รวมถึงงดการฉีดยาเข้ากล้ามเนื้อ (IM)

## Disposition & Follow-up

- **OPD (กลุ่ม A — ไม่มี Warning signs, กินน้ำได้, ปัสสาวะออกดี)**: แนะนำ Warning signs, ให้ดื่ม ORS และนัดตรวจ **CBC ทุกวัน** จนไข้ลงครบ 48 ชม.
- **IPD (กลุ่ม B — มี Warning signs หรือมีโรคร่วม: สูงอายุ, ตั้งครรภ์, เบาหวาน, ไตวาย, อ้วนมาก, อยู่คนเดียว)**: Admit เพื่อบันทึก V/S, Pulse pressure, Strict I/O และ Serial Hct
- **ICU (กลุ่ม C — Severe Dengue)**: DSS, Severe bleeding, Severe organ involvement (AST/ALT ≥ 1,000, Encephalitis, Myocarditis, ARDS)
- **เกณฑ์จำหน่าย (ครบทุกข้อ)**: ไม่มีไข้ ≥ 48 ชม. (โดยไม่กินยาลดไข้), กินอาหารได้ดี, ปัสสาวะออกปกติ, Hct คงที่โดยไม่ต้องให้ IV และ **Platelet มีแนวโน้มเพิ่มขึ้น (มัก > 50,000)**

## What's New & Changelog

- **WHO & กรมการแพทย์ไทย (2023–2024)**:
  - เน้นการใช้ **Ideal Body Weight (IBW)** ในผู้ใหญ่น้ำหนักเกิน เพื่อลดภาวะน้ำท่วมปอดจากการให้สารน้ำเกิน
  - ไม่แนะนำให้ **Prophylactic Platelet** และเน้น **Bedside Ultrasound** ประเมิน Plasma leakage (GB wall thickening / Pleural effusion / IVC)
  - วัคซีนไข้เลือดออกรุ่นใหม่ (**Qdenga / TAK-003**) สามารถพิจารณาแนะนำได้หลังหายป่วยตามข้อบ่งชี้เฉพาะราย

## Thai CPG & Local Context

- **ข้อสังเกตสำคัญในผู้ใหญ่ไทยที่เป็น Severe Dengue**:
  1. **Expanded Dengue Syndrome**: อาจมาด้วยตับอักเสบรุนแรง (AST/ALT > 1,000), Encephalopathy, Myocarditis หรือ Rhabdomyolysis โดยอาจไม่มีผื่นร่วมด้วย
  2. **ผู้หญิงที่มีประจำเดือนช่วงไข้เลือดออก**: อาจเกิด **Severe Menorrhagia** จนซีดและช็อก ควรปรึกษา OB-GYN พิจารณา **Norethisterone (Primolut-N)** เพื่อระงับเลือดชั่วคราว

## Clinical Pearls & Pitfalls

- **Pearl**: ในระยะ Recovery Phase ผู้ป่วยมักมี **Sinus Bradycardia (HR 45–55 bpm)** โดยที่ BP ปกติและอาการสบายดี ซึ่งเป็นภาวะปกติจาก Vagal tone สูง ไม่จำเป็นต้องให้ Atropine
- **Pitfall 1**: การเห็นผู้ป่วยที่ยังช็อกแต่ Hct ลดลงจาก 50% เหลือ 40% แล้วเข้าใจผิดว่าภาวะเลือดข้นดีขึ้น แท้จริงอาจกำลังมี **Occult Massive Bleeding** (เช่น เลือดออกในกระเพาะอาหารหรือช่องท้อง) ต้องรีบให้ **PRC** ทันที
- **Pitfall 2**: การสั่งเติมเกล็ดเลือด (SDP/LPPC) เพียงเพราะเห็น Plt 12,000 ทั้งที่ไม่มีภาวะเลือดออก นอกจากจะไม่ช่วยลดโอกาสเลือดออกแล้ว ยังเพิ่มความเสี่ยง TRALI และ Fluid overload
