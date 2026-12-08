---
id: copd-gold
slug: copd-gold
title: "COPD & Acute Exacerbation (AECOPD — GOLD 2026)"
titleTh: "โรคปอดอุดกั้นเรื้อรังและภาวะกำเริบเฉียบพลัน"
specialty: pulmonology
aliases: ["COPD", "AECOPD", "GOLD", "GOLD 2026", "Emphysema", "Chronic Bronchitis", "ถุงลมโป่งพอง", "ปอดอุดกั้นเรื้อรัง"]
setting: ["ER", "IPD", "ICU", "OPD"]
urgency: urgent
guidelineOrg: "GOLD"
guidelineYear: 2026
thaiCpg: "Thoracic Society of Thailand COPD CPG"
thaiCpgYear: 2022
lastReviewed: "2026-12-08"
nextReviewDue: "2027-12-08"
status: current
calculators: ["crcl"]
drugs: ["Salbutamol + Ipratropium (Berodual)", "Prednisolone", "Hydrocortisone", "Azithromycin", "Amoxicillin-Clavulanate", "Doxycycline", "Ceftriaxone", "LABA/LAMA", "ICS/LABA/LAMA", "Dupilumab", "Mepolizumab", "Ensifentrine"]
labs: ["ABG / VBG", "CXR", "CBC (Blood Eosinophils)", "Electrolytes", "BUN/Cr", "12-lead ECG", "Sputum C/S (Severe/ICU)", "Spirometry (หลังพ้นระยะกำเริบ)"]
symptoms: ["dyspnea", "chronic cough", "sputum", "wheezing", "หอบเหนื่อย", "หายใจมีเสียงหวีด", "เสมหะเปลี่ยนสี", "แน่นหน้าอก"]
summary: "แนวทางรักษา AECOPD (Controlled O₂ SpO₂ 88–92%, SABA+SAMA, Steroid 5 วัน, เกณฑ์ Antibiotic & NIV) และการปรับยาตาม GOLD 2026 (Disease Activity — กำเริบปานกลางเพียง 1 ครั้งก็ Escalate, Blood Eosinophils & Biologics)"
changelog:
  - year: 2026
    summary: "GOLD 2026 (6th Major Revision): เปิดตัวแนวคิด 'Disease Activity' โดยการกำเริบระดับปานกลางเพียง 1 ครั้งเป็นเกณฑ์กระตุ้นให้ปรับยาเพิ่มเพื่อเป้า zero exacerbations, แยกผัง Initial vs Follow-up treatment ชัดเจน, เพิ่ม Biologics (Dupilumab, Mepolizumab) และปรับโฉมบท Exacerbations/Multimorbidity ใหม่ทั้งหมด"
  - year: 2025
    summary: "GOLD 2025: ระบุว่า Pre-bronchodilator FEV1/FVC > 0.70 สามารถช่วยคัดกรองออกได้ในหลายกรณี, เพิ่ม Ensifentrine (PDE3/4i) และ Dupilumab ในแนวทางติดตาม และเน้นความเสี่ยง Cardiovascular risk ใน COPD"
references:
  - title: "Global Strategy for the Diagnosis, Management, and Prevention of Chronic Obstructive Pulmonary Disease: 2026 Report"
    org: "GOLD"
    year: 2026
    url: "https://goldcopd.org/2026-gold-report/"
  - title: "Global Strategy for the Diagnosis, Management, and Prevention of COPD: 2025 Report"
    org: "GOLD"
    year: 2025
    url: "https://goldcopd.org/2025-gold-report/"
sources:
  - id: gold-2026
    label: "GOLD 2026"
    org: "Global Initiative for Chronic Obstructive Lung Disease"
    year: 2026
    title: "Global Strategy for the Diagnosis, Management, and Prevention of COPD (2026 Report)"
    url: "https://goldcopd.org/2026-gold-report/"
    region: international
  - id: gold-2025
    label: "GOLD 2025"
    org: "GOLD"
    year: 2025
    title: "GOLD 2025 Report"
    url: "https://goldcopd.org/2025-gold-report/"
    region: international
---

## Red Flags & Immediate Stabilization

