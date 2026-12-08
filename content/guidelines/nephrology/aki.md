---
id: aki
slug: aki
title: "Acute Kidney Injury (AKI) & Acute Kidney Disease (AKD)"
titleTh: "ภาวะไตวายเฉียบพลันและโรคไตเฉียบพลัน"
specialty: nephrology
aliases: ["AKI", "AKD", "ATN", "Prerenal", "ไตวายเฉียบพลัน", "ไตเสื่อมเฉียบพลัน", "AEIOU"]
setting: ["ER", "IPD", "ICU"]
urgency: emergency
guidelineOrg: "KDIGO"
guidelineYear: 2026
thaiCpg: "Nephrology Society of Thailand AKI Recommendations"
thaiCpgYear: 2022
lastReviewed: "2026-12-08"
nextReviewDue: "2027-12-08"
status: current
calculators: ["crcl", "anion-gap"]
drugs: ["Balanced Crystalloid (LRS / Acetar)", "0.9% NaCl", "Furosemide", "Norepinephrine"]
labs: ["BUN/Cr (เปรียบเทียบ Baseline)", "Electrolytes (Na, K, HCO3)", "VBG/ABG", "Urinalysis + Microscopy", "Urine Na & Urine Cr (FENa)", "Bladder Scan / Renal Ultrasound", "CPK / Uric Acid"]
symptoms: ["oliguria", "anuria", "edema", "dyspnea", "ปัสสาวะออกน้อย", "บวม", "เหนื่อยหอบ"]
summary: "แนวทางประเมิน AKI–AKD Continuum ตาม KDIGO 2026, แยก Prerenal vs Intrinsic vs Postrenal, หยุด Nephrotoxins และเกณฑ์ Emergent Dialysis (AEIOU)"
sources:
  - id: kdigo-2026-aki
    label: "KDIGO 2026 AKI/AKD"
    org: "KDIGO"
    year: 2026
    title: "KDIGO Clinical Practice Guideline for Acute Kidney Injury (AKI) and Acute Kidney Disease (AKD)"
    url: "https://kdigo.org/guidelines/acute-kidney-injury/"
    region: international
changelog:
  - year: 2026
    summary: "KDIGO 2026 AKI/AKD Update: เชื่อมโยง AKI–AKD–CKD continuum, นำ structural damage biomarkers มาใช้ร่วมกับ SCr/UOP และเน้นระบบ Post-AKI follow-up ภายใน 3 เดือน"
references: []
---

## Red Flags & Immediate Stabilization

- **ประเมินภาวะแทรกซ้อนถึงชีวิตใน 5 นาทีแรก**: ตรวจ **12-Lead ECG + Serum K⁺** ทันที (หาก K⁺ ≥ 6.0 หรือมี ECG changes → เปิดหน้า **Acute Severe Hyperkalemia**)
- **Emergent Renal Replacement Therapy (RRT) — "AEIOU"**:
  - **A** — Refractory Metabolic **Acidosis** (pH < 7.1–7.2)
  - **E** — Refractory **Electrolytes** (Severe Hyperkalemia ดื้อต่อยา)
  - **I** — Dialyzable **Intoxications** (Methanol, Ethylene glycol, Lithium, Salicylate)
  - **O** — Refractory Volume **Overload** (Pulmonary edema ดื้อต่อ Diuretic)
  - **U** — Symptomatic **Uremia** (Encephalopathy, Pericarditis, Bleeding)
- **หยุด Nephrotoxins ทันทีทุกราย**: NSAIDs, Aminoglycosides, ยาชุด/สมุนไพร, Contrast media ที่ไม่จำเป็น และพัก ACEi/ARB/SGLT2i/Metformin ชั่วคราวช่วง AKI

## Diagnostic Criteria & Differential Diagnosis

### เกณฑ์ KDIGO AKI Staging (และนิยาม AKD)
| ระยะ (Stage) | Serum Creatinine (SCr) | Urine Output (UOP) |
|---|---|---|
| Stage 1 | เพิ่มขึ้น 1.5–1.9× baseline หรือเพิ่ม ≥ 0.3 mg/dL ใน 48 ชม. | < 0.5 mL/kg/hr นาน 6–12 ชม. |
| Stage 2 | เพิ่มขึ้น 2.0–2.9× baseline | < 0.5 mL/kg/hr นาน ≥ 12 ชม. |
| Stage 3 | เพิ่มขึ้น ≥ 3.0× baseline หรือ SCr ≥ 4.0 หรือเริ่ม RRT | < 0.3 mL/kg/hr นาน ≥ 24 ชม. หรือ Anuria ≥ 12 ชม. |

- **AKD (Acute Kidney Disease)**: ภาวะไตบาดเจ็บที่คงอยู่ระหว่าง **7–90 วัน** (รอยต่อระหว่าง AKI < 7 วัน และ CKD > 90 วัน)

