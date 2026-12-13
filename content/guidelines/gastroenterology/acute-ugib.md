---
id: acute-ugib
slug: acute-ugib
title: "Acute Upper GI Bleeding (Non-Variceal & Variceal)"
titleTh: "ภาวะเลือดออกในทางเดินอาหารส่วนต้นเฉียบพลัน"
specialty: gastroenterology
aliases: ["UGIB", "GI Bleed", "Melena", "Hematemesis", "Variceal bleeding", "Peptic ulcer bleeding", "อาเจียนเป็นเลือด", "ถ่ายดำ"]
setting: ["ER", "IPD", "ICU"]
urgency: emergency
guidelineOrg: "ESGE / ACG (Non-Variceal) • Baveno VII (Variceal)"
guidelineYear: 2024
thaiCpg: "GAT (Gastroenterological Association of Thailand) UGIB CPG"
thaiCpgYear: 2022
lastReviewed: "2026-12-13"
nextReviewDue: "2027-12-08"
status: current
calculators: ["gbs", "child-pugh", "crcl"]
drugs: ["Pantoprazole", "Omeprazole", "Octreotide", "Somatostatin", "Terlipressin", "Ceftriaxone", "Erythromycin", "Carvedilol"]
labs: ["CBC + Serial Hct", "Type & Crossmatch (PRC)", "BUN/Cr (Ratio >30)", "LFT / Albumin", "Coagulogram", "Electrolytes", "ECG", "H. pylori Test"]
symptoms: ["hematemesis", "melena", "coffee-ground emesis", "อาเจียนเป็นเลือด", "ถ่ายดำ", "หน้ามืดช็อก"]
summary: "แยกแนวทางจัดการชัดเจนระหว่าง Non-Variceal UGIB (ESGE / ACG: High-dose PPI + EGD ≤24 ชม.) กับ Variceal UGIB ในตับแข็ง (Baveno VII: Vasoactive + Ceftriaxone + EGD ≤12 ชม.) พร้อม Restrictive Transfusion (Hb <7)"
sources:
  - id: esge-acg-nonvariceal
    label: "Non-Variceal (ESGE / ACG)"
    org: "ESGE & ACG"
    year: 2021
    title: "ESGE Guideline Update & ACG Clinical Guideline for Upper GI and Ulcer Bleeding"
    url: "https://pubmed.ncbi.nlm.nih.gov/33611597/"
    region: international
  - id: baveno-vii-variceal
    label: "Variceal (Baveno VII)"
    org: "Baveno VII Consensus / AASLD"
    year: 2022
    title: "Baveno VII — Renewing Consensus in Portal Hypertension (Acute Variceal Hemorrhage)"
    url: "https://pubmed.ncbi.nlm.nih.gov/35120736/"
    region: international
changelog:
  - year: 2024
    summary: "ยืนยัน Restrictive RBC Transfusion (Hb <7 เป้า 7–9 g/dL), ห้ามให้ Tranexamic Acid เป็นประจำ (HALT-IT trial), และรองรับ Intermittent High-dose IV PPI (40 mg q12h)"
references: []
---

<!-- source: esge-acg-nonvariceal -->

## Red Flags & Immediate Stabilization

- **Airway Protection**: ใส่ท่อช่วยหายใจก่อนส่องกล้องหากอาเจียนเป็นเลือดสดต่อเนื่อง, GCS ≤ 8 หรือเสี่ยงสำลักสูง
- **Circulation**: เปิด Large-bore IV (16–18G) 2 เส้น + ให้ Crystalloid กู้ชีพ
- **Restrictive Transfusion**: ให้ PRC เมื่อ **Hb < 7.0 g/dL** (เป้า 7–9 g/dL); หากมี **ACS / CVD** ใช้เกณฑ์ **Hb < 8.0 g/dL** *(ใน Active massive shock ให้เลือดตามอาการทันที ห้ามรอผล Hb ตก!)*
- **ห้ามให้ Tranexamic Acid (TXA)** ใน Acute UGIB (HALT-IT trial: ไม่ลดตายแต่เพิ่ม VTE และชัก!)

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **วินิจฉัยจากอะไร**: อาการอาเจียนเป็นเลือด (Hematemesis / Coffee-ground) หรือถ่ายดำ (Melena) ประเมินความเสี่ยงด้วย **Glasgow-Blatchford Score (GBS)** ร่วมกับ **EGD ภายใน ≤ 24 ชม.** (จำแนกรอยโรคด้วย **Forrest Classification**)
- **ค่า Cutoff ยืนยันโรค**: **GBS 0–1** = Very Low Risk (OPD EGD ได้), **GBS ≥ 2** = Admit + Early EGD ≤ 24 ชม.; **Restrictive PRC**: **Hb < 7.0 g/dL** (เป้า 7–9) หรือ **Hb < 8.0 g/dL** ใน ACS/CVD; **BUN/Cr Ratio > 30** สนับสนุน UGIB

