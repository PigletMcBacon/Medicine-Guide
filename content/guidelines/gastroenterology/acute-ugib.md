---
id: acute-ugib
slug: acute-ugib
title: "Acute Upper GI Bleeding (Variceal & Non-Variceal)"
titleTh: "ภาวะเลือดออกในทางเดินอาหารส่วนต้นเฉียบพลัน"
specialty: gastroenterology
aliases: ["UGIB", "GI Bleed", "Melena", "Hematemesis", "Variceal bleeding", "Peptic ulcer bleeding", "อาเจียนเป็นเลือด", "ถ่ายดำ"]
setting: ["ER", "IPD", "ICU"]
urgency: emergency
guidelineOrg: "ESGE / ACG / Baveno VII"
guidelineYear: 2024
thaiCpg: "GAT (Gastroenterological Association of Thailand) UGIB CPG"
thaiCpgYear: 2022
lastReviewed: "2026-12-08"
nextReviewDue: "2027-12-08"
status: current
calculators: ["gbs", "child-pugh", "crcl"]
drugs: ["Omeprazole", "Pantoprazole", "Octreotide", "Somatostatin", "Terlipressin", "Ceftriaxone", "Erythromycin", "Vitamin K", "Tranexamic Acid (Avoid)"]
labs: ["CBC + Serial Hct", "Type & Crossmatch (PRC)", "BUN/Cr", "LFT / Albumin", "Coagulogram (PT/INR, aPTT)", "Electrolytes", "ECG", "H. pylori test"]
symptoms: ["hematemesis", "melena", "coffee-ground emesis", "อาเจียนเป็นเลือด", "ถ่ายดำ", "หน้ามืด", "ซีด", "ช็อก"]
summary: "แนวทางกู้ชีพ UGIB ด้วย Restrictive Transfusion (Hb <7 g/dL), การแยก Variceal vs Non-variceal, ประเมิน Glasgow-Blatchford Score, ยา IV PPI / Vasoactive + Ceftriaxone และการส่องกล้อง EGD ภายใน 24 ชม."
changelog:
  - year: 2024
    summary: "แนวทางร่วม ESGE / ACG / Baveno VII ย้ำ Restrictive RBC transfusion (Hb <7 g/dL, เป้า 7–9), ไม่แนะนำ routine Tranexamic Acid ใน UGIB (HALT-IT trial), เน้น GBS 0–1 สำหรับพิจารณา OPD และให้ IV Erythromycin ก่อน EGD ในรายเลือดออกมาก"
references:
  - title: "Endoscopic Diagnosis and Management of Nonvariceal Upper Gastrointestinal Hemorrhage (ESGE Guideline Update)"
    org: "ESGE"
    year: 2021
    url: "https://www.esge.com/"
  - title: "ACG Clinical Guideline: Upper Gastrointestinal and Ulcer Bleeding"
    org: "ACG"
    year: 2021
    url: "https://journals.lww.com/ajg"
  - title: "Baveno VII Consensus Workshop on Portal Hypertension"
    org: "Baveno VII"
    year: 2022
    url: "https://www.journal-of-hepatology.eu/"
---

## Red Flags & Immediate Stabilization

