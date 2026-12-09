---
id: acute-pancreatitis
slug: acute-pancreatitis
title: "Acute Pancreatitis"
titleTh: "ภาวะตับอ่อนอักเสบเฉียบพลัน"
specialty: gastroenterology
aliases: ["Pancreatitis", "Acute Pancreatitis", "BISAP", "Lipase", "WATERFALL", "ตับอ่อนอักเสบ"]
setting: ["ER", "IPD", "ICU"]
urgency: urgent
guidelineOrg: "ACG (American College of Gastroenterology)"
guidelineYear: 2024
thaiCpg: "GAT (Gastroenterological Association of Thailand) Pancreatitis Recommendations"
thaiCpgYear: 2022
lastReviewed: "2026-12-10"
nextReviewDue: "2027-12-08"
status: current
calculators: ["crcl", "corrected-ca"]
drugs: ["Lactated Ringer's (LRS / Acetar)", "Morphine / Fentanyl", "Paracetamol", "Ondansetron", "Meropenem (เฉพาะ Infected Necrosis เท่านั้น!)"]
labs: ["Serum Lipase (≥3× ULN)", "LFT (ALT >150 = Gallstone!)", "Serum Triglycerides (>1,000 mg/dL!)", "Serum Calcium + Albumin", "CBC (Hct)", "BUN/Cr (ติดตามการลดลงของ BUN!)", "Ultrasound Abdomen (หา Gallstones ทุกราย!)", "CT Abdomen with Contrast (เฉพาะหลัง 48–72 ชม. หากไม่ดีขึ้น!)"]
symptoms: ["epigastric pain radiating to back", "nausea", "vomiting", "ปวดท้องลิ้นปี่ร้าวทะลุหลัง", "คลื่นไส้อาเจียน", "กดเจ็บท้องส่วนบน"]
summary: "แนวทางรักษา Acute Pancreatitis ตาม 2024 ACG Guideline: เลือก Lactated Ringer's แบบ Moderately Aggressive (~1.5 mL/kg/hr ตาม WATERFALL Trial), เริ่มกินอาหารเร็วใน 24–48 ชม., ห้ามให้ Prophylactic Antibiotics และทำ ERCP ภายใน 24 ชม. เฉพาะเมื่อมี Cholangitis ร่วม!"
changelog:
  - year: 2024
    summary: "2024 ACG Acute Pancreatitis Guideline: เปลี่ยนมาแนะนำ Moderately Aggressive Fluid Resuscitation (1.5 mL/kg/hr + bolus 10 mL/kg เฉพาะเมื่อขาดน้ำ — จากผล WATERFALL trial) แทนการอัดน้ำมากเกินไป, ย้ำเลือก Lactated Ringer's เหนือ NSS, เริ่ม Early Oral Feeding ภายใน 24–48 ชม. และไม่ให้ Prophylactic Antibiotics ใน Sterile Necrosis"
references:
  - title: "American College of Gastroenterology Guidelines: Management of Acute Pancreatitis"
    org: "ACG"
    year: 2024
    url: "https://pubmed.ncbi.nlm.nih.gov/38857482/"
  - title: "WATERFALL Trial: Aggressive or Moderate Fluid Resuscitation in Acute Pancreatitis"
    org: "NEJM"
    year: 2022
    url: "https://pubmed.ncbi.nlm.nih.gov/36103415/"
sources:
  - id: acg-2024
    label: "ACG 2024"
    org: "American College of Gastroenterology"
    year: 2024
    title: "ACG Clinical Guideline: Management of Acute Pancreatitis (2024)"
    url: "https://pubmed.ncbi.nlm.nih.gov/38857482/"
    region: international
  - id: waterfall-2022
    label: "WATERFALL Trial (NEJM)"
    org: "New England Journal of Medicine"
    year: 2022
    title: "Aggressive or Moderate Fluid Resuscitation in Acute Pancreatitis"
    url: "https://pubmed.ncbi.nlm.nih.gov/36103415/"
    region: international
