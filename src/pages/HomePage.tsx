import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bookmark,
  BookOpen,
  CalendarClock,
  ClipboardList,
  Clock,
  Filter,
  LayoutGrid,
  List,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ClinicalSetting,
  ParsedGuideline,
  SETTING_VALUES,
  SPECIALTIES,
  SPECIALTY_MAP,
  type SpecialtyId,
  URGENCY_VALUES,
  UrgencyLevel,
} from '../types/guideline';
import { SpecialtyIcon } from '../components/SpecialtyIcon';
import { GuidelineCard, StalenessBadge, UrgencyBadge } from '../components/GuidelineCard';
import type { WardNoteEntry } from '../hooks/useLocalStore';

export function HomePage({
  guidelines,
  bookmarks,
  recents,
  notes,
  onToggleBookmark,
  onOpenSearch,
}: {
  guidelines: ParsedGuideline[];
  bookmarks: string[];
  recents: string[];
  notes: Record<string, WardNoteEntry>;
  onToggleBookmark: (slug: string) => void;
  onOpenSearch: () => void;
}) {
  const [specialtyFilter, setSpecialtyFilter] = useState<SpecialtyId | 'ALL'>('ALL');
  const [settingFilter, setSettingFilter] = useState<ClinicalSetting | 'ALL'>('ALL');
  const [urgencyFilter, setUrgencyFilter] = useState<UrgencyLevel | 'ALL'>('ALL');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

  const bySlug = useMemo(
    () => Object.fromEntries(guidelines.map((g) => [g.meta.slug, g])),
    [guidelines],
  );

  const bookmarkedItems = useMemo(
    () => bookmarks.map((s) => bySlug[s]).filter(Boolean) as ParsedGuideline[],
    [bookmarks, bySlug],
  );

  const recentItems = useMemo(
    () => recents.map((s) => bySlug[s]).filter(Boolean) as ParsedGuideline[],
    [recents, bySlug],
  );

  const filteredGuidelines = useMemo(() => {
    return guidelines.filter((g) => {
      if (specialtyFilter !== 'ALL' && g.meta.specialty !== specialtyFilter) return false;
      if (settingFilter !== 'ALL' && !g.meta.setting.includes(settingFilter)) return false;
      if (urgencyFilter !== 'ALL' && g.meta.urgency !== urgencyFilter) return false;
      return true;
    });
  }, [guidelines, specialtyFilter, settingFilter, urgencyFilter]);

  const countsBySpecialty = useMemo(() => {
    return guidelines.reduce<Record<string, number>>((acc, g) => {
      acc[g.meta.specialty] = (acc[g.meta.specialty] ?? 0) + 1;
      return acc;
    }, {});
  }, [guidelines]);

  return (
    <div className="space-y-8">
      {/* Clean Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-700 via-teal-800 to-slate-900 p-6 text-white shadow-lg sm:p-8">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-teal-100 backdrop-blur-xs">
            <Sparkles className="h-3.5 w-3.5" />
            Extern & Intern Clinical Pocket Hub • {guidelines.length} Guidelines (2024–2026)
          </div>
          <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
            สรุป Guideline อายุรศาสตร์พร้อมใช้บนหอผู้ป่วย
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-teal-100/90">
            แยก Diagnosis, Lab Checklist และ Management ชัดเจนรายฉบับ พร้อมลิงก์ต้นฉบับสำหรับตรวจสอบและใช้งานแบบ Offline ได้ทุกที่
          </p>

          <div className="mt-5 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-teal-900 shadow-xs transition hover:bg-teal-50"
            >
              <Search className="h-4 w-4" />
              ค้นหาโรค / ยา / Lab
            </button>
            <Link
              to="/ward-basics"
              className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white/25"
            >
              <ClipboardList className="h-4 w-4" />
              Basic Ward Orders (8)
            </Link>
            <Link
              to="/updates"
              className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white/25"
            >
              <CalendarClock className="h-4 w-4" />
              Update Tracker
            </Link>
          </div>
        </div>
      </section>

      {/* Enhanced Pinned Bookmarks Quick-Access Shelf */}
      {bookmarkedItems.length > 0 ? (
        <section
          aria-label="ทางลัดโรคที่ปักหมุดไว้"
          className="rounded-2xl border border-amber-200/80 bg-amber-50/45 p-3.5 sm:p-4 dark:border-amber-900/50 dark:bg-amber-950/20"
        >
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-900 sm:text-sm dark:text-amber-200">
              <Bookmark className="h-4 w-4 shrink-0 fill-amber-400 text-amber-500" />
              ปักหมุดที่ใช้บ่อย ({bookmarkedItems.length})
            </div>
            <span className="text-[11px] text-amber-700/80 dark:text-amber-300/75">
              กดเพื่อเปิดทันที
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {bookmarkedItems.map((g) => {
              const spec = SPECIALTY_MAP[g.meta.specialty];
              return (
                <div
                  key={`pin-${g.meta.id}`}
                  className="inline-flex max-w-full items-center overflow-hidden rounded-xl border border-amber-200/90 bg-white shadow-xs transition hover:border-teal-500 dark:border-amber-800/60 dark:bg-slate-900"
                >
                  <Link
                    to={`/guideline/${g.meta.slug}`}
                    className="flex min-w-0 items-center gap-2 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:text-teal-700 dark:text-slate-100 dark:hover:text-teal-300"
                  >
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: spec.accentHex }}
                    />
                    <span className="truncate">{g.meta.title}</span>
                    <span className="shrink-0 font-mono text-[10px] text-slate-400">
                      {g.meta.guidelineYear}
                    </span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(g.meta.slug)}
                    className="border-l border-amber-100 px-2 py-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 dark:border-slate-800 dark:hover:bg-rose-950/40 dark:hover:text-rose-400"
                    aria-label={`เอา ${g.meta.title} ออกจากที่ปักหมุด`}
                    title="เอาออกจากที่ปักหมุด"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      ) : (
        <div className="flex items-center gap-2 rounded-2xl border border-dashed border-slate-200 bg-white/70 px-3.5 py-2.5 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-400">
          <Bookmark className="h-3.5 w-3.5 shrink-0 text-amber-500" />
          <span>
            กดไอคอนบุ๊กมาร์กข้างชื่อโรค เพื่อปักหมุดโรคที่ใช้บ่อย (เช่น DKA, Sepsis, HF) ไว้เปิดเร็วในแถวบนสุด
          </span>
        </div>
      )}

      {/* Recently Viewed */}
      {recentItems.length > 0 && (
        <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
            <Clock className="h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
            เปิดดูล่าสุด (Recently Viewed)
          </div>
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
            {recentItems.slice(0, 6).map((g) => (
              <Link
                key={g.meta.id}
                to={`/guideline/${g.meta.slug}`}
                className="flex min-w-0 items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm transition hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <div className="min-w-0 flex-1">
                  <div className="truncate font-semibold text-slate-900 dark:text-slate-100">
                    {g.meta.title}
                  </div>
                  <div className="truncate text-xs text-slate-500 dark:text-slate-400">
                    {g.meta.titleTh}
                  </div>
                </div>
                <span className="shrink-0 rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {g.meta.guidelineYear}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Specialties Grid */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            หมวดหมู่ตามสาขา ({SPECIALTIES.length} สาขา)
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            ทั้งหมด {guidelines.length} Guidelines
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {SPECIALTIES.map((spec) => (
            <Link
              key={spec.id}
              to={`/specialty/${spec.id}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs transition hover:border-teal-500/60 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-xl p-2 ${spec.badgeBg} ${spec.badgeText}`}>
                  <SpecialtyIcon name={spec.icon} className="h-4 w-4" />
                </div>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {countsBySpecialty[spec.id] ?? 0}
                </span>
              </div>
              <div className="mt-3">
                <div className="text-xs font-bold text-slate-900 group-hover:text-teal-700 dark:text-slate-100 dark:group-hover:text-teal-400">
                  {spec.shortName}
                </div>
                <div className="mt-0.5 line-clamp-1 text-[11px] text-slate-500 dark:text-slate-400">
                  {spec.nameTh}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Clean Filterable Guidelines Directory */}
      <section>
        <div className="mb-4 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-teal-600 dark:text-teal-400" />
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                รายการ Guideline ({filteredGuidelines.length})
              </h2>
            </div>

            {/* View Mode Toggle: Compact List vs Card Grid */}
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  viewMode === 'list'
                    ? 'bg-teal-600 text-white'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
                aria-label="มุมมองรายการแบบกระชับ"
              >
                <List className="h-3.5 w-3.5" />
                List
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  viewMode === 'grid'
                    ? 'bg-teal-600 text-white'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
                aria-label="มุมมองการ์ด"
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                Cards
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={specialtyFilter}
              onChange={(e) => setSpecialtyFilter(e.target.value as SpecialtyId | 'ALL')}
              className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 focus:border-teal-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
              aria-label="กรองตามสาขา"
            >
              <option value="ALL">ทุกสาขา ({SPECIALTIES.length} สาขา)</option>
              {SPECIALTIES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.shortName} — {s.nameTh}
                </option>
              ))}
            </select>

            <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
              <button
                type="button"
                onClick={() => setSettingFilter('ALL')}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                  settingFilter === 'ALL'
                    ? 'bg-teal-600 text-white'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                ทุกจุดบริการ
              </button>
              {SETTING_VALUES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSettingFilter(s)}
                  className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold ${
                    settingFilter === s
                      ? 'bg-teal-600 text-white'
                      : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <select
              value={urgencyFilter}
              onChange={(e) => setUrgencyFilter(e.target.value as UrgencyLevel | 'ALL')}
              className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 focus:border-teal-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
              aria-label="กรองตามระดับความฉุกเฉิน"
            >
              <option value="ALL">ทุกระดับความเร่งด่วน</option>
              {URGENCY_VALUES.map((u) => (
                <option key={u} value={u}>
                  {u.toUpperCase()}
                </option>
              ))}
            </select>
          </div>
        </div>

        {viewMode === 'list' ? (
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:divide-slate-800">
            {filteredGuidelines.map((g) => {
              const spec = SPECIALTY_MAP[g.meta.specialty];
              const isBookmarked = bookmarks.includes(g.meta.slug);
              return (
                <div
                  key={g.meta.id}
                  className="flex items-center justify-between gap-3 px-4 py-3 transition hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                >
                  <Link
                    to={`/guideline/${g.meta.slug}`}
                    className="min-w-0 flex-1 focus:outline-none"
                  >
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                        {g.meta.title}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${spec.badgeBg} ${spec.badgeText}`}
                      >
                        {spec.shortName}
                      </span>
                      {Object.values(g.sourceBundles).filter((arr) => arr.length > 0).length > 1 && (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                          <BookOpen className="h-2.5 w-2.5" />
                          {Object.values(g.sourceBundles).filter((arr) => arr.length > 0).length} Guidelines
                        </span>
                      )}
                    </div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
                      <span className="text-teal-700/90 dark:text-teal-400/90">{g.meta.titleTh}</span>
                      <span className="hidden sm:inline">•</span>
                      <span className="hidden truncate sm:inline">{g.meta.guidelineOrg}</span>
                    </div>
                  </Link>

                  <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                    <span className="hidden sm:inline-flex">
                      <UrgencyBadge urgency={g.meta.urgency} />
                    </span>
                    <StalenessBadge meta={g.meta} />
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(g.meta.slug)}
                      className={`rounded-lg p-1.5 transition ${
                        isBookmarked
                          ? 'text-amber-500'
                          : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800'
                      }`}
                      aria-label={isBookmarked ? 'เอาออกจากบุ๊กมาร์ก' : 'ปักหมุดบุ๊กมาร์ก'}
                    >
                      <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {filteredGuidelines.map((g) => (
              <GuidelineCard
                key={g.meta.id}
                guideline={g}
                bookmarked={bookmarks.includes(g.meta.slug)}
                onToggleBookmark={onToggleBookmark}
                hasNote={Boolean(notes[g.meta.slug])}
              />
            ))}
          </div>
        )}

        {filteredGuidelines.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 py-12 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
            ไม่พบ Guideline ตามเงื่อนไขที่เลือก
          </div>
        )}
      </section>
    </div>
  );
}
