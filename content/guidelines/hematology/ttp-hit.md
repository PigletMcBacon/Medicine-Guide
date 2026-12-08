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
lastReviewed: "2026-12-08"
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

### PLASMIC Score สำหรับทำนายภาวะขาด ADAMTS13 (< 10%) ในผู้ป่วย MAHA + Thrombocytopenia
*(1 คะแนนต่อข้อ — **0–4 = Low**, **5 = Intermediate**, **6–7 = High Risk TTP!**)*:
1. Platelet **`< 30,000/µL`**
2. มี **Hemolysis** (Retic > 2.5%, Haptoglobin ต่ำมาก หรือ Indirect Bili > 2.0)
3. ไม่มี Active Cancer
4. ไม่มีประวัติ Solid-organ / Stem-cell transplant
5. `MCV < 90 fL`
6. `INR < 1.5` *(PT/aPTT ปกติ! แยกจาก DIC)*
7. `SCr < 2.0 mg/dL` *(หาก Cr สูงมากคิดถึง HUS / Malignant HTN)*

## Lab & Imaging Workup

- [ ] **CBC + Peripheral Blood Smear (STAT)** — ยืนยัน **Schistocytes (> 1%)** + เกล็ดเลือดต่ำมาก
- [ ] **Hemolysis Panel (LDH, Indirect Bilirubin, Haptoglobin, Reticulocyte, DAT)** — LDH พุ่งสูงมากและ **DAT ต้องเป็นลบ!**
- [ ] **PT / INR, aPTT, Fibrinogen** — ต้องปกติเพื่อแยกออกจาก DIC
- [ ] **ADAMTS13 Activity** — **เจาะเก็บเลือดก่อนเริ่ม TPE หรือให้ FFP เสมอ!** (แต่ห้ามรอผลก่อนรักษา)
- [ ] **Troponin + 12-Lead ECG + BUN/Cr** — ประเมิน Cardiac ischemia (สาเหตุการเสียชีวิตเฉียบพลันใน TTP!)

## Treatment & Practical Order Set

### การรักษา TTP ฉุกเฉิน (ISTH Guideline — 1 แถว = 1 รายการ)
| การรักษา | ขนาดยา / ปริมาณ | วิธีให้ / ความถี่ | หมายเหตุ |
|---|---|---|---|
| Therapeutic Plasma Exchange (TPE) | 1.0–1.5 Plasma Volume | ทำวันละ 1 ครั้งทันที (ใช้ FFP แทน) | ทำต่อเนื่องจน Plt > 150,000 นาน ≥ 2 วันและ LDH ปกติ |
| FFP Infusion (Bridge เฉพาะรอส่งต่อ) | 30 mL/kg/day | IV drip ต่อเนื่อง | ใช้ประคองเท่านั้นระหว่างส่งต่อไปศูนย์ที่ทำ TPE ได้ |
| Methylprednisolone | 1 g (หรือ Prednisolone 1 mg/kg) | IV OD × 3 วัน → PO taper | ลดการสร้างแอนติบอดีต่อ ADAMTS13 |
| Rituximab | 375 mg/m² | IV สัปดาห์ละครั้ง × 4 สัปดาห์ | ปรึกษา Hematology พิจารณาเพิ่มเพื่อลดอัตราการกลับเป็นซ้ำ |

<!-- source: ash-hit-2018 -->

## Red Flags & Immediate Stabilization

- **หยุด Heparin ทุกชนิดทันที!** (UFH, Enoxaparin/LMWH, **Heparin flush ในสาย IV/ฟอกไต** และสายเคลือบ Heparin!) พร้อมขึ้นป้ายเตือนแพ้ Heparin ที่เตียงและในระบบ รพ.
- **ห้ามเติมเกล็ดเลือด** (กระตุ้นลิ่มเลือดอุดตัน!) และ **ห้ามเพิ่งเริ่ม Warfarin จนกว่า Plt > 150,000!** (เสี่ยง Venous limb gangrene ขาเน่า!)
- **ต้องเริ่ม Non-Heparin Anticoagulant ทันทีแม้ยังไม่มีลิ่มเลือด** เพราะผู้ป่วย HIT มีโอกาสเกิด DVT/PE/Arterial thrombosis สูงถึง **50%**!

