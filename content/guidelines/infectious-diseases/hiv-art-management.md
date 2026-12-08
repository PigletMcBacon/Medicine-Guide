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
lastReviewed: "2026-12-08"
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

## Red Flags & Immediate Stabilization

- **Post-Exposure Prophylaxis (oPEP เข็มตำ / nPEP สัมผัสเสี่ยง)**: เริ่มภายใน **≤ 72 ชม.** (ดีที่สุดภายใน **1–2 ชม. แรก!**) → ล้างน้ำสบู่ทันที (**ห้ามบีบเค้นเลือด!**) + จ่าย **`TLD` 1 เม็ด OD × 28 วัน** ทันที!
- **ห้ามเริ่ม Same-Day ART ก่อนคัดกรอง CNS OI!** หากมีปวดหัว คอแข็ง ซึม (สงสัย **Cryptococcal Meningitis** หรือ **TB Meningitis**) → **ชะลอ ART 4–8 สัปดาห์** ป้องกัน Fatal CNS-IRIS!
- หากสงสัย **Pulmonary TB (4S)** → เริ่มยา TB ก่อน แล้วเริ่ม ART ภายใน **2 สัปดาห์** (เพิ่ม DTG 50 mg อีก 1 เม็ดห่าง 12 ชม. เมื่อกินคู่ Rifampicin!)

## Diagnostic Criteria & Differential Diagnosis

- **เกณฑ์ตรวจยืนยันในไทย (3-Test Algorithm)**: ใช้ 4th-Gen HIV Ag/Ab Combo ยืนยัน **บวกครบ 3 น้ำยาต่างหลักการ**
- **Treat All & Same-Day ART**: เริ่มยาต้านในผู้ติดเชื้อ **ทุกรายโดยไม่ขึ้นกับระดับ CD4** (ให้ฟรีทุกสิทธิ: บัตรทอง/ประกันสังคม/ข้าราชการ!)
- **U = U**: กินยาต่อเนื่องจน Viral Load `< 50–200 copies/mL` นาน ≥ 6 เดือน = ไม่ถ่ายทอดเชื้อทางเพศสัมพันธ์

## Lab & Imaging Workup

- [ ] **Anti-HIV (3-Test Confirmation)** — พร้อม Pre/Post-test counseling แบบเป็นความลับ
- [ ] **TB 4S Symptom Screen + CXR** — บังคับทำก่อนเริ่ม ART ทุกราย
- [ ] **CD4 Count** — ประเมิน OI Prophylaxis (`CD4 < 200`: TMP-SMX; `CD4 < 100`: Serum CrAg) — อย่ารอผล CD4 ก่อนเริ่ม Same-Day ART!
- [ ] **BUN / Cr (CrCl) + Urinalysis** — คัดกรองไตก่อนเริ่ม TDF (`CrCl < 60` → เปลี่ยนเป็น TAF หรือ ABC)
- [ ] **HBsAg + Anti-HBs + Anti-HCV + VDRL** — หาก **HBsAg (+)** สูตรยาต้องมี **TDF/TAF + 3TC/FTC** เสมอ ห้ามหยุดกะทันหัน!
- [ ] **CBC, LFT (ALT), FPG, Lipid Profile** — Baseline ก่อนเริ่มยา
- [ ] **HIV Viral Load (RNA)** — ในไทยตรวจที่ **6 เดือน** หลังเริ่ม ART จากนั้นทุก **12 เดือน** (เป้า `< 50 copies/mL`)

## Treatment & Practical Order Set

### สูตรยาต้านไวรัส (ART) และ PrEP/PEP ประเทศไทย (1 แถว = 1 สูตร)
| รายการยา / สูตร | ขนาดยา (Adult) | วิธีให้ / ข้อบ่งชี้ | ข้อควรระวังสำคัญ |
|---|---|---|---|
| TLD (`TDF 300 / 3TC 300 / DTG 50 mg`) | 1 เม็ด | PO OD (First-line อันดับ 1 ประเทศไทย) | ห้ามกินพร้อมธาตุเหล็ก/แคลเซียม/ยาลดกรด; จำกัด Metformin ≤1,000 mg/d; คู่ Rifampicin ต้องเพิ่ม DTG 50 mg อีก 1 เม็ด |
| TAF / FTC / DTG | 1 เม็ด | PO OD (เมื่อ CrCl 30–59 หรือกระดูกพรุน) | ปลอดภัยต่อไต/กระดูกกว่า TDF |
| ABC / 3TC / DTG | 1 เม็ด (600/300/50 mg) | PO OD (เมื่อ CrCl < 30 / ฟอกไต) | ตรวจ HLA-B*5701 ลบก่อนเริ่ม; ไม่คลุม Hepatitis B |
| Oral PrEP — Daily (`TDF/FTC`) | 1 เม็ด | PO OD ทุกวัน (ทุกเพศ) | ตรวจ Anti-HIV ลบ & CrCl ≥ 60 ก่อนเริ่ม + เช็กซ้ำทุก 3 เดือน |
| Oral PrEP — 2-1-1 (`TDF/FTC`) | 2 เม็ดก่อน 2–24 ชม. → 1 เม็ดที่ 24 ชม. → 1 เม็ดที่ 48 ชม. | On-demand (เฉพาะ MSM ที่ไม่มี HBV) | ใช้เมื่อมีเพศสัมพันธ์ไม่บ่อยและวางแผนได้ |
| oPEP / nPEP (`TLD`) | 1 เม็ด | PO OD × **28 วัน** (เริ่มภายใน ≤ 72 ชม.) | นัดตรวจ Anti-HIV ซ้ำที่ 1 เดือน และ 3 เดือน |
| TB Preventive Therapy (`3HP`) | INH + Rifapentine | สัปดาห์ละครั้ง × 12 สัปดาห์ | ให้ในผู้ติดเชื้อ HIV ทุกรายหลังคัดกรองว่าไม่มี Active TB |

