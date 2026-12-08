---
id: acs
slug: acs
title: "Acute Coronary Syndrome (STEMI & NSTE-ACS)"
titleTh: "ภาวะกล้ามเนื้อหัวใจขาดเลือดเฉียบพลัน"
specialty: cardiology
aliases: ["ACS", "STEMI", "NSTEMI", "NSTE-ACS", "Unstable Angina", "MI", "Acute MI", "เจ็บหน้าอก", "กล้ามเนื้อหัวใจตาย"]
setting: ["ER", "IPD", "ICU"]
urgency: emergency
guidelineOrg: "ACC/AHA/ACEP/NAEMSP/SCAI & ESC"
guidelineYear: 2025
thaiCpg: "Thai Heart Association ACS Guideline"
thaiCpgYear: 2020
lastReviewed: "2026-12-08"
nextReviewDue: "2027-12-08"
status: current
calculators: ["heart-score", "crcl"]
drugs: ["Aspirin", "Ticagrelor", "Clopidogrel", "Prasugrel", "Enoxaparin", "UFH", "Fondaparinux", "Atorvastatin", "Rosuvastatin", "Nitroglycerin", "Tenecteplase", "Streptokinase"]
labs: ["12-lead ECG", "hs-cTnI", "hs-cTnT", "CBC", "Electrolytes", "BUN/Cr", "Lipid profile", "HbA1c", "CXR"]
symptoms: ["chest pain", "เจ็บหน้าอก", "แน่นหน้าอก", "เหนื่อย", "ใจสั่น", "เหงื่อแตก", "syncope"]
summary: "แนวทางประเมิน 12-lead ECG ภายใน 10 นาที, การให้ DAPT + Anticoagulant, และเกณฑ์ Primary PCI vs Fibrinolysis ตาม 2025 ACC/AHA ACS Guideline"
changelog:
  - year: 2025
    summary: "ACC/AHA 2025 รวม STEMI และ NSTE-ACS ไว้ในฉบับเดียว, อัปเกรด Intravascular Imaging (IVUS/OCT) เป็น Class I, ย้ำ Radial access และ Complete revascularization, และแนะนำ non-statin add-on เมื่อ LDL-C ≥ 70 mg/dL แม้ได้ max statin แล้ว"
  - year: 2023
    summary: "ESC 2023 รวม ACS เป็น continuum เดียวกัน, เน้น 0h/1h hs-cTn algorithm และไม่แนะนำ routine P2Y12 pretreatment ใน NSTE-ACS หากทำ early invasive ภายใน 24 ชม."
references:
  - title: "2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients With Acute Coronary Syndromes"
    org: "ACC/AHA"
    year: 2025
    url: "https://www.jacc.org/"
  - title: "2023 ESC Guidelines for the Management of Acute Coronary Syndromes"
    org: "ESC"
    year: 2023
    url: "https://academic.oup.com/eurheartj"
---

## Red Flags & Immediate Stabilization

- **Door-to-ECG ≤ 10 นาที**: ทำ 12-lead ECG ทันทีในผู้ป่วยเจ็บหน้าอกหรืออาการเทียบเท่า (anginal equivalent เช่น เหนื่อย จุกใต้ลิ้นปี่ หน้ามืด ในผู้สูงอายุ/เบาหวาน)
- **ห้ามให้ Nitroglycerin** หากมี **Inferior STEMI ร่วมกับ RV infarction** (ต้องทำ V3R–V4R เสมอ!), SBP < 90 mmHg, HR < 50 หรือ > 100/min หรือใช้ยา PDE-5 inhibitor (เช่น Sildenafil/Tadalafil) ใน 24–48 ชม.
- **Oxygen**: ให้เฉพาะเมื่อ `SpO₂ < 90%` หรือมีภาวะ respiratory distress เท่านั้น (ไม่ให้ routine O₂ ในผู้ป่วยที่ SpO₂ ปกติ เพราะเพิ่ม coronary vasoconstriction)
- **Cardiogenic Shock / Electrical Instability** (VT/VF, Complete AV block, Acute pulmonary edema): ติด defibrillator pads เตรียมพร้อมทันที, เปิด IV 2 เส้น และ Activate Cath Lab เร่งด่วน

