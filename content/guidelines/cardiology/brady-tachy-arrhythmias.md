---
id: brady-tachy-arrhythmias
slug: brady-tachy-arrhythmias
title: "Acute Arrhythmias: SVT, VT & Symptomatic Bradycardia (ACLS 2025)"
titleTh: "ภาวะหัวใจเต้นผิดจังหวะเฉียบพลัน (เต้นเร็วและเต้นช้าแบบมีชีพจร)"
specialty: cardiology
aliases: ["ACLS", "SVT", "PSVT", "VT", "Ventricular Tachycardia", "Bradycardia", "AV Block", "Adenosine", "Atropine", "Cardioversion", "หัวใจเต้นเร็ว", "หัวใจเต้นช้า"]
setting: ["ER", "IPD", "ICU"]
urgency: emergency
guidelineOrg: "AHA (2025 ACLS Guidelines)"
guidelineYear: 2025
thaiCpg: "Thai Resuscitation Council (TRC) ACLS CPG"
thaiCpgYear: 2023
lastReviewed: "2026-12-13"
nextReviewDue: "2027-12-08"
status: current
calculators: []
drugs: ["Atropine (1.0 mg IV!)", "Dopamine", "Epinephrine", "Adenosine (6 → 12 mg)", "Amiodarone", "Procainamide", "Magnesium Sulfate (Torsades)", "Verapamil / Diltiazem", "Metoprolol"]
labs: ["12-lead ECG (ก่อนและหลังแก้จังหวะหัวใจ!)", "Continuous Cardiac Monitor + Defibrillator Pads", "Electrolytes (K+, Mg2+, Ca2+)", "hs-Troponin (ประเมิน Ischemia)", "TSH", "Drug Levels / Review (Digoxin, Beta-blocker, CCB, QT-prolonging drugs)"]
symptoms: ["palpitations", "dizziness", "syncope", "chest pain", "hypotension", "dyspnea", "ใจสั่นมาก", "หน้ามืดเป็นลม", "ชีพจรเต้นช้ามาก", "เจ็บหน้าอก", "ช็อก"]
summary: "คู่มืออยู่เวร ACLS 2025 สำหรับหัวใจเต้นผิดจังหวะแบบมีชีพจร: Symptomatic Bradycardia (Atropine 1.0 mg IV → อย่ารอช้าเริ่ม TCP/Epi/Dopamine!), Unstable Tachycardia (Synchronized Cardioversion ≥200 J ใน AF/AFlutter), Stable SVT (Modified Valsalva → Adenosine 6→12 mg) และ Wide-Complex VT"
changelog:
  - year: 2025
    summary: "2025 AHA ACLS Guidelines Update: คงขนาดเริ่มต้น Atropine 1.0 mg IV (q3–5min max 3 mg) พร้อมย้ำไม่ชะลอ Transcutaneous Pacing / Epi / Dopamine หากไม่ตอบสนอง, แนะนำ First-shock energy สูงขึ้น (≥200 J) สำหรับ Synchronized Cardioversion ใน AFib/AFlutter, และเน้นแยก Causative vs Secondary Arrhythmia (เช่น Sepsis/Hypovolemia/Hyperkalemia)"
references:
  - title: "2025 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care (Adult ACLS)"
    org: "AHA / Circulation"
    year: 2025
    url: "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines"
sources:
  - id: aha-acls-2025
    label: "AHA ACLS 2025"
    org: "American Heart Association"
    year: 2025
    title: "2025 AHA Guidelines for CPR and Emergency Cardiovascular Care (Adult ACLS)"
    url: "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines"
    region: international
  - id: trc-th
    label: "Thai Resuscitation Council"
    org: "TRC (คณะกรรมการมาตรฐานการช่วยชีวิต)"
    year: 2023
    title: "Thai Resuscitation Council ACLS Recommendations"
    url: "https://www.thaiheart.org/"
    region: thai
---

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **วินิจฉัยจากอะไร**: **12-Lead ECG** ร่วมกับประเมิน **5 สัญญาณ Unstable** (SBP < 90, ซึม, เจ็บหน้าอกขาดเลือด, น้ำท่วมปอด, Syncope) และแยก Primary vs Secondary Arrhythmia (เช่น Sepsis, Hyperkalemia)
- **ค่า Cutoff ยืนยันโรค**:
  - **Symptomatic Bradycardia**: **HR < 50 bpm** ร่วมกับอาการ Unstable (ตรวจเช็ก PR > 0.20s, Mobitz II dropped QRS, 3rd-degree AV dissociation)
  - **Tachyarrhythmia**: **HR ≥ 150 bpm** แยก **Narrow (`QRS < 0.12s`)** vs **Wide (`QRS ≥ 0.12s`)** และ Regular vs Irregular พร้อมตรวจ **QTc ≥ 500 ms** (Torsades)

