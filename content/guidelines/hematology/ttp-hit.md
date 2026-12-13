---
id: ttp-hit
slug: ttp-hit
title: "TTP & Heparin-Induced Thrombocytopenia (HIT)"
titleTh: "ภาวะเกล็ดเลือดต่ำร่วมกับลิ่มเลือดอุดตันวิกฤต (TTP และ HIT)"
specialty: hematology
aliases: ["TTP", "HIT", "PLASMIC", "4Ts", "MAHA", "ADAMTS13", "Schistocytes", "เกล็ดเลือดต่ำห้ามเติมเกล็ดเลือด"]
setting: ["ER", "IPD", "ICU"]
urgency: emergency
guidelineOrg: "ISTH (2020 TTP) & ASH (2018 HIT)"
guidelineYear: 2024
thaiCpg: "Thai Society of Hematology — TMA & HIT Recommendations"
thaiCpgYear: 2022
lastReviewed: "2026-12-13"
nextReviewDue: "2027-12-08"
status: current
calculators: ["crcl"]
drugs: ["Therapeutic Plasma Exchange (TPE)", "FFP Infusion (Bridge)", "Methylprednisolone", "Rituximab", "Fondaparinux", "Apixaban / Rivaroxaban", "Argatroban"]
labs: ["CBC + Peripheral Blood Smear (Schistocytes >1% ใน TTP!)", "Hemolysis Panel (LDH, Indirect Bili, Haptoglobin, Retic, DAT ลบ)", "PT / INR & aPTT (ต้องปกติใน TTP!)", "ADAMTS13 Activity (เจาะก่อน TPE!)", "Anti-PF4 / Heparin Antibody (4Ts ≥4 ใน HIT)"]
symptoms: ["confusion", "headache", "jaundice", "petechiae", "new DVT or PE after heparin", "ซึมสับสน", "ตัวเหลืองซีด", "ขาบวมลิ่มเลือดหลังได้ Heparin"]
summary: "2 ภาวะเกล็ดเลือดต่ำที่ 'ห้ามเติมเกล็ดเลือดเด็ดขาด!' — TTP (PLASMIC ≥5–6 → ทำ Plasma Exchange + Steroid ทันทีไม่รอ ADAMTS13) และ HIT (4Ts ≥4 → หยุด Heparin ทุกชนิด + เริ่ม Non-heparin AC ทันที)"
sources:
  - id: isth-ttp-2020
    label: "ISTH TTP Guideline"
    org: "ISTH"
    year: 2020
    title: "ISTH Guidelines for Treatment of Thrombotic Thrombocytopenic Purpura"
    url: "https://pubmed.ncbi.nlm.nih.gov/32914526/"
    region: international
  - id: ash-hit-2018
    label: "ASH HIT Guideline"
    org: "American Society of Hematology (ASH)"
    year: 2018
    title: "ASH 2018 Guidelines for Management of Venous Thromboembolism: Heparin-Induced Thrombocytopenia"
    url: "https://pubmed.ncbi.nlm.nih.gov/30482765/"
    region: international
changelog:
  - year: 2024
    summary: "ISTH & ASH ย้ำการใช้ PLASMIC Score เพื่อเริ่ม TPE ทันทีใน TTP โดยไม่รอ ADAMTS13 และรองรับ DOAC / Fondaparinux ในผู้ป่วย HIT ที่อาการคงที่"
references: []
---

<!-- source: isth-ttp-2020 -->

## Red Flags & Immediate Stabilization

