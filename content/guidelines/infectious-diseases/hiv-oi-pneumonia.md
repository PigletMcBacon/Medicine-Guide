---
id: hiv-oi-pneumonia
slug: hiv-oi-pneumonia
title: "HIV-Associated Pneumonia (PCP / TB) & Core Opportunistic Infections"
titleTh: "ปอดอักเสบและโรคติดเชื้อฉวยโอกาสในผู้ติดเชื้อเอชไอวี"
specialty: infectious-diseases
aliases: ["HIV", "AIDS", "PCP", "PJP", "Pneumocystis", "Cryptococcal Meningitis", "HIV Pneumonia", "CD4", "IRIS", "ปอดอักเสบเอชไอวี", "เชื้อราขึ้นสมอง", "เอชไอวี"]
setting: ["ER", "IPD", "ICU", "OPD"]
urgency: emergency
guidelineOrg: "NIH / CDC / HIVMA / IDSA & Thai National HIV CPG"
guidelineYear: 2025
thaiCpg: "แนวทางการตรวจรักษาและป้องกันการติดเชื้อเอชไอวี ประเทศไทย (Thai National HIV/AIDS Guidelines)"
thaiCpgYear: 2024
lastReviewed: "2026-12-13"
nextReviewDue: "2027-12-08"
status: current
calculators: ["crcl"]
drugs: ["TMP-SMX (Co-trimoxazole)", "Prednisolone", "Primaquine + Clindamycin", "Amphotericin B", "Flucytosine (5-FC)", "Fluconazole", "Anti-TB (IRZE)", "TDF/3TC/DTG (TLD)", "Azithromycin"]
labs: ["CD4 Count & HIV Viral Load", "ABG (คำนวณ PaO2 & A-a Gradient)", "CXR / CT Chest", "Sputum AFB + GeneXpert MTB/RIF", "Induced Sputum / BAL for P. jirovecii", "Serum Cryptococcal Ag (CrAg)", "Serum LDH", "Hemoculture (Bacterial + Fungal/Mycobacterial)", "LP + Opening Pressure (หากสงสัย CNS OI)"]
symptoms: ["progressive dyspnea", "dry cough", "subacute fever", "hypoxemia on exertion", "headache", "หอบเหนื่อยเรื้อรัง", "ไอแห้ง", "ไข้เรื้อรัง", "ออกซิเจนตกเวลาเดิน", "น้ำหนักลด", "ปวดหัวเรื้อรัง"]
summary: "แนวทางประเมินผู้ป่วย HIV ที่มีอาการปอดอักเสบตามระดับ CD4 (Bacterial vs TB vs PCP vs Talaromycosis/Fungal), การรักษา PCP (TMP-SMX + เกณฑ์ Steroid PaO₂ <70 / A-a ≥35), Cryptococcal Meningitis และ Timing การเริ่มยาต้าน ART เพื่อเลี่ยง IRIS"
changelog:
  - year: 2025
    summary: "NIH/CDC/IDSA OI Guidelines 2024–2025 & Thai HIV CPG: ย้ำการตรวจ Serum CrAg screening ในผู้ป่วย CD4 <100–200, สูตร Single-dose Liposomal Amphotericin B + 5-FC + Fluconazole ใน Cryptococcal meningitis (AMBITION trial), ย้ำเกณฑ์เริ่ม ART ที่ปลอดภัย (TB = 2 สัปดาห์; Cryptococcal/TB Meningitis = ชะลอ 4–8 สัปดาห์ เพื่อกัน IRIS รุนแรง)"
references:
  - title: "Guidelines for the Prevention and Treatment of Opportunistic Infections in Adults and Adolescents With HIV"
    org: "NIH / CDC / HIVMA / IDSA"
    year: 2025
    url: "https://clinicalinfo.hiv.gov/en/guidelines/hiv-clinical-guidelines-adult-and-adolescent-opportunistic-infections/whats-new"
  - title: "Thailand National Guidelines on HIV/AIDS Treatment and Prevention"
    org: "Department of Disease Control, Thailand"
    year: 2024
    url: "https://hivhub.ddc.moph.go.th/"