---

## Red Flags & Immediate Stabilization

- **Persistent Organ Failure (> 48 ชม.) = Severe Acute Pancreatitis (Modified Marshall Score ≥ 2 — อัตราตาย 20–30%!)**:
  - **Respiratory**: PaO₂/FiO₂ ≤ 300 (ARDS / Pleural effusion)
  - **Cardiovascular**: SBP < 90 mmHg ที่ไม่ตอบสนองต่อสารน้ำ
  - **Renal**: SCr ≥ 1.9 mg/dL (AKI)
- **Acute Cholangitis ร่วมกับ Gallstone Pancreatitis** (ไข้สูงหนาวสั่น + ตัวเหลือง + ปวดท้อง RUQ / Charcot's triad): **ต้องให้ IV Antibiotics + ส่งทำ Urgent ERCP ภายใน ≤ 24 ชั่วโมง!**
- **ระวัง Fluid Overload!** (บทเรียนสำคัญจาก **WATERFALL Trial / ACG 2024**) — ห้ามอัดสารน้ำ 250–500 mL/hr ยาวต่อเนื่องโดยไม่ประเมินซ้ำ เพราะเพิ่มความเสี่ยง **Pulmonary edema / Respiratory failure** อย่างมีนัยสำคัญ!

## Diagnostic Criteria & Differential Diagnosis

### 1. Revised Atlanta Criteria (ต้องครบอย่างน้อย **2 ใน 3 ข้อ**) & เกณฑ์ประเมินความรุนแรง
| ระบบเกณฑ์ / พารามิเตอร์ | เกณฑ์ตัวเลข / Cutoffs สำคัญ | ความหมายทางคลินิก |
|---|---|---|
| **Revised Atlanta (≥ 2/3 ข้อ)** | 1) ปวดลิ้นปี่ร้าวทะลุหลัง • 2) **Serum Lipase ≥ 3× ULN** • 3) Imaging พบตับอ่อนอักเสบ | เลือก **Lipase** เสมอ (ไวและจำเพาะกว่า Amylase — ไม่ต้องส่งคู่กัน!) |
| **BISAP Score (0–5 ใน 24 ชม. แรก)** | **B**UN > 25 (+1) • **I**mpaired mental status (+1) • **S**IRS ≥ 2 (+1) • **A**ge > 60 (+1) • **P**leural effusion (+1) | **BISAP ≥ 3** = เสี่ยงเสียชีวิตสูง (5–20%) — พิจารณาใกล้ชิด/ICU |
| **Severe Acute Pancreatitis** | **Persistent Organ Failure > 48 ชม.** (PaO₂/FiO₂ ≤ 300, SBP < 90, หรือ SCr ≥ 1.9) | อัตราตาย 20–30% — ต้องดูแลใน ICU |
| **Gallstone Etiology Cutoff** | **ALT > 150 U/L** (PPV > 85%!) + US Abdomen พบ Gallstones / CBD dilation | พบบ่อยสุด (~40%) — วางแผน Cholecystectomy ใน Admission เดียวกัน |
| **Hypertriglyceridemia Cutoff** | **Serum Triglycerides > 1,000 mg/dL** (ตรวจวันแรกรับก่อน NPO ลดค่า!) | พิจารณา Regular Insulin IV drip ลด TG สู่ < 500 mg/dL |

