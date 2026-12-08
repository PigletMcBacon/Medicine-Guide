---
id: organophosphate-poisoning
slug: organophosphate-poisoning
title: "Organophosphate & Carbamate Poisoning"
titleTh: "ภาวะเป็นพิษจากสารกำจัดแมลงกลุ่มออร์แกโนฟอสเฟตและคาร์บาเมต"
specialty: emergencies-tox
aliases: ["Organophosphate", "OP", "Carbamate", "Atropine", "2-PAM", "Pralidoxime", "Cholinergic", "ยาฆ่าแมลง", "น้ำลายฟูมปาก"]
setting: ["ER", "IPD", "ICU"]
urgency: emergency
guidelineOrg: "Ramathibodi Poison Center (1367) & WHO / Eddleston Protocol"
guidelineYear: 2024
thaiCpg: "แนวทางการดูแลรักษาผู้ป่วยได้รับพิษสารกำจัดแมลงกลุ่ม OP/Carbamate (ศูนย์พิษวิทยารามาธิบดี)"
thaiCpgYear: 2024
lastReviewed: "2026-12-08"
nextReviewDue: "2027-12-08"
status: current
calculators: ["anion-gap"]
drugs: ["Atropine (Doubling Dose)", "Pralidoxime (2-PAM)", "Diazepam / Midazolam", "Rocuronium (ห้าม Succinylcholine!)"]
labs: ["SpO2 / Continuous ECG", "CBC, BUN/Cr, Electrolytes, VBG/Lactate", "12-Lead ECG (QTc)", "CXR (Aspiration / Bronchorrhea)", "Plasma / RBC Cholinesterase (ยืนยันย้อนหลัง ห้ามรอผลก่อนให้ยา!)"]
symptoms: ["bronchorrhea", "pinpoint pupils", "salivation", "bradycardia", "fasciculations", "muscle weakness", "เสมหะท่วมปอด", "น้ำลายฟูมปาก", "รูม่านตาหดเล็ก", "หัวใจเต้นช้า", "กล้ามเนื้อกระตุก"]
summary: "ภาวะฉุกเฉินพิษวิทยา: ใส่ PPE + ล้างตัว Decontamination → ให้ Oxygen + Atropine Doubling Dose ทุก 5 นาทีจน 'ปอดแห้ง (Clear Lungs)' + 2-PAM (ใน OP) + เฝ้าระวัง Intermediate Syndrome ใน 24–96 ชม."
sources:
  - id: eddleston-op
    label: "Lancet / WHO OP Protocol"
    org: "Eddleston et al. (Lancet / WHO)"
    year: 2020
    title: "Management of Acute Organophosphorus Pesticide Poisoning (Doubling-Dose Atropine Protocol)"
    url: "https://pubmed.ncbi.nlm.nih.gov/18294997/"
    region: international
  - id: rama-poison-op
    label: "Ramathibodi Poison Center"
    org: "ศูนย์พิษวิทยารามาธิบดี (สายด่วน 1367)"
    year: 2024
    title: "แนวทางการรักษาภาวะเป็นพิษจาก Organophosphate และ Carbamate"
    url: "https://www.rama.mahidol.ac.th/poisoncenter/th/pois-cov/Organo"
    region: thai
changelog:
  - year: 2024
    summary: "ยืนยัน Doubling-dose Atropine protocol ลดเวลาถึง Atropinization และลดอัตราตายเกือบครึ่ง พร้อมย้ำเป้าหมายหลักคือ Clear Lungs (ปอดแห้ง) ไม่ใช่รูม่านตาขยาย"
references: []
---

## Red Flags & Immediate Stabilization

- **ผู้ป่วยเสียชีวิตจาก "Bronchorrhea / Bronchospasm (จมเสมหะตัวเอง)"!**
- **PPE & Decontamination ก่อนสัมผัส**: บุคลากรสวมถุงมือ/ผ้ากันเปื้อน ถอดเสื้อผ้าผู้ป่วยออกทั้งหมดแล้วล้างผิวหนังด้วยสบู่และน้ำสะอาดทันที
- **Airway & Oxygen + Atropine ทันที**: ให้ออกซิเจนสูง + ดูดเสมหะ + ฉีด **Atropine IV** ทันที (**ห้ามใช้ Succinylcholine** ตอนใส่ท่อช่วยหายใจ เพราะ OP ยับยั้งการสลายยาจนอ่อนแรงค้างหลายชั่วโมง → ใช้ **Rocuronium** แทน!)

## Diagnostic Criteria & Differential Diagnosis