### Acute UGIB Triage & Management Flowchart (ESGE / ACG & Baveno VII)
```mermaid
flowchart TD
    A["Acute UGIB: Hematemesis / Melena / Coffee-Ground Emesis"] --> B["Airway + 2 Large-Bore IV + Crystalloid + PRC if Hb < 7 or ACS < 8"]
    B --> C{"Suspected Cirrhosis / Portal Hypertension? Ascites / Jaundice / Plt < 150k / Alcohol"}
    C -->|"Yes - Suspected Variceal"| D["STAT IV Octreotide or Terlipressin + IV Ceftriaxone 1g OD"]
    D --> E["Target Hb 7-8 g/dL Strictly + Early EGD with EVL within 12 hr"]
    C -->|"No - Non-Variceal"| F["Calculate Glasgow-Blatchford Score GBS"]
    F --> G{"GBS 0-1?"}
    G -->|"Yes - Very Low Risk"| H["Consider Outpatient EGD Follow-Up"]
    G -->|"No - GBS >= 2"| I["Admit + IV High-Dose PPI + Early EGD within 24 hr"]
    I --> J{"EGD Forrest Classification?"}
    J -->|"Ia / Ib / IIa / IIb"| K["Dual Endoscopic Therapy + High-Dose IV PPI x 72 hr"]
    J -->|"IIc / III"| L["No Endoscopic Therapy -> Oral PPI + Test H. pylori"]
```