## Disposition & Follow-up

- **OPD Follow-up**: นัดที่ **2–4 สัปดาห์** หลังเริ่ม ART เช็กผลข้างเคียง/Adherence → ตรวจ **VL ที่ 6 เดือน** (หาก VL ≥ 1,000 ซ้ำ 2 ครั้งหลังให้คำปรึกษา → ส่ง Genotyping เปลี่ยน Second-line)

<!-- source: hhs-who-2026 -->

## Red Flags & Immediate Stabilization

- ใช้หลักการคัดกรอง CNS OI (ชะลอ ART ใน Cryptococcal / TB meningitis) และเริ่ม PEP ภายใน ≤ 72 ชม. เช่นเดียวกัน

## Diagnostic Criteria & Differential Diagnosis

- **Drug Interaction Reference (US HHS 2026)**: อ้างอิง **University of Liverpool HIV Drug Interaction Checker** (https://www.hiv-druginteractions.org/) เป็นมาตรฐานหลักในการเช็กยาตีกัน

## Lab & Imaging Workup

- [ ] **Baseline HIV RNA (VL) + CD4 + HIV Genotype (เมื่อพร้อม)** — ในสหรัฐฯ ตรวจ Genotype ก่อนเริ่มและติดตาม VL ที่ 4–8 สัปดาห์หลังเริ่ม ART
- [ ] **HBV / HCV / STI Panel + Renal & Metabolic Panel** — ประเมินก่อนเลือก 2-drug vs 3-drug regimen

## Treatment & Practical Order Set

### สูตร First-Line และ Long-Acting ยุคใหม่ (US HHS 2026 & WHO 2025 — 1 แถว = 1 สูตร)
| สูตรยา | ขนาดยาและรูปแบบ | ข้อบ่งชี้หลัก (2025–2026) | ข้อห้าม / ข้อควรระวัง |
|---|---|---|---|
| BIC / FTC / TAF | 1 เม็ด PO OD | Preferred First-line (US HHS 2026) | ใช้ได้ถึง CrCl ≥ 30; คลุม HBV ด้วย |
| DTG / 3TC (2-Drug Regimen) | 1 เม็ด PO OD | **US HHS 2026**: First-line **ไม่จำกัด Baseline VL** (DOLCE study) | **ห้ามใช้ใน HBV Co-infection (HBsAg+)** หรือประวัติดื้อ 3TC (M184V) |
| Cabotegravir + Rilpivirine (LA-ART) | ฉีด IM ทุก 1–2 เดือน | Switch option สำหรับผู้ที่กดไวรัสได้แล้ว (VL < 50) | ห้ามใช้ในผู้มี HBV Co-infection หรือเคยดื้อ NNRTI/INSTI |
| Bictegravir / Lenacapavir | 1 เม็ด PO OD | **US HHS ต.ค. 2026**: Optimization ในผู้ที่กดไวรัสได้แล้ว | ทางเลือกใหม่สำหรับผู้มีประวัติดื้อยาซับซ้อน |
| Injectable Lenacapavir (LA-PrEP) | ฉีด SC **ปีละ 2 ครั้ง** (ทุก 6 เดือน) | **WHO ก.ค. 2025**: แนะนำเป็นทางเลือก PrEP ประสิทธิภาพสูงมาก | ต้องตรวจ Anti-HIV ลบก่อนฉีดทุกครั้ง |

<!-- source: comparison -->

## Key Differences (Thai National HIV CPG vs US HHS 2026 / WHO 2025)

| ประเด็นเปรียบเทียบ | Thai National HIV CPG 2024 | US HHS 2026 / WHO 2025 |
|---|---|---|
| First-line ART หลัก | **TLD (`TDF/3TC/DTG`)** ฟรีทุกสิทธิ | **BIC/FTC/TAF**, **DTG/3TC** (ไม่จำกัด VL), **TDF/TAF + XTC + DTG** |
| ตารางตรวจ HIV Viral Load | ที่ **6 เดือน** หลังเริ่ม ART จากนั้นทุก 12 เดือน | ที่ **4–8 สัปดาห์** → ทุก 3–6 เดือน |
| Long-Acting PrEP | Oral PrEP (`TDF/FTC` Daily / 2-1-1) ฟรีทุกสิทธิ | WHO 2025 แนะนำเพิ่ม **Lenacapavir SC ทุก 6 เดือน** และ Cabotegravir LA |
