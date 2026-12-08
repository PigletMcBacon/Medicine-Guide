---
id: atrial-fibrillation
slug: atrial-fibrillation
title: "Atrial Fibrillation (AFib with RVR & AF-CARE)"
titleTh: "ภาวะหัวใจห้องบนสั่นพลิ้ว (AFib)"
specialty: cardiology
aliases: ["AF", "AFib", "AF with RVR", "Atrial Fibrillation", "CHA2DS2-VA", "หัวใจเต้นผิดจังหวะ", "ใจสั่น"]
setting: ["ER", "IPD", "OPD"]
urgency: urgent
guidelineOrg: "ESC / ACC/AHA"
guidelineYear: 2024
thaiCpg: "Thai Heart Association AFib CPG"
thaiCpgYear: 2022
lastReviewed: "2026-12-08"
nextReviewDue: "2027-12-08"
status: current
calculators: ["cha2ds2-va", "crcl"]
drugs: ["Metoprolol", "Diltiazem", "Verapamil", "Amiodarone", "Digoxin", "Apixaban", "Rivaroxaban", "Edoxaban", "Dabigatran", "Warfarin", "Enoxaparin"]
labs: ["12-lead ECG", "TSH / Free T4", "Electrolytes (K, Mg)", "BUN/Cr", "CBC", "LFT", "Echocardiogram"]
symptoms: ["palpitations", "dyspnea", "dizziness", "ใจสั่น", "เหนื่อยง่าย", "หน้ามืด", "ชีพจรเต้นไม่สม่ำเสมอ"]
summary: "แนวทางจัดการ AFib with RVR (Unstable → Synchronized Cardioversion vs Stable Rate Control), การประเมิน Stroke ด้วย CHA₂DS₂-VA (ไม่คิดเพศแล้ว!) และการเลือก DOAC vs Warfarin ตาม 2024 ESC AF-CARE Guideline"
changelog:
  - year: 2024
    summary: "ESC 2024 AFib Guideline เปิดตัวกรอบ AF-CARE และเปลี่ยนคะแนนประเมินความเสี่ยง Stroke เป็น CHA₂DS₂-VA (ตัดคะแนนเพศหญิง 'Sc' ออก! ≥2 = Class I OAC, 1 = Class IIa OAC) พร้อมย้ำการควบคุมโรคร่วม (Comorbidities) เป็นอันดับแรก"
references:
  - title: "2024 ESC Guidelines for the Management of Atrial Fibrillation (AF-CARE)"
    org: "ESC"
    year: 2024
    url: "https://academic.oup.com/eurheartj"
  - title: "2023 ACC/AHA/ACCP/HRS Guideline for the Diagnosis and Management of Atrial Fibrillation"
    org: "ACC / AHA"
    year: 2023
    url: "https://www.jacc.org/"
---

## Red Flags & Immediate Stabilization

- **Hemodynamically Unstable AFib with RVR** (Hypotension/Shock, Altered mental status, Ischemic chest pain, Acute pulmonary edema จากอัตราเต้นหัวใจที่เร็วมาก):
  - **Synchronized Electrical Cardioversion ทันที!** (Biphasic **120–200 J**, ให้ procedural sedation หากผู้ป่วยยังรู้สึกตัว)
- **ห้ามใช้ AV Nodal Blockers (Beta-blocker, Diltiazem, Verapamil, Digoxin, Amiodarone)** ใน **Pre-excited AFib (WPW Syndrome — Irregularly irregular WIDE-complex tachycardia ที่เร็วมาก > 200/min!)** → เสี่ยงกระตุ้นให้เกิด **VF arrest ทันที!** ให้ทำ **Synchronized Cardioversion** หรือให้ **IV Procainamide / Ibutilide**
- **Secondary AFib RVR (เช็กสาเหตุซ่อนเร้นก่อนกด HR!)**: Sepsis, Dehydration, PE, GI Bleeding, Thyrotoxicosis, Alcohol withdrawal — หาก AFib RVR เป็น compensatory response ต่อ Septic shock/Hypovolemia การรีบอัด IV Diltiazem/Beta-blocker จะทำให้ความดันตกฮวบ! **รักษาต้นเหตุก่อน!**

## Diagnostic Criteria & Differential Diagnosis

### 1. 12-Lead ECG Criteria
- **Irregularly irregular R-R intervals** + **ไม่มี P wave ชัดเจน** (เห็น fibrillatory waves)
- แบ่งชนิด: **Paroxysmal** (หายเอง/แก้ได้ใน ≤ 7 วัน), **Persistent** (> 7 วัน), **Long-standing persistent** (> 1 ปี), **Permanent** (ตกลงไม่ทำ rhythm control)

