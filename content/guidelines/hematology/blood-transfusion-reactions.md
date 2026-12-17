---
id: blood-transfusion-reactions
slug: blood-transfusion-reactions
title: "Blood Transfusion Thresholds & Acute Transfusion Reactions"
titleTh: "เกณฑ์การให้ส่วนประกอบโลหิตและการจัดการภาวะแทรกซ้อนเฉียบพลันจากการรับเลือด"
specialty: hematology
aliases: ["Transfusion", "PRC", "Platelet", "FFP", "TRALI", "TACO", "AHTR", "FNHTR", "Transfusion Reaction", "แพ้เลือด", "ให้เลือด", "ปฏิกิริยาจากการรับเลือด"]
setting: ["IPD", "ER", "ICU"]
urgency: emergency
guidelineOrg: "AABB (2023/2025) & Thai Red Cross National Blood Centre"
guidelineYear: 2025
thaiCpg: "แนวทางการใช้โลหิตและส่วนประกอบโลหิต (ศูนย์บริการโลหิตแห่งชาติ สภากาชาดไทย)"
thaiCpgYear: 2023
lastReviewed: "2026-12-13"
nextReviewDue: "2027-12-08"
status: current
calculators: []
drugs: ["0.9% NaCl", "Furosemide (TACO)", "Adrenaline 1:1,000 IM (Anaphylaxis)", "Paracetamol", "Chlorpheniramine / Cetirizine", "Ceftriaxone / Broad-spectrum ATB (Bacterial Contamination)"]
labs: ["Clerical Check (ตรวจสอบชื่อ-หมู่เลือดถุงและผู้ป่วย!)", "Post-Transfusion CBC, Direct Coombs (DAT), Free Hb / Haptoglobin, Indirect Bilirubin, LDH", "Urinalysis (Hemoglobinuria)", "Coagulogram (PT/INR, aPTT, Fibrinogen — คัดกรอง DIC!)", "CXR + BNP (แยก TACO vs TRALI!)", "Hemoculture ผู้ป่วย + Culture ถุงเลือด (สงสัย Bacterial Sepsis)"]
symptoms: ["fever during transfusion", "chills", "rigors", "flank pain", "dark urine", "urticaria", "acute dyspnea", "hypotension", "ไข้หนาวสั่นขณะให้เลือด", "ผื่นลมพิษหลังให้เลือด", "เหนื่อยหอบขณะให้เลือด", "ปัสสาวะสีแดงดำ"]
summary: "ขั้นตอนปฏิบัติทันทีเมื่อพยาบาลโทรแจ้ง 'คนไข้มีปฏิกิริยาขณะให้เลือด!' (STOP → Keep IV open → Clerical check → แยก AHTR vs TRALI vs TACO vs Sepsis vs FNHTR vs Allergic) พร้อมเกณฑ์สั่ง PRC, Platelet, FFP และ Cryoprecipitate ตาม AABB 2023/2025"
changelog:
  - year: 2025
    summary: "AABB 2023 RBC & 2025 Platelet Transfusion Guidelines: ย้ำ Restrictive RBC threshold (Hb <7 g/dL ทั่วไป; <8 ใน ACS/ผ่าตัดหัวใจ-กระดูก), และ Restrictive Platelet threshold (Plt <10,000 ป้องกันเลือดออก; <20,000 ก่อนใส่ Central line; <50,000 ก่อนผ่าตัด/LP — และห้ามให้ใน Dengue/TTP/HIT!)"
references:
  - title: "Red Blood Cell Transfusion: 2023 AABB International Guidelines"
    org: "AABB / JAMA"
    year: 2023
    url: "https://pubmed.ncbi.nlm.nih.gov/37824153/"
  - title: "Platelet Transfusion: 2025 AABB and ICTMG International Clinical Practice Guidelines"
    org: "AABB / ICTMG / JAMA"
    year: 2025
    url: "https://pubmed.ncbi.nlm.nih.gov/40440268/"