### Cholinergic Toxidrome (3 กลุ่มอาการ)
| Receptor | อาการแสดงสำคัญ | ยาแก้พิษที่ออกฤทธิ์ |
|---|---|---|
| Muscarinic (Killer B's & DUMBELS) | Bronchorrhea (เสมหะท่วมปอด), Bronchospasm, Bradycardia, Miosis (รูม่านตาหดเล็ก), น้ำลาย/น้ำตาไหล, อาเจียน, ท้องเสีย | Atropine (แก้ได้ 100%) |
| Nicotinic | กล้ามเนื้อกระตุก (Fasciculations), อ่อนแรง/หยุดหายใจ, Tachycardia, ความดันสูง | Pralidoxime (2-PAM — ใช้เฉพาะ OP) |
| CNS | ซึม, สับสน, ชัก (Seizure), หยุดหายใจ | Atropine + Benzodiazepine |

## Lab & Imaging Workup

- [ ] **Continuous SpO₂, ECG & Frequent Lung Auscultation** — ฟังปอดทุก 5 นาทีช่วง Loading Atropine เพื่อประเมิน Clear lungs
- [ ] **Electrolytes, BUN/Cr, VBG / Serum Lactate, DTX** — ประเมิน Acid-base และภาวะแทรกซ้อน
- [ ] **12-Lead ECG** — ตรวจหา QTc prolongation และ Bradyarrhythmia
- [ ] **Chest X-Ray** — คัดกรอง Aspiration pneumonia / Chemical pneumonitis (จากตัวทำละลายในยาฆ่าแมลง)
- [ ] **Plasma / RBC Cholinesterase (Optional)** — ใช้ยืนยันย้อนหลัง (**ห้ามรอผลก่อนให้ Atropine!**)

## Treatment & Practical Order Set

### ยาแก้พิษ Organophosphate / Carbamate (Adult — 1 แถว = 1 ยา)
| ยา (Drug) | ขนาดยา (Dose) | วิธีให้ / การปรับ | เป้าหมาย / ข้อควรระวัง |
|---|---|---|---|
| Atropine (Loading — Doubling Dose) | เริ่ม 1.8–3 mg (3–5 amp) | IV bolus เพิ่ม 2 เท่าทุก 5 นาที (3 → 6 → 12 → 24 mg) | เป้าหมายหลักคือ **Clear Lungs (ปอดแห้ง)**, HR > 80, SBP > 80 |
| Atropine (Maintenance Drip) | 10–20% ของขนาดรวมที่ใช้ตอน load | IV continuous infusion ต่อชั่วโมง (เช่น load รวม 20 mg → drip 2–4 mg/hr) | ค่อยๆ ลดขนาดใน 24–72 ชม.; เฝ้าระวัง Atropine toxicity (เพ้อ/ไข้/ท้องอืด) |
| Pralidoxime (2-PAM) — Loading | 30 mg/kg (ทั่วไป 1–2 g) | IV infusion ใน 30 นาที | ใช้ใน Organophosphate เพื่อแก้ Nicotinic weakness ก่อนเกิด Aging |
| Pralidoxime (2-PAM) — Maintenance | 8–10 mg/kg/hr (หรือ 500 mg/hr) | IV continuous infusion ต่อเนื่อง ≥ 24–48 ชม. | ไม่จำเป็นใน Carbamate บริสุทธิ์ (แต่ให้ก่อนได้หากไม่ทราบชนิด) |
| Diazepam | 5–10 mg | IV push ซ้ำได้เมื่อชักหรือกระสับกระส่าย | ลดอาการชักและลด Delirium จาก Atropine toxicity |

- **ข้อบ่งชี้ Atropine Toxicity (ต้องพัก drip 30–60 นาทีแล้วลดอัตราลงเหลือ 70–80%)**: ปอดแห้งสนิทแล้ว **แต่** ผู้ป่วยเพ้อคลั่ง (Delirium), ไข้ขึ้น, ไม่มี bowel sound และ HR > 130/min

## Disposition & Follow-up

- **ICU**: ทุกรายที่ต้องใช้ Atropine IV drip หรือใส่ท่อช่วยหายใจ
- **เฝ้าระวัง Intermediate Syndrome (24–96 ชม. หลังได้รับ OP)**: กล้ามเนื้อคออ่อนแรง (ยกหัวไม่ขึ้น) และกล้ามเนื้อหายใจอ่อนแรงฉับพลันแม้ Cholinergic symptoms หายแล้ว → ต้องสังเกตอาการอย่างน้อย 48–72 ชม.!
- **Psychiatry Consult**: ประเมินทุกรายกรณีตั้งใจทำร้ายตนเองก่อนจำหน่าย

## Clinical Pearls & Pitfalls

- **Pearl**: **"Treat the Lungs, Not the Pupils!"** — อย่าหยุด Atropine เพียงเพราะรูม่านตาขยายแล้วหากฟังปอดยังมีเสียงเสมหะ/crepitations เต็มปอด
- **Pitfall**: ใช้ Succinylcholine ตอน RSI ใส่ท่อช่วยหายใจในคนไข้ OP → เกิด Prolonged apnea/paralysis นานหลายชั่วโมง!
