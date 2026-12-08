---
id: atrial-fibrillation
slug: atrial-fibrillation
title: "Atrial Fibrillation (AFib with RVR & Anticoagulation)"
titleTh: "ภาวะหัวใจห้องบนสั่นพลิ้ว (AFib)"
specialty: cardiology
aliases: ["AF", "AFib", "AF with RVR", "Atrial Fibrillation", "CHA2DS2-VA", "หัวใจเต้นผิดจังหวะ", "ใจสั่น"]
setting: ["ER", "IPD", "OPD"]
urgency: urgent
guidelineOrg: "ESC 2024 (AF-CARE) • ACC/AHA 2023"
guidelineYear: 2024
thaiCpg: "Thai Heart Association AFib CPG"
thaiCpgYear: 2022
lastReviewed: "2026-12-08"
nextReviewDue: "2027-12-08"
status: current
calculators: ["cha2ds2-va", "crcl"]
drugs: ["Metoprolol", "Diltiazem", "Verapamil", "Amiodarone", "Digoxin", "Apixaban", "Rivaroxaban", "Edoxaban", "Dabigatran", "Warfarin"]
labs: ["12-Lead ECG", "TSH / Free T4", "Electrolytes (K+, Mg2+)", "BUN/Cr (CrCl)", "CBC & LFT", "Echocardiogram (TTE)"]
symptoms: ["palpitations", "dyspnea", "dizziness", "ใจสั่น", "เหนื่อยง่าย", "ชีพจรไม่สม่ำเสมอ"]
summary: "แนวทางจัดการ AFib with RVR และ Anticoagulation แยกชัดเจนระหว่าง ESC 2024 (CHA₂DS₂-VA ไม่คิดเพศ + AF-CARE) กับ ACC/AHA 2023 (Stages of AF + CHA₂DS₂-VASc)"
sources:
  - id: esc-2024-af
    label: "ESC 2024 (AF-CARE)"
    org: "European Society of Cardiology (ESC)"
    year: 2024
    title: "2024 ESC Guidelines for the Management of Atrial Fibrillation"
    url: "https://pubmed.ncbi.nlm.nih.gov/39210723/"
    region: international
  - id: acc-aha-2023-af
    label: "ACC/AHA 2023"
    org: "ACC / AHA / ACCP / HRS"
    year: 2023
    title: "2023 ACC/AHA/ACCP/HRS Guideline for the Diagnosis and Management of Atrial Fibrillation"
    url: "https://pubmed.ncbi.nlm.nih.gov/38033089/"
    region: international
changelog:
  - year: 2024
    summary: "ESC 2024 เปิดตัว CHA₂DS₂-VA (ตัดคะแนนเพศหญิงออก: ≥2 = Class I OAC, 1 = Class IIa) และกรอบ AF-CARE เน้นจัดการโรคร่วมเป็นอันดับแรก"
references: []
---

<!-- source: esc-2024-af -->

## Red Flags & Immediate Stabilization

- **Unstable AFib with RVR** (ช็อก, ซึม, เจ็บหน้าอกขาดเลือด, น้ำท่วมปอด): ทำ **Synchronized Electrical Cardioversion** ทันที (**≥ 200 J Biphasic** ตาม ACLS 2025!)
- **Pre-Excited AFib (WPW — Irregular Wide-Complex เร็ว >200/min)**: **ห้ามให้ AV Nodal Blockers (Beta-blocker, Diltiazem, Verapamil, Digoxin, Amiodarone)!** เสี่ยง VF → ช็อกไฟฟ้าหรือ Procainamide
- **Secondary AFib RVR**: หากเกิดจาก Sepsis, เลือดออก, PE, Thyrotoxicosis → รักษาต้นเหตุก่อน อย่ารีบอัด IV Diltiazem/Beta-blocker จนความดันตก!

## Diagnostic Criteria & Differential Diagnosis

