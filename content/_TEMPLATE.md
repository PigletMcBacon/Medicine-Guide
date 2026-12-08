---
id: {{id}}
slug: {{slug}}
title: "{{title}}"
titleTh: "{{titleTh}}"
specialty: {{specialty}}
aliases: ["{{title}}", "{{titleTh}}"]
setting: ["ER", "IPD"]
urgency: urgent
guidelineOrg: "{{guidelineOrg}}"
guidelineYear: {{guidelineYear}}
thaiCpg: ""
thaiCpgYear: {{guidelineYear}}
lastReviewed: "{{lastReviewed}}"
nextReviewDue: "{{nextReviewDue}}"
status: draft
calculators: []
drugs: []
labs: []
symptoms: []
summary: "สรุปสั้น 1-2 บรรทัดสำหรับแสดงในการ์ดค้นหา"
sources:
  - id: primary-guideline
    label: "{{guidelineOrg}} {{guidelineYear}}"
    org: "{{guidelineOrg}}"
    year: {{guidelineYear}}
    title: "{{guidelineOrg}} Clinical Practice Guideline"
    url: "https://pubmed.ncbi.nlm.nih.gov/"
    region: international
changelog:
  - year: {{guidelineYear}}
    summary: "สร้างสรุปเริ่มต้นตาม {{guidelineOrg}} {{guidelineYear}}"
references: []
---

## Red Flags & Immediate Stabilization

- **Airway / Breathing / Circulation**: ระบุภาวะวิกฤตที่ต้องจัดการใน 5–10 นาทีแรก
- **Do Not Miss**: ภาวะแทรกซ้อนหรือข้อห้ามสำคัญ

## Diagnostic Criteria & Differential Diagnosis

### เกณฑ์การวินิจฉัย
- ระบุเกณฑ์หลักจาก Guideline ฉบับนี้

### Differential Diagnosis ที่ต้องแยกออก
| โรคที่คล้ายกัน | จุดแยกสำคัญทางคลินิก / Lab |
|---|---|
| ตัวอย่างโรค A | ลักษณะเฉพาะ |

## Lab & Imaging Workup

- [ ] **CBC, BUN/Cr, Electrolytes** — ประเมิน baseline organ function และเกลือแร่
- [ ] **Specific Diagnostic Lab** — ระบุจุดแปลผลและ cutoff สำคัญ
- [ ] **Imaging** — ระบุข้อบ่งชี้และสิ่งที่ต้องมองหา

## Treatment & Practical Order Set

### ยาและขนาดยา (1 แถว = 1 ยา ห้ามใส่ `<br>` ในตาราง)
| ยา (Drug) | ขนาดยา (Dose) | วิธีให้ / ความถี่ | ข้อควรระวัง / ปรับไต |
|---|---|---|---|
| ตัวอย่างยา A | 1 g | IV q12h × 7 วัน | ปรับขนาดเมื่อ CrCl < 30 |

### หมายเหตุการรักษาและ Monitoring
- แยกคำอธิบายเพิ่มเติมหรือเกณฑ์เลือกยาออกมาเป็นข้อๆ นอกตาราง

## Disposition & Follow-up

- **ICU / Critical Care**: เกณฑ์การรับไว้ใน ICU
- **General Ward (IPD)**: เกณฑ์การ Admit
- **Discharge & Follow-up**: เกณฑ์กลับบ้านและนัดติดตาม

## What's New & Changelog

- **{{guidelineYear}} ({{guidelineOrg}})**: สรุปประเด็นสำคัญที่เปลี่ยนแปลงจากฉบับก่อนหน้า

## Thai CPG & Local Context

- จุดต่างหรือแนวทางประยุกต์ใช้ในบริบท รพ.ไทย

## Clinical Pearls & Pitfalls

- **Pearl**: ทริคจำง่ายและข้อคิดทางคลินิกสำหรับ Extern / Intern
- **Pitfall**: ความผิดพลาดที่เจอบ่อยตอนอยู่เวรและวิธีเลี่ยง
