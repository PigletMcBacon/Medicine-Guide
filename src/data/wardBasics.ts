export interface WardBasicSource {
  label: string;
  title: string;
  org: string;
  year: number;
  url: string;
}

export interface WardBasicSection {
  id: string;
  heading: string;
  markdown: string;
}

export interface WardBasicModule {
  id: string;
  slug: string;
  title: string;
  titleTh: string;
  shortLabel: string;
  category: string;
  summary: string;
  aliases: string[];
  sources: WardBasicSource[];
  sections: WardBasicSection[];
}

export const WARD_BASICS: WardBasicModule[] = [
  {
    id: 'electrolyte-orders',
    slug: 'electrolyte-orders',
    title: 'Electrolyte Replacement Orders (K, Ca, Mg, PO₄, Na)',
    titleTh: 'แนวทางสั่งแก้เกลือแร่พื้นฐานบนวอร์ด',
    shortLabel: 'Electrolytes',
    category: 'Fluids & Electrolytes',
    summary:
      'สูตรสั่งผสม, อัตราการหยดปลอดภัย, ขนาดสูงสุดทาง Peripheral vs Central Line และค่าที่คาดว่าจะขึ้นสำหรับ K⁺, Ca²⁺, Mg²⁺, PO₄³⁻ และ Na⁺',
    aliases: [
      'KCl',
      'ELP',
      'K2HPO4',
      'Calcium Gluconate',
      'MgSO4',
      '3% NaCl',
      'Potassium',
      'Calcium',
      'Magnesium',
      'Phosphate',
      'Sodium',
      'แก้ K',
      'แก้ Ca',
      'แก้ Mg',
      'แก้ PO4',
      'แก้ Na',
    ],
    sources: [
      {
        label: 'KDIGO / Electrolyte Consensus',
        title: 'Disorders of Plasma Sodium & Potassium / Acute Electrolyte Replacement Standards',
        org: 'NEJM / KDIGO',
        year: 2024,
        url: 'https://pubmed.ncbi.nlm.nih.gov/25564897/',
      },
      {
        label: 'ASPEN Refeeding Consensus',
        title: 'ASPEN Consensus Recommendations for Refeeding Syndrome (Phosphate/K/Mg)',
        org: 'ASPEN / JPEN',
        year: 2020,
        url: 'https://pubmed.ncbi.nlm.nih.gov/32115739/',
      },
    ],
    sections: [
      {
        id: 'k-replacement',
        heading: '1. Potassium (KCl) Replacement Orders',
        markdown: `### Immediate / ข้อควรเช็กก่อนสั่งแก้ K⁺
- **ตรวจ Serum Mg²⁺ เสมอ** หาก K⁺ ต่ำดื้อยา — ภาวะ **Hypomagnesemia** ทำให้ไตขับ K⁺ ทิ้งตลอดเวลา แก้ K⁺ เท่าไหร่ก็ไม่ขึ้นจนกว่าจะเติม Mg²⁺!
- **กฎจำง่าย**: ทุกๆ **KCl 10 mEq** จะดัน Serum K⁺ ขึ้นประมาณ **0.1 mEq/L** (ในคนที่มีไตปกติและไม่มีการสูญเสียต่อเนื่อง)
- **ห้ามฉีด KCl IV push เด็ดขาด!** และระวังภาวะไตเสื่อม (\`eGFR < 30\` / Oliguria) ให้ลดขนาดลง 50% แล้วเจาะซ้ำถี่ขึ้น

### Pharmacologic Therapy (สูตรสั่งแก้ K⁺ บนหอผู้ป่วย)
| ระดับ / ช่องทาง | ขนาดยาและสูตรผสม (Adult) | อัตราเร็วสูงสุด & ความเข้มข้นปลอดภัย | ค่าที่คาดหวัง & หมายเหตุสำคัญ |
|---|---|---|---|
| **Mild–Moderate (K⁺ 3.0–3.4, กินได้)** | **Elixir KCl (10% KCl = 20 mEq/15 mL)** 15–30 mL PO วันละ 1–3 ครั้ง *(หรือ **KCl tab** 500 mg [~6.7 mEq] / 750 mg [~10 mEq])* | แบ่งให้หลังอาหารพร้อมน้ำ 1 แก้ว (ครั้งละไม่เกิน 40 mEq เพื่อลดคลื่นไส้/แสบท้อง) | **ปลอดภัยที่สุด!** 40 mEq/day เพิ่ม K⁺ ~0.3–0.4 mEq/L; ลดขนาดใน CKD |
| **IV Peripheral Line (K⁺ < 3.0 หรือ NPO)** | **KCl 20–40 mEq** ผสมใน **0.9% NaCl 1,000 mL** *(หรือ 20 mEq in NSS 500 mL)* | ความเข้มข้น **≤ 40 mEq/L**; หยดช้า **≤ 10 mEq/hr** *(เช่น 20 mEq in NSS 500 mL IV drip in 2–4 hr)* | **ห้ามผสม D5W ในระยะฉุกเฉิน!** เพราะ Dextrose กระตุ้น Insulin ดัน K⁺ เข้าเซลล์จนต่ำลงกว่าเดิม! |
| **IV Central Line (Severe K⁺ < 2.5 / ECG change / Arrhythmia)** | **KCl 20–40 mEq** ผสมใน **NSS 100 mL** | ให้ผ่าน Infusion pump **20 mEq/hr** *(สูงสุด 40 mEq/hr เฉพาะ ICU + **Continuous ECG Monitor**!)* | **ห้ามให้ผ่าน Peripheral vein!** (เส้นเลือดไหม้/อักเสบรุนแรงและเสี่ยง Cardiac arrest) |

### Monitoring & Lab Follow-up
- เจาะ **Serum K⁺ ซ้ำหลังให้ IV ครบทุก 40–60 mEq** (หรือทุก 2–4 ชม. ใน Severe Hypokalemia)
- **Thyrotoxic Periodic Paralysis (TPP)**: ให้ Propranolol หยุด shift และจำกัด KCl **ไม่เกิน 10 mEq/hr (รวม ≤ 60–90 mEq)** เพื่อป้องกัน Rebound Hyperkalemia`,
      },
      {
        id: 'ca-replacement',
        heading: '2. Calcium (Ca²⁺) Replacement Orders',
        markdown: `### Immediate / ข้อควรเช็กก่อนสั่งแก้ Ca²⁺
- **คำนวณ Corrected Ca เสมอ**: \`Corrected Ca = Measured Ca + 0.8 × (4.0 − Albumin)\` (หรือใช้ **Ionized Ca** ปกติ \`1.12–1.32 mmol/L\`)
- **หากมีอาการวิกฤต** (Tetany, Chvostek/Trousseau (+), ชัก, Laryngospasm, QTc ยาว, หรือ Corrected Ca \`< 7.5 mg/dL\` / Ionized Ca \`< 0.8–0.9 mmol/L\`) → **ให้ IV Calcium ทันที!**

### Pharmacologic Therapy (สูตรสั่งแก้ Ca²⁺)
| สถานการณ์ | ยาและสูตรผสม (Adult) | อัตราเร็วและวิธีให้ | ข้อควรระวังสำคัญ |
|---|---|---|---|
| **Severe / Symptomatic IV Bolus** | **10% Calcium Gluconate 1–2 g (10–20 mL)** *(1 amp = 1 g / 10 mL = 90 mg elemental Ca)* ผสมใน **D5W หรือ NSS 50–100 mL** | หยด IV ช้าๆ ใน **10–20 นาที** พร้อมติด ECG monitor | **ปลอดภัยต่อเส้นเลือด Peripheral มากกว่า CaCl₂!**; ห้ามให้ผสมในสายเดียวกับ NaHCO₃ หรือ Phosphate (ตกตะกอนทันที!) |
| **Maintenance IV Drip (ยังกินไม่ได้ / Refractory)** | **10% Calcium Gluconate 10 amps (10 g / 100 mL)** ผสมใน **D5W หรือ NSS 900 mL** (รวม 1,000 mL = ~1 mg elemental Ca/mL) | หยดต่อเนื่อง **50 mL/hr** (~0.5–1.5 mg/kg/hr elemental Ca) | ปรับ rate ตาม Ionized Ca / Corrected Ca ทุก **4–6 ชม.** |
| **Severe Shock / Code / Central Line Only** | **10% Calcium Chloride (CaCl₂) 1 g (10 mL)** *(มี elemental Ca 270 mg — แรงกว่า Gluconate 3 เท่า!)* | ฉีดผ่าน **Central Line เท่านั้น!** ใน 10 นาที | **ห้ามฉีดเข้า Peripheral IV** (รั่วออกนอกเส้นทำให้เนื้อตายรุนแรง Tissue necrosis!) |
| **Mild / Asymptomatic (\`Ca 7.5–8.4\`, กินได้)** | **Calcium Carbonate 1,000–1,500 mg** (Elemental Ca 400–600 mg/เม็ด) **PO TID** ± **Calcitriol 0.25–0.5 mcg OD–BID** | กินพร้อมอาหาร (CaCO₃ ต้องใช้กรดในการดูดซึม; หากกิน PPI ให้เลือก **Ca Citrate**) | ตรวจ **Mg²⁺** และ **25-OH Vitamin D** ร่วมเสมอ หาก Mg ต่ำ Ca จะไม่ขึ้น! |`,
      },
      {
        id: 'mg-po4-na-replacement',
        heading: '3. Magnesium (Mg²⁺), Phosphate (PO₄³⁻) & Sodium (Na⁺) Orders',
        markdown: `### Pharmacologic Therapy (สูตรสั่งแก้ Mg²⁺, PO₄³⁻ และ Na⁺)
| เกลือแร่ & เกณฑ์ | ยาและขนาดสั่ง (Adult — ไตปกติ) | วิธีผสมและอัตราให้ที่ปลอดภัย | ข้อควรระวัง / การปรับใน CKD (\`CrCl < 30\`) |
|---|---|---|---|
| **Torsades de Pointes / Severe HypoMg (\`< 1.0 mg/dL\`)** | **50% MgSO₄ 2 g** *(4 mL = 16 mEq; 1 amp 50% MgSO₄ 2 mL = 1 g)* ผสม D5W/NSS 50–100 mL | Torsades: **IV over 5–15 min**; HypoMg ทั่วไป: **IV over 30–60 min** | **ลดขนาดลง 50% เมื่อ \`CrCl < 30\`**; ตรวจ **Patellar Reflex**, RR (≥ 12), และ UOP ก่อนให้ซ้ำ |
| **Moderate HypoMg (\`1.0–1.5 mg/dL\`)** | **50% MgSO₄ 1–2 g IV** over 1–2 hr *(หรือ **MgO 400 mg PO OD–BID** หากไม่มีอาการ)* | ผสม NSS/D5W 100 mL (หยดช้าๆ เพื่อไม่ให้ไตขับ Mg ทิ้งทันที!) | กิน MgO ขนาดสูงทำให้ **ท้องเสีย** ได้; ใน CKD ใช้แค่ 50% ของขนาดปกติ |
| **Severe HypoPO₄ (\`< 1.0 mg/dL\`) / มีอาการหายใจอ่อนแรง** | **Potassium Phosphate (K₂HPO₄) หรือ Sodium Phosphate 15–30 mmol IV** *(ตรวจสอบความเข้มข้นขวด รพ. — มัก ~3 mmol/mL + K⁺ 4.4 mEq/mL)* | ผสม NSS/D5W 250–500 mL หยดช้า **4–6 ชั่วโมง** | **ระวัง Acute Hypocalcemia & Calcification!** ห้ามให้ร่วมสายเดียวกับ Ca²⁺; คิดปริมาณ K⁺ ที่แถมมากับ K₂HPO₄ ด้วย! |
| **Mild–Mod HypoPO₄ (\`1.0–2.4 mg/dL\`)** | **Neutral Phosphate (Swisse/Joulie's) หรือ Na/K-Phosphate 250–500 mg PO BID–QID** *(หรือให้ดื่มนมสด/อาหารโปรตีน)* | กินหลังอาหารหรือแบ่งมื้อ | **Refeeding Syndrome Risk**: เติม **Thiamine 100–300 mg IV** ก่อนให้อาหารเสมอ! |
| **Severe Symptomatic Hyponatremia (ชัก/ซึม)** | **3% NaCl 100–150 mL IV** *(Peripheral IV ได้ปลอดภัย!)* | หยดใน **10–20 นาที** (ซ้ำได้อีก 1–2 ครั้งจน Na⁺ ขึ้น 4–6 mEq/L) | **เพดาน 24 ชม.**: ห้ามเพิ่ม Na⁺ เกิน **\`8 mEq/L/24h\`** (\`≤ 6–8\` ในกลุ่มเสี่ยง ODS)! เจาะ Na⁺ q2–4h! |
| **Hypernatremia (\`Na⁺ > 145\`)** | **D5W IV** หรือ **Free Water via NG** (หลังกู้ชีพช็อกด้วย NSS แล้ว) | คำนวณ Free Water Deficit แล้วแบ่งให้ใน **48–72 ชม.** | **เพดาน 24 ชม.**: ห้ามลด Na⁺ เร็วเกิน **\`8–10 mEq/L/24h\`** (\`≤ 0.5 mEq/L/hr\`) ป้องกันสมองบวม! |`,
      },
    ],
  },
  {
    id: 'blood-transfusion',
    slug: 'blood-transfusion',
    title: 'Blood & Component Transfusion Orders (AABB 2023/2025)',
    titleTh: 'เกณฑ์การสั่งให้เลือดและส่วนประกอบโลหิตบนวอร์ด',
    shortLabel: 'Transfusion',
    category: 'Blood & Components',
    summary:
      'เกณฑ์การให้เลือด: เมื่อไหร่ต้องให้ PRC / LPRC, Platelet (LPPC vs SDP), FFP, Cryoprecipitate ต้องให้กี่ Unit ค่า Lab จะขึ้นเท่าไหร่ และวิธีป้องกัน TACO',
    aliases: [
      'PRC',
      'LPRC',
      'LDPRC',
      'Platelet',
      'LPPC',
      'SDP',
      'FFP',
      'Cryoprecipitate',
      'Transfusion',
      'TACO',
      'TRALI',
      'ให้เลือด',
      'เกล็ดเลือด',
      'พลาสมา',
    ],
    sources: [
      {
        label: 'AABB 2023 RBC Guideline',
        title: 'Red Blood Cell Transfusion: 2023 AABB International Guidelines',
        org: 'AABB / JAMA',
        year: 2023,
        url: 'https://pubmed.ncbi.nlm.nih.gov/37824153/',
      },
      {
        label: 'AABB 2025 Platelet Guideline',
        title: 'Platelet Transfusion: 2025 AABB and ICTMG International Clinical Practice Guidelines',
        org: 'AABB / ICTMG / JAMA',
        year: 2025,
        url: 'https://pubmed.ncbi.nlm.nih.gov/40440268/',
      },
    ],
    sections: [
      {
        id: 'transfusion-guide',
        heading: '1. เกณฑ์การให้ส่วนประกอบโลหิต กี่ Unit และค่า Lab ขึ้นเท่าไหร่',
        markdown: `### Pharmacologic Therapy (Blood & Component Transfusion Matrix)
| ส่วนประกอบโลหิต | เกณฑ์ที่ต้องให้ (Trigger / Threshold) | ขนาดที่สั่งต่อครั้ง (Adult) | ผล Lab ที่คาดว่าจะขึ้น (Expected Rise) | ข้อห้าม & ข้อควรระวังสำคัญ |
|---|---|---|---|---|
| **PRC / LPRC (ทั่วไปคงที่)** | **\`Hb < 7.0 g/dL\`** (หรือมีอาการซีดชัดเจน เช่น Angina/ช็อก) | สั่งทีละ **1 Unit** หยดใน **2–4 ชม.** *(ห้ามเกิน 4 ชม./ถุง!)* | **1 Unit เพิ่ม \`Hb ~1 g/dL\` (หรือ \`Hct ~3%\`)** | ใช้ **LPRC** ในผู้ป่วยรับเลือดบ่อย/เคยมีไข้ FNHTR; เจาะ Hb/Hct ซ้ำหลังให้เสร็จประเมินทีละถุง! |
| **PRC / LPRC (ACS / ผ่าตัดหัวใจ-กระดูก)** | **\`Hb < 8.0 g/dL\`** *(ACS, Acute ischemia, Cardiac/Ortho surgery)* | สั่งทีละ **1 Unit** หยดช้า **3–4 ชม.** ในผู้สูงอายุ/HF | **1 Unit เพิ่ม \`Hb ~1 g/dL\`** | ผู้สูงอายุ/CKD/HF เสี่ยง **TACO** สูง — พิจารณา **IV Furosemide 20 mg** ระหว่าง/หลังให้! |
| **Platelet (Prophylaxis / หัตถการเล็ก)** | **\`Plt < 10,000\`** (ไขกระดูกฝ่อ/คีโม) หรือ **\`< 20,000\`** (ก่อนใส่ Central line) | **1 Unit SDP** หรือ **LPPC 1 pool** *(เทียบเท่า PC 4–6 Units)* | **เพิ่ม \`Plt ~30,000 – 50,000/µL\`** *(เจาะซ้ำที่ 10–60 นาที หรือ 1 ชม. หลังให้)* | **ห้ามให้ Prophylactic Platelet ใน Dengue, ITP, TTP, HIT!** |
| **Platelet (Active Bleed / ผ่าตัด / LP)** | **\`Plt < 50,000\`** (Active bleeding, ผ่าตัดใหญ่, Lumbar puncture) หรือ **\`< 100,000\`** (สมอง/ตา) | **1 Unit SDP** หรือ **LPPC 1 pool** *(หยดเร็ว 30–60 นาที)* | **เพิ่ม \`Plt ~30,000 – 50,000/µL\`** | เก็บที่อุณหภูมิห้องจึงเสี่ยง **Bacterial Sepsis** สูงสุดหากมีไข้หนาวสั่นขณะให้! |
| **FFP (Fresh Frozen Plasma)** | **Active bleeding + \`INR > 1.5–2.0\`** หรือ Massive transfusion / TPE ใน TTP | **\`10–15 mL/kg\`** *(ผู้ใหญ่ทั่วไป **3–4 Units**)* | เพิ่ม Coagulation factors ~20–30% (INR ลดลง) | **ห้ามสั่ง FFP แก้ \`INR 1.5–1.9\` ในผู้ป่วยตับแข็งที่ไม่มีเลือดออก หรือก่อนเจาะท้อง/Central line!** |
| **Cryoprecipitate** | **Active bleeding + \`Fibrinogen < 100–150 mg/dL\`** *(เช่น DIC, PPH, rt-PA ICH)* | **10 Units** *(2 pools ของ 5 units)* | **เพิ่ม \`Fibrinogen ~70–100 mg/dL\`** | — |`,
      },
      {
        id: 'transfusion-practical',
        heading: '2. วิธีสั่ง Order ข้างเตียงและการรับมือ Transfusion Reaction',
        markdown: `### Supportive Care (Sample Order Format บนหอผู้ป่วย)
- **ตัวอย่าง Order PRC**: \`LPRC 1 unit IV drip in 3–4 hr (pre-warm not needed; monitor V/S q15min x 1 hr then q1hr; avoid concurrent IV fluid in same line except 0.9% NaCl)\`
- **ตัวอย่าง Order Platelet**: \`SDP 1 unit (or LPPC 1 pool) IV drip in 30–60 min\` — ห้ามใช้สายให้เลือดที่มีตัวกรองเก่าของ PRC!
- **Pre-medication**: **ไม่สั่ง Paracetamol + CPM ล่วงหน้าเป็นประจำ** ในคนที่ไม่เคยแพ้เลือด (ไม่ลด FNHTR และบดบังไข้จาก AHTR/Sepsis!)

### Immediate / ทำทันทีเมื่อพยาบาลโทรแจ้ง "คนไข้มีไข้/ผื่น/หอบขณะให้เลือด!"
1. **STOP THE TRANSFUSION IMMEDIATELY!** และปลดสายเลือดออก
2. **Keep Vein Open (KVO)** ด้วย **0.9% NaCl สายใหม่** (ห้ามดันเลือดค้างในสายเข้าตัว!)
3. **Clerical Check**: ตรวจชื่อ-สกุล HN หมู่เลือดบนถุงเทียบผู้ป่วยข้างเตียงทันที
4. **แยก 6 ภาวะ**: **Mild Urticaria** (ผื่นคันอย่างเดียวไม่มีไข้/หอบ/ความดันตก) เป็นชนิดเดียวที่ให้ยาแก้แพ้แล้วผื่นยุบใน 30 นาที **เปิดให้ถุงเดิมต่อได้** — ส่วน **AHTR, Bacterial Sepsis, TACO, TRALI, Anaphylaxis, FNHTR** ห้ามให้ถุงเดิมต่อเด็ดขาด!`,
      },
    ],
  },
  {
    id: 'iv-fluids',
    slug: 'iv-fluids',
    title: 'IV Fluids Guide (Composition & Clinical Selection)',
    titleTh: 'คู่มือการเลือกสารน้ำทางหลอดเลือดดำ (NSS, LRS, Acetar, D5N/2, D5W)',
    shortLabel: 'IV Fluids',
    category: 'Fluids & Electrolytes',
    summary:
      'ตารางส่วนประกอบอิเล็กโทรไลต์ของสารน้ำแต่ละขวดที่มีใน รพ.ไทย เลือกขวดไหนในสถานการณ์ใด เมื่อไหร่ห้ามใช้ และสูตร Maintenance Fluid',
    aliases: [
      'NSS',
      '0.9% NaCl',
      'LRS',
      'Lactated Ringer',
      'Acetar',
      'D5W',
      'D5NSS',
      'D5N/2',
      'Half NSS',
      'Albumin',
      'สารน้ำ',
      'น้ำเกลือ',
      'Maintenance Fluid',
    ],
    sources: [
      {
        label: 'SMART / Balanced Crystalloids',
        title: 'Balanced Crystalloids versus Saline in Critically Ill Adults (SMART & SALT-ED)',
        org: 'NEJM',
        year: 2018,
        url: 'https://pubmed.ncbi.nlm.nih.gov/29485925/',
      },
      {
        label: 'EASL Albumin / Cirrhosis',
        title: 'EASL Clinical Practice Guidelines for Decompensated Cirrhosis (Albumin Indications)',
        org: 'EASL / Journal of Hepatology',
        year: 2018,
        url: 'https://pubmed.ncbi.nlm.nih.gov/29653741/',
      },
    ],
    sections: [
      {
        id: 'fluid-composition',
        heading: '1. ตารางส่วนประกอบสารน้ำและข้อบ่งชี้ (ให้ตัวไหนในภาวะใด?)',
        markdown: `### Pharmacologic Therapy (IV Fluid Composition & Indication Guide)
| ชนิดสารน้ำ | Na⁺ / Cl⁻ (mEq/L) | K⁺ / Ca²⁺ / Buffer (mEq/L) | เหมาะกับการใช้ในภาวะใด (Indications) | ห้ามใช้ / ควรระวังในภาวะใด (Contraindications) |
|---|---|---|---|---|
| **0.9% NaCl (NSS)** | Na 154 / Cl 154 | ไม่มี (Osm ~308) | **Shock ทั่วไป, Traumatic Brain Injury (TBI/ICH), Hypercalcemia, Metabolic Alkalosis (อาเจียน/NG)**, ใช้ผสมเลือด/ยา | หากให้อัดปริมาณมาก > 2–3 ลิตร เสี่ยง **Hyperchloremic NAGMA** และไตวาย; ห้ามให้ใน **SIADH!** |
| **Lactated Ringer's (LRS)** | Na 130 / Cl 109 | K 4 / Ca 2.7 / Lactate 28 | **Sepsis / Septic Shock, Acute Pancreatitis (1st-line!), DKA/Burns/Surgery** (ลด acidosis/AKI เหนือ NSS!) | **ห้ามใช้ใน TBI / High ICP** (Osm ~273 ค่อนข้างต่ำ); ระวังใน Hyperkalemia รุนแรง/Hypercalcemia |
| **Acetar (Acetate Ringer's)** | Na 130 / Cl 109 | K 4 / Ca 3 / Acetate 28 | ใช้เหมือน LRS; **เด่นกว่า LRS ใน Liver Failure / Lactic Acidosis** (Acetate เผาผลาญที่กล้ามเนื้อ ไม่ต้องพึ่งตับ!) | ระวังผสมยาที่มี Bicarbonate/Phosphate หรือ Ceftriaxone ในสายเดียวกัน (มี Ca²⁺ ตกตะกอน!) |
| **5%D/NSS หรือ 5%D/N/2** | Na 154 หรือ 77 | Glucose 50 g/L (~170 kcal/L) | **Maintenance IV** ในผู้ป่วย NPO (เติม KCl 20 mEq/L); หรือ **DKA** เมื่อ DTX ลง \`< 200–250 mg/dL\` | **ห้ามใช้ Load กู้ชีพ Shock!** (Hyperglycemia/Osmotic diuresis); 5%D/N/2 อาจทำให้เกิด **Hospital-acquired Hyponatremia** ในผู้ป่วย SIADH/ปอดบวม! |
| **5% Dextrose in Water (D5W)** | Na 0 / Cl 0 | Glucose 50 g/L (~170 kcal/L) | **แก้ Hypernatremia**, **แก้ Overcorrection ของ Hyponatremia**, และเติมน้ำฟรีคู่ **DDAVP** | **ห้ามใช้กู้ชีพ Shock เด็ดขาด!** (กระจายเข้าเซลล์หมด ไม่ค้างในหลอดเลือด); ห้ามใช้ใน **Acute Stroke / TBI** (สมองบวม!) |
| **0.45% NaCl (Half-NSS)** | Na 77 / Cl 77 | ไม่มี (Osm ~154) | **HHS** หลัง BP คงที่หาก Corrected Na ยังสูง \`> 145 mEq/L\`; Hypernatremia ที่ขาดปริมาตรปานกลาง | **ห้ามใช้กู้ชีพ Shock!** เสี่ยง Hyponatremia และสมองบวม |
| **20% Albumin (50 mL = 10 g) / 5% Albumin** | — | Oncotic colloid | **SBP** (1.5 g/kg D1 → 1 g/kg D3), **Large-volume Paracentesis > 5 L** (\`6–8 g\` ต่อน้ำออก 1 ลิตร), **HRS-AKI** | ราคาสูง **ไม่ใช้เป็น 1st-line กู้ชีพ Sepsis ทั่วไป** และระวัง Pulm Edema ในคนไข้หัวใจวาย |`,
      },
      {
        id: 'maintenance-rules',
        heading: '2. สูตรสั่ง Maintenance IV Fluid สำหรับผู้ป่วย NPO',
        markdown: `### Supportive Care (Maintenance Calculation)
- **Adult Maintenance Formula**: **\`25–30 mL/kg/day\`** (หรือ \`1–1.2 mL/kg/hr\`; ผู้ใหญ่น้ำหนัก 60 kg ≈ **60–80 mL/hr** ≈ \`1,500–2,000 mL/day\`)
- **Isotonic vs Hypotonic Maintenance (NICE / Pediatric & Adult Ward Safety)**: ผู้ป่วยป่วยเฉียบพลันใน รพ. (ปอดบวม, ผ่าตัด, ปวด, คลื่นไส้) มักหลั่ง **ADH สูง** → การใช้ **Isotonic (เช่น \`5%D/NSS + KCl 20 mEq/L\`)** ปลอดภัยกว่า \`5%D/N/2\` ในการป้องกัน **Iatrogenic Hyponatremia!**
- **กฎจำง่ายก่อนสั่ง Maintenance**: **หยุด IV ทันทีเมื่อผู้ป่วยเริ่มกินน้ำ/อาหารทางปากได้ดี!** (ช่วยลด Fluid Overload, CHF และสายน้ำเกลือติดเชื้อ PHLEBITIS)`,
      },
    ],
  },
  {
    id: 'hospital-diets',
    slug: 'hospital-diets',
    title: 'Hospital Diets & Blenderized Diet (NG Tube Feeds)',
    titleTh: 'คู่มือสั่งอาหารโรงพยาบาลและอาหารทางสายยาง (BD)',
    shortLabel: 'Diets & BD',
    category: 'Nutrition & Diets',
    summary:
      'แนวทางสั่งอาหารเฉพาะโรคใน รพ. (Low-salt, DM, Renal/Low-K, Low-fat, Soft/Liquid) และสูตรคำนวณ Blenderized Diet (BD 1:1 / 1.2:1 / 1.5:1) + Free Water Flush',
    aliases: [
      'Blenderized Diet',
      'BD',
      'NG Feed',
      'Tube Feed',
      'Low Salt',
      'Low Sugar',
      'DM Diet',
      'Renal Diet',
      'Soft Diet',
      'Refeeding',
      'อาหารทางสายยาง',
      'อาหารอ่อน',
      'อาหารเค็มต่ำ',
      'อาหารเบาหวาน',
      'อาหารโรคไต',
    ],
    sources: [
      {
        label: 'ESPEN Clinical Nutrition',
        title: 'ESPEN Practical Guideline: Clinical Nutrition in the Intensive Care Unit & Hospital',
        org: 'ESPEN / Clinical Nutrition',
        year: 2024,
        url: 'https://pubmed.ncbi.nlm.nih.gov/37777416/',
      },
      {
        label: 'ASPEN Refeeding Consensus',
        title: 'ASPEN Consensus Recommendations for Refeeding Syndrome',
        org: 'ASPEN / JPEN',
        year: 2020,
        url: 'https://pubmed.ncbi.nlm.nih.gov/32115739/',
      },
    ],
    sections: [
      {
        id: 'oral-diets',
        heading: '1. ตารางสั่งอาหารทางปากในโรงพยาบาล (Oral Hospital Diets)',
        markdown: `### Non-Pharmacologic & Procedures (Oral Diets Matrix)
| ชนิดอาหาร (Order Label) | เป้าหมายสารอาหารสำคัญ | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวังในการสั่ง |
|---|---|---|---|
| **Regular Diet (อาหารธรรมดา)** | พลังงาน ~1,800–2,000 kcal/วัน | ผู้ป่วยทั่วไปที่เคี้ยวกลืนปกติ ไม่มีข้อจำกัดอวัยวะ | — |
| **Soft Diet / Pureed Diet (อาหารอ่อน / ปั่นละเอียด)** | ย่อยง่าย นุ่ม ไม่ระคายเคือง | ผู้ป่วยสูงอายุ, หลังผ่าตัด/ฟันไม่ดี, Stroke ที่ผ่าน Swallow screen แบบอาหารอ่อน | หากสงสัยกลืนลำบาก (Dysphagia) ให้ปรึกษาฟื้นฟูฯ ประเมินความข้นหนืดของน้ำก่อนเสมอ! |
| **Clear Liquid / Full Liquid** | น้ำใส-ซุปใส-น้ำหวาน / นม-ซุปข้น | ช่วงเริ่มลองกิน (ไม่ควรให้นาน > 2–3 วันเพราะพลังงานและโปรตีนต่ำมาก!) | ใน **Acute Pancreatitis** ยุคใหม่ (ACG 2024) เริ่ม **Low-fat Solid Diet** ได้เลย ไม่ต้องไล่จาก Clear liquid! |
| **Low-Salt Diet (อาหารจืด / จำกัดโซเดียม)** | **โซเดียม < 2 g/day** *(เกลือแกง < 5 g/day = < 1 ช้อนชา!)* | **Heart Failure, Cirrhosis with Ascites, Hypertension, CKD บวมน้ำ** | — |
| **DM Diet (อาหารเบาหวาน)** | คุมคาร์โบไฮเดรตเชิงซ้อนสม่ำเสมอทุกมื้อ **งดน้ำตาลเติม/น้ำหวาน** | ผู้ป่วยเบาหวาน T1DM / T2DM หรือ Hyperglycemia บนหอผู้ป่วย | **แจ้งครัวอาหารให้สอดคล้องกับเวลาฉีด Insulin!** (ห้าม NPO โดยไม่ hold Meal-time RI!) |
| **Renal Diet (Pre-dialysis CKD vs HD)** | **CKD ยังไม่ฟอกไต**: โปรตีน \`0.8 g/kg/d\` + **Low-K⁺ / Low-PO₄³⁻ / Low-Salt**; **ฟอกไต (HD)**: โปรตีนสูง **\`1.0–1.2 g/kg/d\`**! | **AKI/CKD ที่มี Hyperkalemia**, Hyperphosphatemia, หรือ Hemodialysis | งดผลไม้โพแทสเซียมสูง (กล้วย ส้ม ทุเรียน มะละกอ น้ำมะพร้าว) ในผู้ป่วย K⁺ สูง! |
| **Low-Fat Diet (ไขมันต่ำ)** | ไขมัน < 20–30% ของพลังงาน | **Acute Pancreatitis, Cholecystitis, Chylothorax, Malabsorption** | — |`,
      },
      {
        id: 'ng-blenderized-diet',
        heading: '2. คู่มือสั่งอาหารทางสายยาง (Blenderized Diet — BD & Commercial Formula)',
        markdown: `### Non-Pharmacologic & Procedures (Blenderized Diet & Enteral Protocol)
| สูตร BD / Commercial | ความเข้มข้นพลังงาน | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ตัวอย่างการสั่ง Order บนหอผู้ป่วย (นน. 60 kg เป้า ~1,500 kcal) |
|---|---|---|---|
| **BD (1:1) มาตรฐาน** | **1 kcal / 1 mL** | ผู้ป่วย NG tube ทั่วไป ที่ไม่จำกัดน้ำและไม่มีไตวาย | \`BD (1:1) 350 mL x 4 feeds (7-11-16-20 น.) + Free water flush 100 mL pre/post feed\` |
| **BD (1.2:1) / (1.5:1) เข้มข้น** | **1.2–1.5 kcal / 1 mL** | **Heart Failure, Cirrhosis, SIADH, หรือต้องจำกัดน้ำ!** (ได้พลังงานเท่าเดิมแต่น้ำน้อยลง!) | \`BD (1.5:1) 250 mL x 4 feeds\` *(ต้องเพิ่ม Free water flush ระมัดระวังหากไม่จำกัดน้ำ เพื่อกัน Hypernatremia!)* |
| **BD DM (สูตรเบาหวาน)** | 1:1 (คาร์โบไฮเดรตต่ำ/ใยอาหารสูง) | ผู้ป่วย NG tube ที่เป็นเบาหวานหรือได้ Steroid น้ำตาลพุ่ง | คู่กับ **NPH** หรือ **Basal-Bolus** ที่เวลาตรงมื้อ feed! |
| **BD Renal / Low-K (สูตรไต)** | 1.2–1.5:1 (Low K⁺, Low PO₄, โปรตีนปรับตามฟอกไต) | **CKD Stage 4–5 / AKI ที่มี K⁺ สูง / ฟอกไต** | ตรวจติดตาม K⁺, PO₄ และ Albumin สม่ำเสมอ |
| **High-Protein / Immunonutrition** | โปรตีน ≥ 1.2–1.5–2.0 g/kg/day | **ICU / Sepsis / แผลกดทับใหญ่ / Severe Burn / ฟอกไต HD** | เสริมไข่ขาว/โปรตีนผงทางการแพทย์ตามนักกำหนดอาหาร |

### Supportive Care & Monitoring (กฎความปลอดภัย NG Feeding ที่ห้ามลืม!)
- **เป้าหมายพลังงานเริ่มต้น**: **\`25–30 kcal/kg/day\`** + โปรตีน **\`1.2–1.5 g/kg/day\`** (เริ่มจาก 50% ในวันแรกในคนไข้ขาดสารอาหารนาน แล้วไต่ระดับใน 3–5 วัน!)
- **Free Water Flush (กัน Hypernatremia บนหอผู้ป่วย!)**: สั่ง **น้ำเปล่า 50–100 mL หลังอาหารทุกมื้อ** (และเพิ่มอีกถ้ามีไข้/ท้องเสีย) — ยกเว้นคนไข้จำกัดน้ำ!
- **ยกหัวเตียงสูง \`30°–45°\` ตลอดเวลาและหลังให้นาน ≥ 30–60 นาที** เพื่อป้องกัน **Aspiration Pneumonia!**
- **Refeeding Syndrome Warning**: ในผู้ป่วยอดอาหาร/ขาดสารอาหารหนัก > 5–7 วัน หรือติดสุรา → **ให้ \`Thiamine 100–300 mg IV/PO\` ก่อนเริ่ม feed** + เจาะติดตาม **K⁺, Mg²⁺, PO₄³⁻** ทุกวันใน 3–5 วันแรก!`,
      },
    ],
  },
  {
    id: 'oxygen-therapy',
    slug: 'oxygen-therapy',
    title: 'Oxygen Therapy, Devices & Target SpO₂ Guide',
    titleTh: 'คู่มือการให้ออกซิเจน อุปกรณ์ และเป้าหมาย SpO₂ ในแต่ละโรค',
    shortLabel: 'Oxygen & NIV',
    category: 'Respiratory Support',
    summary:
      'ตารางเลือกอุปกรณ์ Oxygen (Nasal Cannula, Mask, Non-Rebreather, Venturi, HFNC, BiPAP), ค่า FiO₂ ที่ได้จริง และ Target SpO₂ ที่ถูกต้องในผู้ป่วยทั่วไป vs COPD',
    aliases: [
      'Oxygen',
      'SpO2',
      'Nasal Cannula',
      'Mask with Bag',
      'Non-Rebreather',
      'Venturi',
      'HFNC',
      'BiPAP',
      'CPAP',
      'ออกซิเจน',
      'พ่นออกซิเจน',
    ],
    sources: [
      {
        label: 'BTS Oxygen Guideline',
        title: 'BTS Guideline for Oxygen Use in Adults in Healthcare and Emergency Settings',
        org: 'British Thoracic Society / Thorax',
        year: 2017,
        url: 'https://pubmed.ncbi.nlm.nih.gov/28507176/',
      },
      {
        label: 'GOLD 2026 / GINA 2026',
        title: 'GOLD 2026 COPD Report & GINA 2026 Asthma Oxygen Thresholds',
        org: 'GOLD / GINA',
        year: 2026,
        url: 'https://goldcopd.org/2026-gold-report/',
      },
    ],
    sections: [
      {
        id: 'oxygen-devices',
        heading: '1. อุปกรณ์ให้ออกซิเจน อัตราไหล และ FiO₂ ที่ได้จริง',
        markdown: `### Non-Pharmacologic & Procedures (Oxygen Delivery Devices)
| อุปกรณ์ (Device) | อัตราไหล (Flow Rate) | FiO₂ โดยประมาณ | เหมาะกับผู้ป่วยกลุ่มไหน (Patient Selection) | ข้อควรระวังสำคัญ |
|---|---|---|---|---|
| **Nasal Cannula (NC)** | **1 – 6 L/min** | ~24% – 44% *(เพิ่ม ~4% ต่อ 1 L/min)* | หอบไม่รุนแรง, COPD (เริ่ม 1–2 L/min), Step-down หลังอาการดีขึ้น | Flow > 4–6 L/min ทำให้แสบจมูก/เยื่อบุแห้ง และไม่ได้ FiO₂ สูงขึ้นมาก |
| **Simple Face Mask** | **5 – 10 L/min** | ~40% – 60% | Hypoxemia ปานกลางที่ต้องใช้ O₂ มากกว่า NC | **ห้ามเปิด Flow < 5 L/min เด็ดขาด!** (เกิด **CO₂ Rebreathing** คั่งในหน้ากาก!) |
| **Venturi Mask** | **ตามสีหัวต่อ (2–15 L/min)** | **แม่นยำ 24%, 28%, 31%, 35%, 40%, 60%** | **COPD / Chronic CO₂ Retainer!** (คุม FiO₂ คงที่แม่นยำแม้คนไข้หายใจหอบเร็ว!) | ตัวเลือกอันดับ 1 ใน AECOPD (เริ่ม 24–28%) |
| **Non-Rebreather Mask (Mask with Bag)** | **10 – 15 L/min** | ~60% – 90% | **Emergency Hypoxemia / Shock / Trauma / Anaphylaxis / CO poisoning!** | **ต้องเปิดให้ถุงลมโป่งตลอดเวลา!** ระวังใน COPD หากไม่ได้ตั้งใจใช้กู้ชีพฉุกเฉิน! |
| **High-Flow Nasal Cannula (HFNC)** | **30 – 60 L/min** (อุ่น+ชื้น) | **ปรับได้ 21% – 100%** | **Hypoxemic Respiratory Failure (เช่น Pneumonia / ARDS ต้นๆ)** | หาก ROX Index (\`SpO₂/FiO₂ ÷ RR\`) < 2.85–3.85 ใน 2–12 ชม. → **อย่ายื้อ! พิจารณา Intubation!** |
| **BiPAP (NIV)** | IPAP 10–16 / EPAP 4–8 cmH₂O | ปรับได้ 21% – 100% | **AECOPD (\`pH ≤ 7.35\` + \`PaCO₂ ≥ 45\`), Cardiogenic Pulmonary Edema!** | **ห้ามใช้ในคนไข้ซึม/ไม่ปกป้องทางเดินหายใจ, ช็อกไม่คงที่, อาเจียนมาก, หรือ Pneumothorax ที่ยังไม่ใส่ ICD!** |`,
      },
      {
        id: 'spo2-targets',
        heading: '2. เป้าหมาย SpO₂ ตามโรค (หลีกเลี่ยงทั้ง Hypoxia และ Hyperoxia!)',
        markdown: `### Monitoring & Lab Follow-up (Target SpO₂ Rules)
- **ผู้ป่วยทั่วไป (Pneumonia, Sepsis, Heart Failure)**: เป้าหมาย **\`SpO₂ 92–96%\`** (ไม่จำเป็นต้องอัด O₂ จน 100% เพราะ Hyperoxia เพิ่มหลอดเลือดหดตัวและอันตรายต่อปอด!)
- **COPD / Obesity Hypoventilation / Neuromuscular (เสี่ยง CO₂ Narcosis)**: เป้าหมาย **\`SpO₂ 88–92%\`** เท่านั้น! (หาก SpO₂ > 92% ขณะเปิด O₂ ให้ **ลด Flow ลงทันที!**)
- **Acute Asthma Exacerbation (GINA 2026)**: เริ่มให้ O₂ เมื่อ **\`SpO₂ < 92%\`** เพื่อคงเป้า **\`SpO₂ 93–95%\`**
- **ACS / Acute Stroke (ไม่มี Hypoxemia)**: **ไม่ให้ Routine Oxygen หาก \`SpO₂ ≥ 90–94%\`!** ให้เฉพาะเมื่อ SpO₂ ต่ำกว่าเกณฑ์เท่านั้น!`,
      },
    ],
  },
  {
    id: 'symptom-orders',
    slug: 'symptom-orders',
    title: 'Basic Ward Symptom Orders (Pain, Fever, Nausea, Constipation, Delirium)',
    titleTh: 'แนวทางสั่งยาแก้ปวด ลดไข้ คลื่นไส้ ท้องผูก และซึมสับสนบนวอร์ด',
    shortLabel: 'Symptom Orders',
    category: 'Ward Medications',
    summary:
      'ชุดยา PRN พื้นฐานบนหอผู้ป่วย พร้อมกฎการปรับยาที่ปลอดภัยในผู้ป่วยไตวาย (CKD CrCl <30), โรคตับแข็ง (Cirrhosis) และผู้สูงอายุ',
    aliases: [
      'PRN',
      'Paracetamol',
      'Pain',
      'Analgesic',
      'Metoclopramide',
      'Ondansetron',
      'Lactulose',
      'Senokot',
      'MOM',
      'Haloperidol',
      'Delirium',
      'ยาแก้ปวด',
      'ยาระบาย',
      'แก้คลื่นไส้',
      'ลดไข้',
    ],
    sources: [
      {
        label: 'KDIGO / Pain in CKD',
        title: 'KDIGO 2024 CKD Guideline — Drug Stewardship & Nephrotoxin Avoidance',
        org: 'KDIGO',
        year: 2024,
        url: 'https://pubmed.ncbi.nlm.nih.gov/38490803/',
      },
      {
        label: 'AGS Beers / Delirium',
        title: 'AGS Beers Criteria Update for Potentially Inappropriate Medication Use in Older Adults',
        org: 'American Geriatrics Society',
        year: 2023,
        url: 'https://pubmed.ncbi.nlm.nih.gov/37139824/',
      },
    ],
    sections: [
      {
        id: 'ward-prn-table',
        heading: '1. ตารางสั่งยา PRN บนหอผู้ป่วยตามกลุ่มอาการ (พร้อมการปรับใน CKD & ตับแข็ง)',
        markdown: `### Pharmacologic Therapy (Safe Ward Symptom Orders)
| อาการ | 1st-Line Order (ผู้ป่วยทั่วไป) | Alternative / ห้ามใช้ใน **CKD (\`CrCl < 30\`)** | Alternative / ห้ามใช้ใน **ตับแข็ง (Cirrhosis)** |
|---|---|---|---|
| **ไข้ / ปวดเล็กน้อย** | **Paracetamol 500 mg** 1–2 tabs PO q6h PRN (max **3–4 g/day**) | ปลอดภัยใน CKD! *(**ห้ามใช้ NSAIDs [Ibuprofen/Naproxen/Celecoxib] ใน CKD, AKI, HF, UGIB, Dengue!**)* | **ลดขนาด max เหลือ \`≤ 2 g/day\`!** *(เช่น 500 mg q6–8h ในตับแข็ง/ดื่มสุราเรื้อรัง — ห้ามใช้ NSAIDs!)* |
| **ปวดปานกลาง–รุนแรง** | **Tramadol 50 mg** PO/IV q6–8h หรือ **Morphine 2–3 mg IV q4h PRN** | **เลือก \`Fentanyl\` (25–50 mcg IV)!** *(**หลีกเลี่ยง Morphine และ Tramadol** ใน \`CrCl < 30\` เพราะ Active metabolite สะสมทำให้หยุดหายใจ/ชัก!)* | ใช้ **Fentanyl** ขนาดต่ำที่สุดและห่างขึ้น; เลี่ยง Morphine/Codeine หากมี Encephalopathy |
| **คลื่นไส้ อาเจียน** | **Ondansetron 4–8 mg IV/PO q8h** หรือ **Metoclopramide 10 mg IV/PO q8h** *(ก่อนอาหาร)* | ลด Metoclopramide ลง 50% เมื่อ \`CrCl < 40\`; ระวัง **QTc ยาว** กับ Ondansetron | **Domperidone / Ondansetron** ลดขนาดเหลือ **max 8 mg/day** ใน Child-Pugh C |
| **ท้องผูกบนวอร์ด** | **Senokot (Sennosides) 2 tabs hs** หรือ **PEG (Forlax) 1–2 sachets OD** หรือ **Bisacodyl 5–10 mg hs** | **ปลอดภัย**: Sennosides, Bisacodyl, Lactulose, PEG; **ห้ามใช้ \`MOM (Milk of Magnesia)\` และ \`Swisse/Fleet Enema (Phosphate)\` ใน CKD!** *(เสี่ยง Mg/PO₄ พุ่ง!)* | **เลือก \`Lactulose 15–30 mL PO BID–TID\`** (ช่วยป้องกัน/รักษา **Hepatic Encephalopathy** ไปในตัว!) |
| **Hyperactive Delirium / กระสับกระส่ายในผู้สูงอายุ** | **Non-pharmacologic ก่อนเสมอ!** *(แก้ปวด/ปัสสาวะไม่ออก/Hypoxia/ยา, นาฬิกา-แสง, ญาติเฝ้า)* | หากอันตรายต่อตัวเอง/ผู้อื่น: **Haloperidol 0.5–1 mg PO/IV/IM** *(หรือ **Quetiapine 12.5–25 mg**)* | **ห้ามให้ Benzodiazepine (Diazepam/Lorazepam/Alprazolam)** ใน Delirium ผู้สูงอายุ/ตับแข็ง *(ยกเว้น **Alcohol Withdrawal** เท่านั้น!)* — เช็ก QTc ก่อนให้ Haloperidol เสมอ! |`,
      },
    ],
  },
  {
    id: 'prophylaxis',
    slug: 'prophylaxis',
    title: 'Inpatient DVT & Stress Ulcer Prophylaxis (ASH & SCCM/ASHP 2024)',
    titleTh: 'แนวทางป้องกันลิ่มเลือดอุดตัน (VTE) และแผลในกระเพาะใน รพ. (SUP)',
    shortLabel: 'VTE & SUP',
    category: 'Ward Safety',
    summary:
      'เกณฑ์ให้ DVT Prophylaxis ในผู้ป่วยอายุรกรรม (Padua Score ≥4, Enoxaparin vs UFH vs IPC) และเกณฑ์ให้ Stress Ulcer Prophylaxis (SCCM/ASHP 2024 — เลิกสั่ง PPI พร่ำเพรื่อ!)',
    aliases: [
      'DVT Prophylaxis',
      'VTE Prophylaxis',
      'Padua',
      'Enoxaparin',
      'IPC',
      'Stress Ulcer Prophylaxis',
      'SUP',
      'Omeprazole',
      'PPI Prophylaxis',
      'กันลิ่มเลือด',
      'กันแผลกระเพาะ',
    ],
    sources: [
      {
        label: 'SCCM/ASHP 2024 SUP Guideline',
        title: 'SCCM and ASHP Guideline for the Prevention of Stress-Related GI Bleeding in Critically Ill Adults',
        org: 'SCCM / ASHP / Critical Care Medicine',
        year: 2024,
        url: 'https://pubmed.ncbi.nlm.nih.gov/38981503/',
      },
      {
        label: 'ASH VTE Prophylaxis',
        title: 'ASH Guidelines for Management of Venous Thromboembolism: Prophylaxis for Hospitalized Medical Patients',
        org: 'American Society of Hematology / Blood Advances',
        year: 2018,
        url: 'https://pubmed.ncbi.nlm.nih.gov/30482763/',
      },
    ],
    sections: [
      {
        id: 'vte-prophylaxis',
        heading: '1. Inpatient VTE / DVT Prophylaxis (ASH Medical Inpatients)',
        markdown: `### Diagnostic Criteria (ประเมินผู้ป่วย Admit อายุรกรรมทุกรายด้วย Padua Score)
- **High VTE Risk (\`Padua Score ≥ 4\`)**: Active cancer (+3), ประวัติ VTE (+3), นอนติดเตียง ≥ 3 วัน (+3), Thrombophilia (+3), Trauma/ผ่าตัด ≤ 1 เดือน (+2), อายุ ≥ 70 (+1), Heart/Resp failure (+1), Acute MI/Stroke (+1), Sepsis/Rheum (+1), อ้วน BMI ≥ 30 (+1), กินฮอร์โมน (+1)
- **เช็ก Bleeding Risk ก่อนฉีดยาเสมอ**: Active bleeding, **Plt < 50,000**, INR > 1.5, เพิ่งมี Stroke แตก (ICH < 24–48h)

### Pharmacologic & Mechanical Therapy
| กลุ่มผู้ป่วย | คำแนะนำการป้องกัน (ASH Guideline) | ขนาดยาและวิธีให้ | ข้อควรระวัง |
|---|---|---|---|
| **เสี่ยงสูง (\`Padua ≥ 4\`) + ไม่เสี่ยงเลือดออก (\`CrCl ≥ 30\`)** | **LMWH — Enoxaparin** *(Preferred เหนือ UFH!)* | **Enoxaparin 40 mg SC OD** *(ลดเป็น 30 mg SC OD เมื่อ \`CrCl 15–29\`)* | หยุดให้ 12 ชม. ก่อนทำหัตถการ/LP |
| **เสี่ยงสูง + \`CrCl < 15–30\`** | **UFH (Unfractionated Heparin)** | **UFH 5,000 units SC q8–12h** | เฝ้าระวัง HIT (เช็ก Plt) |
| **เสี่ยงสูง + เสี่ยงเลือดออก (Active bleed / ICH / \`Plt < 50,000\`)** | **Mechanical Prophylaxis — IPC** (Intermittent Pneumatic Compression) | สวมถุงลมบีบขาทั้ง 2 ข้างตลอดวัน | **ห้ามฉีด Anticoagulant!** ใน ICH < 24–48h หรือ Active bleed |
| **เสี่ยงต่ำ (\`Padua < 4\`) เดินได้** | **Early Ambulation (ลุกเดินเร็ว)** | ไม่ต้องฉีดยาและไม่ต้องใส่ IPC | การเดินและออกกำลังกายข้างเตียงดีที่สุด |`,
      },
      {
        id: 'sup-2024',
        heading: '2. Stress Ulcer Prophylaxis (SUP — SCCM/ASHP 2024 Update!)',
        markdown: `### Immediate / กฎทอง SCCM/ASHP 2024
- **ห้ามสั่ง Omeprazole / Pantoprazole ป้องกันแผลกระเพาะเป็น Routine ในหอผู้ป่วยสามัญ (Non-ICU Ward)!** การใช้ PPI เกินจำเป็นเพิ่มความเสี่ยง **VAP (ปอดอักเสบ)** และ ***C. difficile* colitis**!

### Pharmacologic Therapy (เกณฑ์ให้ SUP เฉพาะผู้ป่วย ICU วิกฤตที่มี Risk Factors)
| เกณฑ์ผู้ป่วย ICU ที่ควรได้ SUP | ยาและขนาดที่แนะนำ (SCCM/ASHP 2024) | หมายเหตุสำคัญ (เมื่อไหร่ต้องหยุด!) |
|---|---|---|---|
| **ICU ที่มี ≥ 1 Major Risk**: **Coagulopathy** (\`Plt < 50k\`, \`INR > 1.5\`), **Shock** (ต้องใช้ Vasopressor), **Chronic Liver Disease**, หรือ **Neurocritical care** *(หรือใส่เครื่องช่วยหายใจร่วมกับมีปัจจัยเสี่ยงอื่น — SCCM 2024!)* | **Low-dose PPI** (เช่น **Omeprazole 20–40 mg PO/IV OD**) **หรือ H2RA** (Famotidine 20 mg BID) *(ทั้ง 2 กลุ่มได้ผลใกล้เคียงกัน)* | **ต้องสั่ง STOP SUP ทันที!** เมื่อผู้ป่วยหายช็อก/ถอดเครื่องช่วยหายใจ/กิน Enteral nutrition ได้ หรือ **ก่อนย้ายออกจาก ICU!** (ห้ามติดกลับบ้านใน Discharge Medication!) |`,
      },
    ],
  },
  {
    id: 'admission-template',
    slug: 'admission-template',
    title: 'Admission Order Template (ADC VANDISMAL Ward Checklist)',
    titleTh: 'โครงสร้างการเขียน Admission Order มาตรฐาน (ADC VANDISMAL)',
    shortLabel: 'Admit Order',
    category: 'Ward Workflow',
    summary:
      'เช็กลิสต์เขียน Order รับใหม่ครบทุกบรรทัดตามหลัก ADC VANDISMAL เพื่อไม่ให้พลาดคำสั่งสำคัญตอนอยู่เวร (Diet, Vital Signs, Med Rec, SADMANS Hold, Prophylaxis)',
    aliases: [
      'Admission Order',
      'Admit Order',
      'ADC VANDISMAL',
      'Order รับใหม่',
      'Med Rec',
      'SADMANS',
      'อยู่เวร',
      'เขียน Order',
    ],
    sources: [
      {
        label: 'KDIGO / Sick-Day Med Safety',
        title: 'Medication Reconciliation & Acute Illness Sick-Day Drug Stewardship (SADMANS)',
        org: 'KDIGO / Clinical Safety',
        year: 2024,
        url: 'https://pubmed.ncbi.nlm.nih.gov/38490803/',
      },
    ],
    sections: [
      {
        id: 'adc-vandismal',
        heading: '1. เช็กลิสต์ ADC VANDISMAL (เรียงบรรทัดตาม Order มาตรฐาน)',
        markdown: `### Supportive Care (Admission Order Checklist — ครบใน 1 นาที!)
| ตัวย่อ | หัวข้อ Order | สิ่งที่ต้องระบุให้ชัดเจนบน Order Sheet | ตัวอย่างการเขียน Order จริง |
|---|---|---|---|
| **A — Admit** | **Admit to Ward / Service / Code Status** | หอผู้ป่วยไหน + ทีมแพทย์เจ้าของไข้ + ระดับ Isolation (Airborne/Contact) | \`Admit Gen Med Ward 3; Airborne Isolation (rule out TB)\` |
| **D — Diagnosis** | **Diagnosis & Problem List** | โรคหลัก + โรคแทรกซ้อนฉุกเฉิน | \`1. CAP with Sepsis, 2. AKI Stage 2, 3. T2DM\` |
| **C — Condition** | **Condition & Level of Care** | Stable / Fair / Guarded / Critical | \`Condition: Guarded (observe closely)\` |
| **V — Vital Signs** | **Vital Signs & Neuro / Notify Criteria** | ความถี่ + **Notify criteria ชัดเจน!** *(ช่วยพยาบาลโทรแจ้งได้ตรงจุด ไม่โทรเก้อ!)* | \`V/S q1–4h; Continuous SpO2; Notify MD if SBP < 90, HR > 120, SpO2 < 90%, RR > 28\` |
| **A — Activity** | **Activity & Positioning** | Bed rest / HOB 30–45° / Early ambulation | \`Bed rest with HOB 30–45°; Fall precaution\` |
| **N — Nursing** | **Nursing Care / I&O / DTX / Foley** | Record I/O, Daily weight (HF/Cirrhosis), DTX frequency, O₂ target | \`Strict I/O q8h; DTX pre-meal & hs; O2 NC 2 L/min keep SpO2 92–96%\` |
| **D — Diet** | **Diet / NPO / NG Feed** | NPO / Regular / Low-salt / DM / Renal / BD 1:1 + Free water | \`DM & Low-salt diet (or NPO if impending airway/scope)\` |
| **I — IV Fluids** | **IV Fluid & Rate** | ชนิด + อัตรา mL/hr (หรือ Off IV / Lock IV if eating) | \`0.9% NaCl 1,000 mL IV rate 80 mL/hr (reassess volume in 4 hr)\` |
| **S — Spec / Proph** | **Specific Therapy & Prophylaxis** | Antibiotics, Steroids, Insulin, DVT/SUP prophylaxis | \`Ceftriaxone 2 g IV OD + Azithromycin 500 mg PO OD\` |
| **M — Meds** | **Home Medication Reconciliation + PRN** | **ต่อ/พัก/ปรับยาเดิม (เช็ก SADMANS ใน AKI/Sepsis!)** + ยา PRN ปลอดภัย | \`Hold Metformin, Enalapril, Dapagliflozin (AKI); Continue Amlodipine 5 mg OD; Paracetamol 500 mg PO q6h PRN\` |
| **A — Allergies** | **Drug & Food Allergies** | ระบุชื่อยาและอาการแพ้ (หรือ NKDA) หัวกระดาษทุกใบ | \`Allergy: Penicillin (Anaphylaxis)\` |
| **L — Labs** | **Labs & Imaging STAT → Routine** | เรียงตามลำดับ STAT → Diagnostic → Baseline | \`STAT: H/C x 2, Lactate, CBC, Cr, E'lyte, CXR; Morning: FBS, Lipid\` |`,
      },
      {
        id: 'med-rec-rules',
        heading: '2. กฎเหล็ก Home Medication Reconciliation ตอนรับ Admit ("SADMANS")',
        markdown: `### Immediate / ยาเดิมที่ต้อง "Hold ชั่วคราว" เมื่อผู้ป่วยป่วยหนัก / AKI / NPO / Sepsis!
- **S — Sulfonylurea** (Glipizide / Glibenclamide) → เสี่ยง Severe Hypoglycemia เมื่อกินได้น้อยหรือ NPO!
- **A — ACEi / ARBs** (Enalapril / Losartan) → เสี่ยง AKI แย่ลงและ Hyperkalemia ในภาวะช็อก/ขาดน้ำ!
- **D — Diuretics** (Furosemide / HCTZ / Spironolactone) → เสี่ยงขาดน้ำและ Electrolyte ผิดปกติ (ยกเว้นกรณีน้ำท่วมปอด ADHF!)
- **M — Metformin** → **ต้อง Hold ทันที!** เมื่อ Admit ป่วยหนัก, NPO, AKI (\`eGFR < 30\`), Hypoxia หรือ Sepsis (ป้องกัน **MALA Lactic Acidosis!**)
- **N — NSAIDs** → หยุดเด็ดขาด!
- **S — SGLT2 Inhibitors** (Dapagliflozin / Empagliflozin) → **ต้อง Hold ทันที!** เมื่อป่วยหนัก, NPO, หรือติดเชื้อ (ป้องกัน **Euglycemic DKA!**)
- **ยาที่ห้ามลืม "Continue" (อย่าหยุดเองโดยไม่มีเหตุผล!)**: **Beta-blocker** (ใน CAD/HFrEF ที่ไม่ช็อก — หยุดทันทีเกิด Rebound tachycardia/ischemia!), **Anti-epileptic (ยากันชัก)**, **Levothyroxine**, **Chronic Oral Steroid** (เสี่ยง Adrenal crisis!), **Anti-Parkinson**, **ART (ยาต้าน HIV)** และ **Anticoagulant/DAPT** (เช็กว่าไม่มีเลือดออกก่อน!)`,
      },
    ],
  },
];
