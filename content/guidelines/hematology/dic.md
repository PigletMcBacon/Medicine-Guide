---
id: dic
slug: dic
title: "Disseminated Intravascular Coagulation (DIC)"
titleTh: "ภาวะลิ่มเลือดแพร่กระจายในหลอดเลือด"
specialty: hematology
aliases: ["DIC", "ISTH DIC", "Coagulopathy", "Fibrinogen", "ลิ่มเลือดแพร่กระจายในหลอดเลือด", "เลือดออกไม่หยุด"]
setting: ["ER", "IPD", "ICU"]
urgency: emergency
guidelineOrg: "ISTH (International Society on Thrombosis and Haemostasis)"
guidelineYear: 2024
thaiCpg: "Thai Society of Hematology Coagulopathy Recommendations"
thaiCpgYear: 2022
lastReviewed: "2026-12-13"
nextReviewDue: "2027-12-08"
status: current
calculators: ["crcl"]
drugs: ["Cryoprecipitate", "FFP", "Platelet (LPPC/SDP)", "Antivenom (งูพิษระบบเลือดไทย)"]
labs: ["CBC + Peripheral Blood Smear (Schistocytes)", "PT / INR & aPTT", "Fibrinogen (<100–150 mg/dL)", "D-dimer / FDP (ISTH Score)", "BUN/Cr + LFT"]
symptoms: ["oozing from IV sites", "ecchymoses", "mucosal bleeding", "microvascular thrombosis", "เลือดซึมจากรอยเข็ม", "จ้ำเลือดทั่วตัว", "เลือดออกตามไรฟัน"]
summary: "แนวทางวินิจฉัย DIC ด้วย ISTH Overt DIC Score (≥5 คะแนน): หัวใจอันดับ 1 คือรักษาโรคต้นเหตุทันที (Sepsis/OB/Malignancy/งูพิษ) และเติมเลือดเฉพาะเมื่อมี Active Bleeding หรือเสี่ยงสูง ไม่ใช่รักษาตัวเลขแล็บ"
sources:
  - id: isth-dic
    label: "ISTH DIC Guidance"
    org: "ISTH"
    year: 2013
    title: "Guidance for Diagnosis and Treatment of Disseminated Intravascular Coagulation (ISTH)"
    url: "https://pubmed.ncbi.nlm.nih.gov/23384112/"
    region: international
changelog:
  - year: 2024
    summary: "ยืนยันการใช้ ISTH Overt DIC Score (≥5 คะแนน) และหลักการรักษาต้นเหตุเป็นอันดับแรก โดยจำกัดการเติม Platelet/FFP/Cryoprecipitate เฉพาะรายที่มี Active bleeding หรือเตรียมทำหัตถการเสี่ยงสูง"
references: []
---

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **แนวทางวินิจฉัย**: ใช้ **ISTH Overt DIC Score** (ต้องมีโรคต้นเหตุรองรับเสมอ) จากค่า Platelet, D-dimer/FDP, PT prolonged และ Fibrinogen ร่วมกับดู PBS เพื่อแยกจาก TTP และตรวจ VCT/20WBCT หากสงสัยงูพิษในไทย (VICC)
- **ค่าตัดตัดสินสำคัญ**: **ISTH Overt DIC Score ≥ 5 คะแนน** (`< 5` = Non-overt ให้ตรวจซ้ำใน 1–2 วัน) • **Fibrinogen < 100 mg/dL** • **VICC จากงูพิษ**: `20WBCT / VCT > 20 นาที`

### 1. ISTH Overt DIC Scoring System *(ต้องมีโรคต้นเหตุรองรับ • **≥ 5 คะแนน = Overt DIC**; **< 5 = Non-overt** ตรวจซ้ำใน 1–2 วัน)*
| พารามิเตอร์ | 0 คะแนน | +1 คะแนน | +2 คะแนน | +3 คะแนน |
|---|---|---|---|---|
| **Platelet (cells/µL)** | > 100,000 | 50,000 – 100,000 | **< 50,000** | — |
| **D-dimer / FDP** | ปกติ | — | สูงปานกลาง | **สูงมาก (> 5–10× ULN)** |
| **PT Prolonged (เหนือค่า Control)** | < 3 วินาที | 3 – 6 วินาที | **> 6 วินาที** | — |
| **Fibrinogen (mg/dL)** | ≥ 100 | **< 100** | — | — |

