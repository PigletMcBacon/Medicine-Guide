---
id: hiv-art-management
slug: hiv-art-management
title: "HIV Diagnosis, ART Initiation, Monitoring & PrEP / PEP"
titleTh: "การวินิจฉัย การรักษาด้วยยาต้านไวรัสเอชไอวี และการป้องกัน (PrEP / PEP)"
specialty: infectious-diseases
aliases: ["HIV", "ART", "TLD", "Dolutegravir", "PrEP", "PEP", "nPEP", "oPEP", "U=U", "Anti-HIV", "เอชไอวี", "ยาต้านไวรัส", "เพร็พ", "เป๊ป"]
setting: ["OPD", "IPD", "ER"]
urgency: routine
guidelineOrg: "WHO (2025) / US HHS (2026) & Thai National HIV CPG"
guidelineYear: 2026
thaiCpg: "แนวทางการตรวจรักษาและป้องกันการติดเชื้อเอชไอวี ประเทศไทย (Thai National HIV/AIDS Guidelines)"
thaiCpgYear: 2024
lastReviewed: "2026-12-08"
nextReviewDue: "2027-12-08"
status: current
calculators: ["crcl"]
drugs: ["TLD (TDF/3TC/DTG)", "TAF/FTC/DTG", "DTG/3TC", "ABC/3TC/DTG", "BIC/FTC/TAF", "TDF/FTC (PrEP)", "Lenacapavir (Long-acting PrEP)", "TMP-SMX (Prophylaxis)", "Isoniazid / 3HP (TPT)"]
labs: ["Anti-HIV 3-Test Algorithm (4th-Gen Combo)", "CD4 Count", "HIV Viral Load (RNA)", "HBsAg / Anti-HCV / VDRL-RPR (Syphilis)", "BUN/Cr + eGFR + Urinalysis (ก่อนเริ่ม TDF)", "CBC & LFT", "CXR + TB Symptom Screen (4S)", "Serum CrAg (หาก CD4 <100–200)"]
symptoms: ["acute retroviral syndrome", "lymphadenopathy", "weight loss", "oral thrush", "needlestick injury", "เสี่ยงติดเชื้อเอชไอวี", "ตรวจเลือดเอชไอวี", "ขอรับยา PEP", "ขอรับยา PrEP"]
summary: "คู่มือ HIV ครบวงจรสำหรับ Intern: เกณฑ์ตรวจยืนยัน 3 น้ำยา, Same-Day ART ด้วยสูตร TLD (TDF/3TC/DTG), การคัดกรอง TB/CrAg ก่อนเริ่มยา, การติดตาม Viral Load (U=U), การสลับสูตรเมื่อดื้อยา และแนวทาง PrEP (รวม 2-1-1 & Lenacapavir) / PEP ภายใน 72 ชม."
changelog:
  - year: 2026
    summary: "US HHS 2026 & WHO 2025/2026 Updates: แนะนำ Twice-yearly injectable Lenacapavir เป็นทางเลือก PrEP ใหม่ (WHO 2025), ขยาย DTG/3TC เป็น First-line โดยไม่จำกัด Baseline Viral Load (DOLCE trial), เพิ่ม Bictegravir/Lenacapavir สำหรับ optimization และอ้างอิง University of Liverpool HIV Drug Interaction Checker"
  - year: 2024
    summary: "Thai National HIV/AIDS Guidelines: ย้ำนโยบาย Same-Day ART (เริ่มยาต้านทันทีในวันวินิจฉัยหากไม่มีข้อห้ามทาง CNS OI), สูตรหลักประเทศคือ TLD (TDF/3TC/DTG) เม็ดเดียววันละครั้ง, และนโยบาย U=U (Undetectable = Untransmittable)"
references:
  - title: "Guidelines for the Use of Antiretroviral Agents in Adults and Adolescents With HIV"
    org: "US HHS (NIH)"
    year: 2026
    url: "https://clinicalinfo.hiv.gov/"
  - title: "WHO Guidelines on Lenacapavir for HIV Prevention & Consolidated HIV Guidelines"
    org: "WHO"
    year: 2025
    url: "https://www.who.int/"
  - title: "แนวทางการตรวจรักษาและป้องกันการติดเชื้อเอชไอวี ประเทศไทย"
    org: "กรมควบคุมโรค กระทรวงสาธารณสุข (Thailand DDC)"
    year: 2024
---

## Red Flags & Immediate Stabilization