## Diagnostic Criteria & Differential Diagnosis

### 1. STEMI Criteria (ต้องเปิดหลอดเลือดทันที)
- **ST-elevation ใหม่ที่ J-point ใน ≥ 2 contiguous leads**:
  - Leads V2–V3: ชาย ≥ 40 ปี `≥ 2.0 mm`, ชาย < 40 ปี `≥ 2.5 mm`, หญิงทุกอายุ `≥ 1.5 mm`
  - Leads อื่นๆ: `≥ 1.0 mm`
- **STEMI Equivalents (ห้ามพลาด!)**:
  - **Posterior MI**: ST-depression ≥ 0.5 mm ใน V1–V3 ร่วมกับ tall R wave → ทำ **V7–V9** (STE ≥ 0.5 mm)
  - **De Winter pattern**: Upsloping ST-depression + tall symmetric T wave ใน V1–V6 (LAD occlusion)
  - **New LBBB / Pacemaker rhythm** ที่เข้าเกณฑ์ **Modified Sgarbossa Criteria**

### 2. NSTE-ACS (NSTEMI vs Unstable Angina)
- อาการเจ็บหน้าอกลักษณะ ischemic ร่วมกับ ECG ปกติ / ST-depression / T-wave inversion
- แยก **NSTEMI** ด้วยการเพิ่มขึ้น/ลดลงของ **hs-cTn** (> 99th percentile URL) ตาม **0h/1h หรือ 0h/2h algorithm**

### Differential Diagnosis ที่อันตรายถึงชีวิต (Do Not Miss)
| ภาวะที่ต้องแยกออก | จุดสังเกตทางคลินิก / การตรวจแยก |
|---|---|
| **Acute Aortic Dissection** | เจ็บฉีกขาดทะลุหลังทันที, BP ต่างกัน > 20 mmHg ระหว่างแขน 2 ข้าง, Widened mediastinum → **ห้ามให้ Anticoagulant/Fibrinolytic เด็ดขาด!** ส่ง CTA chest |
| **Pulmonary Embolism (PE)** | เหนื่อยเฉียบพลัน, Hypoxemia, Tachycardia, S1Q3T3 → ประเมิน Wells PE / CTPA |
| **Tension Pneumothorax** | Breath sound ลดลงข้างเดียว, Trachea เบี่ยง, Hypotension → Needle decompression |
| **Pericarditis / Myocarditis** | เจ็บมากขึ้นเวลานอนหงาย ดีขึ้นเวลาโน้มตัวไปข้างหน้า, Diffuse concave STE + PR depression |

## Lab & Imaging Workup

- [ ] **12-Lead ECG (ภายใน 10 นาที)** — ทำซ้ำทุก 15–30 นาทีหากอาการยังไม่ทุเลา + ทำ **V3R–V4R** ใน Inferior MI และ **V7–V9** หากสงสัย Posterior MI
- [ ] **Serial High-Sensitivity Troponin (hs-cTnI/T)** — ตรวจที่ 0 ชม. และ 1–2 ชม. (อย่ารอผล Troponin ใน STEMI เพื่อตัดสินใจ Reperfusion!)
- [ ] **CBC + Platelet** — ตรวจ Baseline Hb/Plt ก่อนให้ DAPT และ Anticoagulant (เช็กภาวะซีดที่อาจเป็น Type 2 MI หรือเสี่ยงเลือดออก)
- [ ] **BUN / Cr / Electrolytes (Na, K, Mg)** — คำนวณ CrCl เพื่อปรับขนาด Enoxaparin และรักษา K⁺ > 4.0, Mg²⁺ > 2.0 เพื่อลด arrhythmia
- [ ] **Coagulogram (PT/INR, aPTT)** — จำเป็นโดยเฉพาะผู้ป่วยที่กิน Warfarin/DOAC หรือวางแผนให้ Fibrinolysis
- [ ] **Lipid Profile, FPG / HbA1c** — เจาะภายใน 24 ชม. แรกเพื่อวางแผน Lipid-lowering และคัดกรองเบาหวาน
- [ ] **Portable CXR** — ดู Pulmonary congestion และคัดกรอง Widened mediastinum (Aortic dissection) โดยต้องไม่ทำให้ Reperfusion ล่าช้า