- **Controlled Oxygen Therapy — เป้าหมาย `SpO₂ 88–92%` เท่านั้น!**
  - **ห้ามเปิด O₂ Mask with bag 10–15 L/min ทิ้งไว้** ในผู้ป่วย COPD ที่ SpO₂ 95–100% → กระตุ้น **Hypercapnia (CO₂ Narcosis)** ซึมและหยุดหายใจ! ใช้ Nasal cannula 1–2 L/min หรือ Venturi mask 24–28%
- **Early Non-Invasive Ventilation (BiPAP / NIV) — ลดอัตราใส่ท่อและลดตายอย่างชัดเจน!**
  - ข้อบ่งชี้เริ่ม **BiPAP ทันที**: **Respiratory Acidosis (`pH ≤ 7.35` ร่วมกับ `PaCO₂ ≥ 45 mmHg`)**, หอบมากใช้กล้ามเนื้อช่วยหายใจ/Paradoxical breathing, หรือ Hypoxemia ดื้อต่อ O₂
- **เกณฑ์ Intubation (Invasive Mechanical Ventilation)**: ซึมมาก/ไม่ปกป้องทางเดินหายใจ, หยุดหายใจ, Hemodynamic instability, ไม่ทนต่อ NIV หรือ pH แย่ลงหลังลอง NIV 1–2 ชม.

## Diagnostic Criteria & Differential Diagnosis

### 1. การวินิจฉัย COPD (Chronic) & GOLD ABE Assessment (GOLD 2026)
- ยืนยันด้วย **Post-bronchodilator Spirometry: `FEV₁/FVC < 0.70`** *(GOLD 2025/2026: หาก Pre-BD FEV₁/FVC > 0.70 มักช่วย rule out COPD ได้ ยกเว้นสงสัย volume responder)*
- **GOLD ABE Grouping (เพื่อเลือกยา Initial Therapy)**:
  - **Group A** (อาการน้อย mMRC 0–1, CAT < 10; กำเริบ 0–1 ครั้งที่ไม่ต้อง Admit): **1 Bronchodilator** (LAMA หรือ LABA)
  - **Group B** (อาการมาก mMRC ≥ 2, CAT ≥ 10; กำเริบ 0–1 ครั้งที่ไม่ต้อง Admit): **LABA + LAMA**
  - **Group E** (กำเริบปานกลาง ≥ 2 ครั้ง หรือ Admit ≥ 1 ครั้ง; *และใน GOLD 2026 เพียง 1 moderate exacerbation ก็ถือเป็นสัญญาณ High Disease Activity ที่ควร escalate!*): **LABA + LAMA** *(และเพิ่มเป็น **ICS + LABA + LAMA** ตั้งแต่แรกหาก **Blood Eosinophils ≥ 300 cells/µL**)*

### 2. แยกสาเหตุของอาการหอบแย่ลง (AECOPD Mimics — ห้ามพลาด!)
| ภาวะที่ต้องแยกจาก AECOPD | จุดตรวจแยกสำคัญ |
|---|---|
| **Pneumonia** | ไข้สูง หนาวสั่น, CXR พบ new infiltrate |
| **Acute Heart Failure (ADHF)** | ขาบวม, Orthopnea, BNP สูง, CXR พบ pulmonary congestion |
| **Pneumothorax** | หอบทันทีหลังไอแรง, เสียงปอดหายข้างเดียว → ตรวจ CXR/Lung US |
| **Pulmonary Embolism (PE)** | หอบเฉียบพลันโดยเสมหะไม่เปลี่ยนสี, สงสัยเสมอใน AECOPD ที่หาสาเหตุไม่ได้ (พบ PE ได้ถึง 10–15%!) |
| **ACS / Arrhythmia** | เจ็บหน้าอก, 12-lead ECG + Troponin |

## Lab & Imaging Workup

- [ ] **ABG (หรือ VBG + SpO₂)** — ประเมิน **pH และ PaCO₂** เพื่อตัดสินใจเริ่ม BiPAP (ตรวจซ้ำใน 30–60 นาทีหลังปรับ O₂/NIV!)
- [ ] **Chest X-Ray** — คัดกรอง Pneumonia, Pneumothorax, Pleural effusion และ Pulmonary edema
- [ ] **CBC with Differential (เช็ก Blood Eosinophil Count!)** — ค่า EOS ≥ 300 (หรือ ≥ 100 ในผู้ป่วยกำเริบบ่อย) เป็นตัวกำหนดการใช้ ICS และ Biologics
- [ ] **12-Lead ECG (+ Troponin/BNP หากสงสัยหัวใจร่วม)** — คัดกรอง ACS, AFib, ADHF และ Cor pulmonale
- [ ] **BUN / Cr + Electrolytes (K⁺, Mg²⁺)** — SABA ขนาดสูงทำให้ K⁺ ตกและกระตุ้น Arrhythmia
- [ ] **Sputum Gram Stain & Culture** — ส่งในราย **Severe AECOPD / ICU** หรือเคยมีประวัติติดเชื้อ *Pseudomonas* (ไม่จำเป็นต้องส่งทุกรายในอาการน้อย)