### 2. ค้นหาสาเหตุทุกราย ("I GET SMASHED")
- **พบบ่อยสุด 3 อันดับในไทย**: 1) **Gallstones** (~40%) • 2) **Alcohol** (~30%) • 3) **Hypertriglyceridemia** (TG > 1,000 mg/dL)
- **สาเหตุอื่น**: Drugs (Valproate, Azathioprine, Furosemide, Thiazide, GLP-1/DPP-4i), Post-ERCP, Hypercalcemia, Tumor (ผู้ป่วยอายุ > 40 ปีที่หาสาเหตุไม่พบ!)

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **Serum Lipase** — วินิจฉัยเมื่อ **`≥ 3× ULN`** *(ไม่ต้องเจาะซ้ำทุกวันเพราะไม่สัมพันธ์กับความรุนแรงหรือการหาย!)*
- [ ] **CBC (Hct) + BUN/Cr + Electrolytes** — **BUN (> 25 = BISAP) และ Hct** ใช้ติดตาม Fluid resuscitation (เป้าหมาย: **BUN ลดลงใน 24 ชม.**)
- [ ] **12-Lead ECG + Upright CXR** — คัดกรอง Pleural effusion (BISAP) และแยก **Inferior STEMI / Perforated Peptic Ulcer (PPU)**

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **LFT (AST, ALT, ALP, Total/Direct Bilirubin)** — คัดกรอง Gallstone pancreatitis (`ALT > 150 U/L`) และ Biliary obstruction / Acute Cholangitis
- [ ] **Ultrasound Abdomen (ภายใน 24 ชม. ทุกราย!)** — ค้นหา Gallstones และ Common bile duct (CBD) dilation
- [ ] **CT Abdomen with IV Contrast (ห้ามทำวันแรกในเคสที่วินิจฉัยชัด!)** — ทำเฉพาะเมื่อ **ไม่ดีขึ้นหลัง 48–72 ชม.** เพื่อประเมิน **Pancreatic Necrosis**

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **Serum Triglycerides + Serum Calcium & Albumin (Corrected Ca)** — คัดกรอง Hypertriglyceridemia (`TG > 1,000 mg/dL`) และ Hypercalcemia **ตั้งแต่วันแรกรับ**

## Treatment & Practical Order Set

### ลำดับความสำคัญในการรักษา (Priority Order)
1. **Step 1 (Moderately Aggressive Fluid — WATERFALL / ACG 2024)**: เริ่ม **Lactated Ringer's (LRS/Acetar) 1.5 mL/kg/hr** (+ Bolus **10 mL/kg** เฉพาะเมื่อขาดน้ำ!) พร้อมประเมิน V/S, ฟังปอด, UOP (≥ 0.5 mL/kg/hr), BUN/Hct ทุก 6–12 ชม. เพื่อป้องกัน Fluid overload
2. **Step 2 (Pain Control & Early Nutrition)**: คุมปวดด้วย **IV Opioids** + **Paracetamol** และเริ่ม **Low-fat solid oral diet ภายใน 24–48 ชม.** ทันทีที่ปวดทุเลาและไม่อาเจียน (เลิก NPO ยาว!)
3. **Step 3 (Targeted Etiology & Complication Control)**: **ห้ามให้ Prophylactic Antibiotics** ใน Sterile necrosis — ให้ Meropenem เฉพาะ Infected necrosis/Cholangitis, ทำ **Urgent ERCP ≤ 24 ชม.** เฉพาะเมื่อมี Cholangitis และทำ Same-admission Cholecystectomy ใน Mild Gallstone Pancreatitis