### แยกกลุ่มสาเหตุ AKI
| กลุ่มสาเหตุ | ตัวอย่างโรคที่พบบ่อย | ลักษณะ UA และ Urine Indices |
|---|---|---|
| Prerenal | Dehydration, Sepsis, Heart Failure, Cirrhosis (HRS) | UA ปกติหรือ Hyaline cast, BUN/Cr > 20, FENa < 1% |
| Intrinsic — ATN | Ischemic shock, Nephrotoxins, Rhabdomyolysis | Muddy brown granular casts, FENa > 2% |
| Intrinsic — AIN | แพ้ยา (Beta-lactam, PPI, NSAIDs, Rifampicin) | WBC casts, Sterile pyuria, Eosinophilia |
| Intrinsic — GN | Lupus Nephritis, Post-infectious GN, IgA, ANCA | Dysmorphic RBC, RBC casts, Proteinuria เด่น |
| Postrenal | BPH, นิ่วอุดกั้น, มะเร็งอุ้งเชิงกราน, สาย Foley ตัน | Bladder scan / Renal US พบ Hydronephrosis |

## Lab & Imaging Workup

- [ ] **BUN / Cr + Electrolytes (Na, K, Cl, HCO₃) + VBG** — ยืนยัน KDIGO stage และตรวจหา Hyperkalemia / Acidosis
- [ ] **Urinalysis + Urine Microscopy** — แยก ATN, AIN, Glomerulonephritis, UTI หรือ Rhabdomyolysis (Blood 3+ แต่ RBC น้อย)
- [ ] **Spot Urine Na, Urine Cr, Urine Urea** — คำนวณ FENa (หรือ FEUrea หากได้รับ Diuretic อยู่)
- [ ] **Bladder Scan / Bedside Renal Ultrasound** — ต้อง Rule out Postrenal obstruction และเช็กขนาดไตแยก AKI vs CKD ทุกราย
- [ ] **CPK, Uric Acid, LDH** — ส่งเมื่อสงสัย Rhabdomyolysis หรือ Tumor Lysis Syndrome
- [ ] **Medication Reconciliation** — ทบทวนยาเดิมและยาสมุนไพร/ยาชุดทั้งหมดเพื่อหยุดตัวที่เป็นพิษต่อไต

## Treatment & Practical Order Set

### แนวทางการรักษาและ Order Set (Adult)
| รายการยา / การรักษา | ขนาดยา (Dose) | วิธีให้ / เป้าหมาย | ข้อควรระวังสำคัญ |
|---|---|---|---|
| Balanced Crystalloid (LRS / Acetar) | 250–500 mL bolus | IV ประเมินซ้ำตาม Volume status | เลี่ยง NSS ปริมาณมากเพราะทำให้เกิด Hyperchloremic acidosis |
| Norepinephrine | 0.05–0.5 mcg/kg/min | IV drip คง MAP ≥ 65 mmHg | ใช้ใน Septic/Vasodilatory AKI ที่ขาดน้ำเต็มแล้ว |
| Furosemide | 40–80 mg | IV เฉพาะเมื่อมี Volume overload | ห้ามให้ในผู้ป่วย Prerenal ที่ขาดน้ำและไม่ได้ช่วยรักษา ATN |
| Foley Catheter / Decompression | ใส่สายสวนหรือปรึกษา Uro | ระบายปัสสาวะทันทีใน Postrenal | เฝ้าระวัง Post-obstructive diuresis (>200 mL/hr) |

### ข้อกำหนดด้าน RRT และ Renal Dose Adjustment
- **Timing ของ RRT**: ไม่แนะนำเริ่ม RRT เร็วเกินจำเป็นหากยังไม่มี emergent indication (STARRT-AKI)
- **Modality ในผู้ป่วยวิกฤต (KDIGO 2026)**: เลือก **CRRT** (หรือ Acute PD) ในผู้ป่วย Hemodynamic unstable โดยใช้ **Regional Citrate Anticoagulation** เป็นตัวเลือกแรก
- **ปรับขนาดยาตาม CrCl**: ตรวจสอบขนาดยาปฏิชีวนะ (Vancomycin, Cefepime, Meropenem), Enoxaparin และหยุด Metformin เมื่อ eGFR < 30

## Disposition & Follow-up

- **ICU**: AKI ร่วมกับ Septic shock, Pulmonary edema ต้องใช้ NIV/Intubation หรือต้องทำ CRRT
- **Post-AKI Follow-up (KDIGO 2026)**: นัดตรวจ Cr/eGFR และ Spot UACR ภายใน **3 เดือน** เพื่อคัดกรองการพัฒนาเป็น AKD/CKD และประเมินการเริ่มยา ACEi/ARB/SGLT2i กลับคืนเมื่อไตฟื้นตัว

## What's New & Changelog

- **KDIGO 2026 AKI/AKD**: ขยายการดูแลครอบคลุมช่วง **AKD (7–90 วัน)**, นำ **Kidney Damage Biomarkers** มาช่วยคัดกรองความเสี่ยงเร็วขึ้น และย้ำ Post-AKI follow-up ภายใน 3 เดือน

## Clinical Pearls & Pitfalls

- **Pearl**: ในผู้ป่วย **Furosemide Stress Test (FST)** หากให้ Furosemide 1–1.5 mg/kg IV ใน euvolemic AKI แล้วปัสสาวะออก `< 200 mL ใน 2 ชม.` ทำนายว่าจะลุกลามเป็น AKI Stage 3 / ต้องฟอกไตสูงมาก
- **Pitfall**: สั่ง Furosemide เพื่อ "เปลี่ยน Oliguric AKI เป็น Non-oliguric" ในผู้ป่วยที่ขาดน้ำ → ยิ่งทำให้ไตขาดเลือดและ AKI แย่ลง
