---
id: melioidosis
slug: melioidosis
title: "Melioidosis (Burkholderia pseudomallei)"
titleTh: "โรคเมลิออยโดสิส"
specialty: infectious-diseases
aliases: ["Melioidosis", "Burkholderia pseudomallei", "เมลิออยด์", "เมลิออยโดสิส", "ฝีในตับม้าม"]
setting: ["ER", "IPD", "ICU"]
urgency: emergency
guidelineOrg: "Darwin Melioidosis Guideline & Thailand DDC / IDAT"
guidelineYear: 2024
thaiCpg: "แนวทางการวินิจฉัยและดูแลรักษาโรคเมลิออยโดสิส (กรมควบคุมโรค / สมาคมโรคติดเชื้อฯ)"
thaiCpgYear: 2023
lastReviewed: "2026-12-08"
nextReviewDue: "2027-12-08"
status: current
calculators: ["crcl"]
drugs: ["Ceftazidime", "Meropenem", "TMP-SMX (Co-trimoxazole)", "Amoxicillin-Clavulanate", "Folic Acid"]
labs: ["Hemoculture 2 sets", "Sputum / Pus / Urine / Throat Swab Culture", "Ultrasound / CT Abdomen & Pelvis (หาฝีซ่อนเร้น!)", "CXR", "CBC, BUN/Cr, LFT, HbA1c"]
symptoms: ["high fever", "septic shock", "pneumonia", "liver abscess", "splenic abscess", "ไข้สูงช็อก", "ปอดอักเสบรุนแรง", "ฝีในตับม้าม"]
summary: "โรคติดเชื้อเขตร้อนที่ดื้อต่อ Ceftriaxone โดยธรรมชาติ: สตาร์ท Ceftazidime หรือ Meropenem ทันทีในผู้ป่วยเบาหวาน/เกษตรกรที่มาด้วย Septic shock หรือฝีหลายอวัยวะ และต้องให้ครบ 2 ระยะ (Intensive IV + Eradication TMP-SMX 3–6 เดือน)"
sources:
  - id: darwin-melioidosis
    label: "Darwin Guideline (2020/2024)"
    org: "Menzies School of Health Research / Royal Darwin"
    year: 2024
    title: "The 2020 Revised Darwin Melioidosis Treatment Guideline"
    url: "https://pubmed.ncbi.nlm.nih.gov/32844888/"
    region: international
  - id: thai-melioidosis
    label: "Thai DDC / IDAT"
    org: "กรมควบคุมโรค กระทรวงสาธารณสุข"
    year: 2023
    title: "แนวทางการวินิจฉัยและรักษาโรคเมลิออยโดสิสในประเทศไทย"
    url: "https://ddc.moph.go.th/"
    region: thai
changelog:
  - year: 2024
    summary: "ยืนยันการใช้ TMP-SMX Monotherapy (ไม่ต้องใส่ Doxycycline คู่ ตาม MERTH trial ในไทย) ในระยะ Eradication 3–6 เดือน และเลือก Meropenem เป็น First-line ใน ICU/Septic shock/CNS"
references: []
---

## Red Flags & Immediate Stabilization

- **ดื้อต่อ Ceftriaxone โดยธรรมชาติ (Intrinsic Resistance)!**: *B. pseudomallei* ดื้อต่อ Ceftriaxone, Cefotaxime, Penicillin, Gentamicin และ Macrolides
- **สงสัยทันทีและสตาร์ท `Meropenem` หรือ `Ceftazidime` ภายใน ≤ 1 ชั่วโมง** เมื่อผู้ป่วย **เบาหวาน / CKD / เกษตรกร (โดยเฉพาะภาคอีสาน/หน้าฝน)** มาด้วย Severe CAP + Septic shock หรือฝีหลายตำแหน่ง
- **จัดการ Septic Shock**: ทำตาม Sepsis Hour-1 Bundle + ค้นหาฝีที่ต้องเจาะระบาย (เช่น Prostatic abscess, Septic arthritis)

## Diagnostic Criteria & Differential Diagnosis

### ลักษณะเด่นทางคลินิก ("The Great Mimicker")
- **กลุ่มเสี่ยงหลัก**: เบาหวาน (DM — เสี่ยงเพิ่ม 12 เท่า!), CKD, ดื่มสุราหนัก, Thalassemia, สัมผัสดิน/น้ำ
- **อาการแสดงหลัก**: Bacteremic pneumonia (พบบ่อยสุด ~50%), **ฝีในตับ / ม้าม / ไต / ต่อมลูกหมาก / ต่อมน้ำลาย**, Septic arthritis, Neuromelioidosis (Brainstem encephalitis)
- **Gold Standard**: **Culture** (Hemoculture, Sputum, Pus, Urine, Throat/Rectal swab) — ย้อม Gram พบ **Gram-negative bipolar safety-pin rod**

