---
id: hiv-art-management
slug: hiv-art-management
title: "HIV Diagnosis, ART Initiation, Monitoring & PrEP / PEP"
titleTh: "การวินิจฉัย การรักษาด้วยยาต้านไวรัสเอชไอวี และการป้องกัน (PrEP / PEP)"
specialty: infectious-diseases
aliases: ["HIV", "ART", "TLD", "Dolutegravir", "PrEP", "PEP", "nPEP", "oPEP", "U=U", "Anti-HIV", "เอชไอวี", "ยาต้านไวรัส", "เพร็พ", "เป๊ป"]
setting: ["OPD", "IPD", "ER"]
urgency: routine
guidelineOrg: "Thai National HIV CPG 2024 • US HHS 2026 • WHO 2025"
guidelineYear: 2026
thaiCpg: "แนวทางการตรวจรักษาและป้องกันการติดเชื้อเอชไอวี ประเทศไทย"
thaiCpgYear: 2024
lastReviewed: "2026-12-13"
nextReviewDue: "2027-12-08"
status: current
calculators: ["crcl"]
drugs: ["TLD (TDF/3TC/DTG)", "TAF/FTC/DTG", "DTG/3TC", "ABC/3TC/DTG", "TDF/FTC (PrEP)", "Lenacapavir (PrEP)", "TMP-SMX", "3HP (TPT)"]
labs: ["Anti-HIV 3-Test Algorithm", "CD4 Count", "HIV Viral Load (RNA)", "HBsAg / Anti-HCV / VDRL", "BUN/Cr + eGFR + UA", "CBC & LFT", "CXR + TB 4S Screen", "Serum CrAg (CD4 <100–200)"]
symptoms: ["acute retroviral syndrome", "lymphadenopathy", "needlestick injury", "เสี่ยงติดเชื้อเอชไอวี", "ขอรับยา PEP", "ขอรับยา PrEP"]
summary: "คู่มือ HIV ครบวงจรแยกฉบับชัดเจนระหว่างแนวทางประเทศไทย (TLD Same-Day ART, สิทธิฟรี PrEP/PEP) กับแนวทางสากล WHO 2025 / US HHS 2026 (Lenacapavir PrEP, DTG/3TC ไม่จำกัด VL)"
sources:
  - id: thai-hiv-2024
    label: "Thai HIV CPG 2024"
    org: "กรมควบคุมโรค กระทรวงสาธารณสุข (Thailand DDC)"
    year: 2024
    title: "แนวทางการตรวจรักษาและป้องกันการติดเชื้อเอชไอวี ประเทศไทย (Thailand National HIV/AIDS Guidelines)"
    url: "https://hivhub.ddc.moph.go.th/"
    region: thai
  - id: hhs-who-2026
    label: "US HHS 2026 / WHO 2025"
    org: "US HHS (NIH) & WHO"
    year: 2026
    title: "US HHS Adult & Adolescent ART Guidelines (2026) & WHO Lenacapavir PrEP Guidelines (2025)"
    url: "https://clinicalinfo.hiv.gov/en/guidelines/hiv-clinical-guidelines-adult-and-adolescent-arv/whats-new"
    region: international
changelog:
  - year: 2026
    summary: "US HHS 2026 ขยาย DTG/3TC เป็น First-line โดยไม่จำกัด Baseline VL และเพิ่ม Bictegravir/Lenacapavir; WHO 2025 แนะนำ Lenacapavir ฉีดปีละ 2 ครั้งสำหรับ PrEP"
  - year: 2024
    summary: "Thai HIV CPG 2024 ย้ำ Same-Day ART ด้วยสูตร TLD เม็ดเดียววันละครั้ง, คัดกรอง TB 4S + CrAg ก่อนเริ่มยา และนโยบาย U=U"
references: []
---