## Treatment & Practical Order Set

### 1. Reperfusion Strategy ใน STEMI (Time is Muscle)
- **Primary PCI (Preferred)**: ทำได้ภายใน **≤ 90 นาที** (กรณีอยู่ รพ.ที่มี Cath Lab) หรือ **≤ 120 นาที** (กรณีส่งต่อจาก รพช./รพท.)
- **Fibrinolysis**: หากส่งไปทำ Primary PCI ไม่ทัน 120 นาที และไม่มีข้อห้าม → ให้ยาละลายลิ่มเลือดภายใน **≤ 30 นาที** (Door-to-needle) แล้วส่งต่อไปทำ **Pharmaco-invasive PCI** ภายใน 2–24 ชม.

### 2. Antithrombotic & Practical Order Set (Adult)
| ยา | ขนาดยา Loading → Maintenance | ข้อควรระวัง / บริบท รพ.ไทย |
|---|---|---|
| **Aspirin (ASA)** | **300–325 mg เคี้ยว** (non-enteric) → 81 mg OD | ให้ทันทีทุกรายที่ไม่มีข้อห้าม |
| **P2Y12 Inhibitor** | **Ticagrelor**: 180 mg → 90 mg BID *(Preferred ใน PCI)*<br>**Clopidogrel**: 300–600 mg → 75 mg OD *(ใช้ร่วมกับ Fibrinolysis: 300 mg; อายุ > 75 ปี ให้ 75 mg ไม่ต้อง load)* | ในไทยถ้าให้ Fibrinolysis ใช้ **Clopidogrel** (ห้าม load Ticagrelor พร้อม Fibrinolytic) |
| **Anticoagulant** | **Enoxaparin**: 1 mg/kg SC q12h *(STEMI <75y: 30 mg IV bolus + 1 mg/kg SC; ≥75y: ไม่ bolus, 0.75 mg/kg SC q12h)*<br>**UFH**: 60 U/kg IV (max 4,000 U) → 12 U/kg/hr (max 1,000 U/hr)<br>**Fondaparinux**: 2.5 mg SC OD *(NSTE-ACS conservative)* | **CrCl < 30**: Enoxaparin ลดเหลือ 1 mg/kg SC **q24h** (หรือเปลี่ยนเป็น UFH); ห้ามใช้ Fondaparinux หาก CrCl < 20 |
| **High-Intensity Statin** | **Atorvastatin 40–80 mg** OD หรือ **Rosuvastatin 20–40 mg** OD | เริ่มทันทีทุกราย เป้าหมาย LDL-C < 55 mg/dL (ESC) หรือเพิ่ม non-statin หาก ≥ 70 mg/dL (ACC/AHA 2025) |
| **Anti-ischemic** | **Isordil (ISDN) 5 mg SL** q5min (max 3 doses) หรือ **NTG IV drip** 5–10 mcg/min titrate<br>**Morphine 2–4 mg IV** เฉพาะเมื่อปวดรุนแรงไม่หายด้วย NTG | ระวัง Hypotension และ RV infarction; หลีกเลี่ยง routine Morphine เพราะชะลอการดูดซึม P2Y12 |
| **PPI (GI Protection)** | **Omeprazole 20–40 mg** หรือ **Pantoprazole 40 mg** OD | แนะนำทุกรายที่ได้ DAPT และมีความเสี่ยงเลือดออกทางเดินอาหาร *(เลี่ยง Omeprazole คู่ Clopidogrel → เลือก Pantoprazole/Rabeprazole)* |
| **Beta-Blocker / ACEi** | เริ่มภายใน 24 ชม. หลัง hemodynamic คงที่ (ไม่มี shock/HF/bradycardia) | เช่น Metoprolol / Bisoprolol / Enalapril |