### 2. ตารางแยกภาวะที่คล้าย DIC (Differential Diagnosis)
| ภาวะ | Platelet | PT / aPTT | Fibrinogen | D-dimer | จุดแยกสำคัญทางคลินิก/แล็บ |
|---|---|---|---|---|---|
| **Acute Overt DIC** | ลดต่ำลงเร็ว | ยาวทั้งคู่ | ต่ำ (หรือลดลงเร็ว) | สูงมาก | Factor VIII ต่ำลง, พบ Schistocytes ได้, มีโรคต้นเหตุชัดเจน |
| **Severe Liver Disease (Cirrhosis)** | ต่ำเรื้อรัง | ยาว | ต่ำในระยะท้าย | สูงเล็กน้อย | **Factor VIII ปกติหรือสูง** (สร้างจาก Endothelium ไม่ใช่ตับ) |
| **TTP / HUS (MAHA)** | ต่ำมาก (< 30,000) | ปกติ | ปกติ | ปกติ/ขึ้นน้อย | Schistocytes เด่น + Hemolysis รุนแรง (หลีกเลี่ยงการเติม Platelet) |
| **VICC (งูพิษระบบเลือดไทย)** | ปกติหรือต่ำ | ยาวมาก (เลือดไม่แข็ง) | **ต่ำมาก (< 100)** | สูงมาก | ประวัติถูกงูกะปะ/เขียวหางไหม้/แมวเซากัด + **20WBCT / VCT > 20 นาที** |

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **CBC + Peripheral Blood Smear (STAT)** — ติดตาม Platelet (`< 50,000` ได้ +2 คะแนน), Schistocytes และคัดกรอง Blasts / Auer rods (APL)
- [ ] **PT / INR, aPTT, Fibrinogen, D-dimer (ISTH Panel)** — คำนวณ **ISTH Overt DIC Score (≥ 5 คะแนน)** และเช็ก `Fibrinogen < 100–150 mg/dL`
- [ ] **Type & Crossmatch** — เตรียมส่วนประกอบเลือดให้พร้อมใช้หากมี Active bleeding

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **Serial Coagulogram & CBC ซ้ำทุก 6–12 ชม.** — ใช้แนวโน้ม (Trend) ติดตามการเข้าสู่หรือการฟื้นตัวจาก DIC
- [ ] **VCT / 20-Minute Whole Blood Clotting Test (20WBCT)** — ส่งตรวจในผู้ป่วยที่สงสัยถูกงูพิษระบบเลือดในไทย (VCT `> 20 นาที` เป็นข้อบ่งชี้ให้เซรุ่ม)

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **Source Workup (Hemoculture 2 sets, CXR, UA, OB/Malignancy workup)** — ค้นหาและกำจัดโรคต้นเหตุของ DIC
- [ ] **BUN / Cr + LFT + Electrolytes** — ประเมิน Multi-organ dysfunction และแยกภาวะตับแข็ง

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **Treat Underlying Cause STAT**: แก้ไขโรคต้นเหตุทันที ได้แก่ Broad-spectrum IV ATB ใน Sepsis, ระบายครรภ์/คลอดในรกลอกตัว, ให้ **ATRA** ทันทีหากพบ Blasts/Auer rods ของ APL หรือให้เซรุ่มแก้พิษงูจำเพาะใน VICC
- **ไม่เติมเลือดเพื่อแก้เพียงตัวเลขแล็บ**: ให้ส่วนประกอบโลหิตเฉพาะเมื่อมี Active bleeding, เตรียมทำหัตถการเสี่ยงสูง หรือ `Plt < 10,000–20,000`
- **หลีกเลี่ยง Tranexamic Acid (TXA)** ใน Acute DIC ทั่วไป เนื่องจากเพิ่มความเสี่ยงลิ่มเลือดอุดตันทั่วร่างกาย ยกเว้น Hyperfibrinolytic DIC เฉพาะทาง

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
| รายการรักษา | ระดับคำแนะนำ (Line of Therapy) | ขนาดสั่งและวิธีให้ (Adult) | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวังสำคัญ |
|---|---|---|---|---|
| **Monovalent / Polyvalent Antivenom** | 1st-Line (เฉพาะ VICC งูพิษไทย) | ตามแนวทางสถานเสาวภา (เช่น **3–5 vials IV ใน 30–60 นาที**) | ผู้ป่วยถูกงูกะปะ / เขียวหางไหม้ / แมวเซาที่มี VCT > 20 นาที หรือเลือดออก | เตรียม **Adrenaline IM** ข้างเตียงเผื่อเกิด Anaphylaxis จากเซรุ่ม |
| **Prophylactic LMWH / UFH** | 1st-Line (Non-Bleeding DIC) | **Enoxaparin 40 mg SC OD** (หรือ **UFH 5,000 u SC q8–12h** ใน CrCl < 30) | DIC ชนิดไม่มีเลือดออก (เช่น Sepsis/Malignancy) และ Plt อยู่ในเกณฑ์ปลอดภัย | ช่วยลด Micro/Macrovascular thrombosis; ห้ามใช้ TXA ใน Acute DIC ทั่วไป |

### 3. Non-Pharmacologic & Procedures
- **Obstetric / Surgical Source Control**: รีบระบายโพรงมดลูก/ทำคลอดใน Abruptio placentae หรือ Retained dead fetus และระบายหนอง/กำจัดแหล่งติดเชื้อใน Sepsis
- **Anaphylaxis Standby**: เตรียม Adrenaline IM และอุปกรณ์กู้ชีพข้างเตียงทุกครั้งก่อนเริ่ม Antivenom