sources:
  - id: nih-oi-2025
    label: "NIH / IDSA OI 2025"
    org: "NIH / CDC / HIVMA / IDSA"
    year: 2025
    title: "Guidelines for the Prevention and Treatment of Opportunistic Infections in Adults and Adolescents With HIV"
    url: "https://clinicalinfo.hiv.gov/en/guidelines/hiv-clinical-guidelines-adult-and-adolescent-opportunistic-infections/whats-new"
    region: international
  - id: thai-hiv-2024
    label: "Thai HIV CPG 2024"
    org: "กรมควบคุมโรค กระทรวงสาธารณสุข"
    year: 2024
    title: "แนวทางการตรวจรักษาและป้องกันการติดเชื้อเอชไอวี ประเทศไทย"
    url: "https://hivhub.ddc.moph.go.th/"
    region: thai
---

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **แนวทางวินิจฉัย**: แยกกลุ่มโรคตามระดับ **CD4**, **CXR/HRCT** และ **Room-Air ABG** ร่วมกับส่ง **Sputum AFB/GeneXpert (TB)**, **Induced Sputum/BAL (PCP)**, **Serum/CSF CrAg + LP Opening Pressure (Cryptococcosis)** และ **Wright Stain ผื่น (Talaromycosis)**
- **ค่า Cutoff สำคัญ**: **Moderate–Severe PCP**: **Room-air PaO₂ < 70 mmHg** หรือ **A-a gradient ≥ 35 mmHg** (Early PCP: SpO₂ ลดลง **≥ 3–5%** หลังเดิน 1–2 นาที); **Crypto Increased ICP**: **CSF OP ≥ 25 cmH₂O**; **CrAg Screen**: **CD4 < 100–200 cells/µL**

### HIV Pneumonia & Core OI Diagnostic Flowchart
```mermaid
flowchart TD
    A["HIV Patient with Fever / Cough / Dyspnea"] --> B["Airborne Isolation + CXR + Room-Air ABG + Sputum AFB/GeneXpert"]
    B --> C{"Sputum AFB or GeneXpert MTB/RIF Positive?"}
    C -->|"Yes"| D["Start Anti-TB 2HRZE/4HR -> Start ART within 2 Weeks + DTG BID"]
    C -->|"No / Pending"| E{"CD4 < 200 + Dry Cough / Bilateral GGO / Exercise Desat?"}
    E -->|"Yes - Suspected PCP"| F{"Room-Air PaO2 < 70 or A-a >= 35 mmHg?"}
    F -->|"Yes - Moderate-Severe"| G["IV TMP-SMX + Adjunctive Steroid within 72 hr"]
    F -->|"No - Mild"| H["PO TMP-SMX 21 Days + Check Induced Sputum/BAL"]
    E -->|"No"| I{"Focal Consolidation / Acute Fever?"}
    I -->|"Yes"| J["Treat Bacterial CAP: Ceftriaxone + Azithromycin - Avoid FQ!"]
    I -->|"CD4 < 100"| K["Check Serum CrAg & Skin Scraping / Fungal Blood Culture"]
    K --> L{"CrAg Positive or Headache?"}
    L -->|"Yes"| M["LP + OP -> AmB + 5-FC + Defer ART 4-6 Weeks"]
    L -->|"Umbilicated Papules"| N["Wright Stain for Talaromyces marneffei -> IV AmB 14d"]
```

### เกณฑ์ความรุนแรงของ PCP และเกณฑ์สำคัญของ HIV OIs (Formal Cutoffs)
| โรค / เกณฑ์ | ตัวเลข Cutoff ที่ใช้ตัดสินใจ | ความสำคัญทางคลินิก |
|---|---|---|
| Moderate–Severe PCP | **Room-air PaO₂ < 70 mmHg** หรือ **A-a gradient ≥ 35 mmHg** | ข้อบ่งชี้ให้ **Adjunctive Steroid** ภายใน ≤ 72 ชม. |
| Early PCP Exercise Desaturation | SpO₂ ตกลง **≥ 3–5%** หลังเดิน 1–2 นาที | มีความไวสูงใน Early PCP ที่ CXR และ SpO₂ ตอนพักยังปกติ |
| Cryptococcal Increased ICP | CSF Opening Pressure **≥ 25 cmH₂O** | ควรทำ **Daily Therapeutic LP** จนกว่า OP < 20 cmH₂O |
| Serum CrAg Screening | **CD4 < 100–200 cells/µL** | หากผลบวกควรเจาะ LP เสมอแม้ไม่มีอาการปวดศีรษะ |