- **Hematologic Emergency (ไม่รักษาตาย > 90%!) — ห้ามเติมเกล็ดเลือด (Platelet Transfusion) เด็ดขาด!** (เพิ่มการอุดตันลิ่มเลือดในสมองและหัวใจจนเสียชีวิต — ยกเว้นเลือดออกในสมองวิกฤต!)
- **เริ่ม Therapeutic Plasma Exchange (TPE) + Steroid ทันที** เมื่อ **PLASMIC Score ≥ 5–6** โดย **ห้ามรอผล ADAMTS13!**
- หากอยู่ รพช./รพท. ที่ยังทำ TPE ไม่ได้ทันที → ให้ **FFP Infusion 30 mL/kg/day** ประคองระหว่างรีบส่งต่อ รพ.ศูนย์ที่มีเครื่อง TPE!

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **วินิจฉัยจากอะไร**: ใช้ **MAHA (Schistocytes `> 1%` + LDH สูง + DAT ลบ) + Thrombocytopenia** ร่วมกับ **PLASMIC Score** เพื่อตัดสินใจเริ่ม TPE ทันที (**ห้ามรอผล ADAMTS13!**) โดยต้องเจาะเลือดเก็บ ADAMTS13 ไว้ก่อนเริ่ม TPE/FFP
- **ค่า Cutoff ยืนยันโรค**: **PLASMIC `6–7 คะแนน`** = High Risk (`5` = Intermediate → เริ่ม TPE ทันที!) • **ยืนยัน Definitive TTP**: **`ADAMTS13 Activity < 10%`** ร่วมกับ `INR < 1.5` (แยกจาก DIC)

### PLASMIC Score ทำนายภาวะขาด ADAMTS13 (< 10%) ในผู้ป่วย MAHA + Thrombocytopenia (ISTH 2020)
*(ให้ **1 คะแนน** ต่อข้อ • **0–4 คะแนน = Low Risk** | **5 คะแนน = Intermediate Risk** | **6–7 คะแนน = High Risk TTP** → เริ่ม TPE ทันที!)*

| เกณฑ์ PLASMIC (1 คะแนนต่อข้อ) | ค่า Cutoff ที่ได้ +1 คะแนน | ความหมายในการแยกโรค |
|---|---|---|
| **P** — Platelet count | **`< 30,000 /µL`** | เกล็ดเลือดต่ำมากใน TTP |
| **L** — Hemolysis variables | **Retic > 2.5%**, หรือ **Haptoglobin ต่ำจนวัดไม่ได้**, หรือ **Indirect Bili > 2.0 mg/dL** | ยืนยัน Microangiopathic Hemolytic Anemia (MAHA) |
| **A** — No Active cancer | ไม่มีมะเร็งที่กำลังลุกลาม/รักษาใน 1 ปีที่ผ่านมา | แยกจาก Cancer-associated TMA |
| **S** — No Solid-organ / Stem-cell transplant | ไม่มีประวัติปลูกถ่ายอวัยวะหรือไขกระดูก | แยกจาก Transplant-associated TMA |
| **M** — MCV | **`< 90 fL`** | แยกจาก Megaloblastic anemia (Pseudo-TMA จากขาด B12!) |
| **I** — INR | **`< 1.5`** | PT/aPTT ปกติ (แยกจาก **DIC**!) |
| **C** — Serum Creatinine | **`< 2.0 mg/dL`** | หาก Cr สูงมากคิดถึง **aHUS / STEC-HUS / Malignant HTN** |

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **CBC + Peripheral Blood Smear (STAT)** — ยืนยัน **Schistocytes (> 1%)** + เกล็ดเลือดต่ำมาก (`Plt < 30,000/µL`)
- [ ] **PT / INR, aPTT, Fibrinogen** — ต้องปกติ (`INR < 1.5`) เพื่อแยกออกจาก DIC ทันที
- [ ] **ADAMTS13 Activity + Inhibitor (เจาะเก็บเลือดก่อนเริ่ม TPE หรือ FFP เสมอ!)** — ยืนยัน TTP เมื่อ **`ADAMTS13 < 10%`** (*แต่ห้ามรอผลก่อนเริ่มรักษา!*)

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **Hemolysis Panel (LDH, Indirect Bilirubin, Haptoglobin, Reticulocyte, DAT)** — LDH พุ่งสูงมาก, Retic > 2.5%, Indirect Bili > 2.0 และ **Direct Coombs (DAT) ต้องเป็นลบ!**
- [ ] **Serum Creatinine (SCr < 2.0 ใน PLASMIC) + Urine Pregnancy Test** — แยก HUS, HELLP/Preeclampsia ในหญิงตั้งครรภ์

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **Troponin + 12-Lead ECG** — คัดกรอง Cardiac microvascular ischemia (สาเหตุเสียชีวิตเฉียบพลันอันดับต้นๆ ใน TTP!)
- [ ] **Anti-HIV, HBsAg, Anti-HBc, Anti-HCV + ANA + Serum B12** — คัดกรอง Secondary TMA, ตัด Pseudo-TMA และตรวจ HBV ก่อนให้ Steroid/Rituximab

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **เจาะเก็บ ADAMTS13 ก่อน แล้วเริ่ม Plasma ทันทีเมื่อ `PLASMIC ≥ 5–6`**: ห้ามรอผล ADAMTS13! เปิด Central line ทำ **TPE ทันที** (หรือให้ **FFP Infusion 30 mL/kg/day** เป็น Bridge ระหว่างส่งต่อ รพ.ศูนย์ที่มีเครื่อง TPE)
- **ห้ามเติมเกล็ดเลือด (Platelet Transfusion) เด็ดขาด!** (เพิ่มการอุดตันลิ่มเลือดในสมองและหัวใจจนเสียชีวิต — ยกเว้นเลือดออกในสมองวิกฤต!)
- **เริ่ม Steroid ตั้งแต่วันแรก**: ให้ Methylprednisolone หรือ Prednisolone คู่กับ TPE

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
| การรักษา / ยา | ระดับคำแนะนำ (Line of Therapy) | ขนาดยา / ปริมาณ (Adult) | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวังสำคัญ |
|---|---|---|---|---|
| **Methylprednisolone / Prednisolone** | **1st-Line (Adjunct ร่วม TPE)** | **Methylprednisolone 1 g IV OD × 3 วัน** (หรือ Prednisolone 1 mg/kg/day) → PO taper | Immune TTP ทุกราย (ลดการสร้างแอนติบอดีต่อ ADAMTS13) | ให้หลังจบ session TPE เพื่อไม่ให้ยาถูกกรองออก |
| **Rituximab** | **1st-Line Adjunct / 2nd-Line** | **375 mg/m² IV สัปดาห์ละครั้ง × 4 สัปดาห์** | Immune TTP (ยืนยัน ADAMTS13 < 10%) เพื่อลด Relapse หรือรายดื้อต่อ TPE | **เช็ก HBsAg/Anti-HBc ก่อนเสมอ** และให้หลังจบ TPE ของวันนั้น |
| **Caplacizumab** *(หากมีเข้าถึง)* | **1st-Line Adjunct (ISTH)** | 10 mg IV load ก่อน TPE แรก → 10 mg SC OD หลัง TPE | Acute iTTP ที่มีอาการรุนแรง (Neuro/Cardiac ischemia) เพื่อเร่ง Plt ฟื้นตัว | เพิ่มความเสี่ยง Mucocutaneous bleeding |