sources:
  - id: aabb-2025-plt
    label: "AABB 2025 Platelet"
    org: "AABB / ICTMG / JAMA"
    year: 2025
    title: "Platelet Transfusion: 2025 AABB and ICTMG International Clinical Practice Guidelines"
    url: "https://pubmed.ncbi.nlm.nih.gov/40440268/"
    region: international
  - id: aabb-2023-rbc
    label: "AABB 2023 RBC"
    org: "AABB / JAMA"
    year: 2023
    title: "Red Blood Cell Transfusion: 2023 AABB International Guidelines"
    url: "https://pubmed.ncbi.nlm.nih.gov/37824153/"
    region: international
  - id: trc-nbc-th
    label: "สภากาชาดไทย"
    org: "ศูนย์บริการโลหิตแห่งชาติ สภากาชาดไทย"
    year: 2023
    title: "แนวทางการใช้โลหิตและส่วนประกอบโลหิตอย่างเหมาะสม"
    url: "https://blooddonationthai.com/"
    region: thai
---

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **แนวทางวินิจฉัย**: ประเมินอาการที่เกิดขณะหรือหลังให้เลือดภายใน 6–12 ชม. เพื่อแยกภาวะด้วย **Clerical Check**, Vital Signs, สีปัสสาวะ, DAT, Hemolysis Panel, CXR + BNP และ Culture ถุงเลือด
- **ค่าตัดตัดสินสำคัญ**: **AHTR** พบ DAT (+) ร่วมกับ Hemoglobinuria และ Free Hb/LDH สูง; **Sepsis** มีไข้พุ่ง **≥ 2°C (> 39°C)** ร่วมกับ Rigors/Shock; **TACO** หอบใน **≤ 6–12 ชม.** ร่วมกับ BP สูง/JVP โป่ง/BNP สูงมาก; **TRALI** หอบใน **≤ 6 ชม. + PaO₂/FiO₂ ≤ 300 / SpO₂ < 90%** โดย BNP ไม่สูง; **FNHTR** ไข้ขึ้น **≥ 1°C (≥ 38°C)** และ DAT ลบ

