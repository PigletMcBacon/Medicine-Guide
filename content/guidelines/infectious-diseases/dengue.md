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
lastReviewed: "2026-12-08"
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

### 3 ระยะของโรคไข้เลือดออก (หัวใจของการดูแลบนวอร์ด!)
| ระยะของโรค | ช่วงเวลา | ลักษณะสำคัญและจุดที่ Intern ต้องระวัง |
|---|---|---|
| **1. Febrile Phase** | วันไข้ที่ 1–3 | ไข้สูงลอย 39–40°C, หน้าแดง, ปวดเมื่อย, Tourniquet test (+), WBC เริ่มต่ำ, **ยังไม่มี Plasma leakage** (ให้ดื่ม ORS/กิน Paracetamol อย่าเพิ่งโหลด IV เกินจำเป็น!) |
| **2. Critical Phase (Plasma Leakage!)** | **24–48 ชม. หลังไข้เริ่มลง** (มักเป็น Day 3–7) | **อันตรายที่สุด! ไข้ลงไม่ได้แปลว่าหาย!** เกิด Plasma leakage → **Hct สูงขึ้น + Plt ตก (< 100,000)** + Pleural effusion/Ascites → เสี่ยง **DSS** และ **Severe bleeding** |
| **3. Recovery (Convalescence) Phase** | 48–72 ชม. ถัดมา | ร่างกายดูดซึมน้ำกลับเข้าหลอดเลือด (**Reabsorption**) → Hct ลดลง, ปัสสาวะออกเยอะ, เกิด **Convalescent rash ("เกาะสีขาวในทะเลสีแดง")** + คัน, **Sinus bradycardia**, **ระวัง Fluid Overload / น้ำท่วมปอดหากยังเปิด IV ค้างไว้!** |

### Differential Diagnosis ในไทย
- **Scrub Typhus / Leptospirosis / Influenza / COVID-19 / Malaria / Acute HIV / Chikungunya** (แยกด้วยประวัติ, Eschar, อาการไอ/น้ำมูก, NS1 Ag และ CBC trend: Dengue มักมี **Leukopenia + Atypical lymphocytes + AST > ALT** เด่น)

## Lab & Imaging Workup

- [ ] **Dengue NS1 Ag (วันไข้ที่ 1–5) / Dengue IgM & IgG (วันไข้ ≥ 5)** — ยืนยันการวินิจฉัย (NS1 ลบในวันหลังๆ ไม่ได้ rule out dengue!)
- [ ] **Serial CBC + Hct & Platelet** — **หัวใจของการติดตาม!** เจาะ **q4–6h** ใน Critical phase (หรือ **q1–2h** ใน DSS) เพื่อปรับอัตรา IV fluid!
- [ ] **LFT (AST, ALT, Albumin)** — Dengue มักมี **AST > ALT** สูง 2–5 เท่า (หาก AST/ALT **≥ 1,000 U/L** = Severe Dengue / Acute liver failure → เฝ้าระวัง Hypoglycemia & Encephalopathy!)
- [ ] **Electrolytes, BUN/Cr, DTX (Blood Glucose), Serum Ca, VBG/Lactate** — ตรวจเช็ก **"ABCS"** ในผู้ป่วย DSS ที่ไม่ตอบสนองต่อสารน้ำ
- [ ] **Type & Crossmatch (จอง PRC)** — เตรียมไว้ทุกรายที่เป็น DSS หรือมีเลือดออกตามเยื่อบุ
- [ ] **Bedside Ultrasound (Right Pleural / Morrison's Pouch / Gallbladder Wall Thickening > 3 mm)** — ไวกว่า CXR มากในการยืนยัน Plasma leakage!

## Treatment & Practical Order Set

### 1. การปรับสารน้ำในผู้ป่วยผู้ใหญ่ (DHF with Warning Signs — ใช้ **IBW** ในคนอ้วน!)
> **เป้าหมายหลักใน Critical Phase**: ให้สารน้ำน้อยที่สุดเท่าที่จำเป็นเพื่อคง **UOP `0.5 mL/kg/hr`**, สัญญาณชีพคงที่ และ Hct ค่อยๆ ลดลง (หลีกเลี่ยง Fluid Overload!)

| ลำดับขั้น | อัตราสารน้ำ Isotonic Crystalloid (NSS / Acetar / LRS) | เกณฑ์การปรับ |
|---|---|---|
| **เริ่มต้น (Admit with Warning signs)** | **5–7 mL/kg/hr** × 1–2 ชม. *(ในผู้ใหญ่ทั่วไป ~300–400 mL/hr)* | ประเมินอาการ, V/S, UOP และ Hct |
| **Step Down 1** (ดีขึ้น) | ลดเหลือ **3–5 mL/kg/hr** × 2–4 ชม. | หาก Hct คงที่/ลดลงและ UOP ≥ 0.5 mL/kg/hr |
| **Step Down 2** (คงที่) | ลดเหลือ **2–3 mL/kg/hr** (หรือ ~1.5 mL/kg/hr Maintenance) | ปรับลดลงเรื่อยๆ ตามช่วง 24–48 ชม. ของ Critical phase |
| **หยุด IV Fluid ทันที!** | **Off IV** เมื่อเข้าสู่ **Recovery phase** (กินได้, Hct คงที่/ลดลง, UOP ออกดี > 1 mL/kg/hr, ครบ 48 ชม. ของ leakage) | การเปิด IV ค้างต่อในระยะ Recovery ทำให้เกิด **Pulmonary Edema**! |

### 2. ยาประคับประคอง & กฎการให้เลือด/เกล็ดเลือด
| รายการ | คำแนะนำที่ถูกต้อง | สิ่งที่ห้ามทำ! |
|---|---|---|
| **ลดไข้** | **Paracetamol 500 mg PO q6h** (max 3–4 g/day; **ลดขนาดถ้า AST/ALT สูง!**) + เช็ดตัวลดไข้ | **ห้ามใช้ NSAIDs / Aspirin / Metamizole!** |
| **Platelet Transfusion** | **ห้ามให้ Prophylactic Platelet!** แม้ `Plt < 10,000–20,000` หากไม่มีเลือดออกรุนแรง *(ADULT Dengue Trial พิสูจน์แล้วว่าไม่ลดเลือดออกแต่เพิ่ม Fluid overload และ Transfusion reaction!)* | ให้เฉพาะเมื่อมี **Active Major Bleeding** (เช่น GI bleed, ICH) หรือจำเป็นต้องทำหัตถการเร่งด่วน |
| **PRC / Fresh Whole Blood** | ให้ **PRC 5–10 mL/kg** ทันทีเมื่อสงสัย **Significant / Occult Bleeding** (**ช็อกไม่ฟื้นร่วมกับ Hct ลดลง!**) | อย่ารอจน Hb ตกมากในคนไข้ช็อกที่ Hct ลดลงผิดปกติ! |
| **ABCS Checklist (Refractory Shock)** | แก้ไข 4 อย่าง: **A**cidosis (VBG/Lactate), **B**leeding (เช็ก Hct ซ้ำ→ให้ PRC), **C**alcium (แก้ Hypocalcemia), **S**ugar (แก้ Hypoglycemia) | — |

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