### 1. สารน้ำและการคุมอาการ (2024 ACG / WATERFALL Standard — 1 แถว = 1 รายการ)
| ยา / สารน้ำ | Line of Therapy | ขนาดยา / อัตราการให้ | วิธีให้ / การติดตาม | เหมาะกับผู้ป่วยกลุ่มไหน (Patient-Specific Selection) |
|---|---|---|---|---|
| Lactated Ringer's (LRS / Acetar) | 1st-Line (Fluid Resuscitation) | 1.5 mL/kg/hr (+ 10 mL/kg bolus เฉพาะขาดน้ำ) | ประเมินซ้ำทุก 6–12 ชม. และลด/หยุดทันทีเมื่อพ้น 48 ชม. หรือมี overload | ผู้ป่วยทุกราย (ลด SIRS & Acidosis เหนือ NSS; ลด rate ใน HF/CKD/สูงอายุ) |
| 0.9% NaCl (NSS) | Alternative (หาก LRS มีข้อห้าม) | 1.5 mL/kg/hr (+ 10 mL/kg bolus เฉพาะขาดน้ำ) | เฝ้าระวัง Hyperchloremic metabolic acidosis | **Hypercalcemia-induced Pancreatitis** (เพราะ LRS มีแคลเซียมผสมอยู่!) |
| Fentanyl หรือ Morphine (IV) | 1st-Line (Pain Control) | Fentanyl 25–50 mcg IV หรือ Morphine 2–4 mg IV | PRN q2–4h (ปลอดภัย ไม่ต้องกลัว Sphincter of Oddi spasm!) | ผู้ป่วยปวดท้องรุนแรง (**เลือก Fentanyl ใน CKD/CrCl < 30** เพราะ Morphine สะสมเมแทบอไลต์!) |
| Paracetamol + Ondansetron | Adjunctive (Pain & Nausea) | Paracetamol 500–1,000 mg q6h + Ondansetron 4–8 mg IV | ลดความต้องการ Opioid และคุมอาเจียน | ผู้ป่วยทั่วไป (**เลี่ยง NSAIDs หากมี AKI**; ลดขนาด Paracetamol ในตับแข็ง/แอลกอฮอล์) |

### 2. โภชนาการ ยาปฏิชีวนะ และหัตถการจำเพาะ (1 แถว = 1 รายการ)
| รายการดูแล / ยา | Line of Therapy | แนวทาง / ขนาดยา (ACG 2024) | ข้อห้าม / ข้อควรระวัง | เหมาะกับผู้ป่วยกลุ่มไหน (Patient-Specific Selection) |
|---|---|---|---|---|
| Early Low-Fat Solid Oral Diet | 1st-Line (Nutrition) | เริ่มภายใน **24–48 ชม.** เมื่อปวดลดลงและไม่อาเจียน | ไม่ต้องรอ Lipase ลง และไม่ต้องเริ่มจาก Clear liquid ช้าๆ | Mild–Moderate Pancreatitis ที่รับประทานได้ |
| Enteral Nutrition (NG / NJ Tube) | 2nd-Line (Nutrition) | เริ่มเมื่อกินไม่ได้ **> 3–5 วัน** | เหนือกว่า TPN (ลด Bacterial translocation & Infected necrosis) | Severe Pancreatitis ที่กินไม่ได้ (ใช้ TPN เฉพาะเมื่อมี Ileus รุนแรง/Bowel ischemia) |
| Meropenem | 1st-Line (เฉพาะ Infected Necrosis / Cholangitis) | 1 g IV q8h (ปรับตาม CrCl) | **ห้ามให้ Prophylactic Antibiotics ใน Sterile Necrosis!** | เฉพาะเมื่อ CT พบฟองแก๊ส, อาการทรุดหลังวัน 7–10 หรือมี **Acute Cholangitis** (เจาะ H/C ก่อนเริ่ม!) |
| Urgent ERCP (≤ 24 ชม.) | 1st-Line (Biliary Decompression) | ทำภายใน ≤ 24 ชม. คู่กับ IV Antibiotics | ไม่ทำใน Gallstone Pancreatitis ที่ไม่มี Cholangitis | **Gallstone Pancreatitis + Acute Cholangitis** หรือ Persistent CBD obstruction |
| Laparoscopic Cholecystectomy | 1st-Line (Secondary Prevention) | ทำใน **Admission เดียวกัน** | ลดการกลับเป็นซ้ำชัดเจน | Mild Gallstone Pancreatitis (ใน Severe/Necrotizing รอให้อักเสบยุบ ~6 สัปดาห์) |
| Regular Insulin IV Drip | 1st-Line (Hypertriglyceridemia) | 0.1–0.3 unit/kg/hr + Dextrose IV กันน้ำตาลตก | เป้าลด TG **< 500 mg/dL** + เช็ก DTX/K⁺ ถี่ๆ | **Hypertriglyceridemia-Induced Pancreatitis (`TG > 1,000 mg/dL`)** (หรือ Plasmapheresis หากวิกฤตมาก) |