### 1. เกณฑ์วินิจฉัย ECG: Bradycardia & AV Block (HR < 50 bpm)
| ชนิดของ Bradycardia / AV Block | เกณฑ์ ECG ชัดเจน | การตอบสนองต่อ Atropine / แนวทาง |
|---|---|---|
| **Sinus Bradycardia** | HR < 50 bpm, P wave ปกติก่อนทุก QRS (PR 0.12–0.20s) | ตอบสนองดีต่อ Atropine 1.0 mg IV; หาสาเหตุรอง (ยา, Hypothyroid, High ICP) |
| **1st-Degree AV Block** | PR interval คงที่ **> 0.20 sec** ทุก beat ไม่มี dropped QRS | มักไม่มีอาการ ติดตามและทบทวนยา |
| **2nd-Degree Mobitz Type I (Wenckebach)** | PR ยาวขึ้นเรื่อยๆ จน QRS หาย 1 beat (AV node level) | มักตอบสนองต่อ Atropine หากมีอาการ |
| **2nd-Degree Mobitz Type II** | PR คงที่แต่มี **Dropped QRS กะทันหัน** (Infranodal / His-Purkinje) | เสี่ยงกลายเป็น Complete AV Block สูง และมักไม่ตอบสนองต่อ Atropine ควรเตรียม **TCP / TVP** ทันที |
| **3rd-Degree (Complete) AV Block** | **AV Dissociation** สมบูรณ์ (P และ QRS เต้นแยกกัน; Escape rate 20–40 bpm) | ไม่ควรรอ Atropine ครบ 3 เข็ม ให้เริ่ม **TCP หรือ Epi/Dopamine** และเตรียมใส่ Pacemaker |

### 2. การจำแนก Tachycardia (HR ≥ 150 bpm) ด้วย 12-Lead ECG
| ลักษณะ QRS & Rhythm | เกณฑ์ ECG สำคัญ | โรคที่พบบ่อยที่สุด | การรักษา First-Line (Stable) |
|---|---|---|---|
| **Narrow (`< 0.12s`) + Regular** | QRS < 120 ms, R–R สม่ำเสมอ | **SVT (AVNRT / AVRT)**, Atrial Flutter (2:1 block, HR ~150) | **Modified Valsalva** → **Adenosine 6 → 12 mg** |
| **Narrow (`< 0.12s`) + Irregular** | QRS < 120 ms, R–R ไม่สม่ำเสมอ | **Atrial Fibrillation**, MAT, AFlutter variable block | Rate control (**Metoprolol / Diltiazem**; หรือ Digoxin/Amiodarone ใน HFrEF) |
| **Wide (`≥ 0.12s`) + Regular** | QRS ≥ 120 ms, Uniform morphology | **Monomorphic VT (80%+)**, SVT with aberrancy | **IV Amiodarone 150 mg** หรือ **Procainamide** ± Cardioversion |
| **Wide (`≥ 0.12s`) + Irregular (Long QTc)** | Twisting QRS axis, Baseline **QTc ≥ 500 ms** (ชาย >450, หญิง >460 ms) | **Torsades de Pointes** (Polymorphic VT) | **IV MgSO₄ 2 g** + K⁺ > 4.0 + หยุดยาที่ยืด QTc |
| **Wide (`≥ 0.12s`) + Irregular (WPW)** | Beat-to-beat QRS width ต่างกัน, HR > 200 bpm | **Pre-excited AFib (WPW)** | **Synchronized Cardioversion** หรือ **Procainamide** *(หลีกเลี่ยง AV nodal blockers)* |