### ตารางแยก 6 ภาวะ Transfusion Reaction และเกณฑ์วินิจฉัย (AABB / Hemovigilance)
| ภาวะ | อาการเด่น & ช่วงเวลา | เกณฑ์ / จุดตรวจแยกสำคัญ | ความเสี่ยงและคำสั่งสำคัญ |
|---|---|---|---|
| **1. Acute Hemolytic (AHTR — ABO ผิดหมู่)** | เกิดในไม่กี่นาที–1 ชม.: ไข้สูงหนาวสั่น, ปวดหลัง/บั้นเอว, ช็อก, ปัสสาวะสีแดงดำ (Hemoglobinuria), DIC | Clerical error, **DAT (+)**, Free Hb/Plasma สีแดง, LDH/Indirect Bili พุ่ง, Haptoglobin ต่ำ | **ห้ามให้เลือดถุงนี้ต่อ** ให้สารน้ำ **NSS** คง **UOP ≥ 100 mL/hr** |
| **2. Bacterial Contamination (Sepsis)** | เกิดเร็ว (พบบ่อยสุดใน Platelet): **ไข้พุ่ง ≥ 2°C (> 39°C)**, หนาวสั่นรุนแรง (Rigors), Septic shock | เกล็ดเลือดเก็บที่อุณหภูมิห้องจึงโตแบคทีเรียได้ง่าย; Hemoculture + Culture ถุงเลือดบวก | ห้ามให้ต่อ และเริ่ม Broad-spectrum IV ATB ทันที |
| **3. TACO (Fluid Overload)** | หอบเหนื่อย SpO₂ ตก **ภายใน ≤ 6–12 ชม.** ร่วมกับ BP สูง, JVP โป่ง, ขาบวม | **BNP / NT-proBNP สูงมาก**, CXR พบ Cardiomegaly + Pulmonary edema, ตอบสนองดีต่อ Diuretic | เป็นสาเหตุการเสียชีวิตอันดับ 1 จากการให้เลือด |
| **4. TRALI (Acute Lung Injury)** | หอบเหนื่อยรุนแรง **ภายใน ≤ 6 ชม.** + **PaO₂/FiO₂ ≤ 300 หรือ SpO₂ < 90%**, BP ปกติหรือต่ำ, ไม่มี JVP โป่ง | CXR พบ Bilateral white-out (Non-cardiogenic), BNP ไม่สูง, ไม่ดีขึ้นด้วย Diuretic | หลีกเลี่ยง Diuretic ในผู้ป่วยช็อก และแจ้งธนาคารเลือดกันผู้บริจาค |
| **5. Anaphylaxis** | เกิดในไม่กี่นาที: ลมพิษ, ปาก/ลิ้นบวม, Wheezing / Stridor / Hypotension | อาการทางเดินหายใจหรือความดันตก (มักพบใน IgA deficiency) | ฉีด **Adrenaline 1:1,000 IM** ทันที และครั้งต่อไปใช้ Washed RBC |
| **6a. FNHTR (Febrile Non-Hemolytic)** | **ไข้ขึ้น ≥ 1°C (และ ≥ 38°C)** หรือหนาวสั่นเล็กน้อย V/S ปกติ | ตัด AHTR และ Sepsis ออกแล้ว (DAT ลบ, ไม่มี Hemolysis) | หยุดถุงนี้ ให้ **Paracetamol** และครั้งต่อไปสั่ง **LPRC** |
| **6b. Mild Allergic (Urticaria เฉพาะผิวหนัง)** | ผื่นลมพิษ/คันผิวหนังอย่างเดียว (ไม่มีไข้ ไม่หอบ BP ปกติ) | ไม่มีอาการทางเดินหายใจและไม่มีความดันตก | เป็นภาวะเดียวที่พักเลือดและให้ยาแก้แพ้แล้วเปิดให้ถุงเดิมต่อได้หากผื่นยุบใน **30 นาที** |