## Treatment & Practical Order Set

### 1. Acute Exacerbation (AECOPD) Order Set (Adult)
| รายการยา / หัตถการ | ขนาดยาและวิธีให้ | หมายเหตุสำคัญ |
|---|---|---|
| **Short-Acting Bronchodilators (SABA + SAMA)** | **Berodual NB** (Fenoterol + Ipratropium) หรือ **Salbutamol 2.5 mg + Ipratropium 0.5 mg NB** q20min × 3 doses → จากนั้น **q4–6h** *(ขับด้วยอากาศหรือ O₂ 6–8 L/min ช่วงสั้นๆ ระวัง hypercapnia!)* | พ่นแบบ MDI + Spacer ได้ผลเท่า Nebulizer ในผู้ป่วยที่ร่วมมือดี |
| **Systemic Steroid (PO — กินได้)** | **Prednisolone 40 mg PO OD × 5 วัน** *(ประสิทธิภาพเท่า IV! ไม่ต้อง taper)* | REDUCE trial ยืนยันให้สั้นแค่ 5 วันลดผลข้างเคียงและได้ผลเท่า 14 วัน |
| **Systemic Steroid (IV — วิกฤต/กินไม่ได้)** | **Hydrocortisone 100 mg IV q6–8h** หรือ **Methylprednisolone 40 mg IV OD** | เปลี่ยนเป็น PO เมื่อกินได้ รวมระยะเวลารักษา **5 วัน** |
| **Antibiotics (ไม่เสี่ยง Pseudomonas)** | **Amox-Clav 875/125 mg PO BID** หรือ **Azithromycin 500 mg OD** หรือ **Doxycycline 100 mg BID** *(IPD: Ceftriaxone 1–2 g IV OD)* | ให้ **5 วัน** เมื่อเข้าเกณฑ์ Anthonisen (มีเสมหะขุ่น/เขียวร่วมด้วย) หรือต้องใช้ NIV/ETT |
| **Antibiotics (เสี่ยง Pseudomonas)** | **Pip-Tazo 4.5 g IV q6h** หรือ **Cefepime 2 g IV q8h** หรือ **Levofloxacin 750 mg OD** | เลือกเมื่อ FEV₁ < 30%, Bronchiectasis, หรือได้ ATB บ่อย; นาน **5 วัน** |
| **BiPAP (NIV)** | เริ่ม **IPAP 10–12 / EPAP 4–5 cmH₂O** (ปรับ IPAP ขึ้นตาม Vt/CO₂ clearance) | ติดตาม ABG ที่ 1–2 ชม. |
| **DVT Prophylaxis** | **Enoxaparin 40 mg SC OD** (ปรับตาม CrCl) หรือ IPC | ผู้ป่วย COPD ที่ Admit มีความเสี่ยง VTE สูง |

### 2. Maintenance Therapy Escalation & Discharge Plan (GOLD 2026)
- **Step-up ในผู้ป่วยที่เพิ่ง Admit จาก AECOPD**:
  - หากเดิมใช้ยาเดี่ยว → ปรับขึ้นเป็น **LABA + LAMA**
  - หาก **Blood Eosinophils ≥ 300 cells/µL** (หรือ ≥ 100 + ยังกำเริบแม้ได้ LABA+LAMA) → ปรับเป็น **Triple Therapy (ICS + LABA + LAMA)**
  - หากยังกำเริบซ้ำแม้ได้ Triple Therapy:
    - EOS ≥ 300 + Chronic bronchitis → พิจารณา **Dupilumab** (หรือ **Mepolizumab** ตาม GOLD 2026)
    - FEV₁ < 50% + Chronic bronchitis → **Roflumilast** (หรือ **Ensifentrine**)
    - อดีตผู้สูบบุหรี่ที่กำเริบบ่อย → **Azithromycin 250 mg OD / 500 mg 3×/wk**
