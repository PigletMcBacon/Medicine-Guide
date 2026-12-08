---
id: heart-failure
slug: heart-failure
title: "Heart Failure (ADHF & Foundational GDMT)"
titleTh: "ภาวะหัวใจล้มเหลวเฉียบพลันและเรื้อรัง"
specialty: cardiology
aliases: ["HF", "ADHF", "HFrEF", "HFpEF", "HFmrEF", "CHF", "Acute Pulmonary Edema", "น้ำท่วมปอด", "หัวใจล้มเหลว", "หัวใจวาย"]
setting: ["ER", "IPD", "ICU", "OPD"]
urgency: emergency
guidelineOrg: "ESC / AHA/ACC/HFSA"
guidelineYear: 2026
thaiCpg: "Heart Failure Council of Thailand (HFCT) CPG"
thaiCpgYear: 2022
lastReviewed: "2026-12-08"
nextReviewDue: "2027-12-08"
status: current
calculators: ["crcl", "cha2ds2-va"]
drugs: ["Furosemide", "Nitroglycerin", "Norepinephrine", "Dobutamine", "ARNI (Sacubitril/Valsartan)", "Enalapril", "Bisoprolol", "Carvedilol", "Spironolactone", "Finerenone", "Dapagliflozin", "Empagliflozin", "Acetazolamide"]
labs: ["NT-proBNP / BNP", "12-lead ECG", "CXR", "hs-cTn", "CBC", "BUN/Cr", "Electrolytes (Na, K, Mg)", "LFT", "TSH", "Iron studies (Ferritin, TSAT)", "Echocardiogram"]
symptoms: ["dyspnea", "orthopnea", "PND", "leg edema", "เหนื่อยหอบนอนราบไม่ได้", "ขาบวม", "น้ำท่วมปอด"]
summary: "แนวทางกู้ชีพ Acute Decompensated Heart Failure (Warm/Wet vs Cold/Wet, IV Furosemide + NIV + NTG) และการเริ่ม Foundational Medical Therapy 4 เสาหลัก + Finerenone ใน HFpEF ตาม 2026 ESC HF Guideline"
changelog:
  - year: 2026
    summary: "ESC 2026 Heart Failure Guideline: ปรับใช้คำว่า Foundational Medical Therapy, รวม HFmrEF เข้ากับกลุ่ม LVEF <50% (HFrEF) vs HFpEF (≥50%), และอัปเกรด Non-steroidal MRA (Finerenone) เป็น Class I Level A สำหรับ LVEF >40% (FINEARTS-HF)"
  - year: 2023
    summary: "ESC 2023 Focused Update: แนะนำ SGLT2i เป็น Class I ในทุก LVEF (HFrEF/HFmrEF/HFpEF) และแนะนำการเริ่มและปรับขนาด GDMT อย่างรวดเร็วภายใน 6 สัปดาห์หลังจำหน่าย (STRONG-HF)"
references:
  - title: "2026 ESC Guidelines for the Diagnosis and Treatment of Acute and Chronic Heart Failure"
    org: "ESC"
    year: 2026
    url: "https://www.escardio.org/"
  - title: "2022 AHA/ACC/HFSA Guideline for the Management of Heart Failure & FINEARTS-HF Trial"
    org: "AHA / ACC / HFSA"
    year: 2024
    url: "https://www.acc.org/"
---

## Red Flags & Immediate Stabilization

- **Acute Pulmonary Edema (Flash Pulmonary Edema — หอบมาก SpO₂ ต่ำ + HTN)**:
  1. จัดท่านั่งห้อยขา (Upright) + ให้ **NIV (CPAP / BiPAP)** ทันทีหาก RR > 25 หรือ SpO₂ < 90% (ลด preload/afterload และลดอัตราใส่ท่อช่วยหายใจ!)
  2. ให้ **IV Nitroglycerin** (หาก `SBP ≥ 110 mmHg`, โดยเฉพาะกลุ่ม Hypertensive pulmonary edema `SBP > 160` ให้ sublingual NTG / IV NTG เร็วๆ!)
  3. ให้ **IV Furosemide** ทันที