### แผนภูมิแยกภาวะ Acute Transfusion Reactions ข้างเตียง
```mermaid
flowchart TD
    A["เกิดอาการขณะหรือหลังให้เลือด: STOP ทันที + เปลี่ยนสาย NSS + Clerical Check"] --> B{"ผื่นลมพิษอย่างเดียว ไม่มีไข้ ไม่หอบ BP ปกติ?"}
    B -->|"ใช่ / Yes"| C["Mild Allergic: ให้ Antihistamine - หากยุบใน 30 นาที เปิดให้ถุงเดิมต่อได้"]
    B -->|"ไม่ใช่ / No"| D["ห้ามให้เลือดถุงเดิมต่อเด็ดขาด + ส่ง Blood Bank Workup"]
    D --> E{"มี Stridor / Wheezing / ปากบวม / Shock ในไม่กี่นาที?"}
    E -->|"ใช่ / Yes"| F["Anaphylaxis: Adrenaline 1:1000 IM ทันที + NSS + O2"]
    E -->|"ไม่ใช่ / No"| G{"อาการเด่นคือ หอบเหนื่อย SpO2 ตก ภายใน 6-12 ชม.?"}
    G -->|"ใช่ / Yes"| H{"BP สูง + JVP โป่ง + BNP สูงมาก?"}
    H -->|"ใช่ / Yes"| I["TACO Fluid Overload: O2/NIV + IV Furosemide"]
    H -->|"ไม่ใช่ / No"| J["TRALI Acute Lung Injury: O2/Intubation + Supportive ห้าม Diuretic ถ้าช็อก"]
    G -->|"ไม่ใช่ / No"| K{"ไข้สูงมาก >= 2C / Rigors / Shock / ปวดหลัง / ฉี่สีโค้ก?"}
    K -->|"ใช่ / Yes"| L["แยก AHTR DAT บวก vs Bacterial Sepsis: อัด NSS + Broad-spectrum IV ATB + Culture ถุงเลือด"]
    K -->|"ไม่ใช่ / No"| M["ไข้ขึ้น >= 1C V/S ปกติ DAT ลบ: FNHTR ให้ Paracetamol + ครั้งหน้าสั่ง LPRC"]
```

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **Clerical Verification ข้างเตียง (2 คน)** — ตรวจสอบชื่อ HN หมู่เลือด ABO/Rh และเลขถุงเลือดซ้ำทันทีเพื่อจับ ABO mismatch
- [ ] **Transfusion Reaction Panel ส่งธนาคารเลือด** — ส่งถุงเลือดพร้อมสาย และเจาะเลือด EDTA ใหม่ส่งตรวจ **Direct Coombs Test (DAT)**, Repeat ABO/Rh และตรวจ Free Hemoglobin ในพลาสมา
- [ ] **SpO₂ + Vital Signs + ตรวจสีปัสสาวะ (Hemoglobinuria)** — คัดกรอง Hypoxemia (`SpO₂ < 90%`), Shock และ AHTR

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **CBC + Indirect Bilirubin + LDH + Haptoglobin + Urinalysis** — ยืนยันหรือตัด Intravascular Hemolysis (AHTR)
- [ ] **CXR + NT-proBNP / BNP** — แยก **TACO** (Cardiomegaly, BNP สูงมาก, ภาวะน้ำเกิน) ออกจาก **TRALI** (Bilateral infiltrates, ไม่มีภาวะน้ำเกิน, BNP ปกติ/ต่ำ)
- [ ] **Hemoculture ผู้ป่วย 2 Sets + Culture จากถุงเลือด** — ส่งเมื่อมีไข้พุ่ง `≥ 2°C (> 39°C)`, Rigors หรือ Hypotension

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **PT / INR, aPTT, Fibrinogen, BUN / Cr** — คัดกรอง DIC และ Acute Kidney Injury จาก AHTR

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **ภายใน 1 นาทีแรก**: หยุดเลือดทันที ปลดสายเปลี่ยนเป็น **0.9% NaCl** สายใหม่ ประเมิน ABC/V/S และทำ Clerical Check 2 คน
- **การกู้ชีพเฉพาะภาวะ**: หากเป็น Anaphylaxis ให้ **Adrenaline 1:1,000 0.3–0.5 mg IM**; AHTR ให้โหลด **NSS** คง **UOP ≥ 100 mL/hr**; Bacterial Sepsis ให้เจาะ H/C และ Culture ถุงเลือดแล้วเริ่ม **Broad-spectrum IV ATB**; TACO ให้ **Furosemide IV**; TRALI ให้ **O₂/Intubation** (หลีกเลี่ยง Diuretic หากช็อก)

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
#### การรักษาเฉพาะแต่ละภาวะ Transfusion Reaction (Adult — 1 แถว = 1 ยา/ภาวะ)
| ภาวะ / ยา | ระดับคำแนะนำ (Line of Therapy) | ขนาดยาและวิธีให้ (Adult) | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวังสำคัญ |
|---|---|---|---|---|
| **Adrenaline 1:1,000** | 1st-Line (Anaphylaxis) | **0.3–0.5 mg IM ต้นขาด้านข้าง** ซ้ำ q5–15min | Anaphylaxis (Wheezing/Stridor/Shock) — ครั้งต่อไปสั่ง **Washed RBC** | ห้ามฉีด 1:1,000 IV bolus ตรงๆ |
| **0.9% NaCl (Aggressive Hydration)** | 1st-Line (AHTR) | โหลด NSS คง **UOP ≥ 100 mL/hr** ± Vasopressor หากช็อก | Acute Hemolytic Transfusion Reaction (ป้องกัน AKI/ATN) | ระวัง Fluid overload ใน CKD/HF และตรวจ DIC panel ร่วมด้วย |
| **Broad-Spectrum IV ATB (เช่น Cefepime/Meropenem + Vancomycin)** | 1st-Line (Bacterial Sepsis) | เริ่มทันทีหลังเจาะ Hemoculture + Culture ถุงเลือด | สงสัย Bacterial Contamination (โดยเฉพาะจากการรับ Platelet) | ไม่ควรรอผลเพาะเชื้อก่อนให้ยา |
| **Furosemide IV** | 1st-Line (TACO) | **20–40 mg IV** + นั่งห้อยขา + O₂/NIV | TACO (Fluid Overload) ที่ BP ปกติหรือสูง | ห้ามให้ Diuretic ใน TRALI ที่มี Hypotension |
| **Chlorpheniramine / Cetirizine** | 1st-Line (Mild Allergic) | **CPM 10 mg IV** หรือ **Cetirizine 10 mg PO** | ผื่นลมพิษ/คันเฉพาะผิวหนัง (ไม่มีไข้ ไม่หอบ BP ปกติ) | หากผื่นยุบใน **30 นาที** สามารถเปิดให้เลือดถุงเดิมต่อได้ |
| **Paracetamol** | 1st-Line (FNHTR) | **500–1,000 mg PO** | FNHTR (หลังแยก AHTR/Sepsis แล้ว) — ครั้งต่อไปสั่ง **LPRC** | ไม่ควรสั่ง Paracetamol + CPM pre-med เป็นประจำในผู้ที่ไม่เคยแพ้เลือด |

