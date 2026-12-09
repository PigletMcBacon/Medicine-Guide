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
lastReviewed: "2026-12-10"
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

## Red Flags & Immediate Stabilization

- **7 Warning Signs (สัญญาณอันตรายเข้าสู่ระยะวิกฤต — ต้อง Admit ทันที!)**:
  1. **ปวดท้องรุนแรง / กดเจ็บชายโครงขวา** (Liver tenderness)
  2. **อาเจียนต่อเนื่อง** (Persistent vomiting — กินน้ำ/ORS ไม่ได้)
  3. **Clinical fluid accumulation** (Pleural effusion, Ascites)
  4. **เลือดออกตามเยื่อบุ** (เหงือก, เลือดกำเดา, อาเจียน/ถ่ายดำ, ประจำเดือนมามากผิดปกติ)
  5. **ซึม กระสับกระส่าย อ่อนเพลียมาก** (Lethargy / Restlessness)
  6. **ตับโต > 2 cm**
  7. **Hct เพิ่มขึ้นรวดเร็ว (≥ 10–20% จาก baseline) ร่วมกับ Platelet ตกฮวบ**
- **Dengue Shock Syndrome (DSS) — สังเกต `Narrow Pulse Pressure (≤ 20 mmHg)` ตั้งแต่ก่อน SBP ตก!**
  - **Compensated Shock** (Pulse pressure ≤ 20 mmHg เช่น `BP 100/85`, Tachycardia, ปลายมือเท้าเย็น, CRT > 2 วิ): โหลด **Isotonic Crystalloid (NSS / LRS / Acetar) `5–10 mL/kg/hr` ใน 1 ชม.** (คำนวณจาก **IBW** ในคนอ้วน!) แล้วตรวจ Hct + สัญญาณชีพซ้ำทันที!
  - **Hypotensive (Profound) Shock** (`BP วัดไม่ได้ / SBP < 90`): โหลด **Isotonic Crystalloid `10–20 mL/kg` ใน 15–30 นาที** → หากยังไม่ดีขึ้นและ Hct ยังสูง เปลี่ยนเป็น **Colloid (Dextran-40 / 5% Albumin) `10–20 mL/kg` ใน 30–60 นาที**; **แต่ถ้า Hct ตกลงกะทันหัน = Occult Bleeding → ให้ PRC / Fresh Whole Blood ทันที!**
- **ห้ามเด็ดขาด (Strict Avoid!)**:
  - **ห้ามให้ NSAIDs (Ibuprofen, Naproxen, Diclofenac, Celecoxib), Aspirin หรือ Steroid** → เสี่ยง Reye syndrome และ Massive GI bleeding!
  - **ห้ามฉีดยาเข้ากล้ามเนื้อ (IM)** → เสี่ยง Intramuscular hematoma!

## Diagnostic Criteria & Differential Diagnosis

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
| ระยะ / กลุ่ม | ช่วงเวลา / เกณฑ์ตัวเลขสำคัญ | ลักษณะสำคัญและจุดที่ Intern ต้องระวัง |
|---|---|---|
| **1. Febrile Phase** | วันไข้ที่ 1–3; WBC < 5,000, NS1 (+) วัน 1–5 | ไข้สูงลอย 39–40°C, หน้าแดง, ปวดเมื่อย, Tourniquet test (+), **ยังไม่มี Plasma leakage** (ให้ดื่ม ORS/กิน Paracetamol อย่าเพิ่งโหลด IV เกินจำเป็น!) |
| **2. Critical Phase (Plasma Leakage!)** | **24–48 ชม. หลังไข้ลง** (Day 3–7); Hct เพิ่ม ≥ 10–20%, Plt < 100,000 | **อันตรายที่สุด! ไข้ลงไม่ได้แปลว่าหาย!** เกิด Plasma leakage + Pleural effusion/Ascites → เสี่ยง **DSS (Pulse pressure ≤ 20 mmHg)** และ **Severe bleeding** |
| **3. Recovery Phase** | 48–72 ชม. ถัดมา; UOP > 1 mL/kg/hr | ดูดซึมน้ำกลับ (**Reabsorption**) → Hct ลดลง, Convalescent rash ("เกาะสีขาวในทะเลสีแดง"), **Sinus bradycardia**, **ต้อง Off IV ทันทีกันน้ำท่วมปอด!** |
| **Severe Dengue (Group C)** | PP ≤ 20 / SBP < 90, Major bleed, AST/ALT ≥ 1,000, GCS < 15 | ภาวะช็อกจากการรั่วของพลาสมา, เลือดออกรุนแรง หรืออวัยวะล้มเหลว (ตับ, สมอง, กล้ามเนื้อหัวใจ) |