### แนวทางคิดหาสาเหตุ HIV-Associated Pneumonia ตามระดับ CD4
| ระดับ CD4 | เชื้อก่อโรคหลัก (บริบทประเทศไทย) | ลักษณะเด่นทางคลินิก & CXR |
|---|---|---|
| **ทุกระดับ CD4 (Bacterial)** | **Bacterial Pneumonia** (*S. pneumoniae, H. influenzae, S. aureus*) | ไข้สูงเฉียบพลัน ไอมีเสมหะขุ่น, Focal consolidation บน CXR |
| **ทุกระดับ CD4 (TB)** | **Pulmonary Tuberculosis (TB)** | CD4 สูง: Upper lobe cavitary; CD4 ต่ำ: Diffuse / Miliary / Hilar lymphadenopathy หรือ CXR เกือบปกติ |
| **CD4 < 200 cells/µL** | **Pneumocystis Pneumonia (PCP / PJP)** | ไอแห้ง ไข้ต่ำ หอบเหนื่อยมากเวลาเดิน (Exercise desaturation), ฟังปอดมักเกือบปกติ, LDH สูง, CXR Bilateral perihilar ground-glass |
| **CD4 < 100 (Talaromycosis)** | ***Talaromyces marneffei*** *(พบบ่อยภาคเหนือ/อีสาน)*, Histoplasmosis, MAC | ไข้ ตับม้ามโต ซีด ตุ่มผิวหนังบุ๋มกลาง (Umbilicated papules) |
| **CD4 < 100 (Cryptococcosis)** | ***Cryptococcus neoformans*** / CMV | ปวดศีรษะเรื้อรัง, **Serum CrAg (+)**, Pulmonary nodules หรือ Meningitis |

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **ABG (Room Air) หรือ SpO₂ at Rest & Exertion** — คำนวณ `PaO₂ < 70 mmHg` และ `A-a gradient ≥ 35 mmHg` เพื่อตัดสินใจให้ **Adjunctive Steroid ใน PCP**
- [ ] **Chest X-Ray (+ HRCT Chest หาก CXR ปกติแต่ Hypoxemia เด่น)** — แยก Focal consolidation (Bacterial) vs Bilateral ground-glass (PCP) vs Cavitary/Lymphadenopathy (TB)
- [ ] **Sputum AFB (×2–3 วัน) + GeneXpert MTB/RIF** — ส่งตรวจทุกรายภายใต้ Airborne Isolation เพื่อคัดกรองวัณโรคและ Rifampicin resistance

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **Induced Sputum / BAL for PCP (GMS / Giemsa / IF / PCR)** — ไม่ควรชะลอการเริ่ม TMP-SMX เพื่อรอทำ BAL (เชื้อ PCP ยังตรวจพบได้หลายวันหลังเริ่มยา)
- [ ] **Serum Cryptococcal Antigen (CrAg)** — คัดกรองทุกรายที่ CD4 < 100–200 (หากผลบวกควรเจาะ **LP + วัด OP** แม้ไม่มีอาการปวดศีรษะ)
- [ ] **Hemoculture (Bacterial + Fungal/Mycobacterial — Myco/F Lytic)** — ในผู้ป่วย CD4 < 100 เพื่อหา *T. marneffei*, MAC, *Salmonella* (ร่วมกับ Skin scraping Wright stain หากมีตุ่มบุ๋มกลาง)

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **CD4 Count, HIV Viral Load, CBC, BUN/Cr, Electrolytes, LFT, Serum LDH** — ประเมินระดับภูมิคุ้มกัน, LDH (ไวแต่ไม่จำเพาะสำหรับ PCP) และค่าพื้นฐานก่อนเริ่มยา (TMP-SMX อาจทำให้ K⁺ สูงและ Cr สูงขึ้นโดยไม่ได้มีไตวายจริง)
- [ ] **G6PD Screening** — ตรวจก่อนให้ **Primaquine** หรือ **Dapsone** (ทางเลือกเมื่อแพ้ Sulfa/TMP-SMX)

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **Airborne Isolation**: แยกห้องทันทีในผู้ป่วยที่มีไข้ ไอ และ CXR ผิดปกติ จนกว่าจะ Rule out Pulmonary TB
- **Severe PCP Steroid Window**: ประเมิน Room-Air ABG หาก `PaO₂ < 70 mmHg` หรือ `A-a gradient ≥ 35 mmHg` ให้ฉีด **Methylprednisolone / Prednisolone** ก่อนหรือพร้อม **TMP-SMX** โดสแรกภายใน **≤ 72 ชม.**
- **Cryptococcal Increased ICP**: หาก `CSF OP ≥ 25 cmH₂O` ให้ระบาย CSF ทันที (หลีกเลี่ยงการใช้ Steroid หรือ Acetazolamide)

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
#### Pneumocystis Pneumonia (PCP) — ระยะเวลารักษา 21 วัน (1 แถว = 1 ยา)
| ยา (Drug) | Line of Therapy | ขนาดยา (Adult) | วิธีให้ / ระยะเวลา | เหมาะกับผู้ป่วยกลุ่มไหน (Patient-Specific Selection) |
|---|---|---|---|---|
| TMP-SMX (IV — Moderate–Severe) | 1st-Line | 15–20 mg/kg/day (ส่วน TMP) *(เช่น 60 kg ≈ 300 mg q8h)* | IV แบ่ง q6–8h × 21 วัน (สลับ PO เมื่อดีขึ้น) | Moderate–Severe PCP (`PaO₂ < 70` / `A-a ≥ 35`) — ลดขนาด 50% เมื่อ CrCl 15–30; ระวัง Hyperkalemia, ผื่นแพ้ยา, Cytopenia |
| TMP-SMX (PO — Mild) | 1st-Line | Bactrim DS (160/800) 2 เม็ด | PO q8h × 21 วัน (ปรับตาม นน.) | Mild PCP (`PaO₂ ≥ 70` & `A-a < 35`) กินได้และไม่อาเจียน |
| Prednisolone (PO) | Adjunctive (1st-Line) | 40 mg BID × 5d → 40 mg OD × 5d → 20 mg OD × 11d | PO taper รวม 21 วัน (เริ่ม ≤ 72 ชม.) | ให้เมื่อ **`PaO₂ < 70` หรือ `A-a ≥ 35`** (ช่วยลดอัตราการเสียชีวิตอย่างชัดเจน) |
| Methylprednisolone (IV) | Adjunctive (IV Option) | 75% ของขนาด Prednisolone (เช่น 30 mg IV q12h × 5d) | IV taper รวม 21 วัน | ผู้ป่วย Moderate–Severe PCP ที่กินไม่ได้หรือใส่ท่อช่วยหายใจ |
| Clindamycin + Primaquine | Alternative (แพ้ Sulfa / ดื้อ TMP-SMX) | Clindamycin 600 mg + Primaquine 30 mg base | Clinda IV/PO q8h + Primaquine PO OD × 21 วัน | แพ้ Sulfa หรือ TMP-SMX รุนแรง (ต้องตรวจ G6PD ปกติก่อนให้ Primaquine และหลีกเลี่ยงในหญิงตั้งครรภ์) |
| Atovaquone (Suspension) | Alternative (แพ้ Sulfa — Mild) | 750 mg | PO BID พร้อมอาหารไขมัน × 21 วัน | แพ้ Sulfa ใน Mild–Moderate PCP หรือมีภาวะพร่อง G6PD |
| IV Pentamidine | 2nd-Line / Alternative (แพ้ Sulfa — Severe) | 4 mg/kg | IV หยดช้าๆ 1–2 ชม. OD × 21 วัน | Severe PCP ที่แพ้ Sulfa รุนแรงและให้ Primaquine ไม่ได้ (เช่น G6PD deficiency / ตั้งครรภ์) — ระวัง Hypoglycemia, QTc ยาว, AKI, Pancreatitis |

