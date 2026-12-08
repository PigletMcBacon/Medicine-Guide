import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  BookOpen,
  Calculator,
  CheckSquare,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  FlaskConical,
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

function SectionIcon({ kind }: { kind: GuidelineSection['kind'] }) {
  switch (kind) {
    case 'red-flags':
      return <AlertTriangle className="h-5 w-5 text-rose-600 dark:text-rose-400" />;
    case 'diagnosis':
      return <Stethoscope className="h-5 w-5 text-teal-600 dark:text-teal-400" />;
    case 'workup':
      return <FlaskConical className="h-5 w-5 text-sky-600 dark:text-sky-400" />;
    case 'treatment':
      return <Pill className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />;
    case 'whats-new':
      return <Sparkles className="h-5 w-5 text-amber-600 dark:text-amber-400" />;
    default:
      return <BookOpen className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />;
  }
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

  // Per-case transient interactive checklist state
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  // Collapsible Tier-2 accordions
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({});
  // Contextual calculator drawer
  const [activeCalc, setActiveCalc] = useState<CalculatorId | null>(null);
  // Personal ward notes drawer
  const [noteOpen, setNoteOpen] = useState(false);

  useEffect(() => {
    if (slug) {
      onVisit(slug);
      setCheckedIds({});
      setOpenAccordions({});
      setActiveCalc(null);
      window.scrollTo({ top: 0 });
    }
  }, [slug, onVisit]);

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

  const { meta, sections } = guideline;
  const spec = SPECIALTY_MAP[meta.specialty];
  const bookmarked = isBookmarked(meta.slug);
  const wardSections = sections.filter((s) => s.tier === 'ward');
  const reviewSections = sections.filter((s) => s.tier === 'review');

  const linkedCalculators = meta.calculators
    .map((id) => CALCULATOR_LIST.find((c) => c.id === id))
    .filter((c): c is (typeof CALCULATOR_LIST)[number] => Boolean(c));

  const totalChecklistItems = sections.reduce((sum, s) => sum + s.checklistItems.length, 0);
  const checkedCount = Object.values(checkedIds).filter(Boolean).length;

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAccordion = (id: string) => {
    setOpenAccordions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const existingNote = notes[meta.slug];

  return (
    <div className="space-y-6 pb-8">
      {/* Breadcrumb */}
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

      {/* Header Metadata Card */}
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
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {meta.summary}
        </p>

        {/* Guideline Version Metadata Strip */}
        <div className="mt-4 grid gap-2 rounded-2xl bg-slate-50 p-3.5 text-xs sm:grid-cols-3 dark:bg-slate-950/60">
          <div>
            <div className="text-slate-400">Primary Guideline</div>
            <div className="font-semibold text-slate-800 dark:text-slate-200">
              {meta.guidelineOrg} ({meta.guidelineYear})
            </div>
          </div>
          <div>
            <div className="text-slate-400">Thai CPG / Context</div>
            <div className="font-semibold text-slate-800 dark:text-slate-200">
              {meta.thaiCpg ? `${meta.thaiCpg}${meta.thaiCpgYear ? ` (${meta.thaiCpgYear})` : ''}` : 'ประยุกต์ใช้ตามบริบท รพ.ไทย'}
            </div>
          </div>
          <div>
            <div className="text-slate-400">ทบทวนล่าสุด / รอบถัดไป</div>
            <div className="font-mono font-semibold text-slate-800 dark:text-slate-200">
              {meta.lastReviewed} → {meta.nextReviewDue}
            </div>
          </div>
        </div>

        {/* Linked Contextual Calculators Bar */}
        {linkedCalculators.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <Calculator className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
              เครื่องคิดเลขที่เกี่ยวข้อง:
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

      {/* Personal Note Preview Banner if user wrote a note */}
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

      {/* Quick Jump Pills (TOC) */}
      <nav
        aria-label="สารบัญด่วน"
        className="no-scrollbar flex gap-2 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible"
      >
        {wardSections.map((sec) => (
          <a
            key={sec.id}
            href={`#sec-${sec.id}`}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById(`sec-${sec.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
              sec.kind === 'red-flags'
                ? 'border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300'
                : 'border-slate-200 bg-white text-slate-700 hover:border-teal-500 hover:text-teal-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            {sec.heading}
          </a>
        ))}
        <a
          href="#tier2-review"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('tier2-review')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
          className="shrink-0 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800 hover:bg-amber-100 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-300"
        >
          What's New & Pearls
        </a>
      </nav>

      {/* TIER 1: WARD-FIRST SECTIONS */}
      <div className="space-y-5">
        {wardSections.map((sec) => {
          const isDanger = sec.kind === 'red-flags';
          const hasChecklist = sec.checklistItems.length > 0;

          return (
            <section
              key={sec.id}
              id={`sec-${sec.id}`}
              className={`scroll-mt-20 rounded-2xl border p-5 shadow-xs sm:p-6 ${
                isDanger
                  ? 'border-rose-300 bg-rose-50/60 dark:border-rose-900/80 dark:bg-rose-950/25'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-3 dark:border-slate-800">
                <div className="flex items-center gap-2.5">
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
                </div>

                {hasChecklist && totalChecklistItems > 0 && (
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-teal-50 px-2.5 py-1 font-mono text-xs font-semibold text-teal-700 dark:bg-teal-950/70 dark:text-teal-300">
                      Checked {checkedCount}/{totalChecklistItems}
                    </span>
                    {checkedCount > 0 && (
                      <button
                        type="button"
                        onClick={() => setCheckedIds({})}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        <RotateCcw className="h-3 w-3" />
                        Reset
                      </button>
                    )}
                  </div>
                )}
              </div>

              {hasChecklist && (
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
              )}

              {sec.markdown && (
                <MarkdownRenderer markdown={sec.markdown} variant={isDanger ? 'danger' : 'default'} />
              )}
            </section>
          );
        })}
      </div>

      {/* TIER 2: COLLAPSIBLE REVIEW, UPDATES & REFERENCES */}
      <div id="tier2-review" className="scroll-mt-20 space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
            Tier 2 — Review, Updates & Local Context (กดเพื่อขยายอ่าน)
          </h2>
          <button
            type="button"
            onClick={() => {
              const allOpen = reviewSections.every((s) => openAccordions[s.id]);
              const next: Record<string, boolean> = {};
              for (const s of reviewSections) next[s.id] = !allOpen;
              next['references'] = !allOpen;
              setOpenAccordions(next);
            }}
            className="text-xs font-semibold text-teal-700 hover:underline dark:text-teal-400"
          >
            {reviewSections.every((s) => openAccordions[s.id]) ? 'พับทั้งหมด' : 'ขยายทั้งหมด'}
          </button>
        </div>

        {/* Changelog highlight pills from frontmatter */}
        {meta.changelog.length > 0 && (
          <div className="rounded-2xl border border-amber-200/80 bg-amber-50/50 p-4 dark:border-amber-900/60 dark:bg-amber-950/20">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300">
              <Sparkles className="h-4 w-4" />
              ไฮไลต์การเปลี่ยนแปลง (Version Changelog)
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

        {reviewSections.map((sec) => {
          const isOpen = Boolean(openAccordions[sec.id]);
          return (
            <div
              key={sec.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
            >
              <button
                type="button"
                onClick={() => toggleAccordion(sec.id)}
                className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800/60"
              >
                <div className="flex items-center gap-2.5">
                  <SectionIcon kind={sec.kind} />
                  <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {sec.heading}
                  </span>
                </div>
                {isOpen ? (
                  <ChevronDown className="h-4 w-4 text-slate-400" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                )}
              </button>
              {isOpen && (
                <div className="border-t border-slate-100 px-5 py-4 dark:border-slate-800">
                  <MarkdownRenderer markdown={sec.markdown} />
                </div>
              )}
            </div>
          );
        })}

        {/* References Accordion */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => toggleAccordion('references')}
            className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800/60"
          >
            <div className="flex items-center gap-2.5">
              <BookOpen className="h-5 w-5 text-slate-500" />
              <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
                References & Primary Guidelines ({meta.references.length})
              </span>
            </div>
            {openAccordions['references'] ? (
              <ChevronDown className="h-4 w-4 text-slate-400" />
            ) : (
              <ChevronRight className="h-4 w-4 text-slate-400" />
            )}
          </button>
          {openAccordions['references'] && (
            <div className="border-t border-slate-100 px-5 py-4 dark:border-slate-800">
              <ul className="space-y-2.5 text-xs">
                {meta.references.map((ref, idx) => (
                  <li key={idx} className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-semibold text-slate-900 dark:text-slate-100">
                        {ref.title}
                      </span>
                      <span className="ml-1.5 text-slate-500 dark:text-slate-400">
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
                        Link <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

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
