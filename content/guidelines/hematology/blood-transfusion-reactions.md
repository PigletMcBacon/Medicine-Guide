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
lastReviewed: "2026-12-08"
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
    url: "https://jamanetwork.com/"
  - title: "Platelet Transfusion: 2025 AABB and ICTMG International Clinical Practice Guidelines"
    org: "AABB / ICTMG / JAMA"
    year: 2025
    url: "https://jamanetwork.com/"
---

## Red Flags & Immediate Stabilization

- **ขั้นตอนที่ Intern ต้องทำทันที 5 ข้อเมื่อสงสัย Transfusion Reaction (ทุกชนิด!)**:
  1. **STOP THE TRANSFUSION IMMEDIATELY!** หยุดให้เลือดและปลดสายเลือดออกทันที!
  2. **Keep IV Line Open** ด้วย **0.9% NaCl สายใหม่** (ห้ามดันเลือดที่ค้างในสายเก่าเข้าตัวผู้ป่วย!)
  3. **ประเมิน ABC + Vital Signs** (วัดไข้, BP, HR, RR, SpO₂, ฟังปอด, ดูผิวหนัง/ปัสสาวะ)
  4. **Clerical Check ทันที!** ตรวจสอบชื่อ-สกุล, HN, หมู่เลือด และเลขถุงเลือดที่ข้างเตียงเทียบกับใบคล้องเลือด (**ป้องกัน ABO Incompatibility!**)
  5. **เก็บถุงเลือด + สายเลือด + เจาะเลือดผู้ป่วยส่งธนาคารเลือด (Transfusion Reaction Workup)** (ยกเว้น Mild Urticaria เฉพาะผิวหนังที่ไม่มีไข้/เหนื่อย/ความดันตก!)

## Diagnostic Criteria & Differential Diagnosis

### ตารางแยก 6 ภาวะ Transfusion Reaction ที่ Intern ต้องแยกให้ขาดใน 2 นาที!
| ภาวะ | อาการเด่น & เวลาที่เกิด | จุดแยกสำคัญ | การจัดการฉุกเฉิน |
|---|---|---|---|
| **1. Acute Hemolytic (AHTR — ABO ผิดหมู่!)** *(อันตรายถึงชีวิต!)* | เกิดใน **ไม่กี่นาที–1 ชม.**: ไข้สูงหนาวสั่น, **ปวดหลัง/บั้นเอว**, แน่นหน้าอก, **ช็อก, ปัสสาวะสีแดงดำ (Hemoglobinuria)**, เลือดออกง่าย (DIC) | **Clerical error**, **DAT (+)**, Plasma สีแดง, LDH/Indirect Bili พุ่ง | **ห้ามให้เลือดถุงนี้ต่อเด็ดขาด!** อัด **0.9% NaCl** คง UOP ≥ 100 mL/hr ป้องกัน AKI + รักษา Shock/DIC |
| **2. Bacterial Contamination (Sepsis)** *(พบบ่อยสุดใน Platelet!)* | ไข้พุ่งสูง > 2°C, หนาวสั่นรุนแรง (Rigors), **Septic shock** อย่างรวดเร็ว | เกล็ดเลือดเก็บที่อุณหภูมิห้องจึงโตเชื้อแบคทีเรียได้ง่าย! | **Hemoculture ผู้ป่วย + ส่งถุงเลือดเพาะเชื้อ** + ให้ **Broad-spectrum IV ATB** ทันที! |
| **3. TACO (Fluid Overload)** *(พบบ่อยสุดที่ทำให้ตาย!)* | หอบเหนื่อย SpO₂ ตก ภายใน 6–12 ชม. + **BP สูง, JVP โป่ง, ขาบวม**, ประวัติผู้สูงอายุ/HF/CKD | **BNP สูงมาก**, CXR: Cardiomegaly + Pulmonary edema, ตอบสนองดีต่อ Diuretic | นั่งห้อยขา + O₂/NIV + **IV Furosemide 20–40 mg** (ให้เลือดครั้งต่อไปช้าลง 3–4 ชม./ถุง!) |
| **4. TRALI (Acute Lung Injury)** | หอบเหนื่อยรุนแรง SpO₂ ตก **ภายใน ≤ 6 ชม.** + **BP มักปกติหรือต่ำ (Hypotension)**, ไม่มี JVP โป่ง, อาจมีไข้ | **CXR: Bilateral white-out (Non-cardiogenic pulmonary edema)**, BNP ไม่สูง, **ไม่ดีขึ้นด้วย Diuretic!** | O₂ / **Intubation + Lung-protective ventilation** + Supportive (**ห้ามให้ Diuretic ในคนช็อก!**) + แจ้งธนาคารเลือดกันผู้บริจาค! |
| **5. Anaphylaxis** | เกิดในไม่กี่นาที: ผื่นลมพิษ, ปากบวม, **Wheezing/Stridor, Hypotension** (มักเกิดใน IgA deficiency) | มีอาการทางเดินหายใจหรือความดันตก | **Adrenaline 1:1,000 (0.3–0.5 mg) IM ทันที!** + NSS + O₂ (ครั้งต่อไปใช้ Washed RBC!) |
| **6. FNHTR vs Mild Allergic** | - **FNHTR**: ไข้ขึ้น ≥ 1°C/หนาวสั่นเล็กน้อย **V/S ปกติ ไม่มี hemolysis**<br>- **Mild Allergic**: **ผื่นลมพิษ/คันเท่านั้น** ไม่มีไข้ ไม่มีหอบ BP ปกติ | แยก AHTR/Sepsis ออกแล้ว! | - **FNHTR**: หยุดเลือดถุงนี้ + Paracetamol (ครั้งหน้าขอ **Leukoreduced / LPRC**!)<br>- **Mild Allergic**: พักเลือด + **CPM 10 mg IV / Cetirizine PO** → หากผื่นยุบใน 30 นาที **สามารถเปิดให้เลือดถุงเดิมต่อได้!** *(ชนิดเดียวที่ให้ต่อได้!)* |

