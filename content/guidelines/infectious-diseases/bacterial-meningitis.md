---
id: bacterial-meningitis
slug: bacterial-meningitis
title: "Acute Bacterial Meningitis"
titleTh: "โรคเยื่อหุ้มสมองอักเสบจากแบคทีเรียเฉียบพลัน"
specialty: infectious-diseases
aliases: ["Meningitis", "Bacterial Meningitis", "S. suis", "LP", "CSF", "เยื่อหุ้มสมองอักเสบ", "ไข้หูดับ", "คอแข็ง"]
setting: ["ER", "IPD", "ICU"]
urgency: emergency
guidelineOrg: "ESCMID & IDSA"
guidelineYear: 2024
thaiCpg: "IDAT / Neurological Society of Thailand Bacterial Meningitis CPG"
thaiCpgYear: 2022
lastReviewed: "2026-12-08"
nextReviewDue: "2027-12-08"
status: current
calculators: ["crcl"]
drugs: ["Dexamethasone", "Ceftriaxone (Meningeal Dose)", "Vancomycin", "Ampicillin", "Meropenem", "Cefepime"]
labs: ["Hemoculture 2 sets (ก่อนให้ ATB!)", "Lumbar Puncture (OP, Cell Count/Diff, Glucose + Paired DTX, Protein, Gram Stain, C/S, PCR)", "Non-Contrast CT Brain (เฉพาะเข้าเกณฑ์ IDSA)", "CBC, BUN/Cr, Electrolytes (SIADH!), Coagulogram"]
symptoms: ["fever", "severe headache", "neck stiffness", "photophobia", "altered mental status", "hearing loss", "ไข้สูง", "ปวดหัวรุนแรง", "คอแข็ง", "ซึมสับสน", "หูดับ (S. suis)"]
summary: "ภาวะฉุกเฉินทางระบบประสาท: Door-to-ATB ≤1 ชม., ฉีด Dexamethasone 10 mg IV ก่อน/พร้อม ATB โดสแรก, เกณฑ์ทำ CT ก่อน LP, สูตร Ceftriaxone 2 g q12h + Vancomycin ± Ampicillin และบริบทไข้หูดับ (S. suis) ในไทย"
sources:
  - id: escmid-meningitis
    label: "ESCMID Guideline"
    org: "ESCMID"
    year: 2016
    title: "ESCMID Guideline: Diagnosis and Treatment of Acute Bacterial Meningitis"
    url: "https://pubmed.ncbi.nlm.nih.gov/27062097/"
    region: international
  - id: idsa-meningitis
    label: "IDSA Guideline"
    org: "IDSA"
    year: 2017
    title: "IDSA Clinical Practice Guidelines for Healthcare-Associated & Community Bacterial Meningitis"
    url: "https://pubmed.ncbi.nlm.nih.gov/28203777/"
    region: international
changelog:
  - year: 2024
    summary: "ย้ำ Door-to-ATB ≤1 ชม. โดยห้ามรอผล CT/LP, สนับสนุน Multiplex Meningitis PCR Panel และย้ำบทบาท Dexamethasone ลดอัตราหูหนวกถาวรใน S. pneumoniae และ S. suis ในไทย"
references: []
---

## Red Flags & Immediate Stabilization

- **Door-to-Antibiotic ≤ 1 ชั่วโมง (ห้ามชะลอยาเพื่อรอทำ CT Brain หรือ LP!)**:
  - หากต้องทำ CT ก่อน LP → **เจาะ Hemoculture 2 sets → ฉีด `Dexamethasone 10 mg IV` → สตาร์ท `Ceftriaxone + Vancomycin` (± Ampicillin) ทันที** แล้วค่อยไป CT และเจาะ LP!
- **ให้ Dexamethasone ก่อน (15–20 นาที) หรือพร้อมกับยาปฏิชีวนะโดสแรกเสมอ** เพื่อลดอัตราตายและภาวะหูหนวกถาวร
- **Droplet Isolation** ทันทีใน 24 ชม. แรก หากสงสัย *N. meningitidis* (เช่น มีผื่นจุดเลือดออก Petechiae/Purpura)

## Diagnostic Criteria & Differential Diagnosis

### ข้อบ่งชี้ที่ต้องทำ CT Brain ก่อน Lumbar Puncture (IDSA Criteria)
- หากไม่มีข้อใดเลย → สามารถเจาะ LP ได้ทันทีโดยไม่ต้องรอ CT:
  1. ภูมิคุ้มกันบกพร่องรุนแรง (HIV, ได้ยากดภูมิ)
  2. มีประวัติโรคทางสมองเดิม (Mass, Stroke, Focal infection)
  3. ชักใหม่ภายใน 1 สัปดาห์
  4. Papilledema
  5. ระดับความรู้สึกตัวผิดปกติ (GCS < 15)
  6. Focal neurologic deficit

