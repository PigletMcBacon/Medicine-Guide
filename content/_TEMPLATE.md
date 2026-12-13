---
id: template-disease
slug: template-disease
title: "Disease Name in English (Guideline Org Year)"
titleTh: "ชื่อโรคภาษาไทย"
specialty: cardiology
aliases: ["Abbreviation", "คำค้นหาภาษาไทย"]
setting: ["ER", "IPD", "OPD"]
urgency: urgent
guidelineOrg: "Organization Name"
guidelineYear: 2025
thaiCpg: "Thai Society CPG (if available)"
thaiCpgYear: 2024
lastReviewed: "2026-12-13"
nextReviewDue: "2027-12-13"
status: current
calculators: []
drugs: ["First-Line Drug", "Second-Line Drug"]
labs: ["STAT Lab", "Core Diagnostic Lab", "Baseline Lab"]
symptoms: ["symptom 1", "อาการนำภาษาไทย"]
summary: "สรุปใจความสำคัญ 1–2 บรรทัดสำหรับ Extern/Intern"
sources:
  - id: primary-guideline-2025
    label: "Org 2025"
    org: "Primary Guideline Organization"
    year: 2025
    title: "Exact Published Guideline Title"
    url: "https://pubmed.ncbi.nlm.nih.gov/00000000/"
    region: international
changelog:
  - year: 2025
    summary: "สรุปการเปลี่ยนแปลงสำคัญจากฉบับก่อนหน้า"
references:
  - title: "Exact Published Guideline Title"
    org: "Primary Guideline Organization"
    year: 2025
    url: "https://pubmed.ncbi.nlm.nih.gov/00000000/"
---

## Red Flags & Immediate Stabilization

- **ภาวะวิกฤตอันดับแรก**: ระบุสัญญาณอันตรายและการกู้ชีพทันที (กระชับ อ่านง่าย ไม่ติดเป็นปื้น)

## Diagnostic Criteria & Differential Diagnosis

### สรุปเกณฑ์วินิจฉัย (How to Diagnose)
- **วินิจฉัยจากอะไร**: ระบุอาการหลัก + การตรวจยืนยันหลัก (เช่น `12-Lead ECG` / `Lab Cutoff` / `Imaging`)
- **ค่า Cutoff ยืนยันโรค**: ระบุตัวเลขเกณฑ์ตัดสินให้ชัดใน 1–2 บรรทัดก่อนลงรายละเอียด

### 1. เกณฑ์การวินิจฉัยอย่างเป็นทางการ (Formal Criteria & Numeric Cutoffs)
| เกณฑ์ / ตัวชี้วัด | ค่า Cutoff ที่ใช้วินิจฉัย | ความหมายทางคลินิก |
|---|---|---|
| **Major / Primary Criteria** | ระบุตัวเลข Cutoff ชัดเจน | ยืนยันการวินิจฉัย |
| **Minor / Supportive Criteria** | ระบุตัวเลข Cutoff ชัดเจน | สนับสนุนการวินิจฉัย |

### 2. แผนผังช่วยวินิจฉัย (Diagnostic Flowchart)
```mermaid
flowchart TD
  A["Suspected Disease"] --> B{"Primary Diagnostic Cutoff?"}
  B -- "Yes" --> C["Confirm Diagnosis & Severity"]
  B -- "No" --> D["Evaluate Differential Diagnosis"]
```

## Lab & Imaging Workup

### 1. STAT / ทำทันที (Immediate Priority)
- [ ] **STAT Lab / Imaging** — เหตุผลและค่า Cutoff ที่ต้องรีบเช็ก

### 2. Core Diagnostic / ยืนยันการวินิจฉัย
- [ ] **Diagnostic Test** — เกณฑ์ยืนยันโรค (ระบุตัวเลข Cutoff ชัดเจน)

### 3. Baseline & Supportive / หาสาเหตุร่วมและติดตาม
- [ ] **Baseline Organ Function** — ตรวจก่อนเริ่มยาและหาโรคร่วม

## Treatment & Practical Order Set

### 1. Immediate / ทำทันที *(เฉพาะโรคเฉียบพลันหรือมีภาวะวิกฤต)*
- **Step 1 (เร่งด่วน)**: ระบุสิ่งที่ต้องทำทันที (ABC / Stat IV / Stabilize)

### 2. Pharmacologic Therapy (1st-Line / 2nd-Line / Alternative)
| ลำดับ / Line | ยา / การรักษา | ขนาดยาและวิธีให้ | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวัง / กรณีแพ้ยา |
|---|---|---|---|---|
| **1st-Line** | **Drug A** | Dose + Route + Freq | ผู้ป่วยทั่วไปที่ไม่มีข้อห้าม | ระบุข้อห้ามและผลข้างเคียงหลัก |
| **2nd-Line / Add-on** | **Drug B** | Dose + Route + Freq | ใช้เสริมเมื่อไม่ถึงเป้า หรือมีโรคร่วมเฉพาะ | ปรับขนาดใน CKD / ตับ |
| **Alternative (หากแพ้ยา)** | **Drug C** | Dose + Route + Freq | ใช้แทนเมื่อแพ้ 1st-Line หรือมีข้อห้าม | ข้อควรระวังเฉพาะ |

### 3. Non-Pharmacologic & Procedures
- หัตถการ, อาหาร, และการปรับพฤติกรรมตามหลักฐาน

### 4. Supportive Care
- สารน้ำ, ออกซิเจน, การคุมอาการปวด/ไข้ และ Prophylaxis

### 5. Monitoring & Lab Follow-up
- เจาะแล็บตัวไหนซ้ำ เมื่อไหร่ และเป้าหมายที่ต้องการ

## Disposition & Follow-up

- เกณฑ์ ICU / IPD / OPD และแผนการนัดติดตาม

## What's New & Changelog

- สรุปจุดเปลี่ยนสำคัญของ Guideline ฉบับล่าสุด

## Thai CPG & Local Context

- บริบท รพ.ไทย สิทธิการรักษา ยาในบัญชียาหลัก หรือระบาดวิทยาในไทย

## Clinical Pearls & Pitfalls

- **Pearl**: ข้อคิดวิเคราะห์เสริมที่ใช้บ่อยบนวอร์ด
- **Pitfall**: ข้อผิดพลาดที่พบบ่อยและวิธีเลี่ยง
