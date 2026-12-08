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
lastReviewed: "2026-12-08"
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

## Red Flags & Immediate Stabilization

- **Severe PCP (*Pneumocystis jirovecii* Pneumonia) with Hypoxemia**:
  - หาก `PaO₂ < 70 mmHg` (on room air) หรือ `A-a gradient ≥ 35 mmHg` (หรือ `SpO₂ < 92%` ที่ต้องใช้ O₂) → **ต้องเริ่ม Systemic Corticosteroid ทันทีภายใน ≤ 72 ชม.** (ควรให้ก่อนหรือพร้อม TMP-SMX โดสแรก 15–30 นาที เพื่อลดอัตราตายและภาวะการหายใจล้มเหลว!)
- **Airborne Isolation ทันที!** ผู้ป่วย HIV ที่มาด้วยไข้ + ไอ + CXR ผิดปกติ **ต้องแยกห้อง Airborne precaution จนกว่าจะ Rule out Pulmonary TB** (ตรวจ Sputum AFB / GeneXpert) เพราะ TB พบร่วมกับ PCP ได้บ่อยมากในไทย!
- **Increased ICP ใน Cryptococcal Meningitis** (CD4 < 100 มาด้วยปวดหัวเรื้อรัง ตาพร่า ซึม): ทำ **CT Brain ก่อน LP** หากมี focal deficit/ซึม → **วัด Opening Pressure เสมอ!** หาก `OP ≥ 25 cmH₂O` ต้องทำ **Therapeutic LP ระบาย CSF ซ้ำทุกวัน** จน OP < 20 cmH₂O (ลดอัตราตายชัดเจน — **ห้ามใช้ Steroid หรือ Acetazolamide ลด ICP ใน Crypto!**)

## Diagnostic Criteria & Differential Diagnosis

### แนวทางคิดหาสาเหตุ HIV-Associated Pneumonia ตามระดับ CD4
| ระดับ CD4 | เชื้อก่อโรคหลัก (บริบทประเทศไทย) | ลักษณะเด่นทางคลินิก & CXR |
|---|---|---|
| **ทุกระดับ CD4 (Bacterial)** | **Bacterial Pneumonia** (*S. pneumoniae, H. influenzae, S. aureus*) | ไข้สูงเฉียบพลัน ไอมีเสมหะขุ่น, Focal consolidation บน CXR |
| **ทุกระดับ CD4 (TB)** | **Pulmonary Tuberculosis (TB)** | CD4 สูง: Upper lobe cavitary; CD4 ต่ำ: Diffuse / Miliary / Hilar lymphadenopathy หรือ CXR เกือบปกติ |
| **CD4 < 200 cells/µL** | **Pneumocystis Pneumonia (PCP / PJP)** | ไอแห้ง ไข้ต่ำ หอบเหนื่อยมากเวลาเดิน (Exercise desaturation), ฟังปอดมักเกือบปกติ, LDH สูง, CXR Bilateral perihilar ground-glass |
| **CD4 < 100 (Talaromycosis)** | ***Talaromyces marneffei*** *(พบบ่อยภาคเหนือ/อีสาน)*, Histoplasmosis, MAC | ไข้ ตับม้ามโต ซีด **ตุ่มผิวหนังบุ๋มกลาง (Umbilicated papules)** |
| **CD4 < 100 (Cryptococcosis)** | ***Cryptococcus neoformans*** / CMV | ปวดหัวเรื้อรัง, **Serum CrAg (+)**, Pulmonary nodules หรือ Meningitis |

## Lab & Imaging Workup

- [ ] **ABG (Room Air) หรือ SpO₂ at Rest & Exertion** — คำนวณ `PaO₂` และ `A-a gradient` เพื่อตัดสินใจให้ **Adjunctive Steroid ใน PCP!**
- [ ] **Chest X-Ray (+ HRCT Chest หาก CXR ปกติแต่ Hypoxemia เด่น)** — แยก Focal consolidation (Bacterial) vs Bilateral ground-glass (PCP) vs Cavitary/Lymphadenopathy (TB)
- [ ] **Sputum AFB (×2–3 วัน) + GeneXpert MTB/RIF** — **ส่งทุกราย!** เพื่อคัดกรองวัณโรคและ Rifampicin resistance
- [ ] **Induced Sputum / BAL for PCP (GMS / Giemsa / Immunofluorescence / PCR)** — อย่าชะลอการเริ่ม TMP-SMX เพื่อรอทำ BAL! (เชื้อ PCP ยังคงตรวจเจอได้หลายวันหลังเริ่มยา)
- [ ] **CD4 Count, HIV Viral Load, CBC, BUN/Cr, Electrolytes, LFT, Serum LDH** — ประเมินระดับภูมิคุ้มกัน, ตรวจ LDH (ไวแต่ไม่จำเพาะสำหรับ PCP), และเช็ก baseline ก่อนให้ยา (TMP-SMX ทำให้ K⁺ สูงและ Cr ขึ้นปลอมได้!)
- [ ] **Serum Cryptococcal Antigen (CrAg)** — **คัดกรองทุกรายที่ CD4 < 100–200** (หากบวกต้องทำ **LP** เสมอแม้ไม่ปวดหัว!)
- [ ] **Hemoculture (Bacterial + Fungal/Mycobacterial — Myco/F Lytic)** — ในผู้ป่วย CD4 < 100 เพื่อหา *T. marneffei*, MAC, *Salmonella*
- [ ] **G6PD Screening** — สำคัญมากหากต้องใช้ **Primaquine** หรือ **Dapsone** (ทางเลือกเมื่อแพ้ TMP-SMX)

