---
id: cap
slug: cap
title: "Community-Acquired Pneumonia (CAP)"
titleTh: "โรคปอดอักเสบชุมชน"
specialty: pulmonology
aliases: ["CAP", "Pneumonia", "ปอดอักเสบ", "ปอดบวม"]
setting: ["ER", "IPD", "ICU", "OPD"]
urgency: urgent
guidelineOrg: "ATS 2025 / IDSA • Thai Thoracic Society"
guidelineYear: 2025
thaiCpg: "Thoracic Society of Thailand CAP CPG"
thaiCpgYear: 2022
lastReviewed: "2026-12-08"
nextReviewDue: "2027-12-08"
status: current
calculators: ["curb65", "crcl"]
drugs: ["Amoxicillin", "Amoxicillin-Clavulanate", "Azithromycin", "Doxycycline", "Ceftriaxone", "Levofloxacin", "Ceftazidime", "Meropenem", "Hydrocortisone"]
labs: ["CXR", "Lung Ultrasound", "CBC", "BUN/Cr", "Electrolytes", "Sputum Gram Stain & C/S", "Hemoculture 2 sets", "Influenza/COVID-19 Test", "Sputum AFB / GeneXpert"]
symptoms: ["cough", "fever", "dyspnea", "ไอมีเสมหะ", "ไข้", "หอบเหนื่อย"]
summary: "แนวทางรักษา CAP แยกฉบับชัดเจนระหว่าง ATS 2025 Update (ระยะสั้น 3–4 วัน, Lung US, Steroid ใน Severe CAP) กับ Thai CAP CPG (บริบท Melioidosis และ TB ในไทย)"
sources:
  - id: ats-2025-cap
    label: "ATS 2025 / IDSA"
    org: "American Thoracic Society (ATS) & IDSA"
    year: 2025
    title: "Diagnosis and Management of Community-Acquired Pneumonia: An Official ATS Clinical Practice Guideline Update (2025)"
    url: "https://www.atsjournals.org/journal/ajrccm"
    region: international
  - id: thai-cap-cpg
    label: "Thai Thoracic CPG"
    org: "สมาคมอุรเวชช์แห่งประเทศไทยฯ"
    year: 2022
    title: "แนวทางเวชปฏิบัติการดูแลรักษาผู้ป่วยโรคปอดอักเสบชุมชนในประเทศไทย"
    url: "https://www.thaichest.net/"
    region: thai
changelog:
  - year: 2025
    summary: "ATS 2025 CAP Update: รองรับ Lung Ultrasound, แนะนำระยะยาปฏิชีวนะสั้นลง (<5 วัน ขั้นต่ำ 3 วัน) ใน Nonsevere CAP ที่อาการคงที่, พิจารณา Corticosteroid เฉพาะ Severe CAP และงด ATB ในผู้ป่วยนอกแข็งแรงที่ตรวจพบเชื้อไวรัสชัด"
references: []
---

<!-- source: ats-2025-cap -->

## Red Flags & Immediate Stabilization

- **Hypoxemia / Respiratory Failure**: SpO₂ < 92% (หรือ < 88% ใน COPD), RR ≥ 30/min → ให้ O₂ (เป้า 92–96% หรือ 88–92% ใน COPD), เตรียม HFNC / Intubation
- **Severe CAP (IDSA/ATS Criteria — 1 Major หรือ ≥ 3 Minor → พิจารณา ICU)**:
  - **Major**: Septic shock ที่ต้องใช้ Vasopressor หรือ Respiratory failure ต้องใส่ท่อช่วยหายใจ
  - **Minor**: RR ≥ 30, PaO₂/FiO₂ ≤ 250, Multilobar infiltrates, Confusion, BUN ≥ 20, WBC < 4,000, Plt < 100,000, Temp < 36°C, Hypotension ที่ต้องให้สารน้ำกู้ชีพ

## Diagnostic Criteria & Differential Diagnosis