## Lab & Imaging Workup

- [ ] **Clerical Verification (ข้างเตียงทันที)** — ตรวจเช็กชื่อ, HN, ABO/Rh และเลขถุงเลือดซ้ำ 2 คน
- [ ] **Transfusion Reaction Panel ส่งธนาคารเลือด** — ส่งถุงเลือดพร้อมสาย + เลือด EDTA ใหม่เพื่อทำ **Direct Coombs Test (DAT)**, ตรวจหมู่เลือดซ้ำ และดู Free Hemoglobin ในพลาสมา
- [ ] **CBC, Indirect Bilirubin, LDH, Haptoglobin, Urinalysis (Hemoglobinuria)** — ยืนยันหรือ Rule out Intravascular Hemolysis (AHTR)
- [ ] **PT / INR, aPTT, Fibrinogen, BUN/Cr** — คัดกรอง DIC และ Acute Kidney Injury จาก AHTR
- [ ] **CXR + NT-proBNP / BNP** — แยก **TACO** (หัวใจโต, BNP สูง, น้ำเกิน) vs **TRALI** (หัวใจปกติ, Non-cardiogenic ARDS)
- [ ] **Hemoculture ผู้ป่วย 2 Sets + Culture จากถุงเลือด** — ส่งเมื่อมีไข้สูง > 39°C, หนาวสั่นรุนแรง หรือ Hypotension

## Treatment & Practical Order Set

### เกณฑ์การสั่งส่วนประกอบโลหิตที่ถูกต้อง (AABB 2023/2025 & สภากาชาดไทย)
| ส่วนประกอบโลหิต | ข้อบ่งชี้ (Threshold) | ขนาดสั่ง & ผลคาดหวัง (Adult) |
|---|---|---|
| **PRC / LPRC** *(Leukoreduced ลด FNHTR/Alloimmunization)* | - ทั่วไปคงที่: **Hb < 7.0 g/dL**<br>- ACS / ผ่าตัดหัวใจ-กระดูก: **Hb < 8.0 g/dL**<br>- Active massive bleeding: ตามอาการ! | สั่งทีละ **1 unit** หยดใน 2–4 ชม. (≤ 4 ชม./ถุง)<br>**1 unit เพิ่ม Hb ~1 g/dL (Hct ~3%)** |
| **Platelet (LPPC / SDP)** *(AABB 2025!)* | - Prophylaxis (ไขกระดูกฝ่อ/คีโม): **Plt < 10,000**<br>- ก่อนใส่ Central line: **Plt < 20,000**<br>- Active bleeding / ก่อนผ่าตัดใหญ่ / LP: **Plt < 50,000**<br>- ผ่าตัดสมอง/ตา: **Plt < 100,000**<br>*(**ห้ามให้ Prophylactic ใน Dengue, ITP, TTP, HIT!**)* | **1 unit SDP** (หรือ **LPPC 1 pool / PC 4–6 units**) เพิ่ม Plt **~30,000–50,000** |
| **FFP (Fresh Frozen Plasma)** | Active bleeding + **INR > 1.5–2.0** (หรือ Massive transfusion, แก้ Warfarin เมื่อไม่มี PCC, ทำ Plasmapheresis ใน TTP)<br>*(**ห้ามสั่ง FFP แค่เพื่อแก้ INR 1.8 ในคนไข้ตับแข็งที่ไม่มีเลือดออกหรือก่อนเจาะท้อง!**)* | **10–15 mL/kg** (~3–4 units) |
| **Cryoprecipitate** | Active bleeding + **Fibrinogen < 100–150 mg/dL** (เช่น DIC, Massive bleeding, ICH หลัง rt-PA) | **10 units** เพิ่ม Fibrinogen ~70–100 mg/dL |