### 4. Supportive Care
| ส่วนประกอบโลหิต (Blood Component) | ระดับคำแนะนำ (Line of Therapy) | ขนาดสั่งและวิธีให้ (Adult) | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวังสำคัญ |
|---|---|---|---|---|
| **Platelet (SDP / LPPC)** | 1st-Line (Bleeding / High Risk) | **1 SDP หรือ 1 LPPC pool** (เพิ่ม Plt ~30,000–50,000) | Active bleeding + **Plt < 50,000** หรือไม่เลือดออกแต่ **Plt < 10,000–20,000** / ก่อนทำหัตถการ | ไม่ควรให้เป็นประจำหากไม่มีเลือดออกและ Plt ≥ 20,000 |
| **Cryoprecipitate** | 1st-Line (Hypofibrinogenemia) | **10 units IV** (เพิ่ม Fibrinogen ~70–100 mg/dL) | Active bleeding + **Fibrinogen < 100–150 mg/dL** | ให้ได้เร็วและมีปริมาณน้ำน้อยกว่า FFP จึงปลอดภัยกว่าใน HF/CKD |
| **FFP (Fresh Frozen Plasma)** | 1st-Line (Coagulopathic Bleed) | **10–15 mL/kg** (~3–4 units) IV | Active bleeding + **PT / aPTT > 1.5× ULN** | ระวัง TACO; ไม่ได้ผลใน VICC จากงูพิษหากไม่ได้ให้เซรุ่มร่วมด้วย |
| **PRC / LPRC** | 1st-Line (Anemia / Bleed) | สั่งทีละ **1–2 units** ตามอาการ | Active bleeding หรือ **Hb < 7.0 g/dL** (`< 8.0` ใน ACS) | ประเมิน Hct และอาการซ้ำหลังให้ทุกถุง |

### 5. Monitoring & Lab Follow-up
- **Serial Coagulogram & CBC ทุก 6–12 ชม.**: ติดตามแนวโน้ม Platelet, PT/aPTT, Fibrinogen (`150 mg/dL` ใน Sepsis อาจเริ่มเข้าสู่ DIC แล้ว) และ D-dimer
- **VCT / 20WBCT Monitoring**: ตรวจซ้ำหลังให้เซรุ่มแก้พิษงูเพื่อประเมินการแข็งตัวของเลือดกลับมาปกติและเฝ้าระวังเลือดออกซ้ำ

## Red Flags & Immediate Stabilization

- **การรักษาโรคต้นเหตุเป็นอันดับแรก**: หัวใจสำคัญที่สุดของ DIC คือการกำจัดสาเหตุทันที เช่น Broad-spectrum IV ATB ใน Sepsis, ระบายครรภ์/คลอดในรกลอกตัว, เซรุ่มแก้พิษงูในงูกะปะ/แมวเซา หรือให้ **ATRA** ทันทีใน APL
- **หลีกเลี่ยงการเติมเลือดเพื่อแก้เพียงตัวเลขแล็บ**: ให้เฉพาะเมื่อมี Active bleeding, เตรียมทำหัตถการเสี่ยงสูง หรือ `Plt < 10,000–20,000`
- **เฝ้าระวัง Acute Promyelocytic Leukemia (APL / M3)**: หากพบ Blasts / Auer rods ร่วมกับ DIC รุนแรง ให้ปรึกษา Hematology เพื่อเริ่ม **ATRA** ทันที ช่วยลดความเสี่ยงเลือดออกในสมอง

## Disposition & Follow-up

- **ICU**: สำหรับ Overt DIC ที่มี Active bleeding, Septic shock หรือ Multi-organ failure

## Thai CPG & Local Context

- **งูพิษต่อระบบเลือดในไทย (งูกะปะ / งูเขียวหางไหม้ / งูแมวเซา)**: ทำให้เกิด VICC (Venom-Induced Consumption Coagulopathy) ที่มีลักษณะคล้าย DIC แนะนำให้ตรวจ **VCT > 20 นาที / 20WBCT** และรักษาด้วยเซรุ่มแก้พิษงูจำเพาะ (Antivenom) เป็นหลัก เนื่องจากการให้ FFP โดยไม่ให้เซรุ่มไม่ได้ผล

## Clinical Pearls & Pitfalls

- **Pearl**: ค่า Fibrinogen เป็น Acute phase reactant ที่มักสูงขึ้นมากเวลาติดเชื้อ ดังนั้นในผู้ป่วย Sepsis แม้ Fibrinogen จะลดลงมาอยู่ในระดับปกติค่อนต่ำ (`150 mg/dL`) ก็อาจกำลังเข้าสู่ระยะเริ่มต้นของ DIC แล้ว
- **Pitfall**: การสั่ง **Tranexamic Acid (TXA)** ใน Acute DIC ทั่วไปอาจกระตุ้นให้เกิดลิ่มเลือดอุดตันทั่วร่างกาย จึงควรหลีกเลี่ยง ยกเว้น Hyperfibrinolytic DIC เฉพาะทาง เช่น APL หรือ Postpartum hemorrhage
