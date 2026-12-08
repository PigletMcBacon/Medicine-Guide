---
id: dic
slug: dic
title: "Disseminated Intravascular Coagulation (DIC)"
titleTh: "ภาวะลิ่มเลือดแพร่กระจายในหลอดเลือด"
specialty: hematology
aliases: ["DIC", "ISTH DIC", "Coagulopathy", "Fibrinogen", "ลิ่มเลือดแพร่กระจายในหลอดเลือด", "เลือดออกไม่หยุด"]
setting: ["ER", "IPD", "ICU"]
urgency: emergency
guidelineOrg: "ISTH (International Society on Thrombosis and Haemostasis)"
guidelineYear: 2024
thaiCpg: "Thai Society of Hematology Coagulopathy Recommendations"
thaiCpgYear: 2022
lastReviewed: "2026-12-08"
nextReviewDue: "2027-12-08"
status: current
calculators: ["crcl"]
drugs: ["Cryoprecipitate", "FFP", "Platelet (LPPC/SDP)", "Antivenom (งูพิษระบบเลือดไทย)"]
labs: ["CBC + Peripheral Blood Smear (Schistocytes)", "PT / INR & aPTT", "Fibrinogen (<100–150 mg/dL)", "D-dimer / FDP (ISTH Score)", "BUN/Cr + LFT"]
symptoms: ["oozing from IV sites", "ecchymoses", "mucosal bleeding", "microvascular thrombosis", "เลือดซึมจากรอยเข็ม", "จ้ำเลือดทั่วตัว", "เลือดออกตามไรฟัน"]
summary: "แนวทางวินิจฉัย DIC ด้วย ISTH Overt DIC Score (≥5 คะแนน): หัวใจอันดับ 1 คือรักษาโรคต้นเหตุทันที (Sepsis/OB/Malignancy/งูพิษ) และเติมเลือดเฉพาะเมื่อมี Active Bleeding หรือเสี่ยงสูง ไม่ใช่รักษาตัวเลขแล็บ"
sources:
  - id: isth-dic
    label: "ISTH DIC Guidance"
    org: "ISTH"
    year: 2013
    title: "Guidance for Diagnosis and Treatment of Disseminated Intravascular Coagulation (ISTH)"
    url: "https://pubmed.ncbi.nlm.nih.gov/23384112/"
    region: international
changelog:
  - year: 2024
    summary: "ยืนยันการใช้ ISTH Overt DIC Score (≥5 คะแนน) และหลักการรักษาต้นเหตุเป็นอันดับแรก โดยจำกัดการเติม Platelet/FFP/Cryoprecipitate เฉพาะรายที่มี Active bleeding หรือเตรียมทำหัตถการเสี่ยงสูง"
references: []
---

## Red Flags & Immediate Stabilization

- **หัวใจอันดับ 1 ของ DIC = รักษาโรคต้นเหตุทันที!** (ให้ Broad-spectrum IV ATB ใน Sepsis, ระบายครรภ์/คลอดในรกลอกตัว, ให้เซรุ่มแก้พิษงูในงูกะปะ/แมวเซา, รักษา APL ด้วย ATRA ทันที!)
- **อย่าเติมเลือดเพื่อ "แก้ตัวเลขแล็บ" ในผู้ป่วยที่ไม่มีเลือดออก** (เติมเฉพาะเมื่อมี Active bleeding, เตรียมทำหัตถการเสี่ยงสูง หรือ Plt < 10,000–20,000)
- **ระวัง Acute Promyelocytic Leukemia (APL / M3)**: หากพบ Blasts / Auer rods ร่วมกับ DIC รุนแรง → ปรึกษา Hematology เพื่อเริ่ม **ATRA** ทันที (ป้องกันเลือดออกในสมองถึงตาย!)

## Diagnostic Criteria & Differential Diagnosis

### ISTH Overt DIC Scoring System (ต้องมีโรคต้นเหตุรองรับ • **≥ 5 คะแนน = Overt DIC**)
| พารามิเตอร์ | 0 คะแนน | +1 คะแนน | +2 คะแนน | +3 คะแนน |
|---|---|---|---|---|
| Platelet (cells/µL) | > 100,000 | 50,000–100,000 | < 50,000 | — |
| D-dimer / FDP | ปกติ | — | สูงปานกลาง | สูงมาก (> 5–10×) |
| PT Prolonged | < 3 วินาที | 3–6 วินาที | > 6 วินาที | — |
| Fibrinogen | ≥ 100 mg/dL | < 100 mg/dL | — | — |

