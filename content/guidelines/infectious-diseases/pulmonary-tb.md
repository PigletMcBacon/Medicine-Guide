---
id: pulmonary-tb
slug: pulmonary-tb
title: "Pulmonary Tuberculosis (TB)"
titleTh: "วัณโรคปอด"
specialty: infectious-diseases
aliases: ["TB", "PTB", "Tuberculosis", "HRZE", "IRZE", "DILI", "MDR-TB", "วัณโรค", "วัณโรคปอด", "ไอเรื้อรัง"]
setting: ["OPD", "IPD", "ER"]
urgency: urgent
guidelineOrg: "WHO & Thailand National Tuberculosis Control Programme (NTP)"
guidelineYear: 2024
thaiCpg: "แนวทางการควบคุมวัณโรคประเทศไทย (NTP Guidelines — กรมควบคุมโรค)"
thaiCpgYear: 2024
lastReviewed: "2026-12-13"
nextReviewDue: "2027-12-08"
status: current
calculators: ["crcl"]
drugs: ["Isoniazid (H)", "Rifampicin (R)", "Pyrazinamide (Z)", "Ethambutol (E)", "Pyridoxine (Vitamin B6)", "Levofloxacin"]
labs: ["Sputum GeneXpert MTB/RIF (Xpert Ultra)", "Sputum AFB Smear (2 specimens)", "Sputum TB Culture & DST", "CXR", "Anti-HIV (ทุกราย!)", "Baseline LFT (AST, ALT, Bilirubin)", "BUN/Cr", "FPG / HbA1c (คัดกรองเบาหวาน)", "CBC", "Visual Acuity & Color Vision (ก่อนเริ่ม Ethambutol)"]
symptoms: ["chronic cough >2 weeks", "hemoptysis", "low-grade fever", "night sweats", "weight loss", "ไอเรื้อรังเกิน 2 สัปดาห์", "ไอเป็นเลือด", "ไข้ต่ำๆ ตอนบ่าย", "เหงื่อออกกลางคืน", "น้ำหนักลด"]
summary: "แนวทางวินิจฉัยวัณโรคปอดด้วย GeneXpert MTB/RIF, การแยกห้อง Airborne, สูตรยามาตรฐาน 2HRZE/4HR ตามน้ำหนักตัว, การปรับยาในโรคไต/ตับ และการจัดการภาวะตับอักเสบจากยาวัณโรค (Anti-TB DILI) ที่ Intern ต้องรู้"
changelog:
  - year: 2024
    summary: "WHO & แนวทางวัณโรคประเทศไทย (NTP 2024): ส่งเสริม GeneXpert MTB/RIF (Xpert Ultra) เป็นการตรวจวินิจฉัยด่านแรกเพื่อคัดกรอง Rifampicin-resistant TB (RR/MDR-TB) ตั้งแต่วันแรก, รองรับสูตรสั้น BPaLM 6 เดือนสำหรับ MDR-TB (โดยแพทย์เฉพาะทาง) และย้ำการตรวจ Anti-HIV + คัดกรองเบาหวานในผู้ป่วยวัณโรคทุกราย"
references:
  - title: "WHO Consolidated Guidelines on Tuberculosis: Module 4 — Drug-Susceptible & Drug-Resistant TB Treatment"
    org: "WHO"
    year: 2024
    url: "https://www.who.int/publications/i/item/9789240048126"
  - title: "แนวทางการควบคุมวัณโรคประเทศไทย พ.ศ. 2564–2567 (NTP Thailand)"
    org: "กองวัณโรค กรมควบคุมโรค กระทรวงสาธารณสุข"
    year: 2024
    url: "https://www.tbthailand.org/"
sources:
  - id: who-tb-2024
    label: "WHO TB Module 4"
    org: "World Health Organization"
    year: 2024
    title: "WHO Consolidated Guidelines on Tuberculosis: Module 4 — Treatment"
    url: "https://www.who.int/publications/i/item/9789240048126"
    region: international
  - id: thai-ntp-2024
    label: "Thai NTP 2024"
    org: "กองวัณโรค กรมควบคุมโรค"
    year: 2024
    title: "แนวทางการควบคุมวัณโรคประเทศไทย (NTP Guidelines)"
    url: "https://www.tbthailand.org/"
    region: thai