### 3. แผนผังการวินิจฉัยและกู้ชีพ (ACLS 2025 Pulse Arrhythmia Flowchart)
```mermaid
flowchart TD
    A["Pulse Present + Arrhythmia on 12-Lead ECG"] --> B{"Primary Cause or Secondary like Sepsis / HyperK?"}
    B -->|"Secondary"| C["Treat Underlying Cause First e.g. Ca Gluconate for K > 6.5"]
    B -->|"Primary"| D{"HR < 50 Bradycardia or HR >= 150 Tachycardia?"}
    D -->|"Bradycardia < 50"| E{"5 Unstable Signs?"}
    E -->|"No"| F["Monitor + Review Drugs + Check Troponin / K+"]
    E -->|"Yes"| G["Atropine 1.0 mg IV q3-5min max 3 mg"]
    G --> H{"Response? Caution in Mobitz II / 3rd AVB"}
    H -->|"No"| I["Start TCP or Epinephrine / Dopamine Drip + Consult TVP"]
    D -->|"Tachycardia >= 150"| J{"5 Unstable Signs?"}
    J -->|"Yes"| K["Synchronized Cardioversion >= 200 J AFib / 100 J VT"]
    J -->|"No"| L{"QRS Width >= 0.12 sec?"}
    L -->|"Narrow < 0.12s"| M{"Regular Rhythm?"}
    M -->|"Regular"| N["Modified Valsalva -> Adenosine 6 mg -> 12 mg IV"]
    M -->|"Irregular"| O["AFib Rate Control: Metoprolol / Diltiazem"]
    L -->|"Wide >= 0.12s"| P{"Regular Monomorphic or Irregular Polymorphic?"}
    P -->|"Regular VT"| Q["Amiodarone 150 mg IV or Procainamide"]
    P -->|"Irregular Long QTc"| R["IV MgSO4 2 g + Stop QT Drugs"]
```

### 4. แยก Causative vs Secondary Arrhythmia (AHA 2025 Emphasis)
- **Sinus Tachycardia** (จาก Sepsis, เลือดออก, PE, ปวด, ขาดน้ำ, ไข้): ไม่ควรทำ Cardioversion ให้รักษาที่สาเหตุหลัก
- **Hyperkalemia (`K⁺ > 6.5 mEq/L`)**: ก่อให้เกิดได้ทั้ง Severe Bradycardia / AV Block และ Wide-complex Sine-wave Tachycardia ควรฉีด **10% Calcium Gluconate** ทันที
- **Drug Overdose**: Beta-blocker, CCB หรือ Digoxin พิจารณา Specific Antidote (Glucagon / High-dose Insulin / Calcium / Digibind)

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **12-Lead ECG (STAT + Rhythm Strip ขณะทำ Valsalva / ฉีด Adenosine / หลัง Cardioversion)** — แยก Narrow (< 0.12s) vs Wide (≥ 0.12s), วัด **QTc** (≥ 500 ms เสี่ยง Torsades) และคัดกรอง **STEMI**
- [ ] **Continuous Cardiac Monitor + Defibrillator Pads** — ติดพร้อมใช้งานในราย HR < 50 หรือ ≥ 150 bpm

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **Electrolytes (K⁺, Mg²⁺, Ca²⁺)** — Rule out Hyperkalemia (`K⁺ > 6.5 mEq/L`) และคง **K⁺ > 4.0 mEq/L**, **Mg²⁺ > 2.0 mg/dL** ใน Arrhythmia ทุกราย
- [ ] **hs-Troponin** — คัดกรอง **Inferior STEMI** (RCA occlusion มักมาด้วย Complete AV Block / Sinus Bradycardia) หรือ MI ที่กระตุ้น VT

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **BUN / Cr (CrCl) + Medication Review** — ตรวจการสะสมของ **Digoxin, Atenolol, Diltiazem/Verapamil** และยาที่ยืด QTc (Macrolides, Haloperidol, Ondansetron)
- [ ] **TSH / Free T4** — คัดกรอง Thyrotoxicosis ใน SVT/AFib และ Hypothyroidism ใน Bradycardia
- [ ] **Digoxin Level (เมื่อใช้ยาอยู่)** — คัดกรอง Digoxin toxicity (Therapeutic 0.5–0.9 ng/mL; > 2.0 ng/mL เป็นพิษชัด)

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **แยก Primary vs Secondary Arrhythmia**: หากเป็น Sinus tachycardia จาก Sepsis/Hypovolemia/Pain หรือ Wide-complex จาก **Hyperkalemia (`K⁺ > 6.5`)** ให้แก้ต้นเหตุและฉีด **10% Calcium Gluconate** ก่อน
- **Unstable Tachycardia (5 สัญญาณ Unstable)**: ทำ **Synchronized Cardioversion** ทันที (AHA 2025: AFib/AFlutter **≥ 200 J** Biphasic; SVT 50–100 J; Monomorphic VT 100 J; Unstable Polymorphic VT ใช้ **Unsynchronized Defibrillation 200 J**)
- **Unstable Bradycardia (`HR < 50 bpm`)**: ฉีด **Atropine 1.0 mg IV push** ทันที หากเป็น **Mobitz Type II / 3rd-degree AV Block** หรือไม่ตอบสนองใน 3–5 นาที ไม่ควรรอ Atropine ครบ 3 เข็ม ให้เริ่ม **TCP** หรือ **Epinephrine/Dopamine drip** ทันที

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
#### 2.1 Symptomatic Bradycardia Order Set (AHA ACLS 2025)
| การรักษา (Therapy) | ระดับการเลือก (Line) | ขนาดยา / วิธีทำ (Adult) | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวัง / ข้อห้าม |
|---|---|---|---|---|
| Atropine IV | 1st-Line | **1.0 mg IV bolus** ซ้ำทุก 3–5 นาที (**max 3.0 mg**) | **Sinus bradycardia / Mobitz Type I** (AV nodal level) | มักไม่ได้ผลใน Mobitz II / 3rd-degree AV block; ห้ามใช้ในผู้ป่วยปลูกถ่ายหัวใจ |
| Epinephrine IV Drip | 2nd-Line / Alternative | **2–10 mcg/min** IV titrate | ระหว่างเตรียม TCP/TVP หรือผู้ป่วยช็อก/ความดันต่ำมาก | ระวัง Tachyarrhythmia และ Myocardial ischemia ในผู้ป่วย CAD |
| Dopamine IV Drip | 2nd-Line / Alternative | **5–20 mcg/kg/min** IV titrate | ทางเลือกเมื่อต้องการทั้งเพิ่ม HR และความดันโลหิต | เสี่ยง Ventricular arrhythmia สูงกว่า Epinephrine ในผู้สูงอายุ/ACS |