### ตารางแปลผลน้ำไขสันหลัง (CSF Interpretation)
| พารามิเตอร์ | Normal | Bacterial Meningitis | Viral Meningitis | TB / Fungal Meningitis |
|---|---|---|---|---|
| Opening Pressure | 10–20 cmH₂O | สูงมาก (> 20–30) | ปกติ–สูงเล็กน้อย | สูงมาก (> 25–30) |
| WBC (cells/µL) | 0–5 | > 500–1,000+ (PMN >80%) | 10–500 (Lymphocyte) | 50–500 (Lymphocyte) |
| CSF Glucose (Ratio) | ≥ 45 (≥ 0.6) | ต่ำมาก (< 40; Ratio < 0.4) | ปกติ (Ratio ≥ 0.5) | ต่ำ (< 40; Ratio < 0.4) |
| CSF Protein | 15–45 mg/dL | สูงมาก (> 100–500) | 50–100 | สูงมาก (> 100–500) |

## Lab & Imaging Workup

- [ ] **Hemoculture 2 Sets (เจาะก่อนให้ ATB ทุกราย!)** — บวกถึง 50–80% ช่วยยืนยันเชื้อแม้ได้ยาก่อน LP
- [ ] **Lumbar Puncture + Paired Blood Glucose** — วัด Opening pressure, ส่ง Cell count/Diff, Glucose, Protein, Gram stain, Bacterial C/S และ Multiplex Meningitis PCR (ส่ง AFB/GeneXpert/CrAg เพิ่มตามกลุ่มเสี่ยง)
- [ ] **Non-Contrast CT Brain** — เฉพาะผู้ที่เข้าเกณฑ์ IDSA ข้างต้น
- [ ] **CBC + Platelet, Coagulogram (PT/INR, aPTT)** — เช็กความปลอดภัยก่อนเจาะ LP (Plt ≥ 50,000, INR ≤ 1.5)
- [ ] **BUN / Cr + Electrolytes (Na⁺)** — คัดกรอง SIADH และปรับขนาด Vancomycin

## Treatment & Practical Order Set

### Empirical CNS Penetration Order Set (Adult — ต้องใช้ Meningeal Dose! 1 แถว = 1 ยา)
| ยา (Drug) | ขนาดยา (Meningeal Dose) | วิธีให้ / ระยะเวลา | ข้อบ่งชี้จำเพาะ |
|---|---|---|---|
| Dexamethasone | 10 mg | IV q6h × 4 วัน | ให้ก่อน/พร้อม ATB โดสแรกทุกราย (หยุดถ้าไม่ใช่ *S. pneumoniae / S. suis / H. influenzae*) |
| Ceftriaxone | 2 g | IV q12h | First-line คลุม *S. pneumoniae*, *N. meningitidis* และ *S. suis* |
| Vancomycin | 15–20 mg/kg (load 25–30) | IV q8–12h (Trough 15–20) | คลุม Penicillin/Cephalosporin-resistant *S. pneumoniae* & MRSA |
| Ampicillin | 2 g | IV q4h | **บังคับเพิ่ม** เมื่ออายุ ≥ 50 ปี, ตั้งครรภ์, ดื่มสุรา หรือภูมิคุ้มกันต่ำ (คลุม *Listeria*!) |
| Cefepime (หรือ Meropenem) | 2 g | IV q8h | ใช้แทน Ceftriaxone ใน Post-neurosurgery / Shunt / Head trauma (คลุม *P. aeruginosa*) |

- **Chemoprophylaxis (*N. meningitidis*)**: ให้ **Ciprofloxacin 500 mg PO single dose** แก่ผู้สัมผัสใกล้ชิด/บุคลากรที่สัมผัสเสมหะโดยไม่สวมหน้ากาก

## Disposition & Follow-up

- **ICU**: GCS ≤ 12, ชัก, Septic shock หรือสงสัยความดันในกะโหลกสูง
- **Hearing Screen (Audiometry)**: ตรวจการได้ยินในผู้ป่วย *S. pneumoniae* และ ***S. suis* (ไข้หูดับ)** ทุกรายก่อน/หลังจำหน่าย

## Thai CPG & Local Context

- **ไข้หูดับ (*Streptococcus suis*)**: พบบ่อยมากในภาคเหนือ/อีสานของไทยจากประวัติ **กินลาบหมูดิบ/ลู่/สัมผัสหมูดิบ** มักมาด้วยเยื่อหุ้มสมองอักเสบ + หูอื้อ/หูดับเฉียบพลัน → ตอบสนองดีมากต่อ **Ceftriaxone 2 g IV q12h × 14 วัน + Dexamethasone 10 mg IV q6h × 4 วัน**

## Clinical Pearls & Pitfalls

- **Pearl**: แม้จะให้ IV Ceftriaxone ไปแล้ว 1–2 ชม. ก่อนเจาะ LP แต่ค่า CSF WBC/Glucose/Protein ยังคงบอก Bacterial meningitis ชัดเจน และ PCR/Hemoculture ยังจับเชื้อได้ → อย่าชะลอยาเพื่อรอ LP!
- **Pitfall 1**: สั่ง Ceftriaxone 2 g OD (ขนาด CAP) แทน **2 g IV q12h** (Meningeal dose)
- **Pitfall 2**: ลืมเพิ่ม **Ampicillin** ในผู้ป่วยอายุ ≥ 50 ปี (Ceftriaxone + Vancomycin ไม่คลุม *Listeria*!)