---

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **แนวทางวินิจฉัย**: ประเมินจากอาการสงสัยวัณโรค (ไอเรื้อรัง ไอเป็นเลือด ไข้ น้ำหนักลด) และ CXR ร่วมกับตรวจเสมหะ **Sputum GeneXpert MTB/RIF (Xpert Ultra)** เป็นด่านแรก คู่กับ **Sputum AFB (×2)** และ TB Culture/DST
- **ค่า Cutoff สำคัญ**: ไอเรื้อรัง **≥ 2 สัปดาห์**, **GeneXpert MTB/RIF (+)** หรือ AFB (+); เกณฑ์ **Anti-TB DILI**: **ALT/AST ≥ 3× ULN + มีอาการ** หรือ **≥ 5× ULN ไม่มีอาการ**; **CKD**: **CrCl < 30 mL/min** ปรับ Z และ E เป็น **3×/สัปดาห์**

### Pulmonary TB Diagnostic & DILI Management Flowchart (WHO / Thai NTP 2024)
```mermaid
flowchart TD
    A["Suspected PTB: Cough >= 2 wks / Hemoptysis / Fever / Weight Loss"] --> B["Airborne Isolation + CXR + Sputum GeneXpert MTB/RIF & AFB x2"]
    B --> C{"GeneXpert MTB Detected?"}
    C -->|"MTB+ & RIF Sensitive"| D["Check Baseline LFT / CrCl / Anti-HIV / FPG / Visual Acuity"]
    D --> E["Start 2HRZE/4HR Daily - Adjust Z & E to 3x/wk if CrCl < 30"]
    C -->|"MTB+ & RIF Resistant"| F["Send Sputum Culture & DST -> Refer MDR-TB Clinic for BPaLM 6-mo"]
    C -->|"MTB Negative"| G{"Strong Clinical & CXR Suspicion?"}
    G -->|"Yes"| H["Rule Out Mimics + Send TB Culture -> Clinically Diagnosed TB"]
    G -->|"No"| I["Evaluate CAP / Melioidosis / NTM / Lung Cancer"]
    E --> J{"On Treatment: ALT >= 3x with Sx or ALT >= 5x No Sx?"}
    J -->|"Yes - Anti-TB DILI"| K["STOP H, R, Z Immediately -> Bridge E+Levo+Amikacin if Severe"]
    K --> L["Wait ALT < 2x ULN -> Rechallenge Sequentially: R then H"]
    J -->|"No"| M["Follow Sputum AFB at Month 2, 5, 6"]
```