- **Airway Protection**: พิจารณาใส่ท่อช่วยหายใจ (Elective Intubation) ก่อนทำ EGD หากผู้ป่วย **อาเจียนเป็นเลือดสดต่อเนื่อง (massive hematemesis)**, ซึม/Hepatic encephalopathy (GCS ≤ 8) หรือเสี่ยงสำลักสูง
- **Circulation**: เปิด **Large-bore IV (16–18G) จำนวน 2 เส้น** ทันที และให้ Crystalloid (NSS/LRS) กู้ชีพจนสัญญาณชีพคงที่ *(ในตับแข็ง/Variceal ระวังอย่าโหลดน้ำหรือเลือดมากเกินไป เพราะ Portal pressure จะพุ่งจนเลือดออกซ้ำ!)*
- **Restrictive Transfusion Threshold (มาตรฐานสากล)**:
  - ผู้ป่วยทั่วไป (ไม่มีโรคหัวใจขาดเลือด): ให้ PRC เมื่อ **Hb < 7.0 g/dL** (เป้าหมาย **7–9 g/dL**)
  - ผู้ป่วยที่มี **ACS / Cardiovascular disease**: พิจารณาให้เมื่อ **Hb < 8.0 g/dL**
  - *หมายเหตุ*: หากเลือดออกรุนแรงจนช็อก (Active massive hemorrhage) ให้เลือดตามอาการทางคลินิกทันที **อย่ารอผล Hb ตก!** (ระยะแรก Hct/Hb ยังไม่ลดจนกว่าจะเกิด hemodilution)
- **ห้ามให้ Tranexamic Acid (TXA) เป็นประจำ** ใน Acute UGIB (HALT-IT trial พบว่าไม่ลดอัตราตายแต่เพิ่มความเสี่ยง VTE และชัก!)

## Diagnostic Criteria & Differential Diagnosis

### แยก Non-Variceal vs Suspected Variceal Bleeding ตั้งแต่หน้าห้อง ER
| ลักษณะ | Non-Variceal UGIB (~80%) | Suspected Variceal UGIB (~20%) |
|---|---|---|
| **สาเหตุหลัก** | Peptic ulcer (NSAIDs, *H. pylori*), Mallory-Weiss tear, Erosive gastritis/esophagitis, Malignancy | Esophageal / Gastric varices (Portal hypertension) |
| **จุดสังเกตทางคลินิก** | ประวัติใช้ยา NSAIDs/ASA/Anticoagulant, ปวดท้องลิ้นปี่, อาเจียนรุนแรงนำมาก่อน | ประวัติตับแข็ง/ดื่มสุรา/HBV/HCV, ตัวเหลืองตาเหลือง, ท้องมาน (Ascites), Spider nevi, Splenomegaly, Plt ต่ำ |
| **ยาที่ต้องสตาร์ททันที** | **High-dose IV PPI** | **IV Vasoactive drug + IV Ceftriaxone** (+ IV PPI) |

### Risk Stratification
- คำนวณ **Glasgow-Blatchford Score (GBS)** ตั้งแต่ ER:
  - **GBS 0–1**: Very low risk → พิจารณาดูแลแบบ **OPD EGD** ได้
  - **GBS ≥ 2**: Admit + ทำ **Early EGD ภายใน ≤ 24 ชม.** หลัง Resuscitation คงที่ *(หากสงสัย Variceal ให้ทำภายใน **≤ 12 ชม.**)*

## Lab & Imaging Workup

- [ ] **CBC + Platelet (และ Serial Hct ทุก 4–6 ชม.)** — ตรวจ Baseline และติดตามแนวโน้มการเสียเลือดต่อเนื่อง
- [ ] **Group Matching / Type & Crossmatch (จอง PRC 2–4 units)** — เตรียมพร้อมกรณีเลือดออกไม่หยุดหรือ Hb ตก
- [ ] **BUN / Cr + Electrolytes** — **BUN/Cr ratio > 30** สนับสนุนเลือดออกทางเดินอาหารส่วนต้น (UGIB) จากการย่อยโปรตีนในเลือด
- [ ] **LFT + Albumin** — ประเมินภาวะตับแข็งและคำนวณ **Child-Pugh Score**
- [ ] **Coagulogram (PT/INR, aPTT)** — ประเมิน coagulopathy (เช็กประวัติ Warfarin/DOAC; ใน Cirrhosis INR สูงไม่ได้แปลว่าต้องให้ FFP เสมอ!)
- [ ] **12-Lead ECG (+ Troponin ในผู้สูงอายุ/มีโรคหัวใจ)** — คัดกรอง Type 2 MI จากภาวะซีด/Hypotension
- [ ] **NG Tube Lavage?** — **ไม่จำเป็นต้องใส่ NG tube ทุกราย** (ESGE/ACG ไม่แนะนำ routine NG lavage เพราะเจ็บและไม่แม่นยำในการ rule out UGIB)

