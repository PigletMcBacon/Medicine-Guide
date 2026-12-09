import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  BookOpen,
  Calculator,
  CheckCircle2,
  CheckSquare,
  ExternalLink,
  FlaskConical,
  GitCompareArrows,
  Globe,
  Layers,
  Pill,
  RotateCcw,
  Sparkles,
  Square,
  Stethoscope,
  StickyNote,
  X,
} from 'lucide-react';
import { GuidelineSection, ParsedGuideline, SPECIALTY_MAP } from '../types/guideline';
import { StalenessBadge, UrgencyBadge } from '../components/GuidelineCard';
import { MarkdownRenderer } from '../components/MarkdownRenderer';
import { CALCULATOR_LIST, type CalculatorId } from '../lib/calculators';
import { CalculatorWidget } from '../components/CalculatorWidget';
import { WardNotesDrawer } from '../components/WardNotesDrawer';
import type { WardNoteEntry } from '../hooks/useLocalStore';

type CategoryTab = 'red-flags' | 'diagnosis' | 'workup' | 'management' | 'updates' | 'all';

function SectionIcon({ kind }: { kind: GuidelineSection['kind'] }) {
  switch (kind) {
    case 'red-flags':
      return <AlertTriangle className="h-5 w-5 text-rose-600 dark:text-rose-400" />;
    case 'diagnosis':
      return <Stethoscope className="h-5 w-5 text-teal-600 dark:text-teal-400" />;
    case 'workup':
      return <FlaskConical className="h-5 w-5 text-sky-600 dark:text-sky-400" />;
    case 'treatment':
    case 'disposition':
      return <Pill className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />;
    case 'whats-new':
      return <Sparkles className="h-5 w-5 text-amber-600 dark:text-amber-400" />;
    case 'comparison':
      return <GitCompareArrows className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />;
    default:
      return <BookOpen className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />;
  }
}