- **Post-Exposure Prophylaxis (oPEP เข็มตำบุคลากร / nPEP สัมผัสเสี่ยงทางเพศ) — ยิ่งเร็วยิ่งดี!**
  - **ต้องเริ่มยา PEP ภายใน ≤ 72 ชั่วโมงหลังสัมผัส!** (ดีที่สุดภายใน **1–2 ชั่วโมงแรก!**)
  - เข็มตำ: ล้างน้ำสะอาด+สบู่ทันที (**ห้ามบีบเค้นเลือด!**), เจาะ Baseline Anti-HIV/HBsAg/Anti-HBs/Anti-HCV ของทั้งผู้สัมผัสและผู้ป่วยต้นทาง แล้ว **จ่ายยา `TLD (TDF/3TC/DTG)` 1 เม็ด OD นาน 28 วัน** ทันที!
- **ห้ามเริ่ม Same-Day ART ก่อนคัดกรอง 2 ภาวะอันตรายต่อ CNS!**
  - หากผู้ป่วยมี **ปวดหัว คอแข็ง ซึม (สงสัย Cryptococcal Meningitis หรือ TB Meningitis)** → **ต้องชะลอ ART ไปก่อน 4–8 สัปดาห์** เพื่อป้องกัน **Fatal CNS-IRIS!**
  - หากมีอาการสงสัย **Pulmonary TB (4S: ไอ, ไข้, เหงื่อออกกลางคืน, น้ำหนักลด)** → รีบตรวจ GeneXpert/CXR และเริ่มยา TB ก่อน แล้วค่อยเริ่ม ART ภายใน **2 สัปดาห์**!

## Diagnostic Criteria & Differential Diagnosis

### 1. เกณฑ์วินิจฉัยการติดเชื้อ HIV ในประเทศไทย (3-Test Strategy)
- ใช้ชุดตรวจ **4th-Generation HIV Ag/Ab Combo** (Window period สั้นลงเหลือ ~14–21 วัน)
- รายงานผล **HIV Positive** ได้เมื่อตรวจ **บวกทั้ง 3 วิธี (3 น้ำยาต่างหลักการ)** จากเลือดตัวอย่างเดียวกัน (และตรวจซ้ำยืนยันตัวตนก่อนเริ่ม ART)
- **Acute HIV Infection (Acute Retroviral Syndrome)**: ไข้ ผื่น เจ็บคอ ต่อมน้ำเหลืองโตหลังเสี่ยง 2–4 สัปดาห์ (คล้าย EBV/Dengue/Influenza) → Antibody อาจยังลบ ให้ส่ง **4th-Gen p24 Ag/Ab** หรือ **HIV RNA (Viral Load)**!

### 2. เป้าหมายหลักของการรักษา ("Treat All & U=U")
- **Treat All**: เริ่มยาต้านไวรัส (ART) ในผู้ติดเชื้อ HIV **ทุกรายโดยไม่ขึ้นกับระดับ CD4**!
- **U = U (Undetectable = Untransmittable)**: เมื่อผู้ป่วยกินยาต่อเนื่องจน **Viral Load < 200 copies/mL** (และ < 50 ในไทย) ต่อเนื่อง ≥ 6 เดือน จะ **ไม่ถ่ายทอดเชื้อทางเพศสัมพันธ์**

## Lab & Imaging Workup

- [ ] **Anti-HIV (3-Test Confirmation)** — ยืนยันการวินิจฉัยพร้อมให้คำปรึกษาแบบเป็นความลับ (Pre/Post-test counseling)
- [ ] **TB Symptom Screening (4S) + Chest X-Ray** — **ต้องทำก่อนเริ่ม ART ทุกราย!** (ไอ, ไข้, น้ำหนักลด, เหงื่อออกกลางคืน)
- [ ] **CD4 Count** — ประเมินความจำเป็นในการให้ **OI Prophylaxis** (`CD4 < 200`: TMP-SMX; `CD4 < 100`: ตรวจ Serum CrAg!) *(อย่ารอผล CD4 ก่อนเริ่ม Same-day ART หากผู้ป่วยสบายดี!)*
- [ ] **BUN / Cr (คำนวณ CrCl) + Urinalysis (Protein/Glucose)** — คัดกรองโรคไตก่อนเริ่ม **TDF** *(หาก CrCl < 60 → เลี่ยง TDF เปลี่ยนเป็น TAF หรือ ABC!)*
- [ ] **HBsAg + Anti-HBs + Anti-HCV** — **สำคัญมาก!** หาก **HBsAg Positive** สูตรยาต้านต้องมี **TDF (หรือ TAF) + 3TC/FTC** เสมอ (ห้ามใช้สูตร 2 ตัว DTG/3TC ในคนติดเชื้อ HBV ร่วม และห้ามหยุด TDF กะทันหันเพราะตับจะอักเสบกำเริบรุนแรง!)
- [ ] **VDRL / RPR (Syphilis) & STI Screening** — คัดกรองซิฟิลิสและโรคติดต่อทางเพศสัมพันธ์ร่วมทุกราย
- [ ] **CBC, LFT (ALT), FPG & Lipid Profile** — Baseline ก่อนเริ่มยาต้าน
- [ ] **HIV Viral Load (RNA)** — ในไทยตรวจที่ **6 เดือนหลังเริ่ม ART** จากนั้นตรวจทุก **12 เดือน** (เป้าหมาย **< 50 copies/mL**)