## Diagnostic Criteria & Differential Diagnosis

### 4Ts Score สำหรับประเมินโอกาสเกิด HIT (**0–3 = Low**, **4–5 = Intermediate**, **6–8 = High**)
- **T**hrombocytopenia: เกล็ดเลือดตก **> 50%** และค่าต่ำสุดอยู่ที่ ≥ 20,000 (+2 pts)
- **T**iming: เกล็ดเลือดตกใน **วันที่ 5–10 หลังเริ่ม Heparin** (หรือ ≤ 1 วันหากเคยได้ Heparin ใน 30 วันก่อน) (+2 pts)
- **T**hrombosis: เกิดลิ่มเลือดอุดตันใหม่ (DVT, PE, Stroke, Skin necrosis บริเวณฉีด) (+2 pts)
- o**T**her causes: ไม่มีสาเหตุอื่นของเกล็ดเลือดต่ำชัดเจน (+2 pts)

## Lab & Imaging Workup

- [ ] **คำนวณ 4Ts Score** — หาก `≤ 3 คะแนน` โอกาสเป็น HIT ต่ำมาก (< 1%) ไม่ต้องส่ง Anti-PF4 และไม่ต้องหยุด Heparin!
- [ ] **Anti-PF4 / Heparin Antibody (Immunoassay)** — ส่งเมื่อ **4Ts ≥ 4 คะแนน** (และยืนยันด้วย Functional assay เช่น SRA หากพร้อม)
- [ ] **Bilateral Lower Extremity Compression Ultrasound** — คัดกรอง Silent DVT ทุกรายที่สงสัย/ยืนยัน HIT (ASH recommendation!)

## Treatment & Practical Order Set

### Non-Heparin Anticoagulants สำหรับ HIT (ASH Guideline — 1 แถว = 1 ยา)
| ยา (Drug) | ขนาดยา (Dose) | วิธีให้ / ความถี่ | ข้อบ่งชี้ / หมายเหตุ |
|---|---|---|---|
| Fondaparinux | 5 mg (<50kg) / 7.5 mg (50–100kg) / 10 mg (>100kg) | SC OD | สะดวกและมีใช้ใน รพ.ไทย (ห้ามใช้หาก CrCl < 30) |
| Apixaban | 10 mg BID × 7 วัน → 5 mg BID | PO (ใช้ในผู้ป่วยอาการคงที่) | ASH แนะนำเป็นทางเลือกได้ใน HIT ที่ไม่มีช็อก/ไม่วิกฤต |
| Rivaroxaban | 15 mg BID × 21 วัน → 20 mg OD | PO พร้อมอาหาร (ผู้ป่วยคงที่) | ห้ามใช้หาก CrCl < 15 หรือตับแข็งรุนแรง |
| Argatroban | เริ่ม 2 mcg/kg/min (ปรับตาม aPTT) | IV continuous infusion | เหมาะสำหรับผู้ป่วย ICU / ไตวาย / อาจต้องผ่าตัดด่วน |

- **ระยะเวลาการรักษา**: HIT ที่ไม่มีลิ่มเลือด (Isolated HIT) ให้ยาจน Plt ฟื้นปกติ (≥ 4 สัปดาห์); HIT ที่มีลิ่มเลือด (HITT) ให้ต่อเนื่องอย่างน้อย **3 เดือน**

<!-- source: comparison -->

## Key Differences (TTP vs HIT)

| ประเด็นเปรียบเทียบ | TTP (ISTH) | HIT (ASH) |
|---|---|---|
| กลไกหลัก | ขาดเอนไซม์ ADAMTS13 → ลิ่มเลือดอุดหลอดเลือดฝอย | แอนติบอดีต่อ PF4-Heparin กระตุ้นเกล็ดเลือด |
| Peripheral Blood Smear | พบ Schistocytes เด่น + Hemolysis รุนแรง | ไม่มี Schistocytes และไม่มี Hemolysis |
| ระดับเกล็ดเลือด | ต่ำมาก (มัก < 20,000–30,000) | ต่ำปานกลาง (ตก >50%, มักอยู่ที่ 30,000–70,000) |
| การรักษาหลักทันที | Plasma Exchange (TPE) + Steroid | หยุด Heparin ทุกชนิด + เริ่ม Non-Heparin Anticoagulant |