#### Core HIV OIs ที่พบบ่อยคู่กันบนวอร์ด (1 แถว = 1 โรค/สูตร)
| โรคติดเชื้อฉวยโอกาส | Line of Therapy | สูตรยามาตรฐาน (Adult) | เหมาะกับผู้ป่วยกลุ่มไหน & ข้อควรระวัง |
|---|---|---|---|
| Bacterial Pneumonia ใน HIV | 1st-Line | Ceftriaxone 2 g IV OD + Azithromycin 500 mg OD | HIV ทุกระดับ CD4 (หลีกเลี่ยงการใช้ Fluoroquinolone เดี่ยวก่อน Rule out TB; หากแพ้ Beta-lactam รุนแรงควรปรึกษา ID และตรวจ TB ก่อน) |
| Cryptococcal Meningitis (AMBITION) | 1st-Line (WHO/NIH Preferred) | Liposomal AmB 10 mg/kg IV single dose + 5-FC 100 mg/kg/d + Fluconazole 1,200 mg/d × 14 วัน | ลดพิษไตจาก AmB ได้มาก — ปรับขนาด 5-FC ตาม CrCl และทำ Serial LP หาก OP ≥ 25 |
| Cryptococcal Meningitis (Conventional) | 1st-Line (รพ.ไทยไม่มี Liposomal) | Amphotericin B Deoxycholate 0.7–1 mg/kg/d IV + 5-FC 100 mg/kg/d (หรือ Fluconazole 800–1,200 mg/d) × 14 วัน | ให้ **Pre-hydrate NSS 1 L + KCl/MgSO₄** ป้องกัน AKI และ K⁺/Mg²⁺ ตก → ต่อ Fluconazole 400–800 mg/d × 8 wks → 200 mg/d |
| *Talaromyces marneffei* (ภาคเหนือ/อีสาน) | 1st-Line | Amphotericin B 0.7 mg/kg/d IV × 14 วัน → Itraconazole 200 mg PO BID × 10 สัปดาห์ | HIV CD4 < 100 ที่มีตุ่มบุ๋มกลางหรือตับม้ามโต (ขูดผื่นย้อม Wright stain เห็น binary fission) |