## Treatment & Practical Order Set

### 1. First-Line Antiretroviral Therapy (ART — Adult)
| สูตรยา | ขนาดยา (Adult) | ข้อบ่งชี้ / ข้อควรระวังสำคัญ |
|---|---|---|
| **TLD (`TDF 300 / 3TC 300 / DTG 50 mg`)** *(สูตรหลักอันดับ 1 ของประเทศไทย & WHO!)* | **1 เม็ด PO OD** (เม็ดเดียววันละครั้ง เวลาใดก็ได้) | ทนต่อการดื้อยาสูงมาก ผลข้างเคียงน้อย; **CrCl < 50–60** → เปลี่ยน TDF เป็น **TAF** หรือ **ABC**; **ใช้คู่ Rifampicin (TB)** → เสริม **DTG 50 mg อีก 1 เม็ดห่างกัน 12 ชม.**; **ห้ามกินพร้อมธาตุเหล็ก/แคลเซียม/ยาลดกรด** (ให้ห่าง 2 ชม. ก่อน หรือ 6 ชม. หลัง DTG!) |
| **TAF / FTC / DTG** หรือ **BIC / FTC / TAF** | 1 เม็ด PO OD | ใช้เมื่อไตเสื่อม (`CrCl 30–59`) หรือกระดูกพรุน (ปลอดภัยต่อไตและกระดูกกว่า TDF แต่เพิ่มน้ำหนัก/ไขมันเล็กน้อย) |
| **DTG / 3TC** *(2-Drug Regimen — US HHS 2026)* | 50/300 mg 1 เม็ด PO OD | HHS 2026 แนะนำเป็น First-line โดยไม่จำกัด VL แต่ **ห้ามใช้หากมี HBV Co-infection (HBsAg+)** หรือประวัติดื้อ 3TC (M184V)! |
| **ABC / 3TC / DTG** | 600/300/50 mg OD | ใช้เมื่อไตวายมาก (`CrCl < 30`) — **ต้องตรวจ HLA-B*5701 ลบก่อนให้ Abacavir (ABC)!** (ในไทยความชุกต่ำแต่ควรระวังปฏิกิริยาแพ้รุนแรง) |

### 2. การป้องกันการติดเชื้อ (PrEP, PEP & OI/TB Prophylaxis)
| การป้องกัน | สูตรยาและวิธีใช้ | เกณฑ์ / หมายเหตุ |
|---|---|---|
| **Oral PrEP (Pre-Exposure)** | **TDF 300 / FTC 200 mg** (1 เม็ด):<br>- **Daily PrEP**: วันละ 1 เม็ด (ทุกเพศ)<br>- **On-Demand (2-1-1 / ED-PrEP — เฉพาะ MSM ไม่มี HBV)**: กิน **2 เม็ด** ก่อนมีเพศสัมพันธ์ 2–24 ชม. → **1 เม็ด** ที่ 24 ชม. → **1 เม็ด** ที่ 48 ชม. | ต้องตรวจ **Anti-HIV ลบ** และเช็ก CrCl ≥ 60 ก่อนเริ่ม + นัดตรวจ HIV/STI ทุก 3 เดือน *(WHO 2025 เพิ่มทางเลือก **Lenacapavir SC ทุก 6 เดือน**!)* |
| **PEP (Post-Exposure — ≤ 72 ชม.!)** | **TLD (`TDF/3TC/DTG`) 1 เม็ด PO OD × 28 วัน** | นัดตรวจ Anti-HIV ซ้ำที่ **1 เดือน** และ **3 เดือน** หลังสัมผัส |
| **PCP Prophylaxis** (`CD4 < 200`) | **TMP-SMX (160/800) 1 DS tab PO OD** (หรือ 3×/wk) | หยุดได้เมื่อ CD4 > 200 นาน ≥ 3–6 เดือน |
| **TB Preventive Therapy (TPT)** | **3HP** (INH + Rifapentine สัปดาห์ละครั้ง × 12 สัปดาห์) หรือ **INH 300 mg OD × 6–9 เดือน** (+ Vit B6) | ให้ในผู้ติดเชื้อ HIV **ทุกรายหลังคัดกรองแล้วว่าไม่เป็น Active TB!** |

