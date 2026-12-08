import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertOctagon,
  Bookmark,
  Calculator,
  CalendarClock,
  Clock,
  Filter,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  ClinicalSetting,
  ParsedGuideline,
  SETTING_VALUES,
  SPECIALTIES,
  URGENCY_VALUES,
  UrgencyLevel,
} from '../types/guideline';
import { SpecialtyIcon } from '../components/SpecialtyIcon';
import { GuidelineCard } from '../components/GuidelineCard';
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
  const [settingFilter, setSettingFilter] = useState<ClinicalSetting | 'ALL'>('ALL');
  const [urgencyFilter, setUrgencyFilter] = useState<UrgencyLevel | 'ALL'>('ALL');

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

  const emergencyItems = useMemo(
    () => guidelines.filter((g) => g.meta.urgency === 'emergency'),
    [guidelines],
  );

  const filteredGuidelines = useMemo(() => {
    return guidelines.filter((g) => {
      if (settingFilter !== 'ALL' && !g.meta.setting.includes(settingFilter)) return false;
      if (urgencyFilter !== 'ALL' && g.meta.urgency !== urgencyFilter) return false;
      return true;
    });
  }, [guidelines, settingFilter, urgencyFilter]);

  const countsBySpecialty = useMemo(() => {
    return guidelines.reduce<Record<string, number>>((acc, g) => {
      acc[g.meta.specialty] = (acc[g.meta.specialty] ?? 0) + 1;
      return acc;
    }, {});
  }, [guidelines]);

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-700 via-teal-800 to-slate-900 p-6 text-white shadow-lg sm:p-8">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-teal-100 backdrop-blur-xs">
            <Sparkles className="h-3.5 w-3.5" />
            Intern & Extern Clinical Pocket Hub • Updated 2025–2026
          </div>
          <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
            สรุป Guideline อายุรศาสตร์พร้อมใช้บนหอผู้ป่วย
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-teal-100/90">
            รวมแนวทางการวินิจฉัย, Checklist การส่ง Lab, ขนาดยาพร้อมใช้บริบท รพ.ไทย และ Clinical Calculators ครบ 10 สาขา เปิดอ่านแบบ Offline ได้ทุกที่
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
              to="/calculators"
              className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white/25"
            >
              <Calculator className="h-4 w-4" />
              Calculators (11)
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

      {/* Quick Emergency Strip */}
      {emergencyItems.length > 0 && (
        <section>
          <div className="mb-3 flex items-center gap-2">
            <AlertOctagon className="h-4 w-4 text-rose-600 dark:text-rose-400" />
            <h2 className="text-sm font-bold tracking-wide text-slate-800 uppercase dark:text-slate-200">
              ER / Night-Float Emergency Quick Access
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {emergencyItems.map((g) => (
              <Link
                key={g.meta.id}
                to={`/guideline/${g.meta.slug}`}
                className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50/80 px-3.5 py-2 text-xs font-semibold text-rose-800 transition hover:border-rose-400 hover:bg-rose-100 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-200 dark:hover:bg-rose-950/80"
              >
                <span className="h-2 w-2 rounded-full bg-rose-500" />
                {g.meta.title}
                <span className="font-mono text-[10px] opacity-75">{g.meta.guidelineYear}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Bookmarks & Recently Viewed */}
      {(bookmarkedItems.length > 0 || recentItems.length > 0) && (
        <section className="grid gap-6 md:grid-cols-2">
          {bookmarkedItems.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                <Bookmark className="h-4 w-4 fill-amber-400 text-amber-500" />
                ปักหมุดไว้ (Bookmarks)
              </div>
              <div className="space-y-2">
                {bookmarkedItems.map((g) => (
                  <Link
                    key={g.meta.id}
                    to={`/guideline/${g.meta.slug}`}
                    className="flex items-center justify-between rounded-xl px-3 py-2 text-sm transition hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    <div className="min-w-0">
                      <div className="truncate font-semibold text-slate-900 dark:text-slate-100">
                        {g.meta.title}
                      </div>
                      <div className="truncate text-xs text-slate-500 dark:text-slate-400">
                        {g.meta.titleTh}
                      </div>
                    </div>
                    <span className="ml-2 shrink-0 rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {g.meta.guidelineYear}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {recentItems.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                <Clock className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                เปิดดูล่าสุด (Recently Viewed)
              </div>
              <div className="space-y-2">
                {recentItems.slice(0, 5).map((g) => (
                  <Link
                    key={g.meta.id}
                    to={`/guideline/${g.meta.slug}`}
                    className="flex items-center justify-between rounded-xl px-3 py-2 text-sm transition hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    <div className="min-w-0">
                      <div className="truncate font-semibold text-slate-900 dark:text-slate-100">
                        {g.meta.title}
                      </div>
                      <div className="truncate text-xs text-slate-500 dark:text-slate-400">
                        {g.meta.titleTh}
                      </div>
                    </div>
                    <span className="ml-2 shrink-0 rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {g.meta.guidelineYear}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* 10 Specialties Grid */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            หมวดหมู่ตามสาขาอายุรศาสตร์ (10 สาขา)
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

      {/* All Guidelines with Multi-Dimensional Filters */}
      <section>
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-teal-600 dark:text-teal-400" />
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              รายการ Guideline ทั้งหมด
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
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

        {filteredGuidelines.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 py-12 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
            ไม่พบ Guideline ตามเงื่อนไขที่เลือก
          </div>
        )}
      </section>
    </div>
  );
}