### เกณฑ์วินิจฉัย เกณฑ์หยุดยา DILI และเกณฑ์ปรับยาในโรคไต (Formal Cutoffs)
| หัวข้อ | เกณฑ์ / Lab Cutoff จำเพาะ | ความหมายและการดำเนินการ |
|---|---|---|
| **Presumptive TB Screen** | ไอเรื้อรัง **≥ 2 สัปดาห์**, ไอเป็นเลือด, ไข้/เหงื่อออกกลางคืน/น้ำหนักลด | แยกห้อง Airborne + ส่ง **GeneXpert MTB/RIF** เป็นด่านแรก |
| **Bacteriologically Confirmed** | **GeneXpert MTB/RIF (+)**, Sputum AFB (+) หรือ TB Culture (+) | ยืนยันเชื้อและคัดกรอง Rifampicin resistance ใน 2 ชม. |
| **Anti-TB DILI (หยุด H, R, Z)** | **ALT/AST ≥ 3× ULN + มีอาการ** หรือ **ALT/AST ≥ 5× ULN แม้ไม่มีอาการ** (หรือ TBili ≥ 2–3) | หยุด H, R, Z ทันที และรอจน **ALT < 2× ULN** แล้ว Rechallenge ทีละตัว |
| **Severe CKD / HD Cutoff** | **CrCl < 30 mL/min** หรือ Hemodialysis | H และ R ให้ขนาดปกติทุกวัน; **Z และ E คงขนาดเดิมแต่ปรับเป็น 3×/สัปดาห์** (หลังฟอกไต) |

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **Sputum GeneXpert MTB/RIF (Xpert Ultra) + Sputum AFB (อย่างน้อย 2 ครั้ง: Spot + Morning)** — ยืนยันเชื้อและคัดกรอง Rifampicin-resistant TB (RR/MDR-TB) ตั้งแต่วันแรก
- [ ] **Chest X-Ray** — ดู Upper lobe infiltration, Cavitation, Miliary pattern หรือ Pleural effusion

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **Sputum TB Culture & Drug Susceptibility Testing (DST)** — ส่งเมื่อเคยรักษาวัณโรคมาก่อน, GeneXpert พบ Rifampicin resistance, ติดเชื้อ HIV หรือ AFB เดือนที่ 2 ยังบวก
- [ ] **Anti-HIV (ควรส่งทุกราย) + FPG / HbA1c** — วัณโรคพบร่วมกับ HIV และเบาหวานได้บ่อยในไทย ควรคัดกรองทั้ง 2 โรค

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **Baseline LFT (AST, ALT, Total Bilirubin) + CBC** — จำเป็นก่อนเริ่มยาเนื่องจาก H, R, Z มีพิษต่อตับ (ใช้เทียบเกณฑ์ DILI 3× / 5× ULN)
- [ ] **BUN / Cr (คำนวณ CrCl)** — คัดกรอง `CrCl < 30 mL/min` เพื่อปรับความถี่ของ Z และ E เป็น 3×/สัปดาห์
- [ ] **Visual Acuity & Red-Green Color Vision (Ishihara)** — เก็บค่าพื้นฐานก่อนเริ่ม Ethambutol เพื่อเฝ้าระวัง Optic neuritis

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **Airborne Isolation & Masking**: แยกห้องความดันลบ สวม Surgical mask ให้ผู้ป่วย และบุคลากรสวม N95 respirator ก่อนซักประวัติหรือทำหัตถการ
- **Baseline Safety Check ก่อนเริ่มยา**: ตรวจ Baseline **LFT, BUN/Cr (CrCl), Anti-HIV, FPG/HbA1c** และ **Visual Acuity / Color Vision** ให้เรียบร้อย
- **หยุด H, R, Z ทันทีถ้าเกิด DILI**: เมื่อ `ALT/AST ≥ 3× ULN + มีอาการ` หรือ `≥ 5× ULN แม้ไม่มีอาการ` (พิจารณา Bridge ด้วย `E + Levofloxacin + Amikacin` ชั่วคราวหากเป็น TB รุนแรง)

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
#### สูตรยามาตรฐาน Drug-Susceptible Pulmonary TB: **`2HRZE / 4HR`** (รวม 6 เดือน — 1 แถว = 1 ยา)
> รับประทานวันละ 1 ครั้งตอนท้องว่าง (ก่อนอาหาร 1 ชม. หรือก่อนนอน)

| ยา (Drug) | Line of Therapy | ขนาดยา (Adult — นน. 50–65 kg) | วิธีให้ / ระยะเวลา | เหมาะกับผู้ป่วยกลุ่มไหน & การปรับยาเฉพาะกลุ่ม |
|---|---|---|---|---|
| Isoniazid (H) | 1st-Line | 5 mg/kg/d (300 mg; max 300) | PO OD × 6 เดือน | ทุกกลุ่ม (ปลอดภัยในตั้งครรภ์และ CKD ทุก stage; เสริม **Vit B6 50 mg/d** ใน DM, HIV, ตั้งครรภ์, แอลกอฮอล์, CKD) |
| Rifampicin (R) | 1st-Line | 10 mg/kg/d (<50 kg: 450 mg; ≥50 kg: 600 mg) | PO OD × 6 เดือน | ทุกกลุ่ม (ปลอดภัยในตั้งครรภ์และ CKD; Potent CYP450 Inducer — ปรับ Warfarin และเพิ่ม **DTG เป็น 50 mg BID** ใน HIV) |
| Pyrazinamide (Z) | 1st-Line (Intensive) | 25 mg/kg/d (1,000–1,500 mg; max 2,000) | PO OD × 2 เดือนแรก | พิษต่อตับสูงสุดในสูตรยา — ปรับเป็น **3×/wk เมื่อ CrCl < 30**; งดถาวรใน Severe DILI แล้วใช้ `2HRE / 7HR` (9 เดือน); ไม่รักษา Asymptomatic hyperuricemia |
| Ethambutol (E) | 1st-Line (Intensive) | 15–20 mg/kg/d (800–1,200 mg; max 1,600) | PO OD × 2 เดือนแรก | ปรับเป็น **3×/wk เมื่อ CrCl < 30**; หยุดทันทีหากตามัวหรือแยกสีเขียว-แดงไม่ได้ (Optic neuritis) |
| Pyridoxine (Vitamin B6) | Adjunctive (Prevent Neuropathy) | 50 mg | PO OD ตลอดช่วงกิน INH | DM, HIV, ตั้งครรภ์, ดื่มสุรา, CKD, ขาดสารอาหาร |
| Ethambutol + Levofloxacin + Amikacin | 2nd-Line / Bridge (Anti-TB DILI รุนแรง) | E 15–20 mg/kg + Levo 750 mg OD + Amikacin 15 mg/kg | IV/PO ชั่วคราวระหว่างรอตับฟื้น | Anti-TB DILI ที่มี TB รุนแรง (Miliary, Meningitis, Severe cavitary) หรือตับแข็งรุนแรง (Child-Pugh C) — หลีกเลี่ยง Fluoroquinolone เดี่ยวก่อนวินิจฉัย TB |