## Treatment & Practical Order Set

### 1. Pneumocystis Pneumonia (PCP) — ระยะเวลารักษา **21 วัน**
| รายการ | ขนาดยา (Adult) | วิธีให้ / ระยะเวลา | ข้อควรระวังสำคัญ |
|---|---|---|---|
| **First-Line: TMP-SMX (Moderate–Severe)** | **15–20 mg/kg/day (ส่วน TMP)** *(เช่น 60 kg ≈ IV TMP 300 mg q8h)* | IV แบ่ง q6–8h × **21 วัน** (สลับ PO เมื่ออาการดีขึ้น) | **ปรับขนาดเมื่อ CrCl < 30**; ระวัง Hyperkalemia, ผื่นแพ้ยา, Cytopenia, Cr ขึ้นปลอม |
| **First-Line: TMP-SMX (Mild)** | **Bactrim DS (160/800) 2 เม็ด** (ตาม นน. 15–20 mg/kg/day TMP) | PO q8h × **21 วัน** | เฝ้าระวังผื่นแพ้ยา (พบ 30–50% ใน HIV) และ K⁺ สูง |
| **Adjunctive Steroid (PO)** | **Prednisolone 40 mg BID × 5d → 40 mg OD × 5d → 20 mg OD × 11d** | ให้เมื่อ **`PaO₂ < 70` หรือ `A-a ≥ 35`** ภายใน ≤ 72 ชม. | ลดอัตราตายเกือบครึ่งใน Moderate–Severe PCP |
| **Adjunctive Steroid (IV — กินไม่ได้)** | **Methylprednisolone IV** (75% ของขนาด Prednisolone) | IV ตามลำดับ taper รวม 21 วัน | ให้ก่อนหรือพร้อม TMP-SMX โดสแรก 15–30 นาที |
| **Alternative (แพ้ Sulfa / ดื้อยา)** | **Clindamycin 600 mg + Primaquine 30 mg base** | Clinda IV/PO q8h + Primaquine PO OD × 21 วัน | **ต้องตรวจ G6PD ก่อนให้ Primaquine!** (หรือใช้ Atovaquone / Pentamidine) |

### 2. Core HIV OIs ที่ Intern พบบ่อยคู่กันบนวอร์ด
| โรคติดเชื้อฉวยโอกาส | สูตรยามาตรฐาน (Adult) | หมายเหตุสำคัญ |
|---|---|---|
| **Bacterial Pneumonia ใน HIV** | เหมือน CAP ทั่วไป (**Ceftriaxone 2 g IV OD + Azithromycin 500 mg OD**) | ห้ามใช้ Fluoroquinolone เดี่ยวก่อน Rule out TB! |
| **Cryptococcal Meningitis** | **Induction**: **Amphotericin B** (Deoxycholate 0.7–1 mg/kg/day หรือ Liposomal 3–4 mg/kg/day) **+ Flucytosine (5-FC) 100 mg/kg/day** (แบ่ง q6h) × 1–2 สัปดาห์ *(หรือ AMBITION: Liposomal AmB 10 mg/kg single dose + 5-FC + Fluconazole 1,200 mg/d × 14d)* → **Consolidation**: Fluconazole 400–800 mg/d × 8 wks → **Maintenance**: Fluconazole 200 mg/d | **ให้ NSS 1 L + KCl/MgSO₄ pre-hydration** ป้องกันพิษไตและ K⁺/Mg²⁺ ตกจาก Amphotericin B + ทำ **Serial LP** หาก OP ≥ 25! |
| ***Talaromyces marneffei* (ภาคเหนือ/อีสาน)** | **Amphotericin B 0.7 mg/kg/day IV × 14 วัน** → **Itraconazole 200 mg PO BID × 10 สัปดาห์** | ตรวจผิวหนัง (Wright stain ของ skin scraping) เห็นเชื้อแบ่งตัวแบบ binary fission (มีเส้นแบ่งกลาง) |