## Treatment & Practical Order Set

### 1. Pre-Endoscopic Medical Therapy (Adult)
| กลุ่มยา | ขนาดยาและวิธีให้ | ข้อบ่งชี้ / บริบท รพ.ไทย |
|---|---|---|
| **IV PPI** *(Non-variceal / ทั่วไป)* | **Pantoprazole / Omeprazole 80 mg IV bolus** → **8 mg/hr continuous infusion** *(หรือ **40 mg IV q12h** intermittent bolus)* | ให้ก่อน EGD เพื่อช่วย stabilize clot; หลัง EGD ใน High-risk ulcer (Forrest Ia, Ib, IIa, IIb) ให้ต่อ **72 ชม.** แล้วเปลี่ยนเป็น PO |
| **Vasoactive Drug** *(สงสัย Variceal)* | **Octreotide**: 50 mcg IV bolus → **50 mcg/hr** IV drip *(นิยมในไทย)*<br>**Somatostatin**: 250 mcg IV bolus → 250 mcg/hr<br>**Terlipressin**: 2 mg IV q4h (ลดเป็น 1 mg q4h เมื่อหยุดเลือด) | สตาร์ททันทีที่สงสัยตับแข็ง **ก่อนส่องกล้อง** และให้ต่อเนื่อง **2–5 วัน** หลัง EVL *(ระวัง Terlipressin ในผู้ป่วย CAD/Hypoxemia/Hyponatremia)* |
| **Antibiotic Prophylaxis** *(Cirrhosis / Variceal)* | **Ceftriaxone 1 g IV OD** นาน **5–7 วัน** | **ลดอัตราตายและลด Rebleeding อย่างชัดเจน!** ให้ทุกรายที่มี Cirrhosis + UGIB ไม่ว่าจะมีไข้หรือไม่ |
| **Prokinetic ก่อน EGD** | **Erythromycin 250 mg IV** หยดใน 20–30 นาที ก่อนส่องกล้อง 30–120 นาที | ช่วยล้างเลือดและก้อนเลือดในกระเพาะ เพิ่มความชัดเจนเวลาส่องกล้อง (ในรายเลือดออกมาก) |
| **Anticoagulant / Antiplatelet** | **Warfarin + Active severe bleed**: 4-factor PCC (หรือ FFP) + Vit K 10 mg IV<br>**Aspirin (Secondary prevention)**: **กลับมาเริ่มทันทีที่เลือดหยุด** (ไม่หยุดนาน!) | ห้ามรีบให้ FFP แก้ INR ที่เกิดจากตับแข็งโดยไม่มี active massive coagulopathy (ยิ่งเพิ่ม portal pressure!) |

### 2. Endoscopic Therapy Summary (Forrest Classification)
- **Forrest Ia (Spurting) / Ib (Oozing) / IIa (Visible vessel)**: ต้องทำ **Dual Endoscopic Therapy** (Epinephrine injection + Clip/Thermal) — *ห้ามฉีด Epinephrine เดี่ยวๆ!*
- **Forrest IIc (Flat spot) / III (Clean base)**: ไม่ต้องทำหัตถการส่องกล้อง สามารถให้ **Oral PPI** และพิจารณาจำหน่ายเร็วได้
- **Esophageal Varices**: **Endoscopic Variceal Ligation (EVL)** เป็นมาตรฐานอันดับแรก (หากดื้อ/คุมเลือดไม่ได้ → Sengstaken-Blakemore tube / Danis stent ชั่วคราว + Rescue TIPS)

## Disposition & Follow-up