### 3. Non-Pharmacologic & Procedures
- **DOT / VOT (Video Observed Therapy)**: กำกับการกินยาอย่างต่อเนื่องและแจ้งผู้ป่วยตั้งแต่วันแรกว่า Rifampicin ทำให้น้ำตาและปัสสาวะเป็นสีส้มแดงได้ตามปกติ
- **Massive Hemoptysis Intervention**: จัดท่านอนตะแคงข้างที่มีรอยโรคลงล่าง ประสานทำ Bronchoscopy หรือ Bronchial Artery Embolization (BAE) หากเลือดออกมาก
- **MDR-TB Referral**: หาก GeneXpert พบ Rifampicin resistance ส่งต่อคลินิก MDR-TB เพื่อพิจารณาสูตรกินล้วน 6 เดือน **BPaLM**

### 4. Supportive Care
- **Pyridoxine (Vit B6) 50 mg/day**: ป้องกัน Peripheral neuropathy ในกลุ่มเสี่ยง (DM, HIV, ตั้งครรภ์, ดื่มสุรา, CKD, ขาดสารอาหาร)
- **DILI Workup & Rechallenge Protocol**: เมื่อหยุด H, R, Z ให้ตรวจหา Viral hepatitis A/B/C, สมุนไพร และแอลกอฮอล์ร่วมด้วย; เมื่อ **ALT < 2× ULN** และหายเหลืองให้ **Rechallenge ทีละตัวทุก 3–7 วัน** (เริ่ม **R → H → Z**; หาก DILI รุนแรงมักตัด Z ออกถาวรแล้วให้ **`2HRE / 7HR` รวม 9 เดือน**)
- **การจัดการ Drug Interactions**: เพิ่ม **DTG 50 mg BID** ในผู้ป่วย HIV ที่กิน Rifampicin (และต่ออีก 2 สัปดาห์หลังหยุด R), ปรับ Warfarin ตาม INR ใกล้ชิด และแนะนำวิธีคุมกำเนิดที่ไม่ใช่ฮอร์โมน

### 5. Monitoring & Lab Follow-up
- **Sputum AFB Follow-up**: ตรวจเสมหะซ้ำที่ **เดือนที่ 2** (จบ Intensive phase — หากยังบวกให้ส่ง GeneXpert/Culture หาเชื้อดื้อยา), **เดือนที่ 5** และ **เดือนที่ 6**
- **LFT & Visual Monitoring**: ติดตาม LFT เมื่อมีอาการคลื่นไส้ เบื่ออาหาร ตัวเหลือง หรือในกลุ่มเสี่ยงโรคตับ และซักถามอาการตามัว/แยกสีทุกเดือนขณะกิน Ethambutol
- **Contact Tracing**: คัดกรองผู้สัมผัสร่วมบ้าน (โดยเฉพาะเด็ก < 5 ปี และผู้ติดเชื้อ HIV) เพื่อประเมิน CXR และให้ **TB Preventive Therapy (TPT)**

## Red Flags & Immediate Stabilization