<!-- source: thai-hiv-2024 -->

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **แนวทางวินิจฉัย**: ตรวจเลือดยืนยันตาม **Anti-HIV 3-Test Algorithm** (4th-Gen Combo ให้ผลบวกครบ 3 น้ำยาต่างหลักการ) ร่วมกับคัดกรอง **TB 4S + CXR** และอาการ **CNS OI** ก่อนเริ่ม Same-Day ART
- **ค่า Cutoff สำคัญ**: **CD4 < 200 cells/µL** (เริ่ม TMP-SMX), **CD4 < 100 cells/µL** (ส่ง Serum CrAg), เป้า **HIV Viral Load < 50 copies/mL** และเกณฑ์ **Virologic Failure** เมื่อ **VL ≥ 1,000 copies/mL** ซ้ำ 2 ครั้ง

### Same-Day ART & OI Screening Flowchart (Thai HIV CPG 2024)
```mermaid
flowchart TD
    A["Confirmed HIV Positive: 3-Test Algorithm"] --> B["Screen CNS Symptoms + TB 4S Screen + CXR"]
    B --> C{"Suspected Cryptococcal or TB Meningitis?"}
    C -->|"Yes"| D["Treat CNS OI First + Defer ART 4-8 Weeks to Prevent CNS-IRIS"]
    C -->|"No"| E{"Active Pulmonary TB Suspected?"}
    E -->|"Yes"| F["Start Anti-TB First -> Start TLD within 2 Weeks + DTG 50 mg BID"]
    E -->|"No"| G["Ready for Same-Day ART: Check CrCl & HBsAg"]
    G --> H{"CrCl >= 60 mL/min?"}
    H -->|"Yes"| I["Start 1st-Line TLD TDF/3TC/DTG 1 tab PO OD"]
    H -->|"CrCl 30-59"| J["Use TAF/FTC/DTG 1 tab PO OD"]
    H -->|"CrCl < 30"| K["Use ABC/3TC/DTG if HLA-B*5701 Neg & HBsAg Neg"]
    I --> L["Check CD4: < 200 -> TMP-SMX / < 100 -> Serum CrAg + TPT 3HP if No TB"]
```

### เกณฑ์วินิจฉัยและตัวเลขเป้าหมายสำคัญ (Thai HIV CPG 2024)
| พารามิเตอร์ | เกณฑ์ / Cutoff สำคัญ | ความหมายทางคลินิกและการดำเนินการ |
|---|---|---|
| Anti-HIV Diagnosis | **3-Test Algorithm** (4th-Gen Combo บวกครบ 3 น้ำยาต่างหลักการ) | ยืนยันการติดเชื้อ HIV และเข้าเกณฑ์ **Treat All / Same-Day ART** ฟรีทุกสิทธิ |
| CD4 < 200 cells/µL | เกณฑ์เริ่ม Primary Prophylaxis | เริ่ม **TMP-SMX 1 DS PO OD** ป้องกัน PCP และ Toxoplasmosis |
| CD4 < 100 cells/µL | เกณฑ์คัดกรอง Cryptococcosis | ส่ง **Serum CrAg** ทุกราย (หากบวกต้องเจาะ LP แม้ไม่มีอาการปวดศีรษะ) |
| HIV Viral Load Target | **< 50 copies/mL** (U=U เมื่อ < 50–200 นาน ≥ 6 เดือน) | ตรวจที่ 6 เดือนหลังเริ่ม ART จากนั้นทุก 12 เดือน |
| Virologic Failure | **VL ≥ 1,000 copies/mL** ซ้ำ 2 ครั้งห่าง 3 เดือน (หลังแก้ Adherence) | ส่งตรวจ HIV Genotyping เพื่อเปลี่ยนเป็น Second-line ART |

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **Anti-HIV (3-Test Confirmation)** — ยืนยันบวกครบ 3 น้ำยาต่างหลักการ พร้อมให้คำปรึกษาก่อนและหลังตรวจอย่างเป็นความลับ
- [ ] **TB 4S Symptom Screen + CXR** — คัดกรองอาการวัณโรค (ไอ ไข้ น้ำหนักลด เหงื่อออกกลางคืน) และอาการ CNS OI ก่อนเริ่ม Same-Day ART ทุกราย

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **CD4 Count** — ประเมิน OI Prophylaxis (`CD4 < 200`: TMP-SMX; `CD4 < 100`: Serum CrAg) โดยไม่ต้องรอผล CD4 ก่อนเริ่ม Same-Day ART
- [ ] **Serum CrAg (เมื่อ CD4 < 100–200)** — คัดกรอง Cryptococcosis แฝงก่อนเริ่มยาต้านไวรัส
- [ ] **HBsAg + Anti-HBs + Anti-HCV + VDRL** — หาก **HBsAg (+)** สูตรยาต้องมี **TDF/TAF + 3TC/FTC** เสมอ และหลีกเลี่ยงการหยุดยากะทันหัน

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **BUN / Cr (CrCl) + Urinalysis** — ประเมินการทำงานของไตก่อนเริ่ม TDF (`CrCl < 60 mL/min` เปลี่ยนเป็น TAF หรือ ABC)
- [ ] **CBC, LFT (ALT), FPG, Lipid Profile** — เก็บค่าพื้นฐานก่อนเริ่มยาและเฝ้าระวัง Metabolic syndrome
- [ ] **HIV Viral Load (RNA)** — ตรวจที่ **6 เดือน** หลังเริ่ม ART จากนั้นทุก **12 เดือน** (เป้า `< 50 copies/mL`)