#### 2.2 Stable Tachycardia Order Set (AHA ACLS 2025)
| ยา (Drug) | ระดับการเลือก (Line) | ขนาดยาและวิธีให้ (Adult) | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวัง / ทางเลือกกรณีแพ้หรือมีข้อห้าม |
|---|---|---|---|---|
| Adenosine IV | 1st-Line Drug (Stable SVT) | **6 mg Rapid IV push** → หากไม่หายใน 1–2 นาที ให้ **12 mg** (ซ้ำ 12 mg ได้ 1 ครั้ง) + Flush NSS 20 mL ทันที | **Stable Regular Narrow SVT** ที่ไม่หายหลัง Valsalva | ลดเริ่ม **3 mg** หากฉีด Central line หรือกิน Dipyridamole/Carbamazepine; ระวัง/หลีกเลี่ยงใน Severe Asthma (เปลี่ยนเป็น IV Diltiazem/Verapamil) |
| Diltiazem / Verapamil IV | 2nd-Line (Alternative หากแพ้/ห้ามใช้ Adenosine) | Diltiazem 0.25 mg/kg IV หรือ Verapamil 2.5–5 mg IV over 2 min | Stable Narrow SVT ที่ดื้อ Adenosine หรือมี **Severe Asthma** (เฉพาะ LVEF ≥ 40%) | ห้ามใช้ใน Wide-complex tachycardia, WPW, หรือ HFrEF (< 40%) |
| Metoprolol IV | 2nd-Line (Alternative SVT) | 2.5–5 mg IV over 2 min ซ้ำ q5min (max 15 mg) | Stable Narrow SVT/AFib ที่ไม่มี ADHF หรือ Asthma | ระวัง Hypotension และ Bradycardia |
| Amiodarone IV | 1st-Line (Stable Monomorphic VT) | **150 mg IV over 10 min** → 1 mg/min × 6 ชม. → 0.5 mg/min × 18 ชม. | **Stable Monomorphic VT** โดยเฉพาะผู้ป่วย **HFrEF / Structural heart disease** | ซ้ำ 150 mg ได้หาก VT กลับมา; ห้ามใช้ใน **Torsades de Pointes (Long QTc)** |
| Procainamide IV | 1st-Line Alternative (Stable VT / WPW) | **20–50 mg/min** (max 17 mg/kg) → Maintenance 1–4 mg/min | Stable Monomorphic VT (LVEF ปกติ) และ **Stable Pre-excited AFib (WPW)** | หลีกเลี่ยงใน QTc ยาว หรือ HFrEF; หยุดหาก QRS กว้างขึ้น > 50% หรือ BP ตก |
| 50% Magnesium Sulfate (MgSO₄) | 1st-Line (Torsades de Pointes) | **2 g IV over 5–15 min** (+ ดัน K⁺ > 4.0 + หยุดยาที่ยืด QTc) | **Polymorphic VT with Long QTc (Torsades de Pointes)** แม้ค่า Mg²⁺ ในเลือดปกติ | ระวังความดันตก/กดการหายใจใน **CKD รุนแรง** (ตรวจ DTR) |

