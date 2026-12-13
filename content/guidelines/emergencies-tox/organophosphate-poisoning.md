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
lastReviewed: "2026-12-13"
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

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **วินิจฉัยจากอะไร**: **Clinical Toxidrome ทันที!** (Cholinergic symptoms: Muscarinic "Killer B's & DUMBELS" + Nicotinic + CNS) จากประวัติสัมผัสยาฆ่าแมลง — **ห้ามรอผล Cholinesterase ก่อนให้ Atropine!**
- **ค่า Cutoff ยืนยันโรคและเป้าหมายการรักษา**:
  - **Target Atropinization**: **Clear Lungs (ปอดแห้ง)** + **`HR > 80/min`** + **`SBP > 80 mmHg`** + รักแร้แห้ง
  - **Atropine Toxicity**: ปอดแห้งสนิท **แต่** เพ้อคลั่ง/ไข้/ไม่มี bowel sound + **`HR > 130/min`**
  - **Plasma/RBC Cholinesterase (ยืนยันย้อนหลัง)**: กิจกรรมลดลง **`< 50%`**

### 1. Cholinergic Toxidrome (3 กลุ่มอาการ — วินิจฉัยทางคลินิกทันที ไม่รอ Cholinesterase!)
| Receptor | อาการแสดงสำคัญ | ยาแก้พิษที่ออกฤทธิ์ |
|---|---|---|
| **Muscarinic (Killer B's & DUMBELS)** | **Bronchorrhea (เสมหะท่วมปอด), Bronchospasm, Bradycardia**, Miosis (รูม่านตาหดเล็ก), น้ำลาย/น้ำตาไหล, อาเจียน, ท้องเสีย | **Atropine** (แก้ได้ 100%) |
| **Nicotinic** | กล้ามเนื้อกระตุก (**Fasciculations**), อ่อนแรง/หยุดหายใจ, Tachycardia, ความดันสูง | **Pralidoxime (2-PAM)** — ใช้เฉพาะ OP |
| **CNS** | ซึม, สับสน, **ชัก (Seizure)**, หยุดหายใจ | **Atropine + Benzodiazepine** |

### 2. เกณฑ์เป้าหมาย Atropinization, Atropine Toxicity และ Intermediate Syndrome
| ภาวะ / เกณฑ์ | เกณฑ์ตัวเลขและอาการทางคลินิก (Formal Criteria) | การปฏิบัติเมื่อพบ |
|---|---|---|
| **Target Atropinization (เป้าหมาย Loading)** | **Clear Lungs (ฟังปอดแห้ง ไม่มี crepitations/wheezing)** + **`HR > 80/min`** + **`SBP > 80 mmHg`** + รักแร้แห้ง | หยุดเพิ่มขนาด bolus แล้วเปลี่ยนเป็น **Atropine Maintenance Drip (10–20% ของขนาดรวม/ชม.)** |
| **Atropine Toxicity (ได้มากเกินไป)** | ปอดแห้งสนิทแล้ว **แต่** เพ้อคลั่ง (Delirium), ไข้ขึ้น, ไม่มี bowel sound และ **`HR > 130/min`** | **พัก drip 30–60 นาที** → ลดอัตราลงเหลือ **70–80%** + ให้ Diazepam หากเพ้อมาก |
| **Intermediate Syndrome (24–96 ชม. หลัง OP)** | กล้ามเนื้อคออ่อนแรง (**ยกศีรษะไม่ขึ้น**), Proximal limb weakness, Cranial nerve palsy → **หายใจล้มเหลวฉับพลัน** แม้ Cholinergic หายแล้ว! | เตรียม Intubation + Mechanical Ventilation ทันที (สังเกตอาการอย่างน้อย **48–72 ชม.**) |

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **Continuous SpO₂, ECG & ฟังปอดทุก 5 นาที (ช่วง Loading Atropine)** — ประเมินเป้าหมาย **Clear Lungs**, `HR > 80/min` และ `SBP > 80 mmHg`
- [ ] **DTX + VBG / Serum Lactate + Electrolytes** — ประเมิน Hypoxemia, Respiratory acidosis และภาวะแทรกซ้อนทันที

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **12-Lead ECG** — ตรวจหา **QTc prolongation** (เสี่ยง Torsades de Pointes) และ Bradyarrhythmia
- [ ] **Plasma / RBC Cholinesterase (Optional — ห้ามรอผลก่อนให้ยา!)** — กิจกรรมลดลง `< 50%` ช่วยยืนยันการสัมผัสพิษย้อนหลัง

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **Chest X-Ray** — คัดกรอง Aspiration pneumonia / Chemical pneumonitis (จากตัวทำละลาย Hydrocarbon ในยาฆ่าแมลง)
- [ ] **CBC, BUN / Cr, LFT** — ประเมิน Organ dysfunction และติดตามอาการแทรกซ้อน

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที
- **PPE & Decontamination**: บุคลากรสวมถุงมือ/ผ้ากันเปื้อน ถอดเสื้อผ้าผู้ป่วยออกทั้งหมด และล้างผิวหนังด้วยสบู่และน้ำสะอาดทันที
- **Airway & Oxygen**: ให้ออกซิเจนสูง + ดูดเสมหะ (**หากต้อง RSI ใส่ท่อ ใช้ Rocuronium 1.0–1.2 mg/kg IV — ห้าม Succinylcholine เด็ดขาด!**)
- **Rapid Atropinization (Doubling-Dose Protocol)**: ฉีด **Atropine 1.8–3 mg IV bolus** และ **เพิ่มขนาด 2 เท่าทุก 5 นาที** จนปอดแห้ง (**Clear Lungs**) → ต่อ Maintenance drip (10–20% ของขนาดรวม/ชม.) + โทรศูนย์พิษฯ **`1367`**

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
| ยา (Drug) | ระดับคำแนะนำ (Line of Therapy) | ขนาดยาและวิธีให้ (Adult) | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อห้าม / ข้อควรระวังสำคัญ |
|---|---|---|---|---|
| **Atropine (Loading — Doubling Dose)** | **1st-Line (STAT ชีวิต!)** | เริ่ม **1.8–3 mg (3–5 amp) IV bolus** → **เพิ่ม 2 เท่าทุก 5 นาที** (3 → 6 → 12 → 24 mg) | ผู้ป่วย OP และ Carbamate ทุกรายที่มี Muscarinic symptoms (เสมหะ/ช้า/ช็อก) | เป้าคือ **Clear Lungs (ปอดแห้ง)**, `HR > 80`, `SBP > 80` (**อย่ายึดรูม่านตาขยาย!**) |
| **Atropine (Maintenance Drip)** | **1st-Line (Continuous)** | **10–20% ของขนาด Loading รวมต่อชั่วโมง** IV drip (เช่น Load รวม 20 mg → drip 2–4 mg/hr) | ทุกรายหลังถึงเป้า Atropinization — ค่อยๆ ลดขนาดใน 24–72 ชม. | หากเกิด **Atropine toxicity** (เพ้อ/ไข้/`HR > 130`/ปอดแห้ง) พัก drip 30–60 นาทีแล้วลดเหลือ 70–80% |
| **Pralidoxime (2-PAM) — Loading** | **1st-Line (เฉพาะ OP / ไม่ทราบชนิด)** | **30 mg/kg** (ทั่วไป 1–2 g) IV infusion ใน 30 นาที | **Organophosphate poisoning** เพื่อแก้ Nicotinic weakness ก่อนเกิด Aging (ให้ก่อนได้หากไม่ทราบชนิด OP vs Carbamate) | หยดช้าๆ 30 นาที (ฉีดเร็วเสี่ยง Laryngospasm / ความดันตก); **ไม่จำเป็นใน Carbamate บริสุทธิ์** |
| **Pralidoxime (2-PAM) — Maintenance** | **1st-Line (OP Maintenance)** | **8–10 mg/kg/hr** (หรือ 500 mg/hr) IV infusion ต่อเนื่อง ≥ 24–48 ชม. | ผู้ป่วย OP ปานกลาง–รุนแรงหลัง Loading 2-PAM | ปรับลดขนาดใน Renal failure |
| **Diazepam (หรือ Midazolam)** | **1st-Line (Seizure / Agitation)** | **Diazepam 5–10 mg IV** ซ้ำได้ตามอาการ | ชัก (Cholinergic seizure), กระสับกระส่าย, หรือ **Delirium จาก Atropine toxicity** | เฝ้าระวังการกดการหายใจ |
| **Rocuronium (สำหรับ RSI)** | **1st-Line Alternative (RSI Paralytic)** | **1.0–1.2 mg/kg IV** | ผู้ป่วย OP ที่ต้องใส่ท่อช่วยหายใจ (Rapid Sequence Intubation) | **ห้ามใช้ Succinylcholine เด็ดขาด!** (OP ยับยั้ง Butyrylcholinesterase ทำให้หยุดหายใจค้างหลาย ชม.) |

### 3. Non-Pharmacologic & Procedures
- **Suctioning & Ventilator Support**: ดูดเสมหะต่อเนื่องและเตรียม Mechanical ventilation ทันทีหากพบสัญญาณกล้ามเนื้อหายใจอ่อนแรง
- **Psychiatry Consult**: ประเมินทุกรายที่ตั้งใจทำร้ายตนเองก่อนจำหน่าย

### 4. Supportive Care
- **Hydrocarbon Solvent Precaution**: เฝ้าระวัง Chemical pneumonitis / Aspiration จากตัวทำละลายในยาฆ่าแมลง
- **Electrolytes & Acid-Base**: แก้ภาวะ Hypoxemia และ Respiratory acidosis พร้อมติดตามการทำงานของไต

### 5. Monitoring & Lab Follow-up
- **Bedside Check ทุก 5 นาทีช่วง Loading**: ฟังปอด, HR, BP, รักแร้แห้ง เพื่อปรับ Atropine จนถึงเป้าและป้องกัน Atropine toxicity (`HR > 130` + Delirium)
- **เฝ้าระวัง Intermediate Syndrome (24–96 ชม.)**: ตรวจแรงยกศีรษะ (Neck flexion), Proximal limb power และ Cranial nerves ต่อเนื่องอย่างน้อย **48–72 ชม.** แม้ Cholinergic หายแล้ว!
- **ECG & QTc**: ติดตาม QTc prolongation และ Bradyarrhythmia

## Disposition & Follow-up

- **ICU**: ทุกรายที่ต้องใช้ Atropine IV drip หรือใส่ท่อช่วยหายใจ
- **เฝ้าระวัง Intermediate Syndrome (24–96 ชม. หลังได้รับ OP)**: กล้ามเนื้อคออ่อนแรง (ยกหัวไม่ขึ้น) และกล้ามเนื้อหายใจอ่อนแรงฉับพลันแม้ Cholinergic symptoms หายแล้ว → ต้องสังเกตอาการอย่างน้อย 48–72 ชม.!
- **Psychiatry Consult**: ประเมินทุกรายกรณีตั้งใจทำร้ายตนเองก่อนจำหน่าย

## Clinical Pearls & Pitfalls

- **Pearl**: **"Treat the Lungs, Not the Pupils!"** — อย่าหยุด Atropine เพียงเพราะรูม่านตาขยายแล้วหากฟังปอดยังมีเสียงเสมหะ/crepitations เต็มปอด
- **Pitfall**: ใช้ Succinylcholine ตอน RSI ใส่ท่อช่วยหายใจในคนไข้ OP → เกิด Prolonged apnea/paralysis นานหลายชั่วโมง!