### เกณฑ์ประเมินความเสี่ยงและการจำแนกรอยโรค (Formal Cutoffs)
| ระบบเกณฑ์ / ระดับ | Cutoff / ลักษณะสำคัญ | การดำเนินการทางคลินิก |
|---|---|---|
| **Glasgow-Blatchford Score (GBS) 0–1** | Very Low Risk (BUN < 18.2, Hb ≥ 13 ชาย/≥ 12 หญิง, SBP ≥ 110, HR < 100, ไม่มี Melena/Syncope/HF/Liver) | พิจารณาดูแลแบบ **OPD EGD** ได้ |
| **GBS ≥ 2** | Moderate–High Risk | Admit + ทำ **Early EGD ภายใน ≤ 24 ชม.** หลัง Resuscitation คงที่ |
| **Restrictive RBC Transfusion** | **Hb < 7.0 g/dL** (เป้า 7–9) หรือ **Hb < 8.0 g/dL** หากมี ACS/CVD | ลดอัตราตายและ Rebleeding ดีกว่าการอัดเลือดสูง |
| **Forrest Ia / Ib / IIa (High-Risk)** | Spurting / Oozing / Non-bleeding visible vessel | **Dual Endoscopic Therapy** (Epinephrine + Clip/Thermal) + IV PPI × 72 ชม. |
| **Forrest IIc / III (Low-Risk)** | Flat pigmented spot / Clean base ulcer | ไม่ต้องทำหัตถการส่องกล้อง — เปลี่ยนเป็น Oral PPI และจำหน่ายเร็วได้ |

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **CBC + Platelet + Serial Hct (q4–6h)** — ตรวจเกณฑ์ให้เลือด (`Hb < 7.0` หรือ `< 8.0` ใน ACS) และติดตามแนวโน้มการเสียเลือด
- [ ] **Type & Crossmatch (จอง PRC 2–4 units)** — เตรียมพร้อมกรณีเลือดออกไม่หยุดหรือช็อก
- [ ] **12-Lead ECG (+ Troponin ในผู้สูงอายุ/มีโรคหัวใจ)** — คัดกรอง Type 2 MI

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **BUN / Cr + Electrolytes** — `BUN/Cr ratio > 30` สนับสนุนแหล่งเลือดออกส่วนต้น (UGIB) และคำนวณ GBS
- [ ] **Coagulogram (PT/INR, aPTT) + LFT + Albumin** — เช็กผลของ Warfarin/DOAC และคัดกรองตับแข็งซ่อนเร้น (`Plt < 150,000` / Albumin ต่ำ)

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **H. pylori Test (ระหว่าง EGD หรือหลังหยุด PPI ≥ 2 สัปดาห์)** — ตรวจและกำจัดเชื้อใน Peptic ulcer ทุกราย
- [ ] **ไม่จำเป็นต้องใส่ NG Tube Lavage เป็นประจำ** — เจ็บและไม่แม่นยำในการ rule out UGIB

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **Airway & 2 Large-Bore IV (16–18G)**: ใส่ท่อช่วยหายใจหากอาเจียนเป็นเลือดสดต่อเนื่อง/GCS ≤ 8/เสี่ยงสำลัก + เปิด IV 2 เส้นกู้ชีพด้วย Crystalloid
- **Pre-EGD Acid Suppression & Prokinetic**: สตาร์ท **High-Dose IV PPI** ทันที และให้ **IV Erythromycin 250 mg** ก่อน EGD 30–120 นาทีในรายเลือดออกมาก
- **Anticoagulant Reversal & Strict Avoid**: แก้ **Warfarin** ด้วย 4F-PCC + Vit K เฉพาะ Active severe bleed (อย่ารอ INR ปกติก่อนส่องกล้องหาก INR < 2.5!); **ห้ามให้ Tranexamic Acid (TXA)!**

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
#### ยารักษา Non-Variceal UGIB (ESGE / ACG — 1 แถว = 1 ยา)
| ยา (Drug) | Line of Therapy | ขนาดยา (Dose) | วิธีให้ / ระยะเวลา | เหมาะกับผู้ป่วยกลุ่มไหน (Patient-Specific Selection) |
|---|---|---|---|---|
| Pantoprazole / Omeprazole (Intermittent) | 1st-Line (Preferred — สะดวกเท่า Continuous) | 80 mg IV bolus → 40 mg | IV q12h × 72 ชม. → เปลี่ยนเป็น PO BID | Forrest Ia, Ib, IIa, IIb หลัง EGD (ประสิทธิภาพเทียบเท่า continuous drip; ไม่ต้องปรับใน CKD) |
| Pantoprazole / Omeprazole (Continuous) | 1st-Line (Alternative) | 80 mg IV bolus → 8 mg/hr | IV infusion นาน 72 ชม. | High-risk bleeding (Forrest Ia–IIb) ที่ต้องการคุมกรดคงที่ |
| IV Erythromycin (Prokinetic) | Adjunctive (Pre-EGD) | 250 mg | IV หยดใน 20–30 นาที (ก่อน EGD 30–120 นาที) | เลือดออกมากมีก้อนเลือดค้างในกระเพาะ (เช็ก QTc และประวัติแพ้ Macrolide ก่อนให้) |
| 4-Factor PCC + Vitamin K | 1st-Line (Warfarin Reversal) | PCC 25–50 U/kg + Vit K 10 mg | IV ช้าๆ (หากไม่มี PCC ใช้ FFP 15–20 mL/kg) | เฉพาะผู้ป่วยกิน **Warfarin + Active severe bleeding / ช็อก** (อย่ารอ INR ปกติก่อนส่องกล้องหาก INR < 2.5!) |
| Aspirin (Resume Secondary Prevention) | Mandatory Resume | 81 mg | PO OD **เริ่มกลับทันทีที่เลือดหยุด (ภายใน 1–3 วัน)** | ผู้ป่วยโรคหัวใจขาดเลือด / Coronary Stent — ห้ามหยุด ASA นาน! (ให้คู่ PPI ตลอดไป) |