### 3. Non-Pharmacologic & Procedures
- **Therapeutic Plasma Exchange (TPE — 1st-Line STAT ชีวิต!)**: แลกเปลี่ยน **1.0–1.5 Plasma Volume วันละ 1 ครั้ง** (ใช้ FFP แทน) ต่อเนื่องทุกวันจน **`Plt > 150,000/µL` นาน ≥ 2 วันติดต่อกัน** และ LDH กลับสู่ปกติ
- **Double-Lumen Central Venous Catheter**: เปิดสายหลอดเลือดดำใหญ่เพื่อทำ TPE (หลีกเลี่ยงการเติมเกล็ดเลือดก่อนใส่สาย เว้นจำเป็นจริงตามดุลยพินิจผู้เชี่ยวชาญ)

### 4. Supportive Care
- **FFP Infusion Bridge (รพช./รพท. รอส่งต่อ)**: ให้ **30 mL/kg/day IV drip ต่อเนื่อง** ระหว่างรอส่งต่อ รพ.ศูนย์ที่มี TPE (เฝ้าระวัง Fluid overload / TACO — ไม่ใช่การรักษาหลักแทน TPE)
- **Cardiac & HBV Protection**: ตรวจ **Troponin + 12-Lead ECG** เฝ้าระวัง Cardiac microvascular ischemia และเช็ก **HBsAg / Anti-HBc** ก่อนให้ Rituximab/Steroid