### 3. Non-Pharmacologic & Procedures
- **เกณฑ์เปิดให้เลือดถุงเดิมต่อ**: Mild Allergic Reaction เป็นภาวะเดียวที่พักเลือดชั่วคราวแล้วเปิดให้ถุงเดิมต่อได้หากผื่นยุบภายใน **30 นาที** หลังได้ยาแก้แพ้ ภาวะอื่นไม่ควรนำเลือดถุงเดิมกลับมาให้ต่อ
- **การเลือกส่วนประกอบเลือดครั้งต่อไป**: ใช้ **LPRC / LDPRC** ในรายที่เคย FNHTR หรือ Thalassemia, ใช้ **Washed RBC** ในรายที่เคย Anaphylaxis / IgA deficiency และใช้ **Irradiated Blood** ในผู้ป่วย HSCT หรือได้รับ Fludarabine เพื่อป้องกัน TA-GVHD
- **Oxygen & Airway Support**: จัดท่านั่งศีรษะสูง/ห้อยขาใน TACO และพิจารณา Early NIV/Lung-protective ventilation ใน TRALI

### 4. Supportive Care
#### เกณฑ์การสั่งส่วนประกอบโลหิตที่ถูกต้อง (AABB 2023/2025 & สภากาชาดไทย — 1 แถว = 1 ชนิด)
| ส่วนประกอบโลหิต | ระดับคำแนะนำ (Line of Therapy) | ข้อบ่งชี้ (Threshold) & ขนาดสั่ง | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อห้าม / ข้อควรระวังสำคัญ |
|---|---|---|---|---|
| **PRC / LPRC (Restrictive)** | 1st-Line (ทั่วไป) | **Hb < 7.0 g/dL** — สั่งทีละ **1 unit** หยด 2–4 ชม. (เพิ่ม Hb ~1 g/dL) | ผู้ป่วยทั่วไปอาการคงที่; เลือก LPRC ในผู้รับเลือดประจำ/เคย FNHTR | ลดอัตราเร็วเป็น 3–4 ชม./ถุง ในผู้สูงอายุ/HF/CKD เพื่อป้องกัน TACO |
| **PRC / LPRC (ACS / ผ่าตัดใหญ่)** | 1st-Line (กลุ่มเสี่ยงสูง) | **Hb < 8.0 g/dL** — สั่งทีละ **1 unit** แล้วประเมินซ้ำ | ACS / หัวใจขาดเลือด / ผ่าตัดหัวใจ-กระดูก / Active massive bleed | ไม่ควรแขวนเลือดเกิน 4 ชม./ถุง |
| **Platelet (Prophylaxis / Minor)** | 1st-Line (AABB 2025) | **Plt < 10,000** (คีโม/ไขกระดูกฝ่อ) หรือ **< 20,000** (ก่อนใส่ Central line) — 1 SDP / 1 LPPC pool | ผู้ป่วย Thrombocytopenia จากการสร้างน้อย | หลีกเลี่ยงการให้ Prophylactic ใน Dengue, ITP, TTP และ HIT |
| **Platelet (Bleeding / Major)** | 1st-Line (Active Bleed) | **Plt < 50,000** (Active bleed, ผ่าตัดใหญ่, LP) หรือ **< 100,000** (สมอง/ตา) | Active bleeding หรือเตรียมผ่าตัดใหญ่/ระบบประสาท | เก็บอุณหภูมิห้องจึงเสี่ยง Bacterial contamination สูง |
| **FFP (Fresh Frozen Plasma)** | 1st-Line (Coagulopathic Bleed) | Active bleeding + **INR > 1.5–2.0** — **10–15 mL/kg** (~3–4 units) | Massive transfusion, Warfarin bleed (หากไม่มี 4F-PCC), TPE ใน TTP | ไม่ควรสั่ง FFP เพื่อแก้ INR ในตับแข็งที่ไม่มีเลือดออกหรือก่อนเจาะท้อง |
| **Cryoprecipitate** | 1st-Line (Hypofibrinogenemia) | Active bleeding + **Fibrinogen < 100–150 mg/dL** — **10 units** | DIC, Massive bleed, ICH หลัง rt-PA (เพิ่ม Fibrinogen ~70–100) | ปริมาณน้ำน้อยกว่า FFP ช่วยลดความเสี่ยง TACO |