### 2. กรอบการดูแล "AF-CARE" (ESC 2024)
- **C** — **Comorbidity** and risk factor management (คุม HTN, HF, DM, Obesity, OSA, งดเหล้า)
- **A** — **Avoid** stroke and thromboembolism (ประเมินด้วย **CHA₂DS₂-VA**!)
- **R** — **Reduce** symptoms by Rate and Rhythm control
- **E** — **Evaluation** and dynamic reassessment

## Lab & Imaging Workup

- [ ] **12-Lead ECG** — ยืนยัน AFib, วัด Ventricular rate, ตรวจหา Pre-excitation (Delta wave), Ischemia หรือ LVH
- [ ] **TSH & Free T4** — คัดกรอง **Hyperthyroidism / Thyrotoxicosis** ในผู้ป่วย New-onset AFib ทุกราย!
- [ ] **Electrolytes (K⁺, Mg²⁺)** — แก้ K⁺ > 4.0 และ Mg²⁺ > 2.0 เพื่อลดความไวของหัวใจห้องบน
- [ ] **CBC, BUN/Cr (คำนวณ CrCl), LFT, Coagulogram** — ประเมิน Bleeding risk และเลือกขนาดยา DOAC / Warfarin
- [ ] **Transthoracic Echocardiogram (TTE)** — ดู LVEF (กำหนดเลือกยา Rate control!), ขนาด LA, และคัดกรอง **Valvular AFib** (Moderate-to-severe Mitral Stenosis / Mechanical valve)

## Treatment & Practical Order Set

### 1. Acute Rate Control (Hemodynamically Stable AFib with RVR)
> **เป้าหมาย HR**: Lenient target **< 110 bpm** ในเบื้องต้น (หรือ < 80 bpm หากยังมีอาการเหนื่อย/ใจสั่น)

| กลุ่มผู้ป่วย | ยาแนะนำ (Adult) | ขนาดยาและข้อควรระวัง |
|---|---|---|
| **LVEF ปกติ (≥ 40%)** *(ไม่มี ADHF)* | **IV Metoprolol** หรือ **IV Diltiazem** *(หรือ IV Verapamil)* | - **Metoprolol**: 2.5–5 mg IV over 2 min ซ้ำได้ทุก 5 นาที (max 15 mg) → เปลี่ยนเป็น PO<br>- **Diltiazem**: 0.25 mg/kg IV (ทั่วไป 15–20 mg) over 2 min → drip 5–15 mg/hr *(ห้ามใช้ใน HFrEF!)* |
| **HFrEF (LVEF < 40%) / ADHF** | **Digoxin** หรือ **IV Amiodarone** *(หรือ Low-dose Beta-blocker เมื่อแห้งดีแล้ว)* | - **Digoxin**: 0.25–0.5 mg IV/PO load (ห้ามใช้เดี่ยวในคนกระฉับกระเฉงเพราะคุมตอนออกแรงไม่ได้)<br>- **Amiodarone**: **150 mg IV over 10 min** → 1 mg/min × 6h → 0.5 mg/min × 18h *(ระวัง! อาจทำให้เกิด Cardioversion → เสี่ยง Stroke หากเป็น > 48 ชม. และไม่ได้กิน OAC!)* |
| **Thyrotoxicosis-induced AFib** | **Propranolol** (ลด HR + ยับยั้ง T4→T3) | Propranolol 20–40 mg PO q6–8h + Antithyroid drug |

### 2. Anticoagulation (Stroke Prevention — ESC 2024 `CHA₂DS₂-VA`)
- **CHA₂DS₂-VA ≥ 2**: **Class I** — แนะนำ OAC ทุกราย
- **CHA₂DS₂-VA = 1**: **Class IIa** — ควรพิจารณา OAC
- **CHA₂DS₂-VA = 0**: ไม่ต้องให้ OAC (และ **ห้ามให้ Aspirin แทน OAC!**)
- **ห้ามใช้ DOAC (ต้องใช้ Warfarin เท่านั้น!)**: **Mechanical Heart Valve** และ **Moderate-to-Severe Mitral Stenosis (Rheumatic)**!

| ยา Anticoagulant | ขนาดยามาตรฐาน | เกณฑ์ลดขนาดยา (Renal / Age / Weight) |
|---|---|---|
| **Apixaban** | **5 mg PO BID** | ลดเหลือ **2.5 mg BID** เมื่อมี **≥ 2 ใน 3 ข้อ**: อายุ ≥ 80 ปี, นน. ≤ 60 kg, SCr ≥ 1.5 mg/dL *(ใช้ได้ถึง CrCl ≥ 15)* |
| **Rivaroxaban** | **20 mg PO OD (พร้อมอาหารเย็น!)** | **CrCl 15–49**: ลดเหลือ **15 mg OD**; ห้ามใช้หาก CrCl < 15 |
| **Edoxaban** | **60 mg PO OD** | ลดเหลือ **30 mg OD** หาก CrCl 15–50, นน. ≤ 60 kg หรือได้ P-gp inhibitor *(ระวังประสิทธิภาพลดลงหาก CrCl > 95)* |
| **Dabigatran** | **150 mg PO BID** | ลดเหลือ **110 mg BID** (อายุ ≥ 80 หรือเสี่ยงเลือดออก); ห้ามใช้หาก **CrCl < 30** |
| **Warfarin** *(ใช้บ่อยสุดในไทย)* | เริ่ม 2–3 mg OD ปรับตาม INR | เป้าหมาย **INR 2.0 – 3.0** (Time in Therapeutic Range ≥ 70%) |