### 3. Non-Pharmacologic & Procedures
- **Early EGD ภายใน ≤ 24 ชม. (Forrest Classification)**:
  - **Forrest Ia / Ib / IIa / IIb**: ทำ **Dual Endoscopic Therapy** (ฉีด Epinephrine ร่วมกับ Clip หรือ Thermal — **ห้ามฉีด Epinephrine เดี่ยว!**) แล้วให้ High-dose IV PPI ครบ 72 ชม.
  - **Forrest IIc / III**: ไม่ต้องทำหัตถการส่องกล้อง — เปลี่ยนเป็น Oral PPI และจำหน่ายเร็วได้
- **ไม่ใส่ NG Lavage เป็นประจำ**: เจ็บและไม่แม่นยำในการ rule out UGIB

### 4. Supportive Care
- **Restrictive RBC Transfusion**: ให้ PRC เมื่อ **Hb < 7.0 g/dL** (เป้า 7–9 g/dL) หรือ **Hb < 8.0 g/dL** ในผู้ป่วย ACS/CVD (ใน Active massive shock ให้เลือดตามอาการทันที)
- **Secondary Prevention**: หยุด NSAIDs/ยาชุด และเริ่ม **Aspirin 81 mg** กลับทันทีที่เลือดหยุด (1–3 วัน) ในผู้ป่วย Secondary CV prevention คู่กับ PPI ตลอดไป

### 5. Monitoring & Lab Follow-up
- **Serial Hct & Rebleeding Watch**: ติดตาม V/S, อาเจียน/ถ่ายดำ และ **Serial Hct q4–6h**
- **H. pylori Test & Repeat Check**: ตรวจและกำจัด *H. pylori* ทุกรายที่เป็น Peptic ulcer (หากผลตอนเลือดออกเป็นลบ ให้ตรวจซ้ำหลังหยุด PPI **≥ 2 สัปดาห์** เพื่อเลี่ยง False negative!)

## Disposition & Follow-up

- **H. pylori**: ตรวจและกำจัดเชื้อทุกราย (หากผลตอนเลือดออกเป็นลบ ให้ตรวจซ้ำหลังหยุด PPI ≥ 2 สัปดาห์เพื่อเลี่ยง False negative!)

<!-- source: baveno-vii-variceal -->

## Red Flags & Immediate Stabilization

- **ระวัง Over-Resuscitation!** การโหลดน้ำหรือเลือดมากเกินไปในตับแข็งจะดัน **Portal Pressure พุ่งจน Varices แตกซ้ำ!** คงเป้า **Hb 7–8 g/dL** อย่างเคร่งครัด
- **สตาร์ท Vasoactive Drug + IV Ceftriaxone ทันทีที่สงสัยตับแข็งก่อนส่องกล้อง!**
- **Early EGD ภายใน ≤ 12 ชั่วโมง** (เร็วกว่า Non-variceal!)

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **วินิจฉัยจากอะไร**: สงสัย Variceal UGIB เมื่อมีประวัติตับแข็ง/สุรา/HBV-HCV หรือตรวจพบท้องมาน ตัวเหลือง Spider nevi, Splenomegaly ร่วมกับ **Platelet ต่ำ** และยืนยันด้วย **Early EGD ภายใน ≤ 12 ชม.**
- **ค่า Cutoff ยืนยันโรค**: **Platelet < 150,000/µL**; **Restrictive Target Hb**: ให้ PRC เมื่อ **Hb < 7.0 g/dL** คงเป้า **7.0–8.0 g/dL** เท่านั้น; **Pre-emptive TIPS**: **Child-Pugh C (10–13)** หรือ **Child-Pugh B > 7 + Active bleeding**