- **Cardiogenic Shock ("Cold & Wet" — SBP < 90, ปลายมือเท้าเย็น, Lactate สูง, ปัสสาวะออกน้อย)**:
  - **ห้ามให้ Beta-blocker หรือ Vasodilator!** เริ่ม **Norepinephrine** (คุม MAP ≥ 65) ± **Dobutamine** (Inotrope) และรีบหาสาเหตุที่แก้ไขได้ (**CHAMPIT**)!
- **ค้นหาตัวกระตุ้นเฉียบพลัน ("CHAMPIT")**: **C**oronary syndrome (ACS), **H**ypertensive emergency, **A**rrhythmia (AFib RVR), **M**echanical cause (Acute MR/VSD), **P**ulmonary embolism, **I**nfection (Pneumonia/Sepsis), **T**amponade

## Diagnostic Criteria & Differential Diagnosis

### 1. Hemodynamic Profile (ประเมินข้างเตียงใน 1 นาที!)
| Profile | อาการแสดง | แนวทางจัดการหลัก |
|---|---|---|
| **Warm & Wet** *(พบบ่อยสุด ~80%)* | แขนขาอุ่น, ฟังปอดมี rales / ขาบวม / JVP โป่ง | **IV Loop Diuretic** ± IV Vasodilator (NTG ถ้า BP สูง) |
| **Cold & Wet** *(Cardiogenic Shock)* | แขนขาเย็น, CRT > 3 วิ, ซึม, ปัสสาวะน้อย + น้ำเกิน | **Inotrope (Dobutamine)** + **Vasopressor (NE)** → ค่อยขับปัสสาวะเมื่อ perfusion ดีขึ้น |
| **Warm & Dry** | ปกติ / Compensated | ปรับยา Foundational Therapy แบบ OPD |
| **Cold & Dry** | แขนขาเย็น + ขาดน้ำ (Hypovolemic) | ทดลองให้สารน้ำทีละน้อยอย่างระมัดระวัง ± Inotrope |

### 2. การแบ่งประเภทตาม LVEF (ESC 2026)
- **LVEF < 50%** (HFrEF เดิมรวมกลุ่ม mildly reduced) vs **HFpEF (LVEF ≥ 50%)**
- **NT-proBNP Rule-Out Cutoff (Acute setting)**: `< 300 pg/mL` (BNP `< 100 pg/mL`) ช่วย rule out Acute HF ได้ดีมาก *(หมายเหตุ: คนอ้วนค่า BNP อาจต่ำกว่าจริง; คนไข้ CKD/AFib/สูงอายุ ค่า BNP อาจสูงกว่าปกติ)*

## Lab & Imaging Workup

- [ ] **12-Lead ECG + High-Sensitivity Troponin** — คัดกรอง ACS และ AFib with RVR ที่เป็นตัวกระตุ้น (CHAMPIT)
- [ ] **Chest X-Ray** — ดู Cardiomegaly, Pulmonary venous congestion (Kerley B lines, Bat-wing), Pleural effusion และแยก Pneumonia
- [ ] **NT-proBNP (หรือ BNP)** — ช่วยยืนยันการวินิจฉัยเมื่ออาการเหนื่อยไม่ชัดเจน (แยกจาก COPD/Asthma/PE)
- [ ] **CBC, BUN/Cr, Electrolytes (Na, K, Mg)** — ติดตามการขับปัสสาวะ (ระวัง Hypokalemia/Hypomagnesemia และตรวจดูว่า Cr ขยับเล็กน้อยจาก hemoconcentration หรือไม่)
- [ ] **LFT, TSH, FPG/HbA1c** — ดู Congestive hepatopathy และคัดกรอง Hyperthyroidism / เบาหวาน
- [ ] **Iron Studies (Serum Ferritin & TSAT)** — คัดกรองภาวะขาดธาตุเหล็ก (Ferritin < 100 หรือ 100–299 + TSAT < 20% → พิจารณา IV Ferric carboxymaltose ใน HFrEF)
- [ ] **Transthoracic Echocardiogram (TTE)** — ประเมิน LVEF, ลิ้นหัวใจ, RV function และ Pericardial effusion (ทำใน 24–48 ชม. หากยังไม่เคยทำหรืออาการเปลี่ยนมาก)
- [ ] **Spot Urine Na (ที่ 2 ชม. หลังให้ IV Furosemide)** — ประเมิน Diuretic response (เป้า `Urine Na > 50–70 mEq/L` หรือ UOP `> 100–150 mL/hr`)