- **Airborne Isolation**: สวม Surgical mask ให้ผู้ป่วย บุคลากรสวม **N95 respirator** และแยกห้องความดันลบจนได้ยาวัณโรคครบ ≥ 2 สัปดาห์และอาการดีขึ้น
- **Massive Hemoptysis (> 100–200 mL/ครั้ง)**: นอนตะแคง **เอาข้างที่มีรอยโรคไว้ด้านล่าง** (ป้องกันเลือดท่วมปอดข้างดี), ใส่ท่อช่วยหายใจ, จองเลือด และประสาน **Bronchoscopy / BAE** เร่งด่วน
- **Anti-TB DILI (หยุด H, R, Z ทันที)**: เมื่อ **ALT/AST ≥ 3× ULN ร่วมกับมีอาการ** หรือ **ALT/AST ≥ 5× ULN แม้ไม่มีอาการ** (หรือ Total Bilirubin ≥ 2–3 mg/dL)

## Disposition & Follow-up

- **การติดตามเสมหะ (Sputum AFB Follow-up)**: ตรวจซ้ำที่ **เดือนที่ 2** (จบ Intensive phase — หากยังบวกให้ส่ง GeneXpert/Culture หาเชื้อดื้อยา), **เดือนที่ 5** และ **เดือนที่ 6**
- **Contact Tracing**: แนะนำให้ผู้สัมผัสร่วมบ้าน (โดยเฉพาะเด็ก < 5 ปี และผู้ติดเชื้อ HIV) มาตรวจคัดกรอง CXR และพิจารณาให้ **TB Preventive Therapy (TPT)**

## What's New & Changelog

- **WHO & NTP Thailand 2024**:
  - ส่งเสริมการใช้ **GeneXpert MTB/RIF** เป็นการตรวจด่านแรกทุกราย เพื่อจับ **MDR/RR-TB** ตั้งแต่วันแรก (หากดื้อ Rifampicin ส่งต่อคลินิก MDR-TB เพื่อเริ่มสูตรกินล้วน 6 เดือน **BPaLM** แทนสูตรฉีดยายาว 18–24 เดือนแบบเดิม)
  - เน้น **DOT / VOT (Video Observed Therapy)** และให้คำแนะนำเรื่องสีปัสสาวะส้มและอาการเตือนตับอักเสบตั้งแต่วันเริ่มยา

## Thai CPG & Local Context

- **ปฏิกิริยาระหว่างยาที่พบบ่อยจาก Rifampicin**:
  - **Warfarin**: Rifampicin ทำให้ INR ลดลงมาก ต้องปรับเพิ่มขนาด Warfarin และติดตาม INR ถี่ขึ้น (และเมื่อหยุด Rifampicin ต้องรีบปรับลด Warfarin เพื่อป้องกันเลือดออก)
  - **HIV (TLD)**: ต้องเพิ่ม **Dolutegravir 50 mg** อีก 1 เม็ดห่างกัน 12 ชม. ตลอดช่วงกิน Rifampicin (และต่อเนื่องอีก 2 สัปดาห์หลังหยุด R)
  - **ยาคุมกำเนิดชนิดกินหรือฉีด**: ประสิทธิภาพลดลง ควรแนะนำวิธีคุมกำเนิดที่ไม่ใช่ฮอร์โมน เช่น ถุงยางอนามัยหรือห่วงอนามัย

## Clinical Pearls & Pitfalls

- **Pearl**: หากผู้ป่วยกินยาวัณโรคแล้วผลเลือด **Uric acid ขึ้นไป 11 mg/dL โดยไม่มีอาการปวดข้อ** มักเป็นผลปกติจาก **Pyrazinamide (Z)** ไม่จำเป็นต้องหยุดยาหรือให้ Allopurinol (รักษาเฉพาะเมื่อมีอาการ Acute Gout Flare)
- **Pitfall 1**: การจ่าย **Levofloxacin** ในผู้ป่วยไอเรื้อรัง 1 เดือนแบบ CAP โดยไม่ได้ส่ง Sputum AFB/GeneXpert อาจทำให้อาการดีขึ้นชั่วคราว แต่เสี่ยงให้วัณโรคลุกลามและดื้อต่อ Fluoroquinolone (Pre-XDR TB)
- **Pitfall 2**: การลืมแจ้งผู้ป่วยล่วงหน้าว่า Rifampicin ทำให้ **ปัสสาวะและน้ำตาเป็นสีส้มแดง** อาจทำให้ผู้ป่วยตกใจคิดว่าเป็นเลือดและหยุดยาเอง