## Treatment & Practical Order Set

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
#### สูตรยาต้านไวรัส (ART) และ PrEP/PEP ประเทศไทย (1 แถว = 1 สูตร)
| รายการยา / สูตร | Line of Therapy | ขนาดยา (Adult) | วิธีให้ / ระยะเวลา | เหมาะกับผู้ป่วยกลุ่มไหน (Patient-Specific Selection) |
|---|---|---|---|---|
| TLD (`TDF 300 / 3TC 300 / DTG 50 mg`) | 1st-Line (Preferred) | 1 เม็ด | PO OD | ผู้ใหญ่/หญิงตั้งครรภ์ทุกรายที่ **CrCl ≥ 60** (คลุม HBV ด้วย; หากกินคู่ Rifampicin ต้องเพิ่ม **DTG 50 mg** อีก 1 เม็ดห่าง 12 ชม.; จำกัด Metformin ≤ 1,000 mg/d) |
| TAF / FTC / DTG | 1st-Line (Renal/Bone Alternative) | 1 เม็ด | PO OD | ผู้ป่วย **CrCl 30–59 mL/min** หรือมีภาวะกระดูกพรุน (ปลอดภัยต่อไตและกระดูกกว่า TDF และคลุม HBV) |
| ABC / 3TC / DTG | Alternative (CKD < 30) | 1 เม็ด (600/300/50 mg) | PO OD | ผู้ป่วย **CrCl < 30 mL/min / ฟอกไต** ที่ **HLA-B*5701 ลบ** และ **HBsAg ลบ** (ไม่คลุม HBV; ปรับขนาด 3TC แยกเม็ดเมื่อ CrCl < 30) |
| Oral PrEP — Daily (`TDF/FTC`) | 1st-Line (PrEP) | 1 เม็ด | PO OD ทุกวัน | ทุกเพศที่มีความเสี่ยง (ต้องตรวจ Anti-HIV ลบและ **CrCl ≥ 60** ก่อนเริ่ม พร้อมตรวจซ้ำทุก 3 เดือน) |
| Oral PrEP — 2-1-1 (`TDF/FTC`) | Alternative (On-Demand PrEP) | 2 เม็ดก่อน 2–24 ชม. → 1 เม็ดที่ 24 & 48 ชม. | On-demand | เฉพาะ **MSM ที่ไม่มี HBV (HBsAg ลบ)** และวางแผนเวลาเพศสัมพันธ์ได้ |
| oPEP / nPEP (`TLD`) | 1st-Line (PEP) | 1 เม็ด | PO OD × **28 วัน** (เริ่ม ≤ 72 ชม.) | บุคลากรสัมผัสเข็มตำหรือผู้สัมผัสเสี่ยงสูง (ตรวจ Anti-HIV ซ้ำที่ 1 และ 3 เดือน) |
| TB Preventive Therapy (`3HP`) | 1st-Line (TPT) | INH + Rifapentine | สัปดาห์ละครั้ง × 12 สัปดาห์ | ผู้ติดเชื้อ HIV ทุกรายหลังคัดกรองว่าไม่มี Active TB (ไม่ต้องปรับขนาด DTG) |