### Differential Diagnosis ในไทย
| โรคที่คล้ายกัน | เกณฑ์/ลักษณะช่วยแยกจากไข้เลือดออก |
|---|---|
| Scrub Typhus | มักพบแผล **Eschar** (สะเก็ดดำไม่เจ็บ), WBC มักปกติ–สูง |
| Leptospirosis | ปวดน่องเด่น, ตาแดงไม่มีขี้ตา, Direct Bilirubin สูง, AKI + Hypokalemia |
| Influenza / COVID-19 | ไอ น้ำมูก เจ็บคอเด่น, ส่ง Rapid Ag / PCR |
| Malaria | ประวัติเข้าป่า/ชายแดน, หนาวสั่นเป็นรอบ → Thick/Thin blood film |
| Acute HIV / Chikungunya | ปวดข้อเด่นมาก (Chikungunya) หรือผื่น/ต่อมน้ำเหลืองโต (Acute HIV) |

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **Serial CBC + Hct & Platelet (STAT และซ้ำ q4–6h ใน Critical Phase / q1–2h ใน DSS)** — ดู **Hct rise ≥ 10–20%** จาก baseline และ **Plt < 100,000/µL** เพื่อปรับอัตรา IV fluid
- [ ] **Bedside DTX (Blood Glucose) + VBG/Lactate + Serum Calcium** — คัดกรอง **"ABCS"** (Acidosis, Bleeding, Calcium, Sugar) ทันทีในผู้ป่วย DSS หรือช็อกไม่ฟื้น
- [ ] **Type & Crossmatch (จอง PRC)** — เตรียมไว้ทันทีทุกรายที่เป็น DSS หรือมีเลือดออกตามเยื่อบุ

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **Dengue NS1 Ag (วันไข้ 1–5) / Dengue IgM & IgG (วันไข้ ≥ 5)** — ยืนยันการวินิจฉัย (NS1 ลบในวันหลังๆ ไม่ได้ rule out dengue!)
- [ ] **Bedside Ultrasound (Right Pleural / Morrison's Pouch / Gallbladder Wall Thickening > 3 mm)** — ไวกว่า CXR มากในการยืนยัน Plasma leakage

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **LFT (AST, ALT, Albumin)** — มักพบ **AST > ALT** สูง 2–5 เท่า (หาก **AST/ALT ≥ 1,000 U/L** = Severe Dengue / Acute liver failure!)
- [ ] **BUN / Cr + Electrolytes + Coagulogram (ในรายรุนแรง)** — ประเมิน AKI, Hyponatremia และ Coagulopathy ร่วม

## Treatment & Practical Order Set

### ลำดับความสำคัญในการรักษา (Priority Order)
1. **Step 1 (Triage & Fluid Start)**: จำแนก Group A/B/C → คำนวณสารน้ำด้วย **Ideal Body Weight (IBW)** ในผู้ใหญ่อ้วน → เริ่ม **Isotonic Crystalloid (NSS / LRS / Acetar)** ตามระดับความรุนแรง (Group B: 5–7 mL/kg/hr; DSS: 10–20 mL/kg bolus)
2. **Step 2 (Titrate & ABCS)**: ประเมิน V/S, Pulse Pressure, UOP (เป้า **0.5 mL/kg/hr**) และ **Serial Hct** ทุก 1–6 ชม. → ค่อยๆ Step down เมื่อคงที่; หากช็อกดื้อให้ **Colloid** (ถ้า Hct สูง) หรือ **PRC** (ถ้า Hct ตก) พร้อมเช็ก **ABCS**
3. **Step 3 (Stop IV in Recovery)**: หยุด IV Fluid ทันทีเมื่อพ้น Critical phase 48 ชม. และเข้าสู่ Recovery phase เพื่อป้องกัน Pulmonary Edema; **ห้ามให้ NSAIDs / Aspirin / IM injection / Prophylactic Platelet!**

### 1. การปรับสารน้ำในผู้ป่วยผู้ใหญ่ (ใช้ **IBW** ในคนอ้วน — 1 แถว = 1 ขั้นตอน)
| รายการสารน้ำ / ขั้นตอน | Line of Therapy | อัตราการให้สารน้ำ (IBW) | เกณฑ์การปรับ / ระยะเวลา | เหมาะกับผู้ป่วยกลุ่มไหน (Patient-Specific Selection) |
|---|---|---|---|---|
| Isotonic Crystalloid (NSS / LRS / Acetar) — Warning Signs | 1st-Line (Group B) | 5–7 mL/kg/hr (~300–400 mL/hr) | 1–2 ชม. → ลดเป็น 3–5 → 2–3 mL/kg/hr | DHF with Warning Signs ที่กินไม่ได้/Hct เริ่มขึ้น (ใช้ IBW ในคนอ้วน; ลด rate ในผู้สูงอายุ/HF/CKD) |
| Isotonic Crystalloid — Compensated Shock | 1st-Line (Group C) | 5–10 mL/kg/hr | หยดใน 1 ชม. แล้วประเมิน V/S + Hct ซ้ำ | DSS ที่ PP ≤ 20 mmHg แต่ SBP ยัง ≥ 90 mmHg |
| Isotonic Crystalloid — Hypotensive Shock | 1st-Line (Group C) | 10–20 mL/kg bolus | หยดเร็วใน 15–30 นาที | Profound DSS (SBP < 90 mmHg หรือ BP วัดไม่ได้) |
| Colloid (Dextran-40 หรือ 5% Albumin) | 2nd-Line (Refractory DSS) | 10–20 mL/kg | หยดใน 30–60 นาที | DSS ที่ไม่ตอบสนองต่อ Crystalloid และ **Hct ยังสูง** (เลือก 5% Albumin ใน CKD/เลือดออกเสี่ยงสูง) |
| Off IV Fluid (Recovery Phase) | Step-Down (Mandatory) | หยุดสารน้ำทางหลอดเลือดดำ | เมื่อกินได้ + UOP > 1 mL/kg/hr + ครบ 48 ชม. leakage | ผู้ป่วยทุกรายที่เข้าสู่ระยะ Recovery ป้องกันน้ำท่วมปอด |

### 2. ยาประคับประคอง & กฎการให้เลือด/เกล็ดเลือด (1 แถว = 1 รายการ)
| รายการ | Line of Therapy | ขนาดยา / แนวทางที่ถูกต้อง | ข้อห้าม / ข้อควรระวัง | เหมาะกับผู้ป่วยกลุ่มไหน (Patient-Specific Selection) |
|---|---|---|---|---|
| Paracetamol | 1st-Line (ลดไข้) | 500 mg PO q6h (max 3–4 g/day) + เช็ดตัว | **ห้ามใช้ NSAIDs / Aspirin / Metamizole!** | ผู้ป่วยทุกรายที่มีไข้สูง (**ลดขนาด ≤ 2 g/day หรือเลี่ยง** หาก AST/ALT สูงมาก / ตับแข็ง!) |
| PRC / Fresh Whole Blood | 1st-Line (Major/Occult Bleed) | 5–10 mL/kg IV | อย่ารอจน Hb ตกมากเมื่อช็อก + Hct ลดลง | **DSS ที่ช็อกไม่ฟื้นร่วมกับ Hct ลดลง** หรือมี Active Major GI/Menorrhagia bleeding |
| Platelet Transfusion | Conditional Only (ห้ามให้ Routine!) | ให้เฉพาะเมื่อมี Active Major Bleeding / หัตถการด่วน | **ห้ามให้ Prophylactic Platelet** แม้ Plt < 10,000! | เฉพาะ Active Major Bleeding (GI bleed, ICH) — ไม่ลดเลือดออกแต่เพิ่ม Fluid overload |
| ABCS Resuscitation Bundle | Adjunctive (Refractory Shock) | แก้ Acidosis, Bleeding, Calcium, Sugar | ตรวจซ้ำทุกครั้งเมื่อช็อกไม่ฟื้น | Refractory DSS / Severe Dengue with Liver Failure |

## Disposition & Follow-up

- **OPD (กลุ่ม A — ไม่มี Warning signs, กินน้ำได้, ปัสสาวะออกดี)**: สอน Warning signs, ให้ดื่ม ORS, นัดตรวจ **CBC ทุกวัน** จนไข้ลงครบ 48 ชม.!
- **IPD (กลุ่ม B — มี Warning signs หรือโรคร่วม: สูงอายุ, ตั้งครรภ์, เบาหวาน, ไตวาย, อ้วนมาก, อยู่คนเดียว)**: Admit บันทึก V/S + Pulse pressure + Strict I/O + Serial Hct
- **ICU (กลุ่ม C — Severe Dengue)**: DSS, Severe bleeding, Severe organ involvement (AST/ALT ≥ 1,000, Encephalitis, Myocarditis, ARDS)
- **เกณฑ์จำหน่าย (ครบทุกข้อ)**: ไม่มีไข้ ≥ 48 ชม. (โดยไม่กินยาลดไข้), กินได้ดี, ปัสสาวะออกปกติ, Hct คงที่โดยไม่ต้องให้ IV, และ **Platelet มีแนวโน้มเพิ่มขึ้น (มัก > 50,000)**

## What's New & Changelog

- **WHO & กรมการแพทย์ไทย (2023–2024)**:
  - ตอกย้ำการใช้ **Ideal Body Weight (IBW)** ในผู้ใหญ่น้ำหนักเกิน เพื่อลดภาวะน้ำท่วมปอดจาก Over-resuscitation
  - ย้ำห้ามให้ **Prophylactic Platelet** และเน้น **Bedside Ultrasound** ประเมิน Plasma leakage (GB wall thickening / Pleural effusion / IVC)
  - วัคซีนไข้เลือดออกรุ่นใหม่ (**Qdenga / TAK-003**) สามารถแนะนำได้ในผู้ป่วยไทยหลังหายป่วย (ปรึกษาแพทย์ตามข้อบ่งชี้แต่ละบุคคล)

## Thai CPG & Local Context

- **ผู้ใหญ่ไทยที่เป็น Severe Dengue มักพลาด 2 เรื่อง**:
  1. **Expanded Dengue Syndrome**: มาด้วยตับอักเสบรุนแรง (AST/ALT > 1,000), Encephalopathy, Myocarditis หรือ Rhabdomyolysis โดยอาจไม่มีผื่น
  2. **ผู้หญิงมีประจำเดือนช่วงไข้เลือดออก**: อาจมี **Severe Menorrhagia** จนซีดและช็อก → ปรึกษา OB-GYN พิจารณา **Norethisterone (Primolut-N)** หยุดเลือดชั่วคราว!

## Clinical Pearls & Pitfalls

- **Pearl**: ในระยะ Recovery Phase ผู้ป่วยมักมี **Sinus Bradycardia (HR 45–55 bpm)** แต่ BP ปกติ สบายดี → เป็นภาวะปกติจาก Vagal tone สูง ไม่ต้องตกใจหรือฉีด Atropine!
- **Pitfall 1**: เห็นผู้ป่วยช็อก + Hct เดิม 50% ตกลงมาเหลือ 40% แล้วดีใจคิดว่า "เลือดหายข้นแล้ว" → **ผิด!** คนไข้ที่ยังช็อกแต่ Hct ตกลงแปลว่ากำลังมี **Occult Massive Bleeding (เช่น เลือดออกในกระเพาะ/ช่องท้อง)** ต้องรีบให้ **PRC** ทันที!
- **Pitfall 2**: เจาะเลือดเห็น Plt 12,000 แล้วรีบสั่งเติม SDP/LPPC ทั้งที่คนไข้ไม่มีเลือดออกเลย → เสี่ยง TRALI / Fluid overload โดยไม่ได้ช่วยอะไรเลย!