- **ICU**: Hemodynamic instability, Active massive hematemesis, ใส่ท่อช่วยหายใจ, Child-Pugh C variceal bleeding
- **General Med Ward**: GBS ≥ 2 ที่สัญญาณชีพคงที่หลัง resuscitation (NPO รอ EGD, Record V/S + Serial Hct q4–6h)
- **Discharge & Secondary Prevention**:
  - **Non-variceal**: ตรวจและกำจัดเชื้อ ***H. pylori*** (หากตรวจตอนเลือดออกเป็นลบ ให้ตรวจซ้ำหลังหยุด PPI ≥ 2 สัปดาห์!), หยุด NSAIDs หรือให้คู่ PPI
  - **Variceal**: เริ่ม **Non-selective Beta-blocker (Carvedilol / Propranolol)** เมื่อพ้นระยะช็อกและหยุด Vasoactive + นัดทำ Serial EVL ทุก 2–4 สัปดาห์จน varices หมด

## What's New & Changelog

- **ESGE / ACG / Baveno VII Standards**:
  - ยืนยัน **Restrictive RBC Transfusion (Hb < 7 g/dL)** ลด rebleeding และ mortality โดยเฉพาะใน Variceal bleeding
  - **ห้ามใช้ Tranexamic Acid (TXA)** ใน UGIB ตามผล HALT-IT trial
  - รองรับ **Intermittent High-Dose PPI (40 mg IV q12h)** ว่ามีประสิทธิภาพไม่ด้อยกว่า Continuous infusion 8 mg/hr หลังส่องกล้องในหลายกรณี แต่ลดต้นทุนและภาระพยาบาล
  - **Pre-emptive TIPS** (ภายใน 72 ชม.) แนะนำในผู้ป่วย Variceal bleeding ความเสี่ยงสูง (Child-Pugh C 10–13 หรือ Child-Pugh B > 7 ที่มี active bleeding ขณะส่องกล้อง) ในศูนย์ที่มีความพร้อม

## Thai CPG & Local Context

- ใน รพ.ชุมชน/ทั่วไปในไทยที่ยังไม่มีแพทย์ส่องกล้อง (GI/Surg) ตลอด 24 ชม.: สิ่งสำคัญที่สุดของ Intern คือ **Resuscitate ให้คงที่ + สตาร์ทยาให้ครบตั้งแต่ชั่วโมงแรก** (IV PPI, และถ้าสงสัย Cirrhosis ให้ **Octreotide + Ceftriaxone IV** ทันที) ก่อนส่งต่อ รพ.จังหวัด/ศูนย์ เพื่อทำ EGD ภายใน 12–24 ชม.
- ระวัง **NSAIDs / ยาชุดแก้ปวดข้อ / Steroid แฝง** ที่เป็นสาเหตุหลักของ Peptic Ulcer Bleeding ในผู้สูงอายุไทย

## Clinical Pearls & Pitfalls

- **Pearl**: ผู้ป่วยมาด้วย **ถ่ายเป็นเลือดสด (Hematochezia)** ร่วมกับ **Hypotension / Shock** — อย่าเพิ่งฟันธงว่าเป็น LGIB! เพราะ **10–15% ของ Massive UGIB** มาด้วยเลือดออกเร็วมากจนถ่ายเป็นเลือดสด (ตรวจดู BUN/Cr ratio ที่สูงเด่นช่วยได้!)
- **Pitfall 1**: ลืมสั่ง **Ceftriaxone IV** ในผู้ป่วยตับแข็งที่มาด้วย UGIB — การติดเชื้อ (เช่น SBP) เป็นตัวกระตุ้นให้เลือดออกซ้ำและเสียชีวิตได้สูงมาก
- **Pitfall 2**: ตรวจ *H. pylori* ช่วงที่เลือดกำลังออกหรือได้ PPI แล้วได้ผล Negative → มีโอกาสเป็น **False Negative สูง** ต้องนัดตรวจซ้ำ (Urea breath test / Stool antigen) หลังหยุด PPI อย่างน้อย 2 สัปดาห์เสมอ
