---
id: pulmonary-embolism-vte
slug: pulmonary-embolism-vte
title: "Acute Pulmonary Embolism (PE) & DVT (VTE)"
titleTh: "ภาวะลิ่มเลือดอุดกั้นในปอดและหลอดเลือดดำส่วนลึก"
specialty: pulmonology
aliases: ["PE", "DVT", "VTE", "Pulmonary Embolism", "Deep Vein Thrombosis", "CTPA", "Wells Score", "ลิ่มเลือดอุดกั้นในปอด", "ขาบวมข้างเดียว"]
setting: ["ER", "IPD", "ICU", "OPD"]
urgency: emergency
guidelineOrg: "ESC / ERS & CHEST / ASH"
guidelineYear: 2024
thaiCpg: "Thoracic Society of Thailand / Thai Heart VTE CPG"
thaiCpgYear: 2022
lastReviewed: "2026-12-08"
nextReviewDue: "2027-12-08"
status: current
calculators: ["wells", "crcl"]
drugs: ["Enoxaparin", "UFH", "Apixaban", "Rivaroxaban", "Edoxaban", "Dabigatran", "Warfarin", "Alteplase (rt-PA)"]
labs: ["CT Pulmonary Angiography (CTPA)", "Age-Adjusted D-dimer", "Compression Venous Ultrasound", "12-lead ECG", "hs-cTn", "NT-proBNP / BNP", "Bedside Echocardiogram (RV strain)", "CBC / Cr / Coag"]
symptoms: ["sudden dyspnea", "pleuritic chest pain", "hemoptysis", "syncope", "unilateral leg swelling", "เหนื่อยเฉียบพลัน", "เจ็บหน้าอกเวลาหายใจ", "วูบหมดสติ", "ขาบวมข้างเดียว"]
summary: "แนวทางประเมิน Pretest Probability (Wells + PERC + Age-Adjusted D-dimer), การแบ่งความเสี่ยง PE (High / Intermediate-High / Low), ข้อบ่งชี้ Systemic Thrombolysis และสูตร Anticoagulation (DOAC / LMWH)"
changelog:
  - year: 2024
    summary: "แนวทางร่วม ESC / CHEST / ASH: ยืนยันการใช้ Age-adjusted D-dimer (Age × 10 ng/mL ในอายุ >50 ปี) และ YEARS algorithm เพื่อลดการทำ CTPA เกินจำเป็น, เลือก DOAC เป็น First-line (รวมถึง Cancer-associated VTE ที่เลือก Apixaban/Edoxaban/Rivaroxaban แทน LMWH ได้ ยกเว้นมะเร็ง GI ที่เสี่ยงเลือดออกสูง)"
references:
  - title: "2019 ESC Guidelines for the Diagnosis and Management of Acute Pulmonary Embolism (with Contemporary VTE Updates)"
    org: "ESC / ERS"
    year: 2024
    url: "https://pubmed.ncbi.nlm.nih.gov/31504429/"
  - title: "Antithrombotic Therapy for VTE Disease: Second Update of the CHEST Guideline"
    org: "CHEST"
    year: 2021
    url: "https://pubmed.ncbi.nlm.nih.gov/34352278/"
sources:
  - id: esc-pe-2019
    label: "ESC / ERS PE"
    org: "European Society of Cardiology / ERS"
    year: 2019
    title: "2019 ESC Guidelines for the Diagnosis and Management of Acute Pulmonary Embolism"
    url: "https://pubmed.ncbi.nlm.nih.gov/31504429/"
    region: international
  - id: chest-vte-2021
    label: "CHEST VTE Guideline"
    org: "CHEST"
    year: 2021
    title: "Antithrombotic Therapy for VTE Disease: Second Update of the CHEST Guideline"
    url: "https://pubmed.ncbi.nlm.nih.gov/34352278/"
    region: international
---

## Red Flags & Immediate Stabilization