- อาการติดเชื้อทางเดินหายใจส่วนล่างเฉียบพลัน + ภาพถ่ายรังสีทรวงอก (CXR) พบ **New pulmonary infiltrate** *(ATS 2025: รองรับ **Lung Ultrasound** โดยแพทย์ผู้ชำนาญเป็นทางเลือก/เสริม CXR)*
- **Viral-Positive Outpatient CAP (ATS 2025)**: ผู้ป่วยนอกแข็งแรง ไม่มีโรคร่วม และตรวจพบเชื้อไวรัสทางเดินหายใจชัด → พิจารณา **ชะลอ/งดยาปฏิชีวนะ** (แต่ยังต้องให้หากมีโรคร่วม, Admit หรือ CXR เข้าได้กับ bacterial)

## Lab & Imaging Workup

- [ ] **Chest X-Ray (หรือ Lung Ultrasound โดยผู้ชำนาญ)** — ยืนยัน infiltration และคัดกรอง Pleural effusion / Cavitation
- [ ] **SpO₂ / ABG + CBC + BUN/Cr + Electrolytes** — คำนวณ **CURB-65** และปรับขนาดยาตาม CrCl
- [ ] **Hemoculture 2 Sets + Sputum Gram Stain & Culture** — ส่งใน **Severe CAP** หรือผู้ป่วยที่ต้องคลุม MRSA / *Pseudomonas*
- [ ] **Influenza / COVID-19 Rapid Test หรือ PCR** — เพื่อพิจารณา Oseltamivir หรืองด ATB ในผู้ป่วยนอกแข็งแรง

## Treatment & Practical Order Set

### Empirical Antibiotics ตาม ATS 2025 / IDSA (1 แถว = 1 สูตร)
| กลุ่มผู้ป่วย | สูตรยา First-Line | ขนาดยา (Adult) | ระยะเวลา (ATS 2025) |
|---|---|---|---|
| OPD แข็งแรง ไม่มีโรคร่วม | Amoxicillin | 1 g PO TID | 3–4 วัน (ขั้นต่ำ 3 วันเมื่อคงที่) |
| OPD แข็งแรง (ทางเลือก) | Doxycycline | 100 mg PO BID | 3–4 วัน |
| OPD มีโรคร่วม (DM/ไต/ตับ/หัวใจ/COPD) | Amox-Clav + Azithromycin | 875/125 mg BID + 500 mg OD × 3d | 3–5 วัน (หรือ Levofloxacin 750 mg OD) |
| IPD Non-Severe CAP | Ceftriaxone + Azithromycin | 1–2 g IV OD + 500 mg PO/IV OD | 3–4 วัน (ขั้นต่ำ 3 วันเมื่อคงที่ ≥48 ชม.) |
| IPD Severe CAP (ICU) | Ceftriaxone + Azithromycin (หรือ Levofloxacin) | 2 g IV OD + Azithro 500 mg IV OD | ≥ 5 วัน (ทั่วไป 5–7 วัน) |
| Severe CAP (Adjunctive Steroid — ATS 2025) | Hydrocortisone (CAPE COD) | 200 mg/day IV continuous × 4–7 วัน | **เฉพาะ Severe CAP เท่านั้น** (ห้ามใช้ใน Nonsevere CAP หรือ Influenza!) |

## Disposition & Follow-up

- **OPD (CURB-65 0–1)**: กลับบ้านได้หาก SpO₂ ≥ 92% กินยาได้ นัดประเมินใน 48–72 ชม.
- **IPD (CURB-65 = 2)** / **ICU (CURB-65 ≥ 3 หรือ Severe CAP)**
- **Follow-up CXR (6–8 สัปดาห์)**: เฉพาะผู้สูบบุหรี่หรืออายุ > 50 ปีเพื่อคัดกรองมะเร็งปอด

<!-- source: thai-cap-cpg -->

## Red Flags & Immediate Stabilization