### 3. Timing การเริ่มยาต้านไวรัส (ART — เช่น TLD: TDF/3TC/DTG) เพื่อป้องกัน **IRIS**!
| โรคติดเชื้อฉวยโอกาส (OI) | จังหวะเวลาที่ควรเริ่มยาต้าน ART (NIH / Thai HIV CPG) |
|---|---|
| **PCP & OI ทั่วไป (ไม่มี CNS)** | เริ่มภายใน **2 สัปดาห์** หลังเริ่มรักษา OI |
| **Pulmonary TB (ไม่มี TB Meningitis)** | เริ่มภายใน **2 สัปดาห์** หลังเริ่มยา TB (โดยเฉพาะเมื่อ **CD4 < 50** ยิ่งลดตายชัดเจน!) — *อย่าลืมเพิ่ม **Dolutegravir (DTG) เป็น 50 mg BID** เมื่อใช้คู่ Rifampicin!* |
| **Cryptococcal Meningitis** | **ต้องชะลอ 4–6 สัปดาห์** หลังเริ่มยาต้านเชื้อรา (เริ่มเร็วไปเพิ่มอัตราตายจาก CNS-IRIS!) |
| **TB Meningitis (TBM)** | **ต้องชะลอ 4–8 สัปดาห์** (เริ่มเร็วไปเพิ่ม Severe CNS-IRIS!) |

## Disposition & Follow-up

- **Secondary Prophylaxis หลังหาย PCP**: **TMP-SMX 1 DS tab PO OD** (หรือ 3×/wk) ต่อเนื่องจน **CD4 > 200 cells/µL นาน ≥ 3 เดือน** หลังได้ ART (ในไทยหาก CD4 < 100 แนะนำป้องกัน Cryptococcosis ด้วยหาก CrAg+)
- **Primary Prophylaxis (เมื่อ CD4 < 200)**: ให้ **TMP-SMX** ป้องกัน PCP และ Toxoplasmosis ทุกราย!

## What's New & Changelog

- **NIH / CDC / IDSA 2024–2025 & Thai HIV Guidelines**:
  - สูตร First-line ART ประเทศไทยคือ **TLD (Tenofovir/Lamivudine/Dolutegravir)** — จำไว้เสมอว่าหากได้ **Rifampicin** รักษา TB ร่วมด้วย ต้องเสริม **DTG 50 mg อีก 1 เม็ดห่างกัน 12 ชม.** (รวมเป็น 50 mg BID) เพราะ Rifampicin เร่งการทำลาย DTG!
  - สูตร **AMBITION** (Single high-dose Liposomal Amphotericin B 10 mg/kg + 5-FC + Fluconazole) เป็นทางเลือกมาตรฐานใหม่ของ WHO/NIH ที่ลดพิษไตจาก AmB ได้มาก

## Thai CPG & Local Context

- **อย่าลืม *Talaromyces marneffei* และ Melioidosis**: ในผู้ป่วย HIV ไทยที่มีไข้เรื้อรัง ปอดอักเสบ ตับม้ามโต ผื่นตุ่มบุ๋มกลางหน้า/ลำตัว (คล้าย molluscum) → ให้ขูดผื่นย้อม **Wright stain** ดูข้างเตียง ช่วยวินิจฉัยได้ภายใน 15 นาที!
- **Co-infection PCP + TB พบบ่อยมากในไทย**: แม้จะวินิจฉัย PCP ชัดเจนแล้วและให้ Steroid อยู่ หากไข้ไม่ลงหรือ CXR แย่ลงใน 5–7 วัน ต้องทบทวนหา TB ที่ซ่อนอยู่เสมอ!

## Clinical Pearls & Pitfalls

- **Pearl (Exercise-Induced Desaturation)**: ผู้ป่วย HIV ที่มาด้วยหอบเหนื่อยแต่ **SpO₂ ตอนนั่งพักยัง 95% และ CXR เกือบปกติ** → ลองให้เดินข้างเตียง 1–2 นาที หาก **SpO₂ ตกลง ≥ 3–5%** ให้สงสัย **Early PCP** ทันที!
- **Pitfall 1**: รีบเริ่มยาต้านไวรัส (ART) ทันทีในสัปดาห์แรกของผู้ป่วย **Cryptococcal Meningitis** หรือ **TB Meningitis** → เกิด **Paradoxical CNS-IRIS** สมองบวมและเสียชีวิต!
- **Pitfall 2**: ลืมให้ **Prednisolone** ในผู้ป่วย PCP ที่ `PaO₂ < 70 mmHg` หรือให้ช้าเกิน 72 ชม. → ผู้ป่วยมักอาการทรุดลงวันที่ 3–5 จากการอักเสบหลังเชื้อ PCP แตกตัวจนต้องใส่ท่อช่วยหายใจ!