### 3. Non-Pharmacologic & Procedures
- **การคัดกรองและชะลอ ART เพื่อลดเสี่ยง IRIS**: คัดกรองอาการ CNS OI (ปวดศีรษะ คอแข็ง ซึม) และ TB 4S + CXR ทุกราย หากเป็น **Cryptococcal / TB Meningitis** ให้รักษา OI ก่อนและ **ชะลอ ART 4–8 สัปดาห์**; หากเป็น **Pulmonary TB** ให้เริ่มยาวัณโรคก่อนแล้วเริ่ม ART ภายใน **2 สัปดาห์**
- **Adherence & U=U Counseling**: ให้คำปรึกษาก่อนและหลังตรวจเลือดอย่างเป็นความลับ พร้อมเน้นวินัยการกินยา (U=U เมื่อ VL < 50–200 นาน ≥ 6 เดือน)
- **การดูแลแผลเข็มตำ (oPEP)**: ล้างด้วยน้ำสบู่ทันที โดยหลีกเลี่ยงการบีบเค้นเลือด

### 4. Supportive Care
- **OI Prophylaxis**: ให้ **TMP-SMX 1 DS PO OD** เมื่อ **CD4 < 200 cells/µL** เพื่อป้องกัน PCP และ Toxoplasmosis
- **TB Preventive Therapy (TPT)**: พิจารณาจ่าย **3HP** หลังตัด Active TB ออกแล้ว
- **การจัดการ Drug Interactions**: เพิ่ม **DTG 50 mg อีก 1 เม็ดห่าง 12 ชม.** เมื่อกินคู่ Rifampicin และจำกัด Metformin ≤ 1,000 mg/day

### 5. Monitoring & Lab Follow-up
- **Early Follow-up (2–4 สัปดาห์)**: นัดประเมินผลข้างเคียงและ Adherence หลังเริ่ม ART
- **HIV Viral Load (RNA)**: ตรวจที่ **6 เดือน** หลังเริ่ม ART จากนั้นทุก **12 เดือน** (เป้า **< 50 copies/mL**; หาก **VL ≥ 1,000** ซ้ำ 2 ครั้งห่าง 3 เดือนหลังแก้ Adherence ให้ส่ง Genotyping เพื่อเปลี่ยนเป็น Second-line)
- **PrEP & PEP Monitoring**: ผู้ใช้ PrEP ตรวจ Anti-HIV + CrCl ทุก **3 เดือน**; ผู้รับ PEP ตรวจ Anti-HIV ซ้ำที่ **1 และ 3 เดือน**

## Red Flags & Immediate Stabilization

- **Post-Exposure Prophylaxis (oPEP เข็มตำ / nPEP สัมผัสเสี่ยง)**: เริ่มยาภายใน **≤ 72 ชม.** (ดีที่สุดภายใน **1–2 ชม. แรก**) ล้างแผลด้วยน้ำสบู่ทันทีโดยไม่บีบเค้นเลือด และจ่าย **`TLD` 1 เม็ด OD × 28 วัน**
- **คัดกรอง CNS OI ก่อนเริ่ม Same-Day ART**: หากมีปวดศีรษะ คอแข็ง หรือซึม (สงสัย **Cryptococcal Meningitis** หรือ **TB Meningitis**) ควร **ชะลอ ART 4–8 สัปดาห์** เพื่อป้องกัน Fatal CNS-IRIS
- **กรณีสงสัย Pulmonary TB (4S)**: เริ่มยาวัณโรคก่อน แล้วเริ่ม ART ภายใน **2 สัปดาห์** โดยเพิ่ม **DTG 50 mg** อีก 1 เม็ดห่าง 12 ชม. เมื่อกินคู่ Rifampicin

## Disposition & Follow-up

- **OPD Follow-up**: นัดที่ **2–4 สัปดาห์** หลังเริ่ม ART เพื่อประเมินผลข้างเคียงและ Adherence จากนั้นตรวจ **VL ที่ 6 เดือน** (หาก VL ≥ 1,000 ซ้ำ 2 ครั้งหลังให้คำปรึกษา ให้ส่ง Genotyping เพื่อเปลี่ยนเป็น Second-line)