### 3. Non-Pharmacologic & Procedures
- **Modified Valsalva Maneuver (1st-Line Stable SVT)**: ให้ผู้ป่วยนั่งเป่า Syringe 10 mL นาน 15 วินาที แล้วเอนนอนราบทันทีพร้อมยกขา 45° นาน 15 วินาที (หยุด SVT ได้ ~43% ตาม REVERT Trial)
- **Transcutaneous Pacing (TCP)**: ติด Pads → ตั้ง Rate **70–80 bpm** → เพิ่ม mA จนได้ Electrical และ **Mechanical Capture** (คลำชีพจร Femoral/Carotid ยืนยันเสมอ) พร้อมให้ Analgesia/Sedation ขนาดน้อย (Fentanyl/Midazolam) และเตรียมใส่ TVP
- **Specialist Consultation**: ปรึกษา Cardiology เพื่อพิจารณา **Permanent Pacemaker** (Mobitz II / Complete AVB), **ICD** (Brugada / VT), หรือ **Catheter Ablation** (Recurrent SVT)

### 4. Supportive Care
- **Electrolyte Optimization**: รักษา **K⁺ > 4.0 mEq/L** และ **Mg²⁺ > 2.0 mg/dL** เสมอ และหยุดยาที่ยืด QTc
- **Oxygen & Sedation**: ให้ O₂ เมื่อ Hypoxemia และให้ Procedural sedation สั้นๆ ก่อน Synchronized Cardioversion หากผู้ป่วยยังรู้สึกตัวดี (ไม่ควรชะลอหากใกล้ Arrest)

### 5. Monitoring & Lab Follow-up
- **Continuous ECG & Rhythm Strip**: บันทึก 12-Lead ECG ก่อน-ระหว่าง-หลังทำ Valsalva / ฉีด Adenosine / Cardioversion (และเช็ก Brugada pattern หลังพ้นวิกฤต)
- **Troponin & Drug Levels**: ติดตาม hs-cTn (Rule out Inferior STEMI ใน Complete AVB), ระดับ **Digoxin (0.5–0.9 ng/mL; > 2.0 เป็นพิษ)** และ **QTc** ต่อเนื่อง

## Disposition & Follow-up

- **CCU / ICU**: Unstable arrhythmia ทุกราย, Sustained VT, Mobitz Type II / Complete AV Block (รอใส่ Permanent Pacemaker), หรือ Torsades de Pointes
- **OPD (Uncomplicated SVT ที่กลับมาเป็น Sinus Rhythm ปกติ)**: สังเกตอาการ 1–2 ชม., สอนวิธีทำ Valsalva, แนะนำเลี่ยงคาเฟอีน/แอลกอฮอล์ และนัด Cardiology พิจารณา **Catheter Ablation** หากเป็นซ้ำบ่อย

## Red Flags & Immediate Stabilization

- **ประเมินความคงที่ทางระบบไหลเวียนโลหิตเป็นอันดับแรก (Stable vs Unstable)**
  - **5 สัญญาณ Unstable (จากภาวะหัวใจเต้นผิดจังหวะโดยตรง)**:
    1. **Hypotension / Shock** (SBP < 90 mmHg, ปลายมือเท้าเย็น)
    2. **Altered Mental Status** (ซึม สับสน)
    3. **Ischemic Chest Discomfort** (เจ็บหน้าอกขาดเลือด)
    4. **Acute Heart Failure** (น้ำท่วมปอด หอบเหนื่อย)
    5. **Syncope / Pre-syncope**
