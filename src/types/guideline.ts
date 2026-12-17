import { z } from 'zod';

export const SPECIALTY_IDS = [
  'cardiology',
  'pulmonology',
  'infectious-diseases',
  'endocrinology',
  'nephrology',
  'gastroenterology',
  'hematology',
  'neurology',
  'rheumatology',
  'dermatology',
  'emergencies-tox',
] as const;

export type SpecialtyId = (typeof SPECIALTY_IDS)[number];

export interface SpecialtyMeta {
  id: SpecialtyId;
  nameEn: string;
  nameTh: string;
  shortName: string;
  descriptionTh: string;
  accentHex: string;
  icon: string;
  badgeBg: string;
  badgeText: string;
}

export const SPECIALTIES: SpecialtyMeta[] = [
  {
    id: 'cardiology',
    nameEn: 'Cardiology',
    nameTh: 'โรคหัวใจและหลอดเลือด',
    shortName: 'Cardio',
    descriptionTh: 'ACS, Heart Failure, AFib, Arrhythmias, HTN (OPD & Crisis), Dyslipidemia',
    accentHex: '#e11d48',
    icon: 'HeartPulse',
    badgeBg: 'bg-rose-50 dark:bg-rose-950/50',
    badgeText: 'text-rose-700 dark:text-rose-300',
  },
  {
    id: 'pulmonology',
    nameEn: 'Pulmonology & Critical Care',
    nameTh: 'ระบบทางเดินหายใจและเวชบำบัดวิกฤต',
    shortName: 'Pulmo / ICU',
    descriptionTh: 'CAP, HAP/VAP, COPD (GOLD), Asthma (GINA), PE & DVT',
    accentHex: '#0284c7',
    icon: 'Wind',
    badgeBg: 'bg-sky-50 dark:bg-sky-950/50',
    badgeText: 'text-sky-700 dark:text-sky-300',
  },
  {
    id: 'infectious-diseases',
    nameEn: 'Infectious Diseases & Tropical',
    nameTh: 'โรคติดเชื้อและอายุรศาสตร์เขตร้อน',
    shortName: 'ID / Tropical',
    descriptionTh: 'Sepsis, IE, HIV, TB, TBM, Dengue, AFI, UTI, URI/Flu, STIs',
    accentHex: '#059669',
    icon: 'ShieldAlert',
    badgeBg: 'bg-emerald-50 dark:bg-emerald-950/50',
    badgeText: 'text-emerald-700 dark:text-emerald-300',
  },
  {
    id: 'endocrinology',
    nameEn: 'Endocrinology & Metabolism',
    nameTh: 'ต่อมไร้ท่อและเมแทบอลิซึม',
    shortName: 'Endo',
    descriptionTh: 'DKA/HHS, Type 2 DM, Thyroid Storm, Hypothyroidism, Adrenal Crisis',
    accentHex: '#d97706',
    icon: 'Activity',
    badgeBg: 'bg-amber-50 dark:bg-amber-950/50',
    badgeText: 'text-amber-700 dark:text-amber-300',
  },
  {
    id: 'nephrology',
    nameEn: 'Nephrology & Electrolytes',
    nameTh: 'โรคไตและสมดุลเกลือแร่',
    shortName: 'Nephro',
    descriptionTh: 'AKI, CKD, Glomerular Disease, Na/K/Ca/Mg, Acid-Base Disorders',
    accentHex: '#0d9488',
    icon: 'Droplets',
    badgeBg: 'bg-teal-50 dark:bg-teal-950/50',
    badgeText: 'text-teal-700 dark:text-teal-300',
  },
  {
    id: 'gastroenterology',
    nameEn: 'Gastroenterology & Hepatology',
    nameTh: 'ระบบทางเดินอาหารและตับ',
    shortName: 'GI / Hepato',
    descriptionTh: 'Acute UGIB, AGE/C. diff, GERD/PUD, SBP, HE, Pancreatitis',
    accentHex: '#ea580c',
    icon: 'Flame',
    badgeBg: 'bg-orange-50 dark:bg-orange-950/50',
    badgeText: 'text-orange-700 dark:text-orange-300',
  },
  {
    id: 'hematology',
    nameEn: 'Hematology & Oncology',
    nameTh: 'โลหิตวิทยาและมะเร็งวิทยา',
    shortName: 'Hemato / Onco',
    descriptionTh: 'Febrile Neutropenia, TLS, MSCC/SVC, Anemia, DIC, ITP, TTP/HIT',
    accentHex: '#9333ea',
    icon: 'Microscope',
    badgeBg: 'bg-purple-50 dark:bg-purple-950/50',
    badgeText: 'text-purple-700 dark:text-purple-300',
  },
  {
    id: 'neurology',
    nameEn: 'Neurology',
    nameTh: 'ประสาทวิทยา',
    shortName: 'Neuro',
    descriptionTh: 'Acute Ischemic Stroke, ICH, Status Epilepticus, Acute Vertigo',
    accentHex: '#4f46e5',
    icon: 'Brain',
    badgeBg: 'bg-indigo-50 dark:bg-indigo-950/50',
    badgeText: 'text-indigo-700 dark:text-indigo-300',
  },
  {
    id: 'rheumatology',
    nameEn: 'Rheumatology & Immunology',
    nameTh: 'โรคข้อและรูมาติสซั่ม',
    shortName: 'Rheumato',
    descriptionTh: 'Gout, Septic Arthritis, SLE & Lupus Nephritis',
    accentHex: '#db2777',
    icon: 'Bone',
    badgeBg: 'bg-pink-50 dark:bg-pink-950/50',
    badgeText: 'text-pink-700 dark:text-pink-300',
  },
  {
    id: 'dermatology',
    nameEn: 'Dermatology',
    nameTh: 'โรคผิวหนัง',
    shortName: 'Derma',
    descriptionTh: 'Urticaria, Psoriasis, Atopic Dermatitis, HSV, Herpes Zoster',
    accentHex: '#c026d3',
    icon: 'Sparkles',
    badgeBg: 'bg-fuchsia-50 dark:bg-fuchsia-950/50',
    badgeText: 'text-fuchsia-700 dark:text-fuchsia-300',
  },
  {
    id: 'emergencies-tox',
    nameEn: 'Medical Emergencies & Toxicology',
    nameTh: 'ภาวะฉุกเฉินทางอายุรกรรมและพิษวิทยา',
    shortName: 'ER / Tox',
    descriptionTh: 'Anaphylaxis, Fresh Wound/Tetanus/Rabies, Paracetamol & OP Poisoning',
    accentHex: '#dc2626',
    icon: 'Siren',
    badgeBg: 'bg-red-50 dark:bg-red-950/50',
    badgeText: 'text-red-700 dark:text-red-300',
  },
];

