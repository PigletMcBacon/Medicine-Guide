# คู่มือการเพิ่มและอัปเดต Guideline ปีใหม่ (MedGuide TH)

ระบบ MedGuide TH ออกแบบให้เนื้อหาทั้งหมดเก็บเป็นไฟล์ Markdown มาตรฐานในโฟลเดอร์ `content/guidelines/<specialty>/` ทำให้สามารถเพิ่มโรคใหม่หรืออัปเดต Guideline ปี 2027/2028+ ได้อย่างเป็นระบบและไม่ทำลายโครงสร้างเว็บ

---

## 1. การเพิ่มโรคใหม่ (New Guideline)

รันคำสั่ง CLI เพื่อสร้างไฟล์จาก Template อัตโนมัติ:

```powershell
npm.cmd run new-guideline
```

หรือระบุพารามิเตอร์ตรงๆ:

```powershell
npm.cmd run new-guideline -- --specialty cardiology --slug heart-failure --title "Acute Decompensated Heart Failure" --titleTh "ภาวะหัวใจล้มเหลวเฉียบพลัน" --org "ESC / AHA/ACC"
```

จากนั้นแก้ไขเนื้อหาในไฟล์ที่สร้างขึ้น, เปลี่ยน `status: current` เมื่อตรวจสอบเสร็จ และรันคำสั่งตรวจความถูกต้อง:

```powershell
npm.cmd run validate-guidelines
```

---

## 2. ขั้นตอนการอัปเดต Guideline เมื่อขึ้นปีใหม่ (เช่น 2026 → 2027)

1. เปิดหน้า **Update Tracker** ในแอป เพื่อดูว่าโรคไหนขึ้นป้าย **Review Soon** หรือ **Update Due**
2. เปิดไฟล์ Markdown ของโรคนั้นใน `content/guidelines/<specialty>/<slug>.md`
3. อัปเดต YAML Frontmatter:
   - เปลี่ยน `guidelineYear` เป็นปีใหม่ (หาก Guideline หลักออกฉบับใหม่)
   - เปลี่ยน `lastReviewed` เป็นวันที่ตรวจทานล่าสุด (`YYYY-MM-DD`)
   - เลื่อน `nextReviewDue` ไปอีก 1 ปีข้างหน้า (`YYYY-MM-DD`)
   - ตั้ง `status: current`
   - เพิ่มรายการใหม่บนสุดของ `changelog:` เพื่อบันทึกจุดเปลี่ยนแปลงสำคัญ
   - อัปเดต `references:` ให้ตรงกับฉบับปีใหม่
4. อัปเดตเนื้อหาในแต่ละหัวข้อ โดยเฉพาะ:
   - เกณฑ์วินิจฉัย / Cutoff ใหม่
   - รายการ Lab Checklist (`- [ ] ...`)
   - ตารางยาและขนาดยา (Treatment & Practical Order Set)
   - หัวข้อ `## What's New & Changelog`
5. ตรวจสอบและ Build:
   ```powershell
   npm.cmd run validate-guidelines
   npm.cmd test
   npm.cmd run build
   ```
6. Push ขึ้น GitHub (`main` branch) — GitHub Actions จะตรวจสอบ schema, รัน unit test และ deploy เวอร์ชันใหม่ขึ้น GitHub Pages ให้อัตโนมัติ

---

## 3. ตัวอย่าง Prompt สำหรับให้ AI ช่วยอัปเดต Guideline

> "ช่วยอัปเดตไฟล์ `content/guidelines/endocrinology/dka-hhs.md` ให้ตรงกับ ADA Standards of Care ปี 2027 โดย:
> 1. ตรวจสอบจุดเปลี่ยนจากฉบับก่อนหน้าและสรุปไว้ใน `changelog` และหัวข้อ `## What's New & Changelog`
> 2. อัปเดตเกณฑ์วินิจฉัย, Lab checklist (`- [ ]`), ขนาดยา และ Thai CPG context ถ้ามี
> 3. อัปเดต `guidelineYear`, `lastReviewed`, `nextReviewDue`, `references` ให้ครบตาม Zod schema แล้วรัน `npm.cmd run validate-guidelines`"