### 3. Non-Pharmacologic & Procedures
- **Serial Therapeutic LP (Cryptococcal Meningitis)**: เจาะระบาย CSF ซ้ำทุกวันหาก `OP ≥ 25 cmH₂O` จนกว่า OP < 20 cmH₂O (ทำ CT Brain ก่อน LP หากมี focal deficit หรือซึม)
- **Safe ART Timing เพื่อป้องกัน CNS-IRIS**:
  - **PCP / OI ทั่วไป (ไม่มี CNS)** และ **Pulmonary TB**: เริ่ม ART ภายใน **2 สัปดาห์** (เพิ่ม **DTG เป็น 50 mg BID** เมื่อใช้คู่ Rifampicin)
  - **Cryptococcal Meningitis**: **ชะลอ ART 4–6 สัปดาห์** หลังเริ่มยาต้านเชื้อรา
  - **TB Meningitis (TBM)**: **ชะลอ ART 4–8 สัปดาห์**

### 4. Supportive Care
- **Amphotericin B Renal Protection**: ให้ **Pre-hydrate NSS 1 L + KCl/MgSO₄** ก่อนหยด Amphotericin B Deoxycholate เพื่อป้องกัน AKI, Hypokalemia และ Hypomagnesemia
- **Primary & Secondary OI Prophylaxis**: ให้ **TMP-SMX 1 DS PO OD** เมื่อ **CD4 < 200** (และต่อเนื่องหลังหาย PCP จน **CD4 > 200 นาน ≥ 3 เดือน** หลังได้ ART; ในไทยหาก CD4 < 100 พิจารณาป้องกัน Cryptococcosis เมื่อ CrAg+)
- **Oxygen Therapy**: ให้ออกซิเจนประคองและเตรียมเครื่องช่วยหายใจใน Severe PCP

### 5. Monitoring & Lab Follow-up
- **PCP Treatment Response**: ติดตาม SpO₂, CXR และอาการใน 5–7 วัน (หากได้ Steroid แล้วยังไข้ไม่ลงหรือ CXR แย่ลง ควรทบทวนหา **Pulmonary TB** ที่อาจพบร่วม)
- **Drug Toxicity Monitoring**: ตรวจ BUN/Cr, K⁺, Mg²⁺ และ CBC (TMP-SMX อาจกดไขกระดูก ทำให้ K⁺ สูง และ Cr ขึ้นปลอม; AmB เสี่ยงพิษไตและ K⁺/Mg²⁺ ตก; Pentamidine ควรติดตาม DTX และ QTc)
- **CD4 Monitoring**: ติดตาม CD4 เพื่อพิจารณาหยุด Secondary Prophylaxis เมื่อ **CD4 > 200 cells/µL นาน ≥ 3 เดือน**

## Red Flags & Immediate Stabilization