export const SPECIALTY_MAP: Record<SpecialtyId, SpecialtyMeta> = Object.fromEntries(
  SPECIALTIES.map((s) => [s.id, s]),
) as Record<SpecialtyId, SpecialtyMeta>;

export const SETTING_VALUES = ['ER', 'IPD', 'ICU', 'OPD'] as const;
export type ClinicalSetting = (typeof SETTING_VALUES)[number];

export const URGENCY_VALUES = ['emergency', 'urgent', 'routine'] as const;
export type UrgencyLevel = (typeof URGENCY_VALUES)[number];

export const STATUS_VALUES = ['current', 'needs-review', 'draft'] as const;
export type GuidelineStatus = (typeof STATUS_VALUES)[number];

const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;

export const ChangelogEntrySchema = z.object({
  year: z.number().int().min(2000).max(2100),
  summary: z.string().min(5),
});

export const ReferenceEntrySchema = z.object({
  title: z.string().min(3),
  org: z.string().min(2),
  year: z.number().int().min(1990).max(2100),
  url: z.string().url().optional(),
});

export const GuidelineSourceSchema = z.object({
  id: z.string().min(2).regex(/^[a-z0-9-]+$/),
  label: z.string().min(2),
  org: z.string().min(2),
  year: z.number().int().min(2000).max(2100),
  title: z.string().min(3),
  url: z.string().url(),
  region: z.enum(['international', 'thai']).default('international'),
});