### 3. Virologic Failure (การรักษาล้มเหลว)
- นิยาม: **HIV Viral Load ≥ 1,000 copies/mL** (ตรวจซ้ำยืนยันหลังให้ Enhanced Adherence Counseling นาน 1–3 เดือน) → ส่งตรวจ **HIV Drug Resistance (Genotyping)** และปรึกษาแพทย์โรคติดเชื้อเพื่อเปลี่ยนสูตร Second-line (เช่น Boosted Darunavir/Lopinavir + NRTI ที่ยังไว)

## Disposition & Follow-up

- **OPD Follow-up Schedule**: นัดที่ **2–4 สัปดาห์** หลังเริ่ม ART เพื่อประเมินผลข้างเคียงและ Adherence → นัดตรวจ **Viral Load ที่ 6 เดือน** จากนั้นทุก 1 ปี และเช็ก Cr/UA ทุก 6–12 เดือน (กรณีใช้ TDF)
- **Drug-Drug Interactions**: ตรวจเช็กยาตีกันทุกครั้งด้วย **University of Liverpool HIV Drug Interaction Checker** (โดยเฉพาะกลุ่ม Metformin + DTG: จำกัด Metformin ไม่เกิน **1,000 mg/day** เพราะ DTG เพิ่มระดับ Metformin!)

## What's New & Changelog

- **WHO 2025 & US HHS 2026 HIV Updates**:
  - **Lenacapavir (SC ทุก 6 เดือน)** ได้รับการแนะนำจาก WHO (ก.ค. 2025) เป็นทางเลือก Long-acting PrEP ประสิทธิภาพสูงมาก
  - **DTG/3TC** ขยายเป็น First-line ได้โดยไม่จำกัด Baseline Viral Load (DOLCE trial) หากไม่มี HBV และไม่มีประวัติ M184V
  - **Long-Acting Injectable ART (Cabotegravir/Rilpivirine)** และสูตรใหม่ **Bictegravir/Lenacapavir** (US HHS ต.ค. 2026) สำหรับผู้ที่กดไวรัสได้แล้ว (ไม่มี HBV)

## Thai CPG & Local Context

- **สิทธิการรักษาในประเทศไทย**: คนไทยทุกคนทุกสิทธิ (บัตรทอง, ประกันสังคม, ข้าราชการ) สามารถตรวจ Anti-HIV ฟรีปีละ 2 ครั้ง, รับยาต้าน **TLD** ฟรี, รับยา **PrEP** และ **oPEP/nPEP** ฟรีที่ รพ.รัฐทั่วประเทศ!
- **อาการข้างเคียงที่คนไข้ไทยถามบ่อยเมื่อเริ่ม TLD**: นอนไม่หลับ/ฝันชัด (แนะนำกินตอนเช้า), น้ำหนักขึ้นเล็กน้อย, และค่า **SCr ขยับขึ้นเล็กน้อย 0.1–0.2 mg/dL** ใน 4 สัปดาห์แรก (เป็นผลปกติจาก DTG ยับยั้ง OCT2 transporter ไม่ใช่ไตวายจริง — ตรวจ UA ว่าไม่มี Proteinuria/Glycosuria เพื่อแยกจาก TDF Fanconi syndrome!)

## Clinical Pearls & Pitfalls

- **Pearl (DTG + Metformin & Polyvalent Cations)**: 2 Drug Interactions ที่ Intern พลาดบ่อยที่สุดในคลินิก HIV:
  1. DTG + **แคลเซียม / ธาตุเหล็ก / ยาลดกรด (Al/Mg)** → จับตัวกันทำให้ดูดซึม DTG ไม่ได้จนไวรัสดื้อยา! (ต้องกินห่างกัน!)
  2. DTG + **Metformin** → จำกัด Metformin ≤ 1,000 mg/day เพื่อลดความเสี่ยง Lactic acidosis!
- **Pitfall 1**: หยุดสูตรยาที่มี **TDF/3TC** กะทันหันในผู้ป่วยที่ติดเชื้อ **Hepatitis B (HBsAg+)** ร่วม → เกิด **Severe HBV Hepatic Flare / Acute Liver Failure**!
- **Pitfall 2**: ปล่อยให้บุคลากรที่โดนเข็มตำรอผลเลือดผู้ป่วยต้นทางข้ามคืนจนเลยหลายชั่วโมง → ให้ **สตาร์ท PEP โดสแรกทันทีภายใน 1–2 ชม.** หากผลต้นทางออกมาลบค่อยหยุดยา!