- **ห้ามลืมก่อนจำหน่าย**: **ตรวจเช็กท่าพ่นยา (Inhaler technique)**, แนะนำ **เลิกบุหรี่**, นัด **Pulmonary Rehab**, และฉีดวัคซีน (Influenza, Pneumococcal PCV20/21, COVID-19, RSV, Tdap)

## Disposition & Follow-up

- **ICU**: ต้องใส่ท่อช่วยหายใจ, Hemodynamic instability, ซึมจาก CO₂ retention หรือไม่ตอบสนองต่อ NIV
- **General Med Ward**: มีอาการหอบรุนแรง, Hypoxemia ใหม่, ใช้ BiPAP คงที่, มีโรคร่วมไม่คงที่ หรือผู้สูงอายุดูแลตัวเองไม่ได้
- **Follow-up**: นัดตรวจติดตามใน **1–4 สัปดาห์** หลังจำหน่ายเพื่อทบทวนอาการ, เทคนิคพ่นยา และประเมิน Disease Activity ตาม GOLD 2026

## What's New & Changelog

- **GOLD 2026 (6th Major Revision)**:
  - นำแนวคิด **Disease Activity** มาใช้จริง: การเกิด **Moderate exacerbation เพียง 1 ครั้ง** ก็เพิ่มความเสี่ยงกำเริบซ้ำและ CV event อย่างมีนัยสำคัญ จึงใช้เป็นเกณฑ์ทบทวนเพื่อ **Escalate การรักษา** สู่เป้า Low Disease Activity (Zero exacerbations)
  - เพิ่มแนวทางและแผนผังการใช้ **Biologics (Dupilumab & Mepolizumab)** ในกลุ่ม Eosinophilic COPD ที่ควบคุมไม่ได้ด้วย Triple therapy
  - ปรับผัง **Initial vs Follow-up Pharmacological Treatment** แยกกันชัดเจน พร้อมบท Multimorbidity (เน้นคัดกรองโรคหัวใจและหลอดเลือดร่วม) และบท AI/Digital Health ใหม่

## Thai CPG & Local Context

- **ยาพ่นใน รพ.ไทย**: **Berodual MDI/NB** (Fenoterol+Ipratropium) เป็นยาพ่นหลักใน ER/Ward ของไทย ส่วน Maintenance ในบัญชียาหลักมี **Tiotropium (Spiriva)**, **LABA/LAMA (เช่น Spiolto/Anoro/Ultibro)** และ **ICS/LABA (Seretide/Symbicort)** — หากจะใช้ **Triple Therapy** ใน รพ.ที่ยังไม่มี Single-inhaler triple (Trelegy/Trimbow) สามารถจ่าย **ICS/LABA + LAMA** แยกกระบอกได้ แต่ต้องสอนวิธีพ่นและบ้วนปากให้ชัดเจน!
- **วัณโรคใน COPD ไทย**: ผู้ป่วย COPD ที่ได้ ICS ขนาดสูงในไทยเสี่ยงติดเชื้อปอดอักเสบและ **วัณโรคปอด (TB)** สูงขึ้น — หากไอเรื้อรังน้ำหนักลดหรือมีเงาผิดปกติบน CXR ให้ส่ง Sputum AFB เสมอ

## Clinical Pearls & Pitfalls

- **Pearl**: ยา **Oral Prednisolone 40 mg OD × 5 วัน** มีประสิทธิภาพไม่ต่างจาก IV Hydrocortisone/Methylprednisolone ในผู้ป่วย AECOPD ที่กินได้ แต่ลดน้ำตาลพุ่งและลดวันนอน รพ. ได้ดีกว่า!
- **Pitfall 1**: เปิด O₂ มากเกินจน SpO₂ 99–100% ทำให้เกิด **Haldane effect + V/Q mismatch** จน CO₂ คั่งและผู้ป่วยซึมลงเรื่อยๆ (จำไว้เสมอ: **COPD Target SpO₂ = 88–92%**)
- **Pitfall 2**: ปล่อยผู้ป่วยกลับบ้านด้วย **SABA เดี่ยวๆ (Salbutamol)** โดยไม่ได้ปรับยา Maintenance (LABA/LAMA ± ICS) และไม่ได้เช็กท่าพ่นยา → ผู้ป่วยจะกลับมา Admit ซ้ำภายในไม่กี่สัปดาห์!