### 5. Monitoring & Lab Follow-up
- **Daily CBC + LDH**: ติดตามการตอบสนองของ Platelet และ LDH ทุกวันเพื่อกำหนดจุดหยุด TPE (`Plt > 150,000/µL` นาน `≥ 2 วัน` + LDH ปกติ)
- **ADAMTS13 Activity Follow-up**: ติดตามผล ADAMTS13 ที่เจาะเก็บไว้ก่อน TPE เพื่อยืนยัน Immune TTP (`< 10%`) และวางแผน Rituximab ลด Relapse

<!-- source: ash-hit-2018 -->

## Red Flags & Immediate Stabilization

- **หยุด Heparin ทุกชนิดทันที!** (UFH, Enoxaparin/LMWH, **Heparin flush ในสาย IV/ฟอกไต** และสายเคลือบ Heparin!) พร้อมขึ้นป้ายเตือนแพ้ Heparin ที่เตียงและในระบบ รพ.
- **ห้ามเติมเกล็ดเลือด** (กระตุ้นลิ่มเลือดอุดตัน!) และ **ห้ามเพิ่งเริ่ม Warfarin จนกว่า `Plt > 150,000/µL`!** (เสี่ยง Venous limb gangrene ขาเน่า!)
- **ต้องเริ่ม Non-Heparin Anticoagulant ทันทีแม้ยังไม่มีลิ่มเลือด** เพราะผู้ป่วย HIT มีโอกาสเกิด DVT/PE/Arterial thrombosis สูงถึง **50%**!

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **วินิจฉัยจากอะไร**: ประเมินความน่าจะเป็นด้วย **4Ts Scoring System** (Thrombocytopenia, Timing, Thrombosis, oTher causes) แล้วส่งยืนยันด้วย **Anti-PF4/Heparin Antibody** เมื่อ `4Ts ≥ 4` (ร่วมกับเช็ก CrCl และ LFT เพื่อเลือก Non-Heparin AC)
- **ค่า Cutoff ยืนยันโรค**: **4Ts `0–3 คะแนน`** = Low Risk (`< 1%` ไม่ต้องส่ง Anti-PF4 / ไม่ต้องหยุด Heparin) • **4Ts `4–5`** = Intermediate / **`6–8`** = High Risk (`≥ 4` = หยุด Heparin + เริ่ม Non-Heparin AC ทันที!) • เกล็ดเลือดตก **`> 50%`** และ Nadir `≥ 20,000/µL` ในวันที่ `5–10`

### 4Ts Scoring System สำหรับประเมินโอกาสเกิด HIT (ASH 2018)
*(การแปลผลรวม: **0–3 คะแนน = Low Risk (< 1%)** ไม่ต้องตรวจ Anti-PF4 และไม่ต้องหยุด Heparin | **4–5 = Intermediate** | **6–8 = High Risk** → หยุด Heparin + เริ่ม Non-Heparin AC + ส่ง Anti-PF4 ทันที!)*

