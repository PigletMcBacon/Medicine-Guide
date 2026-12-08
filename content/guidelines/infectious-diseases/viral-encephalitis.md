---
id: viral-encephalitis
slug: viral-encephalitis
title: "Acute Viral Encephalitis (HSV & Japanese Encephalitis)"
titleTh: "โรคสมองอักเสบเฉียบพลันจากไวรัส"
specialty: infectious-diseases
aliases: ["Encephalitis", "HSV Encephalitis", "Viral Encephalitis", "JE", "Acyclovir", "สมองอักเสบ", "สมองอักเสบจากไวรัส"]
setting: ["ER", "IPD", "ICU"]
urgency: emergency
guidelineOrg: "IDSA & International Encephalitis Consortium"
guidelineYear: 2024
thaiCpg: "Neurological Society of Thailand Encephalitis Recommendations"
thaiCpgYear: 2022
lastReviewed: "2026-12-08"
nextReviewDue: "2027-12-08"
status: current
calculators: ["crcl"]
drugs: ["Acyclovir IV", "Ceftriaxone + Vancomycin (Empiric จนกว่าจะแยก Bacterial ได้)", "Levetiracetam (หากชัก)"]
labs: ["Lumbar Puncture (CSF HSV-1/2 PCR, Cell Count/Diff, RBC, Glucose, Protein, JE IgM)", "MRI Brain (Temporal Lobe / Thalamic Lesions!)", "Non-Contrast CT Brain (ก่อน LP)", "EEG (Temporal Periodic Lateralized Discharges — LPDs)", "BUN/Cr + Electrolytes", "Autoimmune Encephalitis Panel (Anti-NMDAR หาก HSV PCR ลบ!)"]
symptoms: ["fever", "altered mental status", "personality change", "seizure", "focal neuro deficit", "ไข้ร่วมกับซึม", "พฤติกรรมเปลี่ยน", "ชัก", "พูดสับสน"]
summary: "ภาวะฉุกเฉินทางสมอง (HSV Encephalitis ไม่รักษาตาย 70%!): สตาร์ท IV Acyclovir 10 mg/kg q8h ทันทีเมื่อมีไข้ + ซึม/พฤติกรรมเปลี่ยน/ชัก ร่วมกับ NSS hydration ป้องกันผลึกอุดไต + ส่ง CSF HSV PCR และ MRI Brain"
sources:
  - id: idsa-encephalitis
    label: "IDSA Encephalitis"
    org: "IDSA"
    year: 2008
    title: "The Management of Encephalitis: Clinical Practice Guidelines by the IDSA"
    url: "https://pubmed.ncbi.nlm.nih.gov/18582201/"
    region: international
  - id: iec-encephalitis
    label: "IEC Consensus"
    org: "International Encephalitis Consortium"
    year: 2013
    title: "Case Definitions, Diagnostic Algorithms, and Priorities in Encephalitis"
    url: "https://pubmed.ncbi.nlm.nih.gov/23861468/"
    region: international
changelog:
  - year: 2024
    summary: "เน้นการสตาร์ท IV Acyclovir ภายใน ≤6 ชม. และคัดกรอง Autoimmune Encephalitis (เช่น Anti-NMDAR) ในผู้ป่วยที่ CSF HSV PCR เป็นลบหรืออาการไม่ดีขึ้น"
references: []
---

## Red Flags & Immediate Stabilization

- **สตาร์ท `IV Acyclovir 10 mg/kg (IBW) q8h` ทันที!** ในผู้ป่วยที่มี **ไข้ + ซึม / สับสน / พฤติกรรมเปลี่ยน / ชัก / Focal deficit** (HSV-1 Encephalitis หากไม่รักษามีอัตราตาย **70%** — ห้ามรอผล CSF PCR หรือ MRI!)
- **ปกป้องทางเดินหายใจ & คุมชัก**: ใส่ท่อช่วยหายใจหาก GCS ≤ 8 และคุมชักตามแนวทาง Status Epilepticus
- **ให้ IV Antibiotics คลุม Bacterial Meningitis ควบคู่ไปก่อน** จนกว่าผล CSF/LP จะยืนยันว่าไม่ใช่แบคทีเรีย

## Diagnostic Criteria & Differential Diagnosis

### เกณฑ์วินิจฉัย Encephalitis (IEC Consensus)
- **Major Criterion (ต้องมี)**: ระดับความรู้สึกตัวเปลี่ยน (ซึม, พฤติกรรม/บุคลิกภาพเปลี่ยน) นาน **≥ 24 ชม.** โดยหาสาเหตุอื่นไม่ได้
- **Minor Criteria (≥ 2 ข้อ = Possible; ≥ 3 ข้อ = Probable/Confirmed)**:
  1. ไข้ ≥ 38°C ภายใน 72 ชม.
  2. ชัก (Generalized หรือ Focal) ที่ไม่เคยเป็นมาก่อน
  3. Focal neurologic findings ใหม่
  4. CSF WBC ≥ 5 cells/µL
  5. Brain imaging (MRI) พบความผิดปกติของเนื้อสมอง (เช่น Temporal lobe ใน HSV หรือ Thalamus/Basal ganglia ใน JE)
  6. EEG ผิดปกติเข้าได้กับ Encephalitis