- **High-Risk (Massive) PE — มี Hemodynamic Instability** (Cardiac arrest, Obstructive shock: SBP < 90 หรือลดลง ≥ 40 mmHg นาน > 15 นาที, หรือต้องใช้ Vasopressor):
  1. ทำ **Bedside Echocardiogram** ทันที (หากทำ CTPA ไม่ได้เพราะผู้ป่วยไม่คงที่ → พบ **RV dilation / McConnell's sign / D-shaped LV** เพียงพอสำหรับตัดสินใจรักษา High-risk PE!)
  2. ให้ **IV UFH bolus** ทันที และพิจารณา **Systemic Thrombolysis (Alteplase 100 mg IV in 2 hr)** หากไม่มีข้อห้าม (หรือ Surgical/Catheter thrombectomy โดย PERT team)
  3. **ระวัง Fluid Overload!** ใน RV failure จาก PE **ห้ามโหลดน้ำเยอะ!** (ให้ได้แค่ ≤ 500 mL ในผู้ป่วยที่ดูแห้งจริงๆ เพราะน้ำเกินจะดัน RV โป่งไปกด LV ทำให้ช็อกหนักกว่าเดิม!) → ให้ **Norepinephrine** เพื่อคง coronary perfusion ของ RV แทน!
- **Pre-test Probability สูง (PE Likely) แต่ต้องรอ CTPA นาน**: ให้ **Empirical Anticoagulation (เช่น Enoxaparin หรือ UFH)** ทันทีระหว่างรอผลหากไม่มีข้อห้ามเลือดออก!

## Diagnostic Criteria & Differential Diagnosis

### 1. Diagnostic Algorithm (ป้องกันการส่ง CTPA เกินจำเป็น)
1. **Hemodynamically Unstable**: Bedside Echo (หา RV overload) → ถ้าคงที่พอส่ง CTPA; ถ้าไม่คงที่รักษา High-risk PE ทันที
2. **Hemodynamically Stable**: ประเมิน **Wells Score (PE)**
   - **PE Unlikely (Wells ≤ 4)**:
     - หากความเสี่ยงต่ำมาก เช็ก **PERC Rule** (8 ข้อ: อายุ<50, HR<100, SpO₂≥95%, ไม่บวมขา, ไม่ไอเป็นเลือด, ไม่ผ่าตัด/อุบัติเหตุ 4 สัปดาห์, ไม่เคยเป็น VTE, ไม่ใช้ฮอร์โมน) → ครบ 8 ข้อ = Rule out ไม่ต้องเจาะ D-dimer!
     - ถ้าไม่ผ่าน PERC → ส่ง **Age-Adjusted D-dimer** (Cutoff = `500 ng/mL` ในอายุ ≤ 50 ปี; **`Age × 10 ng/mL`** ในอายุ > 50 ปี) → ถ้าปกติ = Rule out PE!; ถ้าสูง = ส่ง **CTPA**
   - **PE Likely (Wells > 4)**: ส่ง **CTPA** ทันที (ไม่ต้องรอ D-dimer!) *(กรณีแพ้สารทึบแสงรุนแรง/ไตวายมาก/ตั้งครรภ์ พิจารณา Compression US ขา หรือ V/Q scan)*

### 2. Risk Stratification ของ Acute PE (สำคัญมากในการตัดสินใจ Admit/ICU/Thrombolysis!)
| ระดับความเสี่ยง | Hemodynamic Instability | RV Dysfunction (Echo / CT) | Elevated Troponin | แนวทางหลัก |
|---|---|---|---|---|
| **High-Risk (Massive)** | **มี** (Shock / SBP < 90) | มี | มี | **ICU + Systemic Thrombolysis** + UFH |
| **Intermediate-High** | ไม่มี | **มี** | **มี** | **ICU/Step-down Telemetry + LMWH/UFH** (พร้อม Rescue Thrombolysis หากทรุดลง!) |
| **Intermediate-Low** | ไม่มี | มีอย่างใดอย่างหนึ่ง หรือไม่มีทั้งคู่ (แต่ sPESI ≥ 1) | อย่างใดอย่างหนึ่ง หรือปกติ | Admit General Ward + Anticoagulation (DOAC/LMWH) |
| **Low-Risk** | ไม่มี | ไม่มี | ปกติ (sPESI = 0) | พิจารณา **Early discharge / OPD** + DOAC |

## Lab & Imaging Workup

- [ ] **Wells Score (PE / DVT)** — กำหนดแนวทางส่ง D-dimer vs CTPA/Ultrasound
- [ ] **CT Pulmonary Angiography (CTPA)** — Gold standard สำหรับยืนยัน PE (ดู RV/LV ratio > 0.9–1.0 ด้วย!)
- [ ] **Compression Venous Ultrasound (ขาทั้ง 2 ข้าง)** — ยืนยัน DVT (ช่วยมากกรณีผู้ป่วยทำ CTPA ไม่ได้ เพราะถ้าพบ Proximal DVT ก็เริ่ม Anticoagulation ได้ทันที!)
- [ ] **12-Lead ECG** — มักพบ **Sinus tachycardia** บ่อยที่สุด! (S1Q3T3, New RBBB, T-inversion V1–V4 เป็นสัญญาณ RV strain)
- [ ] **hs-Troponin + NT-proBNP / BNP** — จำเป็นสำหรับแบ่งกลุ่ม Intermediate-High vs Low Risk PE
- [ ] **Bedside Echocardiogram** — ประเมิน RV dysfunction / D-shaped LV ในกลุ่ม Intermediate/High risk
- [ ] **CBC, BUN/Cr (คำนวณ CrCl), LFT, Coagulogram** — ก่อนเริ่ม Anticoagulation (ห้ามส่ง Thrombophilia panel ช่วง Acute VTE เพราะผลจะผิดเพี้ยน!)

## Treatment & Practical Order Set

### 1. Anticoagulation Regimens (Adult — เลือกตามความรุนแรงและ CrCl)
| ยา | ขนาดยาสำหรับ Acute VTE (PE / DVT) | หมายเหตุสำคัญ |
|---|---|---|
| **Apixaban** *(Single-drug, ไม่ต้องฉีด LMWH นำ!)* | **10 mg PO BID × 7 วัน** → **5 mg PO BID** | ใช้ได้ใน Cancer-associated VTE (ปลอดภัยต่อเลือดออก GI ดีกว่า Rivaroxaban); ใช้ได้ถึง CrCl ≥ 15 |
| **Rivaroxaban** *(Single-drug, ไม่ต้องฉีด LMWH นำ!)* | **15 mg PO BID × 21 วัน** (พร้อมอาหาร) → **20 mg PO OD** | ห้ามใช้หาก CrCl < 15 หรือ Child-Pugh B/C; เลี่ยงในมะเร็ง GI ที่ยังไม่ผ่าตัด |
| **Enoxaparin (LMWH)** | **1 mg/kg SC q12h** *(หรือ 1.5 mg/kg SC OD)* | ใช้ใน **Intermediate-High PE**, ตั้งครรภ์, มะเร็ง GI, หรือนำก่อนเริ่ม Edoxaban/Dabigatran/Warfarin; **CrCl 15–29**: ลดเหลือ **1 mg/kg SC q24h** |
| **UFH (IV Infusion)** | **80 U/kg IV bolus** → **18 U/kg/hr** (ปรับตาม aPTT 1.5–2.5×) | เลือกใช้ใน **High-Risk PE** (เผื่อต้องให้ Thrombolysis/หัตถการ), **CrCl < 15**, หรือเสี่ยงเลือดออกสูงมากที่อาจต้อง reverse เร็ว |
| **Warfarin** *(ต้อง Bridge ด้วย LMWH/UFH ≥ 5 วัน!)* | เริ่ม 2–5 mg OD คู่กับ LMWH/UFH จน **INR 2.0–3.0 ต่อเนื่อง ≥ 24 ชม.** | ห้ามหยุด Heparin ก่อน INR ได้เป้า! (ไม่งั้นเกิด Protein C/S depletion ทำให้ลิ่มเลือดขยายตัว) |

### 2. Systemic Thrombolysis (High-Risk PE หรือ Rescue ใน Intermediate-High ที่ทรุดลง)
- **Alteplase (rt-PA)**: **100 mg IV infusion over 2 hours** (หรือ 50 mg IV bolus ในกรณี Cardiac arrest)
- ตรวจสอบข้อห้ามเลือดออกอย่างเคร่งครัด (ประวัติ ICH, Active bleeding, ผ่าตัดใหญ่/Stroke ใน 3 เดือน)

### 3. ระยะเวลาการให้ Anticoagulant
- **Provoked VTE** (มีปัจจัยกระตุ้นชั่วคราวชัดเจน เช่น ผ่าตัดใหญ่, ใส่เฝือก): ให้ **3 เดือน** แล้วหยุดได้
- **Unprovoked VTE** (หาสาเหตุกระตุ้นชัดเจนไม่พบ): ให้ **≥ 3 เดือน → พิจารณาให้ต่อเนื่องระยะยาว (Indefinite)** หากความเสี่ยงเลือดออกไม่สูง (หลัง 6 เดือนอาจลดขนาดเป็น Apixaban 2.5 mg BID หรือ Rivaroxaban 10 mg OD)
- **Active Cancer**: ให้ต่อเนื่องตราบที่มะเร็งยัง active (แนะนำ DOAC — Apixaban/Edoxaban/Rivaroxaban หรือ LMWH)

## Disposition & Follow-up

- **ICU**: High-Risk PE ทุกราย และ Intermediate-High Risk PE (เฝ้าระวังใกล้ชิด 48 ชม. แรก เผื่อต้องทำ Rescue Thrombolysis)
- **General Ward**: Intermediate-Low Risk PE หรือ Proximal DVT ที่ปวดบวมมาก/ต้องเริ่ม LMWH
- **Follow-up**: นัดติดตามที่ **3 เดือน** เพื่อประเมินอาการหอบค้าง (คัดกรอง **CTEPH** ด้วย Echo หากยังเหนื่อย!) และตัดสินใจว่าจะหยุดหรือให้ยาต่อระยะยาว + คัดกรองมะเร็งตามวัย (Age-appropriate cancer screening) ใน Unprovoked VTE

## What's New & Changelog

- **ESC / CHEST / ASH Modern VTE Framework**:
  - รับรอง **DOAC** เป็นตัวเลือกแรกเหนือ Warfarin และใช้ทดแทน LMWH ได้ในผู้ป่วย **Cancer-Associated VTE** ส่วนใหญ่ (Caravaggio / Hokusai-VTE / SELECT-D) ยกเว้นมะเร็งทางเดินอาหาร/ทางเดินปัสสาวะที่ยังมีแผลเลือดออก
  - ย้ำการใช้ **Age-Adjusted D-dimer** (`Age × 10` ในอายุ > 50 ปี) ลด False-positive CTPA ในผู้สูงอายุได้ถึง 20–30%

## Thai CPG & Local Context

- **ผู้ป่วยไทยที่มีความเสี่ยง VTE สูงที่มักถูกมองข้าม**: ผู้ป่วยมะเร็ง, ผู้ป่วยนอนติดเตียง/หลังผ่าตัดกระดูกสะโพก-เข่า, ผู้ป่วย Nephrotic syndrome, หญิงที่ใช้ยาคุมกำเนิดชนิดฮอร์โมนรวม (COC) และผู้ป่วย SLE (Antiphospholipid Syndrome — **APS ห้ามใช้ DOAC ต้องใช้ Warfarin เท่านั้น!**)
- **IVC Filter**: ไม่แนะนำให้ใส่ Routine! พิจารณาเฉพาะกรณี **Acute Proximal DVT/PE ที่มี Absolute Contraindication ต่อ Anticoagulation** (เช่น มีเลือดออกในสมองหรือ Active GI bleed) และต้องนัดเอาออกทันทีที่เริ่มยาได้

## Clinical Pearls & Pitfalls

- **Pearl**: เจอผู้ป่วย **APS (Antiphospholipid Syndrome)** เป็น DVT/PE → **ห้ามจ่าย DOAC (Rivaroxaban/Apixaban)!** (TRAPS trial พบว่า DOAC เกิดลิ่มเลือดซ้ำสูงกว่า Warfarin อย่างมาก!) ต้องใช้ **Warfarin (INR 2–3)** เท่านั้น!
- **Pitfall 1**: เจาะ **Thrombophilia workup (Protein C, Protein S, Antithrombin III)** ช่วงที่ผู้ป่วยกำลังมี Acute clot หรือกำลังกิน Warfarin/DOAC → ค่าจะต่ำปลอมหมด! ต้องรอหลังหยุดยาอย่างน้อย 2–4 สัปดาห์ (และมักไม่จำเป็นหากเป็น Provoked VTE)
- **Pitfall 2**: โหลด NSS 2 ลิตรในผู้ป่วย High-Risk PE ที่ความดันตก → ยิ่งทำให้ RV โป่งเบียด LV จน Cardiac arrest เร็วขึ้น!