### 3. กฎการ Cardioversion ที่ปลอดภัย (48-Hour Rule)
- **Duration < 48 ชม.** (มั่นใจเวลาเริ่มจริงและไม่มีความเสี่ยงสูง): สามารถทำ Cardioversion ได้พร้อมให้ Heparin/DOAC ทันทีและกิน OAC ต่ออย่างน้อย 4 สัปดาห์
- **Duration ≥ 48 ชม. หรือไม่ทราบเวลาเริ่ม**: ต้องให้ **Therapeutic OAC นาน ≥ 3 สัปดาห์ก่อน** ทำ Cardioversion **หรือ** ทำ **TEE เพื่อยืนยันว่าไม่มี LA appendage thrombus** ก่อนทำ + ให้ OAC ต่อ ≥ 4 สัปดาห์หลังทำ!

## Disposition & Follow-up

- **ICU / CCU**: Unstable AFib, AFib ร่วมกับ ACS/ADHF รุนแรง หรือต้องหยดยา IV antiarrhythmic ต่อเนื่อง
- **OPD**: Stable AFib ที่คุม HR < 110 bpm ได้ด้วยยากิน ไม่มีอาการหน้ามืด/เจ็บหน้าอก และวางแผน OAC ชัดเจนแล้ว นัด Echo + ติดตาม INR/CrCl ใน 1–2 สัปดาห์

## What's New & Changelog

- **ESC 2024 AFib Guidelines**:
  - **CHA₂DS₂-VA (Sexless Score)**: ตัดปัจจัยเพศหญิง (Sc) ออก เพื่อให้เกณฑ์ตัดสินใจ OAC ชัดเจนและเท่าเทียมกันทั้งชายและหญิง (`≥ 2` = Class I, `1` = Class IIa)
  - **AF-CARE Framework**: ยกระดับการจัดการโรคร่วม (Comorbidities — ลดน้ำหนัก คุมความดัน คุมเบาหวาน หยุดแอลกอฮอล์) เป็นหัวใจอันดับแรก
  - **Early Rhythm Control** (EAST-AFNET 4): พิจารณา Rhythm control (Antiarrhythmic หรือ Catheter ablation) ตั้งแต่ปีแรกที่วินิจฉัยในผู้ป่วยที่มีอาการหรือมี HFrEF เพื่อลด CV events

## Thai CPG & Local Context

- **Rheumatic Mitral Stenosis ยังพบได้ในไทย**: ก่อนสั่ง DOAC ในผู้ป่วย AFib ไทย ควรตรวจร่างกายฟังเสียง Diastolic rumbling murmur และทำ **Echocardiogram** เพื่อยืนยันว่าไม่มี Moderate-to-severe MS (หากมีต้องใช้ **Warfarin** เท่านั้น!)
- **Warfarin Clinic & ยาตีกัน**: ใน รพ.ภาครัฐที่ผู้ป่วยใช้ Warfarin เป็นหลัก ต้องเน้นสอนผู้ป่วยหลีกเลี่ยง **ยาสมุนไพร/ยาชุด/NSAIDs** และกินผักใบเขียวในปริมาณสม่ำเสมอ

## Clinical Pearls & Pitfalls

- **Pearl**: เจอผู้ป่วย **AFib with RVR + ขาบวม/ฟังปอดมี rales (สงสัย HFrEF)** → **ห้ามฉีด IV Diltiazem/Verapamil!** เพราะเป็น negative inotrope จะทำให้เกิด Cardiogenic shock! เลือก **Digoxin** หรือ **Amiodarone** (พร้อมขับปัสสาวะ) แทน
- **Pitfall 1**: สั่ง **IV Amiodarone** เพื่อคุม Rate ในผู้ป่วย AFib ที่เป็นมานานกว่า 48 ชม. และไม่ได้กิน OAC → Amiodarone อาจทำให้หัวใจกลับมาเต้น Sinus Rhythm เองและดีดลิ่มเลือดไปอุดตันสมอง (Cardioembolic Stroke)!
- **Pitfall 2**: ลดขนาดยา **Apixaban เหลือ 2.5 mg BID** ทั้งที่ผู้ป่วยมีแค่ 1 ใน 3 เกณฑ์ (เช่น อายุ 82 ปีอย่างเดียว นน. 70 kg, Cr 0.9) → Under-dosing DOAC เพิ่มความเสี่ยง Stroke อย่างมากโดยไม่ได้ลดเลือดออก!
