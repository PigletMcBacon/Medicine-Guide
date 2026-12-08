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
lastReviewed: "2026-12-08"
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

### Risk Stratification (Glasgow-Blatchford Score — GBS)
- **GBS 0–1**: Very low risk → พิจารณาดูแลแบบ **OPD EGD** ได้
- **GBS ≥ 2**: Admit + ทำ **Early EGD ภายใน ≤ 24 ชม.** หลัง Resuscitation คงที่
- **สาเหตุ Non-Variceal หลัก**: Peptic ulcer (NSAIDs, *H. pylori*), Mallory-Weiss tear, Erosive gastritis/esophagitis, Malignancy

## Lab & Imaging Workup

- [ ] **CBC + Platelet + Serial Hct (q4–6h)** — ติดตามแนวโน้มการเสียเลือด
- [ ] **Type & Crossmatch (จอง PRC 2–4 units)** — เตรียมพร้อมกรณีเลือดออกไม่หยุด
- [ ] **BUN / Cr + Electrolytes** — `BUN/Cr ratio > 30` สนับสนุน UGIB
- [ ] **Coagulogram (PT/INR, aPTT) + LFT** — เช็กประวัติ Warfarin/DOAC และคัดกรองตับแข็งซ่อนเร้น
- [ ] **12-Lead ECG (+ Troponin ในผู้สูงอายุ/มีโรคหัวใจ)** — คัดกรอง Type 2 MI
- [ ] **ไม่จำเป็นต้องใส่ NG Tube Lavage เป็นประจำ** — เจ็บและไม่แม่นยำในการ rule out UGIB

## Treatment & Practical Order Set

### ยารักษา Non-Variceal UGIB (ESGE / ACG — 1 แถว = 1 ยา)
| ยา (Drug) | ขนาดยา (Dose) | วิธีให้ / ระยะเวลา | ข้อควรระวัง / หมายเหตุ |
|---|---|---|---|
| Pantoprazole / Omeprazole (Continuous) | 80 mg IV bolus → 8 mg/hr | IV infusion นาน 72 ชม. (หลัง EGD High-risk) | ลด Rebleeding ใน Forrest Ia, Ib, IIa, IIb |
| Pantoprazole / Omeprazole (Intermittent) | 80 mg IV bolus → 40 mg | IV q12h × 72 ชม. → เปลี่ยนเป็น PO BID | ประสิทธิภาพเทียบเท่า Continuous drip และสะดวกกว่า |
| IV Erythromycin (Prokinetic) | 250 mg | IV หยดใน 20–30 นาที (ก่อน EGD 30–120 นาที) | ช่วยล้างก้อนเลือดในกระเพาะ (ใช้ในรายเลือดออกมาก) |
| 4-Factor PCC + Vitamin K | PCC 25–50 U/kg + Vit K 10 mg | IV (เฉพาะผู้ป่วยกิน Warfarin + Active severe bleed) | หากไม่มี PCC ใช้ FFP 15–20 mL/kg |
| Aspirin (Secondary Prevention) | 81 mg | **กลับมาเริ่มทันทีที่เลือดหยุด** | ห้ามหยุด ASA นานในผู้ป่วยโรคหัวใจ/Stent! |

### Endoscopic Therapy (Forrest Classification)
- **Forrest Ia / Ib / IIa**: ทำ **Dual Endoscopic Therapy** (Epinephrine + Clip หรือ Thermal — ห้ามฉีด Epinephrine เดี่ยว!)
- **Forrest IIc / III**: ไม่ต้องทำหัตถการส่องกล้อง ให้ Oral PPI และจำหน่ายเร็วได้

## Disposition & Follow-up

- **H. pylori**: ตรวจและกำจัดเชื้อทุกราย (หากผลตอนเลือดออกเป็นลบ ให้ตรวจซ้ำหลังหยุด PPI ≥ 2 สัปดาห์เพื่อเลี่ยง False negative!)

<!-- source: baveno-vii-variceal -->

## Red Flags & Immediate Stabilization

- **ระวัง Over-Resuscitation!** การโหลดน้ำหรือเลือดมากเกินไปในตับแข็งจะดัน **Portal Pressure พุ่งจน Varices แตกซ้ำ!** คงเป้า **Hb 7–8 g/dL** อย่างเคร่งครัด
- **สตาร์ท Vasoactive Drug + IV Ceftriaxone ทันทีที่สงสัยตับแข็งก่อนส่องกล้อง!**
- **Early EGD ภายใน ≤ 12 ชั่วโมง** (เร็วกว่า Non-variceal!)