### 12-Lead ECG & กรอบ AF-CARE (ESC 2024)
- **ECG**: Irregularly irregular R-R intervals + ไม่มี P wave ชัดเจน
- **C**omorbidity management → **A**void stroke (**CHA₂DS₂-VA**) → **R**educe symptoms (Rate/Rhythm) → **E**valuation & dynamic reassessment
- **CHA₂DS₂-VA (ESC 2024 — ไม่คิดเพศหญิง!)**: **≥ 2 = Class I OAC**, **1 = Class IIa OAC**, **0 = ไม่ให้ OAC** (ห้ามใช้ Aspirin แทน!)

## Lab & Imaging Workup

- [ ] **12-Lead ECG** — ยืนยัน AFib, ดู HR, คัดกรอง WPW (Delta wave) และ Ischemia
- [ ] **TSH & Free T4** — คัดกรอง Hyperthyroidism ใน New-onset AFib ทุกราย
- [ ] **Electrolytes (K⁺, Mg²⁺)** — คง K⁺ > 4.0 และ Mg²⁺ > 2.0
- [ ] **CBC, BUN/Cr (CrCl), LFT, Coagulogram** — คำนวณขนาดยา DOAC / Warfarin
- [ ] **Transthoracic Echocardiogram (TTE)** — ดู LVEF (กำหนดยา Rate control) และคัดกรอง **Moderate–Severe Mitral Stenosis** (ซึ่งในไทยยังพบจาก Rheumatic heart disease และต้องใช้ Warfarin เท่านั้น!)

## Treatment & Practical Order Set

### 1. Acute Rate Control (เป้า HR เริ่มต้น < 110 bpm — 1 แถว = 1 ยา)
| ยา (Drug) | ขนาดยา (Dose) | วิธีให้ / ความถี่ | เหมาะกับใคร / ข้อห้าม |
|---|---|---|---|
| IV Metoprolol | 2.5–5 mg | IV over 2 min ซ้ำ q5min (max 15 mg) → PO | First-line เมื่อ LVEF ≥ 40% และไม่มี ADHF |
| IV Diltiazem | 0.25 mg/kg (~15–20 mg) | IV over 2 min → drip 5–15 mg/hr | ใช้ใน LVEF ≥ 40% (ดีใน COPD/Asthma); **ห้ามใช้ใน HFrEF (<40%)!** |
| Digoxin | 0.25–0.5 mg loading | IV/PO load → 0.125–0.25 mg OD | ใช้ใน **HFrEF / ADHF / ความดันต่ำ** (คุมตอนพักได้ดี) |
| IV Amiodarone | 150 mg over 10 min | → 1 mg/min × 6 ชม. → 0.5 mg/min × 18 ชม. | ใช้ใน HFrEF/ICU; **ระวัง Cardioversion เอง→เสี่ยง Stroke หาก >48 ชม. และไม่ได้ OAC!** |

### 2. Oral Anticoagulants (DOACs เหนือกว่า Warfarin — ยกเว้น Mechanical Valve & Mod–Severe MS!)
| ยา (Drug) | ขนาดมาตรฐาน | เกณฑ์ลดขนาดยา | ข้อควรระวัง |
|---|---|---|---|
| Apixaban | 5 mg PO BID | ลดเหลือ **2.5 mg BID** เมื่อมี **≥ 2 ใน 3 ข้อ** (อายุ ≥80, นน. ≤60, Cr ≥1.5) | ใช้ได้ถึง CrCl ≥ 15; ห้ามลดขนาดถ้ามีแค่ 1 ข้อ! |
| Rivaroxaban | 20 mg PO OD | **CrCl 15–49**: ลดเหลือ **15 mg OD** | **ต้องกินพร้อมอาหารเย็น!** ห้ามใช้หาก CrCl < 15 |
| Edoxaban | 60 mg PO OD | ลดเหลือ **30 mg OD** (CrCl 15–50 หรือ นน. ≤60) | ระวังประสิทธิภาพลดลงเมื่อ CrCl > 95 |
| Dabigatran | 150 mg PO BID | ลดเหลือ **110 mg BID** (อายุ ≥80 / เสี่ยงเลือดออก) | ห้ามใช้หาก **CrCl < 30** |
| Warfarin | เริ่ม 2–3 mg PO OD | ปรับตาม **INR 2.0–3.0** (TTR ≥ 70%) | **ตัวเลือกเดียวใน Mechanical Valve และ Mod–Severe Mitral Stenosis** |