## Treatment & Practical Order Set

### 1. Acute Decongestion Order Set (ADHF)
| รายการยา | ขนาดยา (Adult) | แนวทางปรับขนาด / หมายเหตุ |
|---|---|---|
| **IV Furosemide** *(First-line)* | - **Diuretic-naive**: **20–40 mg IV**<br>- **กินยาเดิมอยู่**: ให้ **1–2.5× ขนาดยากินต่อวัน** เป็น IV bolus (เช่น กิน 40 mg/day → ให้ 40–80 mg IV q12h) | ประเมินที่ **2 ชม.**: หาก UOP < 100 mL/hr หรือ Urine Na < 50–70 mEq/L → **เพิ่มขนาด IV Furosemide เป็น 2 เท่า** (max 160–200 mg/dose) หรือ drip ต่อเนื่อง |
| **Sequential Nephron Blockade** *(Diuretic Resistance)* | เพิ่ม **HCTZ 25–50 mg PO** หรือ **Metolazone 2.5–5 mg PO** (ก่อน Furosemide 30 นาที) หรือ **Acetazolamide 500 mg IV OD × 3 วัน** *(ADVOR trial)* | เฝ้าระวัง **Severe Hypokalemia** และ Hyponatremia อย่างใกล้ชิด! |
| **IV Nitroglycerin (NTG)** | เริ่ม `10–20 mcg/min` IV drip ปรับเพิ่มได้ถึง 100–200 mcg/min | ใช้เมื่อ **SBP ≥ 110 mmHg** (ดีมากใน Hypertensive acute pulmonary edema) |
| **Non-Invasive Ventilation (CPAP/BiPAP)** | CPAP 5–10 cmH₂O หรือ BiPAP IPAP 10–14 / EPAP 5–8 | เริ่มทันทีหากหอบหนัก/Hypoxemia เพื่อลด preload และเลี่ยง Intubation |

### 2. Foundational Medical Therapy (4 เสาหลัก HFrEF + HFpEF — เริ่มก่อนกลับบ้าน!)
| เสาหลัก | ตัวอย่างยาและขนาดเริ่มต้น → เป้าหมาย | ข้อบ่งชี้ตาม ESC 2026 |
|---|---|---|
| **1. ARNI / ACEi** | **Sacubitril/Valsartan** 24/26 หรือ 49/51 mg BID → 97/103 mg BID<br>*(หรือ Enalapril 2.5 mg BID → 10–20 mg BID)* | **HFrEF (<50%)**: Class I *(ต้องหยุด ACEi อย่างน้อย **36 ชม.** ก่อนเริ่ม ARNI เพื่อป้องกัน Angioedema!)* |
| **2. Evidence-Based Beta-Blocker** | **Bisoprolol** 1.25 → 10 mg OD / **Carvedilol** 3.125 → 25 mg BID / **Metoprolol succinate** | **HFrEF**: เริ่มเมื่อ **euvolemic / ไม่มี shock**; **ห้ามหยุด Beta-blocker เดิมตอน Admit** ยกเว้น shock หรือ symptomatic bradycardia! |
| **3. MRA (Steroidal / Non-steroidal)** | **Spironolactone** 12.5–25 → 50 mg OD *(HFrEF)*<br>**Finerenone** 10–20–40 mg OD *(HFpEF / LVEF >40%)* | **ESC 2026**: MRA รวมถึง **Finerenone** ได้รับ **Class I, Level A** ในกลุ่ม LVEF > 40% (เช็ก K⁺ < 5.0 และ eGFR) |
| **4. SGLT2 Inhibitor** | **Dapagliflozin 10 mg OD** หรือ **Empagliflozin 10 mg OD** | **Class I ในทุก LVEF (ทั้ง HFrEF และ HFpEF!)** เริ่มได้ตั้งแต่ยังนอน รพ. (EMPULSE trial) แม้ไม่ได้เป็นเบาหวาน! |

## Disposition & Follow-up