### Differential Diagnosis ที่ต้องคิดถึงในไทย
- **HSV-1 Encephalitis** (พบบ่อยสุดที่รักษาได้ด้วยยาเฉพาะทาง — รอยโรคที่ **Temporal lobe**, CSF มักมี **RBC สูง**!)
- **Japanese Encephalitis (JE) / Dengue Encephalitis** (ไทย: JE มักพบความผิดปกติที่ **Bilateral Thalamus** + Parkinsonism/Dystonia)
- **Autoimmune Encephalitis (Anti-NMDAR)** (หญิงอายุน้อย พฤติกรรมคลุ้มคลั่ง ประสาทหลอน ชัก ขยับปาก/หน้าผิดปกติ — มักพบร่วมกับ Ovarian teratoma!)

## Lab & Imaging Workup

- [ ] **Non-Contrast CT Brain (ก่อน LP)** — คัดกรอง Mass effect / เลือดออกในสมอง
- [ ] **Lumbar Puncture** — ส่ง Cell count/Diff (**ดู RBC สูงใน HSV!**), Glucose/Protein, **CSF HSV-1/2 PCR** (Gold standard — ไว > 95%!), CSF JE IgM, Bacterial/TB/Crypto workup
- [ ] **MRI Brain with Contrast (ทำหลังเริ่ม Acyclovir แล้ว)** — ไวกว่า CT มาก! HSV พบ T2/FLAIR hyperintensity ที่ **Medial temporal / Inferior frontal lobe**
- [ ] **BUN / Cr + Electrolytes (ติดตาม Cr ทุกวันระหว่างได้ Acyclovir!)** — ป้องกัน Acyclovir crystal nephropathy
- [ ] **EEG** — คัดกรอง Non-convulsive seizures และดู Lateralized Periodic Discharges (LPDs) ที่ Temporal lobe
- [ ] **CSF/Serum Autoimmune Encephalitis Panel (Anti-NMDAR)** — ส่งเมื่อ HSV PCR ลบหรือมีอาการทางจิตเวช/Movement disorder เด่น

## Treatment & Practical Order Set

### ยารักษา Acute Viral Encephalitis (Adult — 1 แถว = 1 ยา)
| ยา (Drug) | ขนาดยา (Dose) | วิธีให้ / ระยะเวลา | ข้อควรระวังสำคัญ |
|---|---|---|---|
| IV Acyclovir | 10 mg/kg (ใช้ IBW ในคนอ้วน!) | IV หยดช้าๆ ใน 1 ชม. q8h × 14–21 วัน | **ต้องให้ NSS hydration** ป้องกันผลึกอุดท่อไต; ปรับขนาดตาม CrCl! |
| Ceftriaxone + Vancomycin | 2 g q12h + 15–20 mg/kg q8–12h | IV Empiric ช่วงแรก | หยุดได้เมื่อผล CSF และเพาะเชื้อตัด Bacterial meningitis ออกแล้ว |
| Levetiracetam | 500–1,000 mg | IV/PO q12h (เฉพาะเมื่อมีอาการชัก) | ไม่จำเป็นต้องให้ป้องกันในผู้ป่วยที่ไม่เคยชัก |

- **ข้อควรระวังเมื่อ HSV PCR รอบแรกเป็นลบ**: หากเจาะ LP เร็วมาก (< 72 ชม. หลังเริ่มอาการ) แต่ MRI หรืออาการยังสงสัย HSV สูงมาก → **ห้ามเพิ่งหยุด Acyclovir!** ให้เจาะ **Repeat LP ส่ง HSV PCR ซ้ำในอีก 3–7 วัน**!

## Disposition & Follow-up

- **ICU**: ซึมมาก (GCS ≤ 12), ชักต่อเนื่อง, หรือมีสมองบวม/Increased ICP
- **Rehabilitation**: ผู้รอดชีวิตจาก HSV/JE Encephalitis มักมีปัญหาความจำ/พฤติกรรมหลงเหลือ ควรวางแผนฟื้นฟูระบบประสาทระยะยาว

## Clinical Pearls & Pitfalls

- **Pearl**: เจอผู้ป่วย **ไข้ + พฤติกรรมเปลี่ยน/สับสน + CSF มี Lymphocyte เด่น + RBC สูง + น้ำตาลปกติ** → นึกถึง **HSV-1 Encephalitis** ทันที!
- **Pitfall**: สั่ง Acyclovir 10 mg/kg IV โดยไม่เปิด NSS hydration และไม่ปรับขนาดตาม CrCl → เกิด **Acyclovir-Induced Crystal Nephropathy (AKI)** และ **Acyclovir Neurotoxicity** (ยิ่งซึม/เพ้อมากขึ้นจนนึกว่าสมองอักเสบแย่ลง!)