export type GuidelineSource = z.infer<typeof GuidelineSourceSchema>;

export const GuidelineFrontmatterSchema = z.object({
  id: z.string().min(2).regex(/^[a-z0-9-]+$/),
  slug: z.string().min(2).regex(/^[a-z0-9-]+$/),
  title: z.string().min(3),
  titleTh: z.string().min(2),
  specialty: z.enum(SPECIALTY_IDS),
  aliases: z.array(z.string()).default([]),
  setting: z.array(z.enum(SETTING_VALUES)).min(1),
  urgency: z.enum(URGENCY_VALUES),
  guidelineOrg: z.string().min(2),
  guidelineYear: z.number().int().min(2010).max(2100),
  thaiCpg: z.string().optional(),
  thaiCpgYear: z.number().int().min(2010).max(2100).optional(),
  lastReviewed: z.string().regex(isoDateRegex, 'Must be YYYY-MM-DD'),
  nextReviewDue: z.string().regex(isoDateRegex, 'Must be YYYY-MM-DD'),
  status: z.enum(STATUS_VALUES),
  calculators: z.array(z.string()).default([]),
  drugs: z.array(z.string()).default([]),
  labs: z.array(z.string()).default([]),
  symptoms: z.array(z.string()).default([]),
  summary: z.string().min(10),
  sources: z.array(GuidelineSourceSchema).min(1),
  changelog: z.array(ChangelogEntrySchema).default([]),
  references: z.array(ReferenceEntrySchema).default([]),
});

export type GuidelineFrontmatter = z.infer<typeof GuidelineFrontmatterSchema>;

export type LabPriority = 'stat' | 'diagnostic' | 'baseline';

export interface ChecklistItem {
  id: string;
  text: string;
  subtext?: string;
  priority?: LabPriority;
  groupLabel?: string;
}

export type SectionKind =
  | 'red-flags'
  | 'diagnosis'
  | 'workup'
  | 'treatment'
  | 'disposition'
  | 'whats-new'
  | 'thai-cpg'
  | 'pearls'
  | 'comparison'
  | 'other';

export interface GuidelineSection {
  id: string;
  heading: string;
  sourceId: string;
  tier: 'ward' | 'review';
  kind: SectionKind;
  markdown: string;
  checklistItems: ChecklistItem[];
}

export interface ParsedGuideline {
  meta: GuidelineFrontmatter;
  sections: GuidelineSection[];
  sourceBundles: Record<string, GuidelineSection[]>;
  comparisonSections: GuidelineSection[];
  rawBody: string;
  plainText: string;
  filePath: string;
}

export type StalenessLevel = 'current' | 'review-soon' | 'outdated' | 'draft';

export interface StalenessInfo {
  level: StalenessLevel;
  daysUntilReview: number;
  label: string;
  labelTh: string;
}

export function computeStaleness(
  meta: Pick<GuidelineFrontmatter, 'status' | 'nextReviewDue' | 'guidelineYear'>,
  now: Date = new Date(),
): StalenessInfo {
  const due = new Date(`${meta.nextReviewDue}T00:00:00Z`);
  const todayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const dueUtc = Date.UTC(due.getUTCFullYear(), due.getUTCMonth(), due.getUTCDate());
  const daysUntilReview = Math.round((dueUtc - todayUtc) / (1000 * 60 * 60 * 24));

  if (meta.status === 'draft') {
    return {
      level: 'draft',
      daysUntilReview,
      label: 'Draft',
      labelTh: 'ฉบับร่าง',
    };
  }

  if (meta.status === 'needs-review' || daysUntilReview < 0) {
    return {
      level: 'outdated',
      daysUntilReview,
      label: 'Update Due',
      labelTh: 'ควรอัปเดตปีใหม่',
    };
  }

  if (daysUntilReview <= 60) {
    return {
      level: 'review-soon',
      daysUntilReview,
      label: 'Review Soon',
      labelTh: 'ใกล้ครบกำหนดทบทวน',
    };
  }

  return {
    level: 'current',
    daysUntilReview,
    label: `Current ${meta.guidelineYear}`,
    labelTh: `อัปเดตล่าสุด ${meta.guidelineYear}`,
  };
}