- **หลีกเลี่ยง Pre-Medication ประจำ**: ไม่ควรสั่ง Paracetamol + CPM pre-med ล่วงหน้าเป็นประจำในผู้ป่วยที่ไม่เคยแพ้เลือด เพราะอาจบดบังอาการไข้จาก AHTR หรือ Sepsis

### 5. Monitoring & Lab Follow-up
- **Hemovigilance & Blood Bank Reporting**: ติดตามผล DAT, Free Hb, LDH, Indirect Bili, DIC panel (INR/aPTT/Fibrinogen), BUN/Cr และ Urine output ใน AHTR
- **Culture Tracking**: ติดตามผล Hemoculture ผู้ป่วยและ Culture ถุงเลือด พร้อมแจ้งธนาคารเลือดกันผู้บริจาคหากพบ TRALI หรือ Bacterial contamination

## Red Flags & Immediate Stabilization

- **5 ขั้นตอนปฏิบัติทันทีภายใน 1 นาทีเมื่อสงสัย Transfusion Reaction**:
  1. **STOP THE TRANSFUSION IMMEDIATELY**: หยุดให้เลือดและปลดสายเลือดออกทันที
  2. **Keep IV Line Open**: เปลี่ยนเป็น **0.9% NaCl** สายใหม่ โดยไม่ดันเลือดที่ค้างในสายเก่าเข้าผู้ป่วย
  3. **ประเมิน ABC + Vital Signs**: วัดไข้, BP, HR, RR, SpO₂, ฟังปอด, ดูผื่นและสังเกตสีปัสสาวะ
  4. **Clerical Check ทันที**: ตรวจสอบชื่อ-สกุล HN หมู่เลือด และเลขถุงเลือดข้างเตียงเทียบกับใบคล้องเลือดเพื่อจับ ABO Incompatibility
  5. **ส่ง Transfusion Reaction Workup**: เก็บถุงเลือด สาย และเจาะเลือดส่งธนาคารเลือด ยกเว้น Mild Urticaria เฉพาะผิวหนังที่ไม่มีไข้ หอบ หรือความดันตก

