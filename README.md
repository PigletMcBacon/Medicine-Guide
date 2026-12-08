# MedGuide TH — Internal Medicine Clinical Guideline Hub

เว็บแอปพลิเคชันแบบ **Offline-First PWA** ที่ขับเคลื่อนด้วยไฟล์ **Markdown + YAML Frontmatter** สำหรับนักศึกษาแพทย์ (Extern) และแพทย์ใช้ทุน (Intern) ในประเทศไทย เพื่อใช้ทบทวนการวินิจฉัย, Checklist การส่งห้องปฏิบัติการ, แนวทางการรักษาพร้อมขนาดยาบริบท รพ.ไทย และติดตามการอัปเดต Guideline ปีใหม่ๆ

## ฟีเจอร์หลัก
- **10 สาขาอายุรศาสตร์** พร้อมตัวกรองหลายมิติ (`ER / IPD / ICU / OPD`, ระดับความฉุกเฉิน)
- **2-Tier Ward-First Layout**: ด้านบนพร้อมใช้จริงบนวอร์ด (Red Flags, เกณฑ์วินิจฉัย, **Interactive Lab Checklist** กดติ๊กและ Reset ต่อเคสได้, ตารางยา/Order Set, Disposition) และด้านล่างพับเก็บได้สำหรับทบทวน (What's New, Thai CPG Context, Clinical Pearls, References)
- **ค้นหา 2 ภาษาทันที (`Ctrl+K` หรือ `/`)**: ค้นหาชื่อโรคไทย/อังกฤษ ตัวย่อ อาการ ชื่อยา และชื่อ Lab
- **11 Interactive Clinical Calculators**: CrCl (Cockcroft-Gault), Anion Gap + Winter's + Osmolality, Corrected Na, Corrected Ca, CURB-65, HEART Score, CHA₂DS₂-VA (ESC 2024), Wells DVT/PE, Glasgow-Blatchford (GBS), Child-Pugh, ANC & MASCC — เปิดคำนวณข้างหน้าโรคได้ทันที
- **Personal Ward Notes & Bookmarks**: จดโน้ตส่วนตัวต่อโรค ปักหมุด และ Export/Import สำรองเป็น JSON ได้
- **Guideline Update Tracker & Schema Validation**: ติดตามปี Guideline, Staleness Badge แจ้งเตือนเมื่อครบกำหนดทบทวน และสคริปต์ CLI ช่วยสร้าง/ตรวจไฟล์ใหม่
- **Offline PWA + Dark Mode**: กด Add to Home Screen บนมือถือ/iPad ใช้งานแบบ Offline บนหอผู้ป่วยได้

## คำสั่งใช้งาน (PowerShell / Terminal)

```powershell
# ติดตั้ง dependencies
npm.cmd install

# เปิดเว็บแอปแบบพัฒนา (Hot Reload เมื่อแก้ไฟล์ .md)
npm.cmd run dev

# ตรวจสอบความถูกต้องของ Schema และโครงสร้าง Guideline ทุกไฟล์
npm.cmd run validate-guidelines

# สร้างไฟล์ Guideline โรคใหม่จาก Template
npm.cmd run new-guideline

# รัน Unit Tests (สูตรคำนวณทางการแพทย์และตรรกะ Staleness)
npm.cmd test

# ตรวจสอบ TypeScript และ Build Production PWA
npm.cmd run typecheck
npm.cmd run build
```

อ่านรายละเอียดการอัปเดต Guideline ปี 2027+ ได้ที่ [GUIDELINE_UPDATE_GUIDE.md](./GUIDELINE_UPDATE_GUIDE.md)

## การ Deploy ฟรีขึ้น GitHub Pages
โปรเจกต์มี `.github/workflows/deploy.yml` เตรียมไว้ให้แล้ว เพียง:
1. Push โค้ดขึ้น GitHub Repository (branch `main`)
2. ไปที่ **Settings → Pages → Source** เลือก **GitHub Actions**
3. เมื่อ deploy เสร็จ เปิดลิงก์บนมือถือ/iPad แล้วกด **Add to Home Screen** เพื่อใช้งานเป็นแอป Offline ได้ทันที