## Lab & Imaging Workup

- [ ] **Hemoculture 2 Sets + Site-Specific Culture** — แจ้งห้องแล็บหากสงสัย Melioidosis (ใช้อาหารเลี้ยงเชื้อ Ashdown media หากมี)
- [ ] **Ultrasound หรือ CT Abdomen & Pelvis (บังคับทำทุกรายที่ยืนยัน!)** — ค้นหาฝีซ่อนเร้นในตับ, ม้าม, ไต และ **Prostatic abscess** เพราะเป็นตัวกำหนดระยะเวลาให้ยา IV
- [ ] **Chest X-Ray** — ดู Multilobar หรือ Cavitary pneumonia (คล้าย TB!)
- [ ] **CBC, BUN/Cr, Electrolytes, LFT, FPG / HbA1c** — คัดกรองเบาหวานที่ซ่อนอยู่และคำนวณ CrCl ปรับขนาดยา

## Treatment & Practical Order Set

### Phase 1: Intensive IV Therapy (Adult — Normal Renal Function)
| ยา (Drug) | ขนาดยา (Dose) | วิธีให้ / ระยะเวลา | ข้อบ่งชี้ / หมายเหตุ |
|---|---|---|---|
| Ceftazidime | 2 g (50 mg/kg) | IV q8h (หรือ 6 g/d continuous) | First-line สำหรับผู้ป่วยหอผู้ป่วยทั่วไป (Non-ICU) |
| Meropenem | 1 g (25 mg/kg) | IV q8h (CNS ใช้ 2 g q8h) | First-line สำหรับ ICU, Septic shock, CNS หรือฝีลึก |
| TMP-SMX (เสริมใน Intensive) | 320/1600 mg (2 DS) | PO BID (เฉพาะ CNS/กระดูก/ข้อ/ต่อมลูกหมาก) | เพิ่มการแทรกซึมเนื้อเยื่อร่วมกับยา IV |

- **ระยะเวลา Intensive IV Phase**:
  - **≥ 14 วัน**: Bacteremia หรือ Pneumonia ทั่วไป (ไม่มีฝีลึก)
  - **4–6 สัปดาห์**: Deep-seated abscess ที่เจาะไม่ได้, Osteomyelitis, Septic arthritis
  - **≥ 8 สัปดาห์**: CNS / Neuromelioidosis หรือ Mycotic aneurysm

### Phase 2: Eradication Oral Therapy (ห้ามลืม! ป้องกันการกลับมาเป็นซ้ำ)
| ยา (Drug) | ขนาดยาตามน้ำหนักตัว | วิธีให้ / ระยะเวลา | ข้อควรระวัง |
|---|---|---|---|
| TMP-SMX (นน. < 40 kg) | 160/800 mg (1 DS) | PO BID × 3–6 เดือน | ให้คู่ Folic acid 5 mg OD |
| TMP-SMX (นน. 40–60 kg) | 240/1200 mg (1.5 DS) | PO BID × 3–6 เดือน | เช็ก CBC, Cr, K⁺ เป็นระยะ |
| TMP-SMX (นน. > 60 kg) | 320/1600 mg (2 DS) | PO BID × 3–6 เดือน | ระยะ 3 เดือนทั่วไป; 6 เดือนใน CNS/กระดูก |
| Amoxicillin-Clavulanate | 20/5 mg/kg | PO TID × 3–6 เดือน | ทางเลือกเฉพาะผู้ที่แพ้ Sulfa หรือตั้งครรภ์ |

## Disposition & Follow-up

- **ICU**: Septic shock, Severe pneumonia ที่ต้องใช้เครื่องช่วยหายใจ หรือ CNS involvement
- **OPD Follow-up**: นัดตรวจ CBC, Cr, K⁺ และ US ติดตามขนาดฝีทุก 1 เดือนตลอดช่วงกิน TMP-SMX 3–6 เดือน พร้อมย้ำห้ามหยุดยาเอง

## Clinical Pearls & Pitfalls

- **Pearl**: ฝีขนาดเล็กหลายจุดในม้าม (Multiple small splenic abscesses) มักยุบหายได้เองด้วยยาปฏิชีวนะที่นานพอ **ไม่ต้องรีบตัดม้าม!** แต่ **Prostatic abscess > 1–1.5 cm** ควรเจาะระบายหนอง
- **Pitfall**: จ่าย Ceftazidime แค่ 7–10 วันแล้วจำหน่ายโดยไม่ได้ให้ **Oral TMP-SMX 3 เดือน** → ผู้ป่วยจะ Relapse กลับมาช็อกเสียชีวิตภายในไม่กี่เดือน