- **Melioidosis Alert ในประเทศไทย**: ผู้ป่วยเบาหวาน / ไตวาย / ภาคอีสาน ที่มาด้วย Severe CAP + Septic shock **ห้ามใช้ Ceftriaxone เดี่ยว** เพราะ *B. pseudomallei* ดื้อต่อ Ceftriaxone → ต้องสตาร์ท **Ceftazidime 2 g IV q8h** หรือ **Meropenem 1 g IV q8h** ทันที!
- **Pulmonary TB Precaution**: ไทยมีความชุกวัณโรคสูง → **ห้ามจ่าย Fluoroquinolone (Levofloxacin/Moxifloxacin)** ก่อนคัดกรอง TB ในผู้ป่วยที่ไอเรื้อรัง > 2 สัปดาห์ น้ำหนักลด หรือ CXR สงสัย TB!

## Diagnostic Criteria & Differential Diagnosis

- ซักประวัติพื้นที่อาศัย อาชีพเกษตรกร (Melioidosis), อาการไอเรื้อรัง/น้ำหนักลด/ประวัติสัมผัส TB และตรวจ CXR ร่วมเสมอ

## Lab & Imaging Workup

- [ ] **Sputum AFB / GeneXpert MTB/RIF** — ส่งทุกรายที่มีประวัติไอ > 2 สัปดาห์ น้ำหนักลด หรือ CXR ผิดปกติที่ Upper lobe / มีโพรง
- [ ] **Hemoculture 2 Sets + Sputum C/S** — ส่งในผู้ป่วยเบาหวาน/Severe CAP เพื่อจับ Melioidosis และเชื้อดื้อยา
- [ ] **Ultrasound Abdomen** — หากผลเพาะเชื้อขึ้น *B. pseudomallei* เพื่อตรวจหาฝีในตับและม้าม

## Treatment & Practical Order Set

### สูตรยาที่ปรับใช้จริงใน รพ.ไทย (1 แถว = 1 ยา)
| สถานการณ์ในไทย | ยา (Drug) | ขนาดยา (Dose) | ข้อควรระวังเฉพาะไทย |
|---|---|---|---|
| IPD CAP ทั่วไป | Ceftriaxone + Azithromycin | 2 g IV OD + 500 mg PO OD × 3–5 วัน | ตรวจ QTc ก่อนให้ Azithromycin ในผู้สูงอายุ/HypoK |
| IPD สงสัย Aspiration | Ampicillin-Sulbactam (หรือ Amox-Clav) | 3 g IV q6h (หรือ 1.2 g IV q8h) | ไม่จำเป็นต้องเพิ่ม Metronidazole ซ้ำซ้อน |
| Severe CAP เสี่ยง Melioidosis (DM/อีสาน) | Ceftazidime | 2 g IV q8h (+ Azithromycin) | เปลี่ยนเป็น Meropenem 1 g q8h หากช็อก/ICU |
| Severe CAP เสี่ยง *Pseudomonas* | Piperacillin-Tazobactam (หรือ Cefepime) | 4.5 g IV q6h (หรือ Cefepime 2 g q8h) | ให้แบบ Extended infusion 3–4 ชม. ในผู้ป่วยวิกฤต |

<!-- source: comparison -->

## Key Differences (ATS 2025 vs Thai CAP CPG)

| ประเด็นเปรียบเทียบ | ATS 2025 / IDSA | บริบทประเทศไทย (Thai CAP CPG) |
|---|---|---|
| Respiratory Fluoroquinolone | ใช้เป็นทางเลือก Monotherapy ได้ใน OPD มีโรคร่วม / IPD | **ควรหลีกเลี่ยงเป็น First-line** ก่อน Rule out Pulmonary TB (กันบดบังและดื้อยา XDR-TB) |
| เชื้อเฉพาะถิ่นใน Severe CAP | เน้น *S. pneumoniae*, MRSA, *P. aeruginosa* | ต้องคัดกรองและคลุม **Melioidosis (*B. pseudomallei*)** ในผู้ป่วยเบาหวาน/ภาคอีสานด้วย Ceftazidime/Meropenem |
| ระยะเวลารักษา Nonsevere CAP | **< 5 วัน (ขั้นต่ำ 3 วัน)** เมื่ออาการคงที่ ≥48 ชม. | เริ่มประยุกต์ใช้ 5 วัน (หรือ 3–5 วันในรายตอบสนองดี ไม่มีฝี/Melioidosis) |