## Disposition & Follow-up

- **ICU**: Persistent organ failure (Hypotension, ARDS/Hypoxemia, AKI), BISAP ≥ 3 ที่อาการทรุดลง
- **General Med Ward**: Mild–Moderate Acute Pancreatitis (ติดตาม V/S, I/O, BUN/Hct q12–24h และเริ่มกินอาหารเร็วเมื่อปวดทุเลา)
- **Follow-up**: หากเป็น **Gallstone** ให้ประสานศัลยกรรมทำ Same-admission cholecystectomy; หากเป็น **Alcohol** ให้คำปรึกษาเลิกสุรา; หากอายุ > 40 ปีและ **Idiopathic** ควรนัดตรวจ Imaging/EUS หลังหายอักเสบเพื่อคัดกรองมะเร็งตับอ่อน!

## What's New & Changelog

- **2024 ACG Acute Pancreatitis Guideline**:
  - การเปลี่ยนแปลงใหญ่ที่สุด: ปรับจาก Aggressive resuscitation (250–500 mL/hr) เป็น **Moderately Aggressive Resuscitation (1.5 mL/kg/hr + 10 mL/kg bolus เฉพาะเมื่อขาดน้ำ)** ด้วย **Lactated Ringer's** อ้างอิงผล WATERFALL trial ที่ต้องยุติการวิจัยก่อนกำหนดเพราะกลุ่มอัดน้ำเกิด Fluid overload สูงถึง 20.5% vs 6.3%!
  - สนับสนุนการเริ่ม **Low-fat solid oral diet** โดยตรงภายใน 24–48 ชม. แทนการไล่สเต็ป Clear liquid ช้าๆ

## Thai CPG & Local Context

- ใน รพ.ไทย **Acetar** หรือ **Lactated Ringer's (LRS)** มีครบทุกหอผู้ป่วย — Intern ควรสั่ง LRS/Acetar เป็นตัวเลือกแรกใน Acute Pancreatitis แทน NSS 0.9%!
- โรคที่ต้องแยกใน ER ไทยเมื่อเจอปวดลิ้นปี่ + Lipase ขึ้นเล็กน้อย (< 3× ULN): **Perforated Peptic Ulcer (PPU)**, **Acute Mesenteric Ischemia**, **Ruptured AAA**, และ **Inferior STEMI** (ทำ 12-lead ECG + Upright CXR/Imaging เสมอหากไม่แน่ใจ!)

## Clinical Pearls & Pitfalls

- **Pearl**: ค่า **Serum BUN ที่ลดลงใน 24 ชม. แรก** เป็นตัวทำนายการรอดชีวิตที่ดีกว่า Lipase หลายเท่า — เจาะติดตาม BUN ที่ 24 ชม. เสมอ!
- **Pitfall 1**: เจาะ **Lipase ซ้ำทุกเช้า** แล้วไม่ยอมให้ผู้ป่วยกินข้าวจนกว่า Lipase จะปกติ → ผิดหลักฐานการแพทย์! เริ่มกินอาหารได้ทันทีที่ผู้ป่วยหิว ปวดลดลง และไม่อาเจียน
- **Pitfall 2**: ส่ง **CT Abdomen ตั้งแต่วันแรกที่ ER** ในผู้ป่วยที่ปวดลิ้นปี่ + Lipase 2,500 U/L → นอกจากจะไม่จำเป็น (ครบ 2/3 เกณฑ์ Atlanta แล้ว) ยังมองไม่เห็น Necrosis ใน 48 ชม. แรกและเสี่ยง Contrast-associated AKI!