## Disposition & Follow-up

- **CCU / ICU**: ผู้ป่วย STEMI ทุกราย, NSTE-ACS ที่มีความเสี่ยงสูงมาก (Refractory angina, Shock, Arrhythmia, Acute HF)
- **Step-down / General Med Ward (Telemetry)**: NSTE-ACS ที่อาการคงที่ รอทำ Early Invasive PCI ภายใน 24 ชม.
- **Discharge Checklist**: DAPT อย่างน้อย 12 เดือน (เว้น High Bleeding Risk), High-intensity statin + นัดตรวจ Lipid ซ้ำใน 4–8 สัปดาห์, Beta-blocker, ACEi/ARB (หาก LVEF ≤ 40%, HTN, DM, CKD), หยุดบุหรี่ และส่ง Cardiac Rehab

## What's New & Changelog

- **ACC/AHA 2025 Unified ACS Guideline**:
  - รวมแนวทาง STEMI และ NSTE-ACS ไว้ในฉบับเดียว โดยย้ำการรักษาตามกลไก Type 1 MI
  - **Intravascular Imaging (IVUS/OCT)** ได้รับการอัปเกรดเป็น **Class I** สำหรับช่วยนำทาง PCI ในรอยโรคซับซ้อน
  - **Radial Access** เป็นทางเลือกอันดับแรกเหนือ Femoral Access เพื่อลด bleeding และ mortality
  - **Complete Revascularization** แนะนำในผู้ป่วย STEMI/NSTE-ACS ที่มี multivessel disease ที่ไม่มี cardiogenic shock
  - **Non-Statin Add-on**: หากได้ maximally tolerated statin แล้ว LDL-C ยัง `≥ 70 mg/dL` ให้เพิ่ม Ezetimibe / PCSK9i / Inclisiran / Bempedoic acid ทันที (และพิจารณาเพิ่มได้แม้ LDL 55–69 mg/dL)

## Thai CPG & Local Context

- **เครือข่าย STEMI Fast Track ในไทย**: โรงพยาบาลชุมชน/ทั่วไปที่ส่งต่อไม่ทัน 120 นาที ให้ใช้ Fibrinolysis ทันที โดยใน รพ.ภาครัฐหลายแห่งยังใช้ **Streptokinase (SK) 1.5 MU IV in 60 min** หรือ **Tenecteplase (TNK) weight-based IV bolus** (ในกลุ่มสิทธิบัตรทอง/ประกันสังคมเริ่มขยายการใช้ TNK มากขึ้นเพราะให้เร็วและไม่เกิด hypotension/allergy เหมือน SK)
- **ห้ามให้ SK ซ้ำ** ในผู้ป่วยที่เคยได้ SK มาก่อนในชีวิต (เสี่ยงแพ้รุนแรงและดื้อยาจากแอนติบอดี) ให้เปลี่ยนเป็น Fibrin-specific agent (TNK/Alteplase) หรือส่ง Primary PCI

## Clinical Pearls & Pitfalls

- **Pearl**: ในผู้ป่วยสูงอายุ หญิง และเบาหวาน อาจมาด้วยเหนื่อย หน้ามืด คลื่นไส้ หรือจุกลิ้นปี่โดยไม่เจ็บหน้าอก — ทำ ECG ไว้ก่อนเสมอ!
- **Pitfall 1**: เจาะ hs-cTn รอบแรกปกติแล้วรีบจำหน่ายทันทีโดยไม่ตรวจซ้ำที่ 1–2 ชม. (Early presenter ภายใน 2–3 ชม. แรก Troponin ยังไม่ขึ้น)
- **Pitfall 2**: สั่ง Nitrate ใน Inferior STEMI โดยไม่ได้เช็ก V4R ทำให้ preload ตกและเกิด severe hypotension ทันที (หากเกิดแล้วให้รีบโหลด NSS 250–500 mL IV)