### เกณฑ์สงสัย Acute Variceal Bleeding & Risk Stratification (Baveno VII)
| พารามิเตอร์ | เกณฑ์ / Cutoff สำคัญ | ความหมายทางคลินิก |
|---|---|---|
| **Clinical Clues for Variceal UGIB** | ประวัติตับแข็ง/สุรา/HBV/HCV, ท้องมาน, ตัวเหลือง, Spider nevi, Splenomegaly, **Platelet < 150,000/µL** | สตาร์ท Vasoactive + IV ATB ทันทีก่อน EGD! |
| **Target Hemoglobin** | ให้ PRC เมื่อ **Hb < 7.0 g/dL** → คงเป้า **7.0–8.0 g/dL** | ห้ามให้เลือดเกิน (Over-transfusion เพิ่ม Portal pressure & Rebleeding!) |
| **Pre-emptive TIPS Criteria** | **Child-Pugh C (10–13 คะแนน)** หรือ **Child-Pugh B > 7 ที่มี Active bleeding** ขณะส่องกล้อง | พิจารณาทำ Pre-emptive TIPS ภายใน **≤ 72 ชม.** |

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **CBC + Platelet + Type & Crossmatch (PRC)** — คุมเป้า **Hb 7–8 g/dL** อย่างเคร่งครัด
- [ ] **Hemoculture 2 Sets (ก่อนให้ Ceftriaxone!)** — คัดกรอง Bacteremia ร่วม

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **Diagnostic Paracentesis (หากมี Ascites)** — คัดกรอง **SBP (Ascitic PMN ≥ 250)** ที่พบร่วมกับ Variceal bleeding ได้สูงถึง 20%!
- [ ] **LFT + Serum Albumin + PT/INR** — คำนวณ **Child-Pugh Score** (*ห้ามรีบให้ FFP แก้ INR จากตับแข็งเพราะยิ่งเพิ่ม Portal pressure!*)

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **BUN / Cr + Electrolytes (Na⁺, K⁺)** — คัดกรอง HRS-AKI และ Hyponatremia (สำคัญมากหากใช้ Terlipressin!)

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **Immediate Vasoactive + IV Antibiotic (ก่อน EGD!)**: สตาร์ท **Octreotide** (หรือ Somatostatin / Terlipressin) + **IV Ceftriaxone 1 g OD** ทันทีที่สงสัยตับแข็งที่มีเลือดออก (ห้ามให้ FFP แก้ INR จากตับแข็ง!)
- **Early EGD ภายใน ≤ 12 ชั่วโมง**: ประสานทีมส่องกล้องทำ Endoscopic Variceal Ligation (EVL) ทันทีเมื่อ Resuscitation คงที่
- **ห้าม Over-Resuscitate**: คงเป้า **Hb 7.0–8.0 g/dL** อย่างเคร่งครัด เพื่อไม่ให้ Portal pressure พุ่งจน Varices แตกซ้ำ

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
#### ยารักษา Acute Variceal Bleeding (Baveno VII — 1 แถว = 1 ยา)
| ยา (Drug) | Line of Therapy | ขนาดยา (Dose) | วิธีให้ / ระยะเวลา | เหมาะกับผู้ป่วยกลุ่มไหน (Patient-Specific Selection) |
|---|---|---|---|---|
| Octreotide | 1st-Line (นิยมสุดในไทย) | 50 mcg bolus → 50 mcg/hr | IV drip ทันทีก่อน EGD นาน 2–5 วัน | ผู้ป่วยตับแข็งทุกราย โดยเฉพาะ **ผู้สูงอายุ / โรคหัวใจ CAD** (ปลอดภัยต่อหัวใจที่สุดในกลุ่ม Vasoactive) |
| Somatostatin | 1st-Line (Alternative) | 250 mcg bolus → 250 mcg/hr | IV drip ทันทีก่อน EGD นาน 2–5 วัน | ใช้แทน Octreotide ได้ (ซ้ำ bolus ได้หากเลือดยังออก) |
| Terlipressin | 1st-Line (Alternative) | 2 mg q4h → ลดเป็น 1 mg q4h เมื่อหยุด | IV bolus นาน 2–5 วัน | ผู้ป่วยที่ **ไม่มี CAD/PVD/Hyponatremia** (ช่วยลด HRS ร่วมได้แต่ระวังหัวใจขาดเลือดและ Na⁺ ตก!) |
| Ceftriaxone (Antibiotic Prophylaxis) | 1st-Line (บังคับทุกราย!) | 1 g | IV OD × 5–7 วัน | ผู้ป่วยตับแข็งที่มี UGIB ทุกรายแม้ไม่มีไข้ (ลดอัตราตาย & Rebleeding ชัดเจน!) |
| Ciprofloxacin / Norfloxacin | Alternative (หากแพ้ Beta-lactam รุนแรง) | Ciprofloxacin 400 mg IV q12h (หรือ Norfloxacin 400 mg PO BID) | 5–7 วัน (ใน Child-Pugh A/B หรือแพ้ Ceftriaxone) | **แพ้ Penicillin/Cephalosporin รุนแรง** (ระวังเชื้อดื้อ FQ ในไทย — ปรับตามผล C/S หากมีติดเชื้อ) |
| Carvedilol (Secondary Prophylaxis) | 1st-Line (หลังพ้นช็อก) | 3.125–6.25 mg PO OD → เพิ่มเป็น 6.25 mg BID | เริ่มหลังหยุด Vasoactive และ BP คงที่ + Serial EVL | ลด Portal pressure เหนือ Propranolol (ระวังหยุดชั่วคราวหาก SBP < 90, MAP < 65, AKI หรือ Na⁺ < 130) |