<!-- source: hhs-who-2026 -->

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **แนวทางวินิจฉัย**: ยืนยันด้วย **HIV Ag/Ab Combo + Confirmatory Differentiation Assay** ร่วมกับตรวจ **Baseline HIV RNA (VL), CD4, Drug-Resistance Genotype, HBV/HCV/STI และ CrCl** ก่อนเลือกสูตร 3-Drug หรือ 2-Drug
- **ค่า Cutoff สำคัญ**: **Viral Suppression Target: HIV RNA < 50 copies/mL**; สูตร 2-Drug Regimen (`DTG/3TC`) ต้องมี **HBsAg ลบ, CrCl ≥ 30 mL/min** และไม่ดื้อ 3TC (ไม่จำกัด Baseline VL ตามข้อมูล DOLCE study)

- **Drug Interaction Reference (US HHS 2026)**: อ้างอิง **University of Liverpool HIV Drug Interaction Checker** (https://www.hiv-druginteractions.org/) เป็นมาตรฐานหลักในการตรวจสอบปฏิกิริยาระหว่างยา
- **Viral Suppression Target**: HIV RNA `< 50 copies/mL` (ตรวจที่ 4–8 สัปดาห์หลังเริ่ม ART และทุก 3–6 เดือน)

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **HIV Ag/Ab Combo + Confirmatory Differentiation Assay** — ยืนยันการวินิจฉัยก่อนเริ่มหรือให้ Same-day ART
- [ ] **TB & CNS OI Clinical Screen** — คัดกรองก่อนเริ่มยาต้านไวรัสทันที

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **Baseline HIV RNA (VL) + CD4 Count + HIV Drug-Resistance Genotype** — ในแนวทางสหรัฐฯ แนะนำตรวจ Genotype ก่อนเริ่มยา (โดยไม่ต้องรอผลก่อนเริ่ม INSTI-based 3-drug regimen) และติดตาม VL ที่ **4–8 สัปดาห์**

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **HBV (HBsAg, Anti-HBs, Anti-HBc) / HCV / STI Panel** — จำเป็นก่อนเลือก **2-Drug Regimen (DTG/3TC)** หรือ **Long-Acting Cabotegravir/Rilpivirine** (ไม่ใช้ในผู้มี HBsAg+)
- [ ] **Renal Panel (CrCl/eGFR, UA), CBC, LFT, Fasting Lipid & Glucose** — ประเมินความปลอดภัยของ TDF/TAF และ Metabolic risk

## Treatment & Practical Order Set

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
#### สูตร First-Line และ Long-Acting ยุคใหม่ (US HHS 2026 & WHO 2025 — 1 แถว = 1 สูตร)
| สูตรยา | Line of Therapy | ขนาดยาและรูปแบบ | ข้อควรระวัง / ข้อห้าม | เหมาะกับผู้ป่วยกลุ่มไหน (Patient-Specific Selection) |
|---|---|---|---|---|
| BIC / FTC / TAF | 1st-Line (Preferred — US HHS 2026) | 1 เม็ด PO OD | หลีกเลี่ยงการใช้คู่ Rifampicin และเมื่อ CrCl < 30 (ยกเว้น HD) | ผู้ป่วยทั่วไป, **CrCl ≥ 30** และ **HBV Co-infection** (เริ่ม Rapid/Same-day ART ได้) |
| DTG / 3TC (2-Drug Regimen) | 1st-Line (Preferred — US HHS 2026) | 1 เม็ด PO OD | ไม่ใช้ใน **HBV Co-infection (HBsAg+)** หรือดื้อ 3TC (M184V) | ผู้ป่วยที่ **HBsAg ลบ**, **CrCl ≥ 30** โดย **ไม่จำกัด Baseline VL** (DOLCE study) |
| Cabotegravir + Rilpivirine (LA-ART) | Switch Option (2nd-Line / Maintenance) | ฉีด IM ทุก 1–2 เดือน | ไม่ใช้ใน HBV Co-infection หรือเคยดื้อ NNRTI/INSTI | ผู้ป่วยที่กดไวรัสได้แล้ว (**VL < 50**) และต้องการลดภาระการกินยาทุกวัน |
| Bictegravir / Lenacapavir | Optimization (US HHS ต.ค. 2026) | 1 เม็ด PO OD | ตรวจสอบ Drug interaction (CYP3A/P-gp) | ผู้ป่วยที่กดไวรัสได้แล้วที่มีประวัติดื้อยาซับซ้อน (ลดจำนวนเม็ดยา) |
| Injectable Lenacapavir (LA-PrEP) | 1st-Line Option (WHO ก.ค. 2025) | ฉีด SC **ปีละ 2 ครั้ง** (ทุก 6 เดือน) | ต้องตรวจ Anti-HIV ลบก่อนฉีดทุกครั้ง | ผู้มีความเสี่ยงสูงที่กินยา PrEP รายวันได้ไม่สม่ำเสมอ |

### 3. Non-Pharmacologic & Procedures
- **Pre-ART Screening**: คัดกรอง CNS OI และ Active TB ก่อนเริ่มยา (ชะลอ ART 4–6 สัปดาห์ใน Cryptococcal meningitis / 4–8 สัปดาห์ใน TB meningitis)
- **Drug-Interaction & Resistance Review**: ตรวจสอบ HBsAg, ประวัติการดื้อยา (M184V / INSTI) และเช็กยาตีกันผ่าน Liverpool HIV Drug Interaction Checker

### 4. Supportive Care
- **Long-Acting Optimization & PrEP Choice**: พิจารณา LA-ART (CAB/RPV) หรือ BIC/LEN เมื่อกดไวรัสได้แล้ว (VL < 50) และเสนอ **Lenacapavir SC ทุก 6 เดือน** สำหรับ PrEP ในผู้ที่กินยาทุกวันได้ไม่สม่ำเสมอ
- **PEP Timing**: เริ่ม Post-Exposure Prophylaxis ภายใน **≤ 72 ชม.**

### 5. Monitoring & Lab Follow-up
- **HIV RNA (Viral Load)**: ตรวจติดตามที่ **4–8 สัปดาห์** หลังเริ่ม ART และตรวจซ้ำทุก **3–6 เดือน** (เป้า `< 50 copies/mL`)
- **Pre-Injection PrEP Check**: ต้องตรวจ Anti-HIV ลบก่อนฉีด **Lenacapavir** ทุก 6 เดือนทุกครั้ง
- **Organ Safety Panel**: ติดตาม CrCl/eGFR, UA, CBC, LFT, Fasting Lipid & Glucose ตามความเหมาะสมของสูตรยา

## Red Flags & Immediate Stabilization

- ใช้หลักการคัดกรอง CNS OI (ชะลอ ART 4–6 สัปดาห์ใน Cryptococcal meningitis และ 4–8 สัปดาห์ใน TB meningitis) รวมถึงการเริ่ม PEP ภายใน **≤ 72 ชม.** เช่นเดียวกัน

<!-- source: comparison -->

## Key Differences (Thai National HIV CPG vs US HHS 2026 / WHO 2025)

| ประเด็นเปรียบเทียบ | Thai National HIV CPG 2024 | US HHS 2026 / WHO 2025 |
|---|---|---|
| First-line ART หลัก | **TLD (`TDF/3TC/DTG`)** ฟรีทุกสิทธิ | **BIC/FTC/TAF**, **DTG/3TC** (ไม่จำกัด VL), **TDF/TAF + XTC + DTG** |
| ตารางตรวจ HIV Viral Load | ที่ **6 เดือน** หลังเริ่ม ART จากนั้นทุก 12 เดือน | ที่ **4–8 สัปดาห์** → ทุก 3–6 เดือน |
| Long-Acting PrEP | Oral PrEP (`TDF/FTC` Daily / 2-1-1) ฟรีทุกสิทธิ | WHO 2025 แนะนำเพิ่ม **Lenacapavir SC ทุก 6 เดือน** และ Cabotegravir LA |