## Disposition & Follow-up

- **ICU**: สำหรับผู้ป่วย AHTR, TRALI, Bacterial contamination sepsis, Anaphylaxis หรือ TACO รุนแรงที่ต้องใช้ NIV หรือ Intubation
- **แนวทาง Pre-medication**: ไม่ควรสั่ง Paracetamol + CPM pre-med เป็นประจำในผู้ที่ไม่เคยแพ้เลือด เนื่องจากไม่ช่วยลด FNHTR และอาจบดบังไข้จาก AHTR/Sepsis แนะนำให้เลือกใช้ **Leukoreduced PRC (LPRC)** แทนในผู้ที่เคยเกิด FNHTR

## What's New & Changelog

- **AABB 2025 Platelet & 2023 RBC Guidelines**:
  - เน้นแนวทาง Patient Blood Management (Restrictive Strategy) โดยให้ทีละ 1 unit แล้วประเมินซ้ำ เพื่อลดความเสี่ยง **TACO** ซึ่งเป็นสาเหตุการเสียชีวิตอันดับ 1 จากการให้เลือดในปัจจุบัน
  - ปรับเกณฑ์การให้ Platelet ก่อนทำหัตถการบางอย่างให้เข้มงวดขึ้น เช่น LP ที่ Plt ≥ 20,000 ในผู้ป่วยบางกลุ่ม และ Central line ที่ Plt ≥ 10,000–20,000 เมื่อทำด้วย Ultrasound-guided

## Thai CPG & Local Context

- **รหัสส่วนประกอบเลือดใน รพ.ไทย**:
  - **LPRC** (Leukocyte-Poor PRC ลดเม็ดเลือดขาว 70–80%) และ **LDPRC** (Leukocyte-Depleted PRC กรองเม็ดเลือดขาว >99.9%) เหมาะสำหรับผู้ที่รับเลือดประจำ เช่น Thalassemia มะเร็งเม็ดเลือดขาว หรือเคยเกิด FNHTR
  - **Irradiated Blood**: ใช้ในผู้ป่วยหลังปลูกถ่ายไขกระดูก (HSCT) ภาวะภูมิคุ้มกันบกพร่องรุนแรงบางชนิด หรือได้รับยา Fludarabine เพื่อป้องกัน Transfusion-Associated GVHD (TA-GVHD)

## Clinical Pearls & Pitfalls

- **Pearl**: ภาวะเดียวที่หยุดเลือดแล้วสามารถเปิดให้ถุงเดิมต่อได้คือ Mild Allergic Reaction (ลมพิษหรือคันอย่างเดียว ไม่มีไข้ ไม่หอบ ความดันปกติ) หลังได้ยาแก้แพ้แล้วผื่นยุบภายใน 30 นาที ส่วนภาวะอื่นไม่ควรให้เลือดถุงเดิมต่อ
- **Pitfall 1**: การสั่ง PRC 2 units หยดต่อเนื่องในผู้สูงอายุที่ Hb 6.5 โดยไม่แบ่งให้ช้าๆ เพิ่มความเสี่ยงการเกิด TACO จนต้องใส่ท่อช่วยหายใจได้
- **Pitfall 2**: การสั่ง **FFP** เพื่อหวังลด INR 1.9 ในผู้ป่วยตับแข็งก่อนเจาะ Paracentesis หรือก่อนใส่สาย นอกจากจะลด INR ได้น้อยแล้วยังเพิ่ม Portal pressure และเสี่ยงต่อ TACO/TRALI