## Disposition & Follow-up

- **ICU**: AHTR, TRALI, Bacterial contamination sepsis, Anaphylaxis หรือ TACO รุนแรงที่ต้องใช้ NIV/Intubation
- **Pre-medication (ไม่ต้องให้ Routine ทุกราย!)**: **ห้ามสั่ง Paracetamol + CPM pre-med ล่วงหน้าเป็นประจำ** ในผู้ป่วยที่ไม่เคยแพ้เลือด (ไม่ช่วยลด FNHTR และอาจบดบังไข้จาก AHTR/Sepsis!) — ควรใช้ **Leukoreduced PRC (LPRC)** แทนในคนที่เคยเกิด FNHTR!

## What's New & Changelog

- **AABB 2025 Platelet & 2023 RBC Guidelines**:
  - เน้นแนวทาง **Patient Blood Management (Restrictive Strategy)** ให้ทีละ 1 unit แล้วประเมินซ้ำ ลดความเสี่ยง **TACO** ซึ่งเป็นสาเหตุการเสียชีวิตอันดับ 1 จากการให้เลือดในปัจจุบัน!
  - ลดเกณฑ์การให้ Platelet ก่อนทำหัตถการที่ไม่รุนแรงหลายอย่าง (เช่น LP ที่ Plt ≥ 20,000 ในผู้ป่วยบางกลุ่ม, Central line ที่ Plt ≥ 10,000–20,000 เมื่อใช้ Ultrasound-guided)

## Thai CPG & Local Context

- **รหัสส่วนประกอบเลือดใน รพ.ไทย**:
  - **LPRC** (Leukocyte-Poor PRC — ลดเม็ดเลือดขาว 70–80%) และ **LDPRC** (Leukocyte-Depleted PRC — กรองเม็ดเลือดขาว >99.9%) เลือกใช้ในผู้ป่วยที่ต้องรับเลือดประจำ (Thalassemia, มะเร็งเม็ดเลือดขาว, เคยมี FNHTR)
  - **Irradiated Blood**: จำเป็นในผู้ป่วย **หลังปลูกถ่ายไขกระดูก (HSCT)**, ภูมิคุ้มกันบกพร่องรุนแรงบางชนิด หรือได้รับ Fludarabine เพื่อป้องกัน **Transfusion-Associated GVHD (TA-GVHD)**!

## Clinical Pearls & Pitfalls

- **Pearl**: มีแค่ภาวะเดียวเท่านั้นที่หยุดเลือดแล้ว **สามารถเปิดให้ถุงเดิมต่อได้** = **Mild Allergic Reaction (ลมพิษ/คันอย่างเดียว ไม่มีไข้ ไม่มีหอบ ความดันปกติ)** หลังให้ยาแก้แพ้แล้วผื่นยุบใน 30 นาที — นอกนั้น **ห้ามให้ถุงเดิมต่อเด็ดขาด!**
- **Pitfall 1**: เจอคนไข้สูงอายุ Hb 6.5 สั่ง "PRC 2 units IV drip in 4 hr" รวดเดียวโดยไม่แบ่งให้ช้าๆ → เกิด **TACO (น้ำท่วมปอด)** ต้องใส่ท่อช่วยหายใจตอนตี 3!
- **Pitfall 2**: สั่ง **FFP** เพื่อ "ลด INR 1.9" ในผู้ป่วยตับแข็งก่อนเจาะ Paracentesis หรือก่อนใส่สาย → นอกจาก INR แทบไม่ลงแล้วยังเพิ่ม Portal pressure และเสี่ยง TACO/TRALI!