- **Severe PCP with Hypoxemia**: หาก `PaO₂ < 70 mmHg` (on room air) หรือ `A-a gradient ≥ 35 mmHg` (หรือ `SpO₂ < 92%` ต้องใช้ O₂) ควรเริ่ม **Systemic Corticosteroid ทันทีภายใน ≤ 72 ชม.** (ก่อนหรือพร้อม TMP-SMX โดสแรก 15–30 นาที)
- **Airborne Isolation**: ผู้ป่วย HIV ที่มีไข้ ไอ และ CXR ผิดปกติ ควรแยกห้อง Airborne precaution จนกว่าจะ Rule out Pulmonary TB (Sputum AFB / GeneXpert)
- **Increased ICP ใน Cryptococcal Meningitis**: ทำ CT Brain ก่อน LP หากมี focal deficit หรือซึม และวัด Opening Pressure เสมอ หาก `OP ≥ 25 cmH₂O` ให้ทำ **Daily Therapeutic LP** จน OP < 20 cmH₂O (ไม่ควรใช้ Steroid หรือ Acetazolamide ลด ICP ใน Cryptococcal meningitis)

## Disposition & Follow-up

- **Secondary Prophylaxis หลังหาย PCP**: ให้ **TMP-SMX 1 DS tab PO OD** (หรือ 3×/wk) ต่อเนื่องจน **CD4 > 200 cells/µL นาน ≥ 3 เดือน** หลังได้ ART (ในไทยหาก CD4 < 100 แนะนำป้องกัน Cryptococcosis ด้วยหาก CrAg+)
- **Primary Prophylaxis (เมื่อ CD4 < 200)**: ให้ **TMP-SMX** ป้องกัน PCP และ Toxoplasmosis ทุกราย

## What's New & Changelog

- **NIH / CDC / IDSA 2024–2025 & Thai HIV Guidelines**:
  - สูตร First-line ART ประเทศไทยคือ **TLD (Tenofovir/Lamivudine/Dolutegravir)** โดยหากได้ **Rifampicin** รักษา TB ร่วมด้วย ต้องเสริม **DTG 50 mg** อีก 1 เม็ดห่างกัน 12 ชม. (รวมเป็น 50 mg BID) เนื่องจาก Rifampicin เร่งการทำลาย DTG
  - สูตร **AMBITION** (Single high-dose Liposomal Amphotericin B 10 mg/kg + 5-FC + Fluconazole) เป็นทางเลือกมาตรฐานใหม่ของ WHO/NIH ที่ช่วยลดพิษต่อไตจาก AmB

## Thai CPG & Local Context

- **อย่ามองข้าม *Talaromyces marneffei* และ Melioidosis**: ในผู้ป่วย HIV ไทยที่มีไข้เรื้อรัง ปอดอักเสบ ตับม้ามโต ร่วมกับผื่นตุ่มบุ๋มกลางบริเวณหน้าหรือลำตัว (คล้าย molluscum) การขูดผื่นย้อม **Wright stain** ดูข้างเตียงช่วยให้วินิจฉัยได้ภายใน 15 นาที
- **Co-infection PCP + TB พบบ่อยในไทย**: แม้จะวินิจฉัย PCP ชัดเจนแล้วและให้ Steroid อยู่ หากไข้ไม่ลงหรือ CXR แย่ลงใน 5–7 วัน ควรทบทวนหา Pulmonary TB ที่ซ่อนอยู่เสมอ

## Clinical Pearls & Pitfalls

- **Pearl (Exercise-Induced Desaturation)**: ผู้ป่วย HIV ที่มาด้วยหอบเหนื่อยแต่ **SpO₂ ตอนนั่งพักยัง 95% และ CXR เกือบปกติ** หากลองให้เดินข้างเตียง 1–2 นาทีแล้ว **SpO₂ ตกลง ≥ 3–5%** ควรนึกถึง **Early PCP**
- **Pitfall 1**: การรีบเริ่มยาต้านไวรัส (ART) ทันทีในสัปดาห์แรกของผู้ป่วย **Cryptococcal Meningitis** หรือ **TB Meningitis** อาจทำให้เกิด **Paradoxical CNS-IRIS** จนสมองบวมรุนแรงและเสียชีวิต
- **Pitfall 2**: การลืมให้ **Prednisolone** ในผู้ป่วย PCP ที่ `PaO₂ < 70 mmHg` หรือให้ช้าเกิน 72 ชม. อาจทำให้ผู้ป่วยอาการทรุดลงในวันที่ 3–5 จากการอักเสบหลังเชื้อแตกตัวจนต้องใส่ท่อช่วยหายใจ