## Diagnostic Criteria & Differential Diagnosis

- **สงสัย Variceal UGIB ทันทีเมื่อ**: มีประวัติตับแข็ง/สุรา/HBV/HCV, ตัวเหลืองตาเหลือง, ท้องมาน (Ascites), Spider nevi, Splenomegaly, เกล็ดเลือดต่ำ (< 150,000)

## Lab & Imaging Workup

- [ ] **CBC + Type & Crossmatch + LFT + Albumin + PT/INR** — คำนวณ **Child-Pugh** (ห้ามรีบให้ FFP แก้ INR ที่เกิดจากตับแข็งโดยไม่มี massive coagulopathy เพราะยิ่งเพิ่ม Portal pressure!)
- [ ] **Diagnostic Paracentesis (หากมี Ascites)** — คัดกรอง SBP ร่วม
- [ ] **Hemoculture 2 Sets + BUN/Cr + Electrolytes** — คัดกรอง Sepsis และ HRS-AKI

## Treatment & Practical Order Set

### ยารักษา Acute Variceal Bleeding (Baveno VII — 1 แถว = 1 ยา)
| ยา (Drug) | ขนาดยา (Dose) | วิธีให้ / ระยะเวลา | ข้อควรระวัง / หมายเหตุ |
|---|---|---|---|
| Octreotide (นิยมสุดในไทย) | 50 mcg bolus → 50 mcg/hr | IV drip ทันทีก่อน EGD นาน 2–5 วัน | ปลอดภัยต่อหัวใจที่สุดในกลุ่ม Vasoactive |
| Somatostatin | 250 mcg bolus → 250 mcg/hr | IV drip ทันทีก่อน EGD นาน 2–5 วัน | ซ้ำ bolus ได้หากเลือดยังออก |
| Terlipressin | 2 mg q4h → ลดเป็น 1 mg q4h | IV bolus นาน 2–5 วัน | ระวัง CAD, Peripheral ischemia, Hyponatremia |
| Ceftriaxone (Prophylaxis — บังคับ!) | 1 g | IV OD × 5–7 วัน | **ลดอัตราตายและ Rebleeding ชัดเจน!** ให้ทุกรายแม้ไม่มีไข้ |
| Endoscopic Variceal Ligation (EVL) | ทำภายใน ≤ 12 ชม. | รัดเส้นเลือดขอดหลอดอาหาร | หากคุมไม่อยู่ใช้ Sengstaken-Blakemore / Danis stent + Rescue TIPS |

- **Pre-emptive TIPS (ภายใน 72 ชม.)**: พิจารณาใน Child-Pugh C (10–13) หรือ Child-Pugh B > 7 ที่มี active bleeding ขณะส่องกล้อง
- **Secondary Prophylaxis หลังพ้นช็อก**: เริ่ม **Carvedilol** (หรือ Propranolol) + นัดทำ Serial EVL ทุก 2–4 สัปดาห์จน Varices หมด

<!-- source: comparison -->

## Key Differences (Non-Variceal vs Variceal UGIB)

| ประเด็นเปรียบเทียบ | Non-Variceal (ESGE / ACG) | Variceal (Baveno VII) |
|---|---|---|
| เป้าหมาย Hb หลังให้เลือด | 7–9 g/dL (ACS: ≥ 8 g/dL) | **7–8 g/dL** (ห้ามให้เลือดเกินเพราะดัน Portal pressure!) |
| ยาที่ต้องสตาร์ททันทีที่ ER | High-dose IV PPI | **IV Vasoactive (Octreotide/Terlipressin) + IV Ceftriaxone** |
| เวลาส่องกล้อง EGD | ภายใน **≤ 24 ชม.** | ภายใน **≤ 12 ชม.** |
| การแก้ INR สูง | ให้ 4F-PCC + Vit K หากกิน Warfarin | **ไม่ให้ FFP** แก้ INR จากตับแข็ง (ยิ่งเพิ่ม Portal pressure) |
| การป้องกันการกลับเป็นซ้ำ | กำจัด *H. pylori*, หยุด NSAIDs | **Carvedilol / Propranolol + Serial EVL** |