### แยกจากภาวะที่คล้าย DIC
- **Severe Liver Disease (Cirrhosis)**: PT ยาว, Plt ต่ำ, Fibrinogen ต่ำได้ แต่ **Factor VIII สูง/ปกติ** (ใน DIC Factor VIII จะต่ำลงด้วย!)
- **TTP / HUS**: มี Schistocytes + เกล็ดเลือดต่ำ แต่ **PT, aPTT และ Fibrinogen ปกติ!**

## Lab & Imaging Workup

- [ ] **CBC + Peripheral Blood Smear** — ดู Platelet trend, Schistocytes และคัดกรอง Blasts (APL)
- [ ] **PT / INR, aPTT, Fibrinogen, D-dimer** — คำนวณ ISTH Overt DIC Score และติดตามแนวโน้มทุก 6–12 ชม.
- [ ] **Type & Crossmatch** — เตรียมพร้อมหากมี Active bleeding
- [ ] **Source Workup (Sepsis / OB / Malignancy / VCT 20 นาทีในงูพิษไทย)** — ค้นหาและกำจัดต้นเหตุ

## Treatment & Practical Order Set

### ส่วนประกอบโลหิตใน Active Bleeding DIC (Adult — 1 แถว = 1 รายการ)
| ส่วนประกอบโลหิต | ข้อบ่งชี้ (Threshold) | ขนาดสั่ง (Adult) | หมายเหตุ |
|---|---|---|---|
| Platelet (LPPC / SDP) | Active bleeding + Plt < 50,000 (หรือไม่มีเลือดออกแต่ Plt < 10,000–20,000) | 1 SDP หรือ 1 LPPC pool | เพิ่ม Plt ~30,000–50,000 |
| Cryoprecipitate | Active bleeding + Fibrinogen < 100–150 mg/dL | 10 units | เพิ่ม Fibrinogen ~70–100 mg/dL (ให้เร็วและน้ำน้อยกว่า FFP) |
| FFP | Active bleeding + PT/aPTT > 1.5× ULN | 10–15 mL/kg (~3–4 units) | ระวัง Fluid overload (TACO) |
| PRC | Active bleeding หรือ Hb < 7.0 g/dL | ทีละ 1–2 units | ประเมินอาการและ Hct ซ้ำหลังให้ |
| DVT Prophylaxis (LMWH/UFH) | ผู้ป่วย DIC ชนิดไม่มีเลือดออกและไม่เสี่ยงเลือดออกสูง | Enoxaparin 40 mg SC OD | ป้องกัน Micro/Macrovascular thrombosis |

## Disposition & Follow-up

- **ICU**: Overt DIC ที่มี Active bleeding, Septic shock หรือ Multi-organ failure

## Thai CPG & Local Context

- **งูพิษต่อระบบเลือดในไทย (งูกะปะ / งูเขียวหางไหม้ / งูแมวเซา)**: ทำให้เกิด **VICC (Venom-Induced Consumption Coagulopathy)** ที่ดูเหมือน DIC — ตรวจ **VCT > 20 นาที / 20WBCT** และรักษาด้วย **เซรุ่มแก้พิษงูจำเพาะ (Antivenom)** เป็นหลัก (การอัด FFP โดยไม่ให้เซรุ่มไม่ได้ผล!)

## Clinical Pearls & Pitfalls

- **Pearl**: ค่า **Fibrinogen** เป็น Acute phase reactant ที่ปกติจะสูงมากเวลาติดเชื้อ ดังนั้นในผู้ป่วย Sepsis แม้ Fibrinogen จะลดลงมาแค่ "ปกติต่ำ" (`150 mg/dL`) ก็อาจกำลังเข้าสู่ DIC แล้ว!
- **Pitfall**: สั่ง **Tranexamic Acid (TXA)** ใน Acute DIC ทั่วไป → ห้ามใช้เด็ดขาดเพราะจะทำให้เกิดลิ่มเลือดอุดตันทั่วร่างกาย (ยกเว้น Hyperfibrinolytic DIC เฉพาะทาง เช่น APL/Postpartum hemorrhage)