- **ICU / CCU**: Cardiogenic shock, ต้องการ Vasopressor/Inotrope, ใส่ท่อช่วยหายใจ หรือต้องใช้ NIV ต่อเนื่อง
- **General Med Ward**: ADHF (Warm & Wet) — สั่ง **Strict I/O + ชั่งน้ำหนักทุกเช้า** (เป้าลดน้ำหนัก 0.5–1 kg/day จน dry weight), จำกัดเกลือ < 2 g/day, จำกัดน้ำ 1–1.5 L/day (เฉพาะราย Hyponatremia หรือน้ำเกินรุนแรง)
- **STRONG-HF Rapid Follow-up**: ก่อนจำหน่ายควรเปลี่ยนเป็นยากินครบ 24 ชม. และนัดติดตาม **ภายใน 1–2 สัปดาห์** เพื่อตรวจ Cr/K⁺ และปรับขนาด Foundational Therapy ขึ้นสู่เป้าหมายภายใน 6 สัปดาห์

## What's New & Changelog

- **ESC 2026 Heart Failure Guidelines**:
  - เปลี่ยนกรอบเรียกยาหลักเป็น **Foundational Medical Therapy** และ **Additional Medical Therapy**
  - ยุบหมวด HFmrEF มารวมเป็นกลุ่ม **LVEF < 50%** (รักษาใกล้เคียง HFrEF) vs **HFpEF (LVEF ≥ 50%)**
  - ยกระดับ **Finerenone (Non-steroidal MRA)** เป็น **Class I, Level A** สำหรับผู้ป่วย **LVEF > 40%** ตามผล FINEARTS-HF trial ลด HF hospitalization และ CV death (และไม่เกิด gynecomastia เหมือน Spironolactone)
- **SGLT2i & In-Hospital Initiation**: ย้ำการเริ่ม SGLT2i และยาเสาหลักก่อนจำหน่าย รพ. ไม่ต้องรอไปเริ่มที่ OPD เพื่อลดอัตรา Re-admission ใน 30 วัน

## Thai CPG & Local Context

- **ยาในบัญชียาหลักไทย**: **Enalapril / Losartan**, **Bisoprolol / Carvedilol**, **Spironolactone** และ **Furosemide** มีครบทุก รพ. ส่วน **ARNI (Entresto)**, **SGLT2i (Dapagliflozin/Empagliflozin)** และ **Finerenone** เริ่มเบิกจ่ายได้ตามเกณฑ์สิทธิข้าราชการ/รพ.ศูนย์ (ควรพิจารณาเริ่มให้ผู้ป่วยที่เข้าเกณฑ์สิทธิประโยชน์เสมอ)
- **Permissive Cr Rise**: ระหว่างขับปัสสาวะใน ADHF หาก SCr เพิ่มขึ้นเล็กน้อย (< 0.3–0.5 mg/dL หรือ < 30%) **แต่ผู้ป่วยหายเหนื่อยและน้ำยุบดี** มักเป็นแค่ Hemoconcentration (Pseudo-worsening renal function) — **อย่ารีบหยุด Diuretic หรือ ACEi/SGLT2i** จนปล่อยให้ผู้ป่วยกลับบ้านทั้งที่น้ำยังท่วม!

## Clinical Pearls & Pitfalls

- **Pearl (SL/IV Nitroglycerin ใน SCAPE)**: ผู้ป่วย Sympathetic Crashing Acute Pulmonary Edema (หอบหนัก + BP 210/120) มักไม่ได้มีน้ำเกินในร่างกายมาก แต่เกิดจาก fluid redistribution เข้าปอด → **NIV + High-dose IV Nitroglycerin** ช่วยชีวิตเร็วกว่า Furosemide มาก!
- **Pitfall 1**: สั่งหยุด Beta-blocker ทันทีที่ผู้ป่วย ADHF (Warm & Wet) เข้า รพ. ทั้งที่ BP 130/80 → ลดแค่ขนาดลงครึ่งหนึ่งเฉพาะเมื่อจำเป็น หรือคงขนาดเดิมไว้หากไม่มี shock!
- **Pitfall 2**: ปล่อยให้ผู้ป่วยกลับบ้านทั้งที่ยังมี crackles / ขาบวม (Residual congestion) เป็นสาเหตุอันดับ 1 ของการ Re-admit ภายใน 30 วัน