- **กฎ 48 ชั่วโมงก่อน Cardioversion**: หากเป็น ≥ 48 ชม. หรือไม่ทราบเวลาเริ่ม → ต้องได้ Therapeutic OAC ≥ 3 สัปดาห์ก่อน **หรือ** ทำ TEE ยืนยันไม่มี LA thrombus ก่อนช็อก + ให้ OAC ต่อ ≥ 4 สัปดาห์

## Disposition & Follow-up

- **OPD**: คุม HR < 110 ได้ด้วยยากิน, วางแผน OAC ชัดเจน และจัดการโรคร่วม (HTN, DM, OSA, งดเหล้า)

<!-- source: acc-aha-2023-af -->

## Red Flags & Immediate Stabilization

- ใช้หลักการ Cardioversion ทันทีในผู้ป่วย Unstable AFib และหลีกเลี่ยง AV nodal blockers ใน WPW

## Diagnostic Criteria & Differential Diagnosis

### ACC/AHA 2023 Stages of AFib
- **Stage 1**: At risk for AF (มีปัจจัยเสี่ยง HTN, Obesity, OSA, Alcohol)
- **Stage 2**: Pre-AF (Structural/electrical changes แต่ยังไม่เกิด AF)
- **Stage 3**: Clinical AF (3A Paroxysmal, 3B Persistent, 3C Long-standing, 3D Successful ablation)
- **Stage 4**: Permanent AF
- **Stroke Risk**: ยังคงใช้ **CHA₂DS₂-VASc** (ชาย ≥2 / หญิง ≥3 = Class I OAC; ชาย 1 / หญิง 2 = Class IIa) หรือเครื่องมือประเมินความเสี่ยงรายปี (>2%/yr = Class I)

## Lab & Imaging Workup

- [ ] **12-Lead ECG + TTE + TSH + CBC/CMP** — ประเมินสาเหตุ, LVEF และ bleeding risk

## Treatment & Practical Order Set

### จุดเน้นเฉพาะของ ACC/AHA 2023
| ประเด็นการรักษา | คำแนะนำ ACC/AHA 2023 | ระดับหลักฐาน |
|---|---|---|
| Catheter Ablation เป็น First-Line | แนะนำเป็น First-line Rhythm Control ใน Symptomatic Paroxysmal AF อายุน้อย/โรคร่วมน้อย | Class I |
| Catheter Ablation ใน HFrEF | แนะนำเพื่อลดอัตราตายและ HF hospitalization ในผู้ป่วย HFrEF ที่มี AF | Class I |
| Lifestyle & Risk Factor Modification | ลดน้ำหนัก ≥10%, ออกกำลังกาย ≥210 นาที/สัปดาห์, งดแอลกอฮอล์ | Class I |
| Left Atrial Appendage Occlusion (LAAO) | อัปเกรดเป็นทางเลือกในผู้ป่วยที่มีข้อห้ามระยะยาวต่อ OAC | Class IIa |

<!-- source: comparison -->

## Key Differences (ESC 2024 vs ACC/AHA 2023)

| ประเด็นเปรียบเทียบ | ESC 2024 (AF-CARE) | ACC/AHA 2023 |
|---|---|---|
| Stroke Risk Score | **CHA₂DS₂-VA (ตัดเพศหญิงออก!)** — ≥2 Class I, 1 Class IIa | **CHA₂DS₂-VASc** (ชาย ≥2 / หญิง ≥3 Class I) หรือ Annual risk ≥2% |
| การแบ่งระยะของโรค | แบ่งตาม Pattern (Paroxysmal/Persistent/Permanent) | แบ่งเป็น **4 Stages (Stage 1–4)** คล้าย Heart Failure |
| Catheter Ablation | Class I ใน Paroxysmal AF เป็นทางเลือกแรกได้ | Class I ชัดเจนทั้งใน Paroxysmal AF และ HFrEF |