- **Unstable Tachycardia** (HR มัก ≥ 150/min): ทำ **Synchronized Cardioversion** ทันที *(ให้ Sedation ระยะสั้นได้หากผู้ป่วยยังรู้สึกตัวดี แต่ไม่ควรหน่วงเวลาหากเสี่ยงหัวใจหยุดเต้น)*
  - **AHA 2025 Energy**: **AFib / Atrial Flutter** แนะนำเริ่ม **`≥ 200 J` Biphasic**; Regular Narrow (SVT) เริ่ม 50–100 J; Monomorphic VT เริ่ม 100 J; **Polymorphic VT (Unstable)** ใช้ **Unsynchronized Defibrillation (200 J)**
- **Unstable / Symptomatic Bradycardia** (HR < 50/min): ฉีด **Atropine `1.0 mg` IV push** ทันที หากไม่ขึ้นใน 3–5 นาที หรือเป็น **Mobitz Type II / Complete (3rd-degree) AV Block** ไม่ควรรอ Atropine ครบ 3 เข็ม ให้เริ่ม **Transcutaneous Pacing [TCP]** หรือ **Epinephrine / Dopamine IV drip** ทันที
- **Wide-Complex Tachycardia (`QRS ≥ 0.12 sec` / 3 ช่องเล็ก)**: ให้วินิจฉัยเบื้องต้นเป็น **Ventricular Tachycardia (VT)** จนกว่าจะพิสูจน์ได้เป็นอย่างอื่น และหลีกเลี่ยง **Verapamil / Diltiazem** เพราะเสี่ยงเกิด VF arrest

## What's New & Changelog

- **AHA 2025 ACLS Guidelines**:
  - คงขนาด **Atropine 1.0 mg IV** (ปรับจาก 0.5 mg ในยุคเก่า) เพื่อให้ได้ผลต้าน vagal tone จริงและไม่เกิด paradoxical bradycardia
  - แนะนำ **Higher First-Shock Energy (≥ 200 J)** สำหรับ Synchronized Cardioversion ใน **AFib / Atrial Flutter** เพื่อเพิ่มโอกาสสำเร็จตั้งแต่ช็อกแรก
  - ย้ำความสำคัญของการแยก **Primary Arrhythmia vs Secondary Arrhythmia** เพื่อไม่ให้ช็อกไฟฟ้าผู้ป่วย Septic shock หรือ Hypovolemia ที่มี Sinus tachycardia

## Thai CPG & Local Context

- **เช็กภาวะ Brugada Pattern ในชายไทย**: หากผู้ป่วยชายไทยมาด้วย Syncope หรือ VT/VF และ ECG หลังพ้นวิกฤตพบ **Coved-type ST elevation ≥ 2 mm ใน V1–V2** ให้คิดถึง **Brugada Syndrome** (โรคไหลตาย) ควรหลีกเลี่ยงยาบางกลุ่ม รีบลดไข้ทันทีหากมีไข้เพราะไข้กระตุ้น VF และปรึกษา EP เพื่อใส่ ICD
- **Modified Valsalva**: ทำได้สะดวก ปลอดภัย และได้ผลดีใน ER รพช./รพท. ไทย แนะนำให้ลองทำก่อนเปิด Adenosine ใน SVT ที่อาการคงที่

## Clinical Pearls & Pitfalls

- **Pearl**: เมื่อพบ **Regular Narrow Tachycardia ที่ HR ~150 bpm** สม่ำเสมอ ไม่ควรด่วนสรุปว่าเป็น Sinus tachycardia หรือ SVT เพียงอย่างเดียว ควรสงสัย **Atrial Flutter with 2:1 AV Block** (Atrial rate 300 ÷ 2 = 150) การฉีด Adenosine จะช่วยชะลอ AV node ชั่วคราวจนเห็น **Sawtooth Flutter Waves** ชัดเจนขึ้น
- **Pitfall 1**: การประเมิน **Wide-Complex Tachycardia** ในผู้ป่วยที่มีประวัติ MI เก่าว่าเป็น SVT with aberrancy แล้วฉีด **IV Verapamil** อาจทำให้ความดันโลหิตต่ำรุนแรงและเข้าสู่ **VF Arrest** ได้
- **Pitfall 2**: เมื่อติด **Transcutaneous Pacing (TCP)** แล้วเห็น Pacing spike บนหน้าจอมอนิเตอร์ ต้องคลำชีพจร (**Femoral หรือ Carotid pulse**) ยืนยัน Mechanical capture เสมอ ไม่ควรดูจากหน้าจอเพียงอย่างเดียว