| เกณฑ์ 4Ts | +2 คะแนน | +1 คะแนน | 0 คะแนน |
|---|---|---|---|
| **T — Thrombocytopenia** | เกล็ดเลือดตก **> 50%** และค่าต่ำสุด (Nadir) **≥ 20,000/µL** | ตก **30–50%** หรือ Nadir **10,000–19,000/µL** | ตก < 30% หรือ Nadir < 10,000/µL |
| **T — Timing (หลังได้ Heparin)** | ชัดเจนใน **วันที่ 5–10** (หรือ **≤ 1 วัน** หากเคยได้ Heparin ใน 30 วันก่อน) | สงสัยวันที่ 5–10 แต่ข้อมูลไม่ครบ, หรือ > 10 วัน, หรือ ≤ 1 วัน (เคยได้ 30–100 วันก่อน) | ≤ 4 วันโดยไม่เคยได้ Heparin มาก่อน |
| **T — Thrombosis / อื่นๆ** | **ยืนยันลิ่มเลือดอุดตันใหม่**, Skin necrosis ที่จุดฉีด, Acute systemic reaction หลัง UFH bolus | ลิ่มเลือดลุกลาม/เกิดซ้ำ, ผื่นแดงที่จุดฉีด, สงสัยลิ่มเลือดแต่ยังไม่ยืนยัน | ไม่มี |
| **oTher causes** | ไม่มีสาเหตุอื่นของเกล็ดเลือดต่ำชัดเจน | อาจมีสาเหตุอื่นร่วมได้ | มีสาเหตุอื่นชัดเจน (เช่น Sepsis, DIC, ยาอื่น) |

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **คำนวณ 4Ts Score + เช็ก CBC (Plt drop > 50% & Nadir)** — หาก **`≤ 3 คะแนน`** โอกาสเป็น HIT `< 1%` ไม่ต้องส่ง Anti-PF4 และไม่ต้องหยุด Heparin; หาก **`≥ 4 คะแนน`** หยุด Heparin และเริ่ม Non-Heparin AC ทันที!
- [ ] **BUN / Cr (CrCl) + LFT (Bilirubin / Child-Pugh)** — **บังคับเช็กทันทีเพื่อเลือก Non-Heparin AC ที่ปลอดภัยใน Renal vs Liver failure!**

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **Anti-PF4 / Heparin Antibody (Immunoassay / ELISA)** — ส่งเมื่อ **`4Ts ≥ 4 คะแนน`** (หากผลลบมักตัด HIT ออกได้; หากบวกให้ยืนยันด้วย Functional assay เช่น SRA/HIPA หากพร้อม)

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **Bilateral Lower Extremity Compression Ultrasound** — คัดกรอง Silent DVT ทุกรายที่สงสัย/ยืนยัน HIT (ASH 2018 recommendation!)
- [ ] **Baseline aPTT & PT / INR** — ใช้ติดตาม Argatroban/Bivalirudin และเช็กก่อนเปลี่ยนเป็น Warfarin ในระยะฟื้นตัว

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **เมื่อ `4Ts ≥ 4 คะแนน` — หยุด Heparin ทุกชนิดทันที!**: หยุด UFH, Enoxaparin/LMWH, **Heparin flush ในสาย IV/ฟอกไต** และสายเคลือบ Heparin ทั้งหมด พร้อมติดป้ายเตือนแพ้ Heparin ที่เตียงและในระบบ รพ.
- **ห้ามเติมเกล็ดเลือด และห้ามเพิ่งเริ่ม Warfarin**: การเติมเกล็ดเลือดกระตุ้นลิ่มเลือดอุดตัน และการให้ Warfarin ก่อน **`Plt > 150,000/µL`** เสี่ยง Venous limb gangrene!
- **เริ่ม Non-Heparin Anticoagulant ทันทีแม้ยังไม่มีลิ่มเลือด**: เพราะเสี่ยงเกิด DVT/PE/Arterial thrombosis สูงถึง `50%`

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
| ยา (Drug) | ระดับคำแนะนำ (Line of Therapy) | ขนาดยาและวิธีให้ (Adult) | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection — ไต vs ตับ!) | ข้อห้าม / ข้อควรระวังสำคัญ |
|---|---|---|---|---|
| **Argatroban (IV DTI)** | **1st-Line (ICU / ไตวาย!)** | เริ่ม **2 mcg/kg/min** IV drip (ลดเหลือ 0.5–1 ใน ICU/ตับเสื่อม) ปรับตาม aPTT 1.5–3× | **ผู้ป่วยวิกฤต (ICU), เตรียมผ่าตัดด่วน, และ Severe Renal Failure / ฟอกไต (`CrCl < 30`)** (ขับทางตับเป็นหลัก) | **หลีกเลี่ยงใน Severe Liver Failure (Child-Pugh C)!** ทำให้ INR สูงขึ้นปลอมเวลา overlap Warfarin |
| **Bivalirudin (IV DTI)** | **1st-Line Alternative (ตับวาย / ตับ+ไตวาย!)** | เริ่ม **0.15–0.2 mg/kg/hr** IV drip (ลดขนาดใน CKD) ปรับตาม aPTT 1.5–2.5× | **ผู้ป่วยที่มี Liver Failure หรือ Combined Liver + Renal Failure** (สลายโดยเอนไซม์ในเลือด ~80%, ไต ~20%) | ลดอัตราหยดและติดตาม aPTT ใกล้ชิดใน ESRD |
| **Fondaparinux (SC Xa)** | **1st-Line (Stable — นิยมในไทย)** | **5 mg** (<50kg) / **7.5 mg** (50–100kg) / **10 mg** (>100kg) SC OD | ผู้ป่วย HIT อาการคงที่ ไตดี (**`CrCl ≥ 30 mL/min`**) และมีใช้แพร่หลายใน รพ.ไทย | **ห้ามใช้เมื่อ `CrCl < 30 mL/min`!** (ขับออกทางไต 100% เกิดเลือดออกสะสม) |
| **Apixaban (DOAC)** | **1st-Line Alternative (Stable PO)** | **10 mg PO BID × 7 วัน** → **5 mg BID** (HITT); หรือ 5 mg BID (Isolated HIT) | ผู้ป่วย HIT **อาการคงที่ ไม่ช็อก กินได้** (ASH 2018 รองรับ DOAC!) | หลีกเลี่ยงใน Severe Liver Disease (Child-Pugh C) หรือ ESRD ที่ไม่คงที่ |
| **Rivaroxaban (DOAC)** | **1st-Line Alternative (Stable PO)** | **15 mg PO BID × 21 วัน** → **20 mg OD** พร้อมอาหาร (HITT) | ผู้ป่วย HIT **อาการคงที่ ไม่ช็อก** และ `CrCl ≥ 15–30 mL/min` | **ห้ามใช้เมื่อ `CrCl < 15`** หรือตับแข็ง Child-Pugh B–C |