function EvidenceSourceBadge({ kind }: { kind: GuidelineSection['kind'] }) {
  if (kind === 'thai-cpg') {
    return (
      <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-800 dark:border-amber-800/80 dark:bg-amber-950/50 dark:text-amber-300">
        บริบท รพ.ไทย / Thai CPG
      </span>
    );
  }
  if (kind === 'pearls') {
    return (
      <span className="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-indigo-800 dark:border-indigo-800/80 dark:bg-indigo-950/50 dark:text-indigo-300">
        วิเคราะห์เสริม & Pearls
      </span>
    );
  }
  if (kind === 'comparison') {
    return (
      <span className="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-indigo-800 dark:border-indigo-800/80 dark:bg-indigo-950/50 dark:text-indigo-300">
        เทียบจากไกด์ไลน์ต้นฉบับ
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full border border-teal-200 bg-teal-50 px-2 py-0.5 text-[10px] font-bold text-teal-800 dark:border-teal-800/80 dark:bg-teal-950/50 dark:text-teal-300">
      จากไกด์ไลน์
    </span>
  );
}

function getPriorityHeaderStyle(priority?: 'stat' | 'diagnostic' | 'baseline') {
  if (priority === 'stat') {
    return {
      dot: 'bg-rose-500',
      badge: 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-200',
      tag: 'PRIORITY 1 • STAT',
    };
  }
  if (priority === 'diagnostic') {
    return {
      dot: 'bg-sky-500',
      badge: 'border-sky-200 bg-sky-50 text-sky-800 dark:border-sky-900/70 dark:bg-sky-950/40 dark:text-sky-200',
      tag: 'PRIORITY 2 • DIAGNOSTIC',
    };
  }
  return {
    dot: 'bg-slate-400',
    badge: 'border-slate-200 bg-slate-100/80 text-slate-700 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300',
    tag: 'PRIORITY 3 • BASELINE',
  };
}

function mapKindToTab(kind: GuidelineSection['kind']): Exclude<CategoryTab, 'all'> {
  if (kind === 'red-flags') return 'red-flags';
  if (kind === 'diagnosis') return 'diagnosis';
  if (kind === 'workup') return 'workup';
  if (kind === 'treatment' || kind === 'disposition') return 'management';
  return 'updates';
}

export function GuidelinePage({
  guidelines,
  isBookmarked,
  onToggleBookmark,
  onVisit,
  notes,
  onSaveNote,
  onDeleteNote,
}: {
  guidelines: ParsedGuideline[];
  isBookmarked: (slug: string) => boolean;
  onToggleBookmark: (slug: string) => void;
  onVisit: (slug: string) => void;
  notes: Record<string, WardNoteEntry>;
  onSaveNote: (slug: string, content: string) => void;
  onDeleteNote: (slug: string) => void;
}) {
  const { slug } = useParams<{ slug: string }>();
  const guideline = useMemo(
    () => guidelines.find((g) => g.meta.slug === slug),
    [guidelines, slug],
  );

  // Active Guideline Source ID (or 'comparison')
  const [activeSourceId, setActiveSourceId] = useState<string>('');
  // Active Clinical Category Tab (defaults to 'all' — แสดงทั้งหมด)
  const [activeTab, setActiveTab] = useState<CategoryTab>('all');
  // Per-case transient interactive checklist state
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  // Contextual calculator drawer
  const [activeCalc, setActiveCalc] = useState<CalculatorId | null>(null);
  // Personal ward notes drawer
  const [noteOpen, setNoteOpen] = useState(false);

  useEffect(() => {
    if (guideline && slug) {
      onVisit(slug);
      setActiveSourceId(guideline.meta.sources[0]?.id ?? '');
      setActiveTab('all');
      setCheckedIds({});
      setActiveCalc(null);
      window.scrollTo({ top: 0 });
    }
  }, [slug, guideline, onVisit]);

  if (!guideline) {
    return (
      <div className="py-16 text-center">
        <p className="text-slate-500">ไม่พบ Guideline ที่ต้องการ</p>
        <Link to="/" className="mt-4 inline-block text-sm font-semibold text-teal-600 underline">
          กลับหน้าหลัก
        </Link>
      </div>
    );
  }

  const { meta, sourceBundles, comparisonSections } = guideline;
  const spec = SPECIALTY_MAP[meta.specialty];
  const bookmarked = isBookmarked(meta.slug);

  const switchableSources = meta.sources.filter((s) => (sourceBundles[s.id]?.length ?? 0) > 0);
  const effectiveSwitchSources = switchableSources.length > 0 ? switchableSources : meta.sources;

  const currentSourceId =
    activeSourceId === 'comparison'
      ? 'comparison'
      : effectiveSwitchSources.some((s) => s.id === activeSourceId)
        ? activeSourceId
        : effectiveSwitchSources[0].id;

  const activeSourceObj =
    currentSourceId === 'comparison'
      ? null
      : meta.sources.find((s) => s.id === currentSourceId) ?? meta.sources[0];

  const activeSections =
    currentSourceId === 'comparison'
      ? comparisonSections
      : sourceBundles[currentSourceId] ?? [];

  const linkedCalculators = meta.calculators
    .map((id) => CALCULATOR_LIST.find((c) => c.id === id))
    .filter((c): c is (typeof CALCULATOR_LIST)[number] => Boolean(c));

  const sectionsByTab = useMemo(() => {
    const groups: Record<Exclude<CategoryTab, 'all'>, GuidelineSection[]> = {
      'red-flags': [],
      diagnosis: [],
      workup: [],
      management: [],
      updates: [],
    };
    for (const sec of activeSections) {
      groups[mapKindToTab(sec.kind)].push(sec);
    }
    return groups;
  }, [activeSections]);

  // Checklist totals for the active source
  const workupChecklistCount = sectionsByTab.workup.reduce(
    (sum, s) => sum + s.checklistItems.length,
    0,
  );
  const workupCheckedCount = sectionsByTab.workup.reduce(
    (sum, s) => sum + s.checklistItems.filter((item) => checkedIds[item.id]).length,
    0,
  );

  // Ensure activeTab has content when switching source (fallback gracefully)
  const effectiveTab: CategoryTab =
    currentSourceId === 'comparison'
      ? 'all'
      : activeTab === 'all' || sectionsByTab[activeTab].length > 0
        ? activeTab
        : (['red-flags', 'diagnosis', 'workup', 'management', 'updates'] as const).find(
            (t) => sectionsByTab[t].length > 0,
          ) ?? 'all';

  const visibleSections =
    effectiveTab === 'all' ? activeSections : sectionsByTab[effectiveTab];

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const existingNote = notes[meta.slug];
  const hasMultipleSources = effectiveSwitchSources.length > 1 || comparisonSections.length > 0;

  const categoryTabs: Array<{
    id: Exclude<CategoryTab, 'all'>;
    label: string;
    icon: typeof AlertTriangle;
    activeClass: string;
    badge?: string;
  }> = [
    {
      id: 'red-flags',
      label: 'Red Flags',
      icon: AlertTriangle,
      activeClass:
        'border-rose-500 bg-rose-50 text-rose-800 dark:border-rose-500 dark:bg-rose-950/60 dark:text-rose-200',
    },
    {
      id: 'diagnosis',
      label: 'Diagnosis',
      icon: Stethoscope,
      activeClass:
        'border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-500 dark:bg-teal-950/60 dark:text-teal-200',
    },
    {
      id: 'workup',
      label: 'Lab & Workup',
      icon: FlaskConical,
      activeClass:
        'border-sky-600 bg-sky-50 text-sky-800 dark:border-sky-500 dark:bg-sky-950/60 dark:text-sky-200',
      badge: workupChecklistCount > 0 ? `${workupCheckedCount}/${workupChecklistCount}` : undefined,
    },
    {
      id: 'management',
      label: 'Management',
      icon: Pill,
      activeClass:
        'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-200',
    },
    {
      id: 'updates',
      label: 'Pearls & Updates',
      icon: Sparkles,
      activeClass:
        'border-amber-500 bg-amber-50 text-amber-800 dark:border-amber-500 dark:bg-amber-950/60 dark:text-amber-200',
    },
  ];

  return (
    <div className="space-y-5 pb-10">
      {/* Breadcrumb & Quick Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <Link to="/" className="inline-flex items-center gap-1 hover:text-teal-700 dark:hover:text-teal-400">
            <ArrowLeft className="h-3.5 w-3.5" />
            หน้าหลัก
          </Link>
          <span>/</span>
          <Link
            to={`/specialty/${spec.id}`}
            className="font-medium hover:text-teal-700 dark:hover:text-teal-400"
          >
            {spec.shortName}
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setNoteOpen(true)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
              existingNote
                ? 'border-indigo-300 bg-indigo-50 text-indigo-700 dark:border-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            <StickyNote className="h-3.5 w-3.5" />
            {existingNote ? 'เปิดโน้ตส่วนตัว' : 'จด Ward Note'}
          </button>

          <button
            type="button"
            onClick={() => onToggleBookmark(meta.slug)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
              bookmarked
                ? 'border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                : 'border-slate-200 bg-white text-slate-700 hover:border-amber-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${bookmarked ? 'fill-current' : ''}`} />
            {bookmarked ? 'ปักหมุดแล้ว' : 'ปักหมุด'}
          </button>
        </div>
      </div>

      {/* Disease Header Card */}
      <header className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${spec.badgeBg} ${spec.badgeText}`}>
            {spec.nameEn}
          </span>
          <UrgencyBadge urgency={meta.urgency} />
          <StalenessBadge meta={meta} />
          {meta.setting.map((s) => (
            <span
              key={s}
              className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300"
            >
              {s}
            </span>
          ))}
        </div>

        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          {meta.title}
        </h1>
        <p className="mt-1 text-base font-medium text-teal-700 dark:text-teal-400">{meta.titleTh}</p>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {meta.summary}
        </p>

        {/* Linked Calculators Bar */}
        {linkedCalculators.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3.5 dark:border-slate-800">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <Calculator className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
              Calculators:
            </span>
            {linkedCalculators.map((calc) => (
              <button
                key={calc.id}
                type="button"
                onClick={() => setActiveCalc(calc.id)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50/80 px-3 py-1.5 text-xs font-semibold text-teal-800 transition hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-300 dark:hover:bg-teal-950"
              >
                <Calculator className="h-3.5 w-3.5" />
                {calc.name}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Personal Note Banner */}
      {existingNote && (
        <div className="flex items-start justify-between gap-3 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 dark:border-indigo-900/70 dark:bg-indigo-950/30">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-800 dark:text-indigo-300">
              <StickyNote className="h-3.5 w-3.5" />
              Personal Ward Note ของคุณ
            </div>
            <p className="mt-1 whitespace-pre-wrap text-xs leading-relaxed text-indigo-950 dark:text-indigo-100">
              {existingNote.content}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setNoteOpen(true)}
            className="shrink-0 rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-indigo-700 shadow-xs hover:bg-indigo-100 dark:bg-slate-900 dark:text-indigo-300"
          >
            แก้ไข
          </button>
        </div>
      )}

      {/* 1. GUIDELINE SOURCE SWITCHER (when >1 guideline exists) */}
      {hasMultipleSources && (
        <section
          aria-label="เลือกฉบับ Guideline"
          className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
              <BookOpen className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
              เลือกฉบับ Guideline (แยกเนื้อหา Diag / Lab / Management ไม่ปนกัน)
            </span>
            <span className="text-[11px] text-slate-400">{meta.sources.length} แหล่งอ้างอิง</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {effectiveSwitchSources.map((src) => {
              const isSelected = currentSourceId === src.id;
              return (
                <button
                  key={src.id}
                  type="button"
                  onClick={() => setActiveSourceId(src.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                    isSelected
                      ? 'border-teal-600 bg-teal-600 text-white shadow-xs'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-400 hover:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  <Globe className="h-3.5 w-3.5 opacity-80" />
                  {src.label}
                  {src.region === 'thai' && (
                    <span
                      className={`rounded px-1.5 py-0.2 text-[10px] ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      }`}
                    >
                      TH
                    </span>
                  )}
                </button>
              );
            })}

            {comparisonSections.length > 0 && (
              <button
                type="button"
                onClick={() => setActiveSourceId('comparison')}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                  currentSourceId === 'comparison'
                    ? 'border-indigo-600 bg-indigo-600 text-white shadow-xs'
                    : 'border-indigo-200 bg-indigo-50/70 text-indigo-800 hover:bg-indigo-100 dark:border-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-200 dark:hover:bg-indigo-900/70'
                }`}
              >
                <GitCompareArrows className="h-3.5 w-3.5" />
                เทียบจุดต่าง
              </button>
            )}
          </div>
        </section>
      )}

      {/* 2. PROMINENT DIRECT VERIFICATION BANNER (Always visible for manual cross-checking!) */}
      {activeSourceObj && (
        <div className="flex flex-col gap-3 rounded-2xl border border-teal-200/80 bg-teal-50/60 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-teal-900/70 dark:bg-teal-950/30">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold tracking-wide text-teal-800 uppercase dark:text-teal-300">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
              <span>กำลังแสดงข้อมูลจาก: {activeSourceObj.org} ({activeSourceObj.year})</span>
              <span className="font-mono font-normal opacity-75">• Reviewed {meta.lastReviewed}</span>
            </div>
            <p className="mt-1 text-xs font-semibold text-slate-800 dark:text-slate-100">
              {activeSourceObj.title}
            </p>
          </div>
          <a
            href={activeSourceObj.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500"
          >
            เปิดอ่านต้นฉบับ (Verify)
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      )}

      {/* 3. CLEAN CATEGORY TAB BAR (แสดงทั้งหมด FIRST by default, then focused clinical tabs!) */}
      {currentSourceId !== 'comparison' && (
        <div className="border-b border-slate-200 pb-3 dark:border-slate-800">
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto sm:flex-wrap sm:overflow-visible">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                effectiveTab === 'all'
                  ? 'border-slate-800 bg-slate-800 text-white shadow-xs dark:border-slate-100 dark:bg-slate-100 dark:text-slate-900'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              แสดงทั้งหมด
            </button>

            {categoryTabs
              .filter((tab) => sectionsByTab[tab.id].length > 0)
              .map((tab) => {
                const Icon = tab.icon;
                const isActive = effectiveTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                      isActive
                        ? tab.activeClass
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tab.label}
                    {tab.badge && (
                      <span className="rounded-md bg-white/80 px-1.5 py-0.2 font-mono text-[10px] font-bold text-slate-700 dark:bg-slate-950/70 dark:text-slate-200">
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
          </div>
        </div>
      )}

      {/* 4. ACTIVE SECTIONS CONTENT */}
      <div className="space-y-5">
        {visibleSections.map((sec) => {
          const isDanger = sec.kind === 'red-flags';
          const hasChecklist = sec.checklistItems.length > 0;
          const secChecked = sec.checklistItems.filter((item) => checkedIds[item.id]).length;

          return (
            <section
              key={sec.id}
              id={`sec-${sec.id}`}
              className={`rounded-2xl border p-5 shadow-xs sm:p-6 ${
                isDanger
                  ? 'border-rose-300 bg-rose-50/60 dark:border-rose-900/80 dark:bg-rose-950/25'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-3 dark:border-slate-800">
                <div className="flex flex-wrap items-center gap-2">
                  <SectionIcon kind={sec.kind} />
                  <h2
                    className={`text-lg font-bold ${
                      isDanger
                        ? 'text-rose-900 dark:text-rose-200'
                        : 'text-slate-900 dark:text-slate-100'
                    }`}
                  >
                    {sec.heading}
                  </h2>
                  <EvidenceSourceBadge kind={sec.kind} />
                </div>

                {hasChecklist && (
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-sky-50 px-2.5 py-1 font-mono text-xs font-semibold text-sky-700 dark:bg-sky-950/70 dark:text-sky-300">
                      Checked {secChecked}/{sec.checklistItems.length}
                    </span>
                    {secChecked > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setCheckedIds((prev) => {
                            const next = { ...prev };
                            for (const item of sec.checklistItems) delete next[item.id];
                            return next;
                          });
                        }}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        <RotateCcw className="h-3 w-3" />
                        Reset
                      </button>
                    )}
                  </div>
                )}
              </div>

              {hasChecklist && (() => {
                const hasGroups = sec.checklistItems.some((i) => Boolean(i.groupLabel));
                if (!hasGroups) {
                  return (
                    <div className="mb-4 space-y-2">
                      {sec.checklistItems.map((item) => {
                        const checked = Boolean(checkedIds[item.id]);
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => toggleCheck(item.id)}
                            className={`flex w-full items-start gap-3 rounded-xl border px-3.5 py-2.5 text-left transition ${
                              checked
                                ? 'border-teal-300 bg-teal-50/70 dark:border-teal-800 dark:bg-teal-950/40'
                                : 'border-slate-200 bg-slate-50/60 hover:border-teal-400 dark:border-slate-800 dark:bg-slate-950/50'
                            }`}
                          >
                            {checked ? (
                              <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
                            ) : (
                              <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                            )}
                            <div className="min-w-0 flex-1">
                              <div
                                className={`text-sm font-semibold ${
                                  checked
                                    ? 'text-teal-900 line-through opacity-75 dark:text-teal-200'
                                    : 'text-slate-900 dark:text-slate-100'
                                }`}
                              >
                                {item.text}
                              </div>
                              {item.subtext && (
                                <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                                  {item.subtext}
                                </div>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  );
                }

                // Group checklist items in strict priority order
                const groups: Array<{
                  label: string;
                  priority?: 'stat' | 'diagnostic' | 'baseline';
                  items: typeof sec.checklistItems;
                }> = [];
                for (const item of sec.checklistItems) {
                  const lbl = item.groupLabel ?? 'รายการตรวจ';
                  const last = groups[groups.length - 1];
                  if (last && last.label === lbl) {
                    last.items.push(item);
                  } else {
                    groups.push({ label: lbl, priority: item.priority, items: [item] });
                  }
                }

                return (
                  <div className="mb-4 space-y-4">
                    {groups.map((grp, gIdx) => {
                      const style = getPriorityHeaderStyle(grp.priority);
                      return (
                        <div key={`${sec.id}-grp-${gIdx}`} className="space-y-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={`h-2 w-2 rounded-full ${style.dot}`} />
                            <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200">
                              {grp.label}
                            </h3>
                            {grp.priority && (
                              <span
                                className={`rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-bold ${style.badge}`}
                              >
                                {style.tag}
                              </span>
                            )}
                          </div>
                          {grp.items.map((item) => {
                            const checked = Boolean(checkedIds[item.id]);
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => toggleCheck(item.id)}
                                className={`flex w-full items-start gap-3 rounded-xl border px-3.5 py-2.5 text-left transition ${
                                  checked
                                    ? 'border-teal-300 bg-teal-50/70 dark:border-teal-800 dark:bg-teal-950/40'
                                    : 'border-slate-200 bg-slate-50/60 hover:border-teal-400 dark:border-slate-800 dark:bg-slate-950/50'
                                }`}
                              >
                                {checked ? (
                                  <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
                                ) : (
                                  <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                                )}
                                <div className="min-w-0 flex-1">
                                  <div
                                    className={`text-sm font-semibold ${
                                      checked
                                        ? 'text-teal-900 line-through opacity-75 dark:text-teal-200'
                                        : 'text-slate-900 dark:text-slate-100'
                                    }`}
                                  >
                                    {item.text}
                                  </div>
                                  {item.subtext && (
                                    <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                                      {item.subtext}
                                    </div>
                                  )}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      );
                    })}
                  </div>
                );
              })()}

              {sec.markdown && (
                <MarkdownRenderer markdown={sec.markdown} variant={isDanger ? 'danger' : 'default'} />
              )}
            </section>
          );
        })}
      </div>

      {/* Changelog Highlight (shown in Updates or All tab) */}
      {(effectiveTab === 'updates' || effectiveTab === 'all') && meta.changelog.length > 0 && (
        <div className="rounded-2xl border border-amber-200/80 bg-amber-50/50 p-4 dark:border-amber-900/60 dark:bg-amber-950/20">
          <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300">
            <Sparkles className="h-4 w-4" />
            Version Changelog
          </div>
          <ul className="space-y-1.5 text-xs text-amber-950 dark:text-amber-100">
            {meta.changelog.map((c, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-0.5 shrink-0 rounded bg-amber-200/80 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber-900 dark:bg-amber-900 dark:text-amber-200">
                  {c.year}
                </span>
                <span className="leading-relaxed">{c.summary}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 5. ALWAYS-VISIBLE PRIMARY SOURCES & MANUAL VERIFICATION FOOTER */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
            <BookOpen className="h-4 w-4 text-teal-600 dark:text-teal-400" />
            แหล่งที่มาและลิงก์ตรวจสอบต้นฉบับ (Primary Guidelines & References)
          </h3>
          <span className="font-mono text-[11px] text-slate-400">
            Next review: {meta.nextReviewDue}
          </span>
        </div>

        <ul className="space-y-2.5 text-xs">
          {meta.sources.map((src) => (
            <li
              key={src.id}
              className="flex flex-col gap-2 rounded-xl border border-slate-100 bg-slate-50/70 p-3 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-950/50"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded bg-teal-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-teal-800 dark:bg-teal-950 dark:text-teal-300">
                    {src.label}
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    {src.title}
                  </span>
                </div>
                <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                  {src.org} • {src.year}
                </div>
              </div>
              <a
                href={src.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-teal-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-teal-700 transition hover:bg-teal-50 dark:border-teal-800 dark:bg-slate-900 dark:text-teal-300"
              >
                ตรวจสอบต้นฉบับ
                <ExternalLink className="h-3 w-3" />
              </a>
            </li>
          ))}

          {meta.references.map((ref, idx) => (
            <li
              key={`ref-${idx}`}
              className="flex flex-col gap-1.5 rounded-xl px-3 py-2 text-slate-600 sm:flex-row sm:items-center sm:justify-between dark:text-slate-300"
            >
              <div>
                <span className="font-medium text-slate-800 dark:text-slate-200">{ref.title}</span>
                <span className="ml-1.5 text-[11px] text-slate-400">
                  — {ref.org} ({ref.year})
                </span>
              </div>
              {ref.url && (
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 font-semibold text-teal-600 hover:underline dark:text-teal-400"
                >
                  Open Link <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* Contextual Calculator Slide-Over Drawer */}
      {activeCalc && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs"
          onClick={() => setActiveCalc(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Clinical Calculator"
        >
          <div
            className="flex h-full w-full max-w-lg flex-col bg-slate-50 shadow-2xl dark:bg-slate-950"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-900">
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                  {CALCULATOR_LIST.find((c) => c.id === activeCalc)?.name}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {CALCULATOR_LIST.find((c) => c.id === activeCalc)?.nameTh}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveCalc(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              <CalculatorWidget id={activeCalc} />
            </div>
          </div>
        </div>
      )}

      {/* Personal Ward Note Drawer */}
      <WardNotesDrawer
        open={noteOpen}
        onClose={() => setNoteOpen(false)}
        slug={meta.slug}
        title={meta.title}
        existingNote={existingNote}
        onSave={onSaveNote}
        onDelete={onDeleteNote}
      />
    </div>
  );
}