### 3. Non-Pharmacologic & Procedures
- **Endoscopic Variceal Ligation (EVL)**: ทำภายใน **≤ 12 ชม.** ใน Esophageal varices (หากเป็น Gastric varices ใช้ Glue injection); หากคุมเลือดไม่อยู่ให้ใช้ Sengstaken-Blakemore / Danis stent + Rescue TIPS
- **Pre-emptive TIPS (ภายใน ≤ 72 ชม.)**: พิจารณาในผู้ป่วย **Child-Pugh C (10–13)** หรือ **Child-Pugh B > 7 ที่มี Active bleeding** ขณะส่องกล้อง
- **Diagnostic Paracentesis**: เจาะน้ำท้องทุกรายที่มี Ascites เพื่อตัด **SBP** (`PMN ≥ 250`) ซึ่งพบร่วมได้ถึง 20%

### 4. Supportive Care
- **Strict Restrictive Transfusion**: ให้ PRC เมื่อ **Hb < 7.0 g/dL** โดยคงเป้า **7.0–8.0 g/dL** เท่านั้น (**ห้ามให้ FFP** แก้ INR จากตับแข็ง!)
- **Secondary Prevention**: นัด **Serial EVL ทุก 2–4 สัปดาห์** คู่กับ **Carvedilol** (หรือ Propranolol) หลังหยุด Vasoactive และ BP คงที่

### 5. Monitoring & Lab Follow-up
- **Hemodynamics & Electrolytes**: ติดตาม V/S, Serial Hct และ Na⁺/K⁺/Cr (เฝ้าระวัง Hyponatremia จาก Terlipressin และ HRS-AKI)
- **Infection & HE Watch**: เฝ้าระวังไข้/SBP และเริ่ม Lactulose ป้องกัน Hepatic Encephalopathy ที่ถูกกระตุ้นจากเลือดในลำไส้

<!-- source: comparison -->

## Key Differences (Non-Variceal vs Variceal UGIB)

| ประเด็นเปรียบเทียบ | Non-Variceal (ESGE / ACG) | Variceal (Baveno VII) |
|---|---|---|
| เป้าหมาย Hb หลังให้เลือด | 7–9 g/dL (ACS: ≥ 8 g/dL) | **7–8 g/dL** (ห้ามให้เลือดเกินเพราะดัน Portal pressure!) |
| ยาที่ต้องสตาร์ททันทีที่ ER | High-dose IV PPI | **IV Vasoactive (Octreotide/Terlipressin) + IV Ceftriaxone** |
| เวลาส่องกล้อง EGD | ภายใน **≤ 24 ชม.** | ภายใน **≤ 12 ชม.** |
| การแก้ INR สูง | ให้ 4F-PCC + Vit K หากกิน Warfarin | **ไม่ให้ FFP** แก้ INR จากตับแข็ง (ยิ่งเพิ่ม Portal pressure) |
| การป้องกันการกลับเป็นซ้ำ | กำจัด *H. pylori*, หยุด NSAIDs | **Carvedilol / Propranolol + Serial EVL** |