### 3. Non-Pharmacologic & Procedures
- **Line & Flush Audit**: ตรวจสอบและเปลี่ยนสายสวนที่เคลือบ Heparin รวมถึงสั่งห้ามใช้ Heparin lock/flush ในสาย Dialysis หรือ PICC/CVC (ใช้ NSS flush แทน)
- **Bilateral Lower Extremity Compression Ultrasound**: คัดกรอง Silent DVT ทุกรายที่สงสัยหรือยืนยัน HIT (ASH 2018 recommendation)

### 4. Supportive Care
- **เลือกยาตาม Renal vs Liver Function**: ประเมิน CrCl และ Child-Pugh ก่อนเริ่ม Non-Heparin AC (`CrCl < 30` เลี่ยง Fondaparinux ไปใช้ Argatroban/Bivalirudin; ตับวายเลือก Bivalirudin)
- **Warfarin Transition Rule**: หากเปลี่ยนเป็น Warfarin ต้องรอ **`Plt > 150,000/µL`** และ Overlap กับ Non-Heparin AC อย่างน้อย **≥ 5 วัน** (ระวัง Argatroban ทำให้ INR สูงปลอม!)

### 5. Monitoring & Lab Follow-up
- **aPTT & Daily CBC**: ติดตาม **aPTT (1.5–3× สำหรับ Argatroban; 1.5–2.5× สำหรับ Bivalirudin)** และติดตาม Platelet recovery ทุกวัน
- **ระยะเวลาให้ยา (Treatment Duration)**: **Isolated HIT** (ไม่มีลิ่มเลือด) ให้ยาจน Plt ฟื้นปกติ (**`≥ 4 สัปดาห์`**); **HITT** (มีลิ่มเลือดอุดตัน) ให้ต่อเนื่อง **`≥ 3 เดือน`**
- **Confirm Anti-PF4**: ติดตามผล Anti-PF4/Heparin Ab (และ Functional assay SRA/HIPA หากมี) เพื่อยืนยันการแพ้ Heparin ในเวชระเบียนถาวร

<!-- source: comparison -->

## Key Differences (TTP vs HIT)

| ประเด็นเปรียบเทียบ | TTP (ISTH) | HIT (ASH) |
|---|---|---|
| กลไกหลัก | ขาดเอนไซม์ ADAMTS13 → ลิ่มเลือดอุดหลอดเลือดฝอย | แอนติบอดีต่อ PF4-Heparin กระตุ้นเกล็ดเลือด |
| Peripheral Blood Smear | พบ Schistocytes เด่น + Hemolysis รุนแรง | ไม่มี Schistocytes และไม่มี Hemolysis |
| ระดับเกล็ดเลือด | ต่ำมาก (มัก < 20,000–30,000) | ต่ำปานกลาง (ตก >50%, มักอยู่ที่ 30,000–70,000) |
| การรักษาหลักทันที | Plasma Exchange (TPE) + Steroid | หยุด Heparin ทุกชนิด + เริ่ม Non-Heparin Anticoagulant |
