import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  Clock,
  FileCode2,
  Terminal,
} from 'lucide-react';
import {
  computeStaleness,
  ParsedGuideline,
  SPECIALTIES,
  SPECIALTY_MAP,
  type SpecialtyId,
  type StalenessLevel,
} from '../types/guideline';
import { StalenessBadge } from '../components/GuidelineCard';

export function UpdateTrackerPage({ guidelines }: { guidelines: ParsedGuideline[] }) {
  const [specialtyFilter, setSpecialtyFilter] = useState<SpecialtyId | 'ALL'>('ALL');
  const [levelFilter, setLevelFilter] = useState<StalenessLevel | 'ALL'>('ALL');

  const rows = useMemo(() => {
    return guidelines
      .map((g) => ({
        guideline: g,
        staleness: computeStaleness(g.meta),
      }))
      .sort((a, b) => a.staleness.daysUntilReview - b.staleness.daysUntilReview);
  }, [guidelines]);

  const counts = useMemo(() => {
    return rows.reduce(
      (acc, r) => {
        acc[r.staleness.level] += 1;
        return acc;
      },
      { current: 0, 'review-soon': 0, outdated: 0, draft: 0 },
    );
  }, [rows]);

  const filtered = useMemo(() => {
    return rows.filter((r) => {
      if (specialtyFilter !== 'ALL' && r.guideline.meta.specialty !== specialtyFilter) return false;
      if (levelFilter !== 'ALL' && r.staleness.level !== levelFilter) return false;
      return true;
    });
  }, [rows, specialtyFilter, levelFilter]);

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <CalendarClock className="h-6 w-6 text-teal-600 dark:text-teal-400" />
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Guideline Update Tracker
          </h1>
        </div>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          ติดตามปี Guideline, วันทบทวนล่าสุด และแจ้งเตือนอัตโนมัติเมื่อใกล้ครบ 1 ปี เพื่ออัปเดตให้ทันสมัยอยู่เสมอ
        </p>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="text-xs font-medium text-slate-500">ทั้งหมด</div>
          <div className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-white">
            {rows.length}
          </div>
        </div>
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/30">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Current
          </div>
          <div className="mt-1 font-mono text-2xl font-bold text-emerald-900 dark:text-emerald-100">
            {counts.current}
          </div>
        </div>
        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/60 dark:bg-amber-950/30">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
            <Clock className="h-3.5 w-3.5" />
            Review Soon (≤60d)
          </div>
          <div className="mt-1 font-mono text-2xl font-bold text-amber-900 dark:text-amber-100">
            {counts['review-soon']}
          </div>
        </div>
        <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-4 dark:border-rose-900/60 dark:bg-rose-950/30">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-700 dark:text-rose-300">
            <AlertTriangle className="h-3.5 w-3.5" />
            Update Due
          </div>
          <div className="mt-1 font-mono text-2xl font-bold text-rose-900 dark:text-rose-100">
            {counts.outdated}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <select
          value={specialtyFilter}
          onChange={(e) => setSpecialtyFilter(e.target.value as SpecialtyId | 'ALL')}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
        >
          <option value="ALL">ทุกสาขา (10 สาขา)</option>
          {SPECIALTIES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.shortName} — {s.nameTh}
            </option>
          ))}
        </select>

        <select
          value={levelFilter}
          onChange={(e) => setLevelFilter(e.target.value as StalenessLevel | 'ALL')}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
        >
          <option value="ALL">ทุกสถานะ</option>
          <option value="current">Current</option>
          <option value="review-soon">Review Soon</option>
          <option value="outdated">Update Due</option>
          <option value="draft">Draft</option>
        </select>
      </div>

      {/* Audit Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
              <tr>
                <th className="px-3.5 py-3">Guideline / โรค</th>
                <th className="px-3.5 py-3">องค์กร & ปี</th>
                <th className="px-3.5 py-3">สถานะ</th>
                <th className="px-3.5 py-3">รอบทบทวนถัดไป</th>
                <th className="hidden px-3.5 py-3 xl:table-cell">ไฟล์</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.map(({ guideline: g, staleness }) => {
                const spec = SPECIALTY_MAP[g.meta.specialty];
                const latestChange = g.meta.changelog[0];
                const shortFileName = g.filePath.split('/').pop() ?? g.filePath;
                return (
                  <tr
                    key={g.meta.id}
                    className="transition hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
                  >
                    <td className="px-3.5 py-3">
                      <Link
                        to={`/guideline/${g.meta.slug}`}
                        className="font-bold text-slate-900 hover:text-teal-700 dark:text-slate-100 dark:hover:text-teal-400"
                      >
                        {g.meta.title}
                      </Link>
                      <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                        <span className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${spec.badgeBg} ${spec.badgeText}`}>
                          {spec.shortName}
                        </span>
                        <span className="text-slate-500 dark:text-slate-400">{g.meta.titleTh}</span>
                      </div>
                      {latestChange && (
                        <p className="mt-1 line-clamp-1 max-w-sm text-[11px] text-slate-500 dark:text-slate-400">
                          <span className="font-mono font-semibold text-amber-700 dark:text-amber-400">
                            [{latestChange.year}]
                          </span>{' '}
                          {latestChange.summary}
                        </p>
                      )}
                    </td>
                    <td className="px-3.5 py-3">
                      <div className="max-w-[160px] truncate font-semibold text-slate-800 dark:text-slate-200" title={g.meta.guidelineOrg}>
                        {g.meta.guidelineOrg}
                      </div>
                      <div className="font-mono text-[11px] text-teal-700 dark:text-teal-400">
                        Year {g.meta.guidelineYear}
                      </div>
                    </td>
                    <td className="px-3.5 py-3 whitespace-nowrap">
                      <StalenessBadge meta={g.meta} />
                    </td>
                    <td className="px-3.5 py-3 whitespace-nowrap font-mono">
                      <div className="font-semibold text-slate-800 dark:text-slate-200">
                        {g.meta.nextReviewDue}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {staleness.daysUntilReview >= 0
                          ? `อีก ${staleness.daysUntilReview} วัน`
                          : `เลยกำหนด ${Math.abs(staleness.daysUntilReview)} วัน`}
                      </div>
                    </td>
                    <td className="hidden px-3.5 py-3 whitespace-nowrap xl:table-cell">
                      <span
                        title={g.filePath}
                        className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1 font-mono text-[10px] text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                      >
                        <FileCode2 className="h-3 w-3 shrink-0" />
                        {shortFileName}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick CLI Update Reference Box */}
      <div className="rounded-2xl border border-slate-200 bg-slate-900 p-5 text-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2 text-sm font-bold text-teal-400">
          <Terminal className="h-4 w-4" />
          คำสั่งสำหรับเพิ่มโรคใหม่หรืออัปเดต Guideline ปี 2027+
        </div>
        <div className="mt-3 grid gap-2 font-mono text-xs sm:grid-cols-2">
          <div className="rounded-xl bg-slate-950 p-3">
            <div className="text-slate-400"># สร้างไฟล์โรคใหม่จาก Template</div>
            <div className="mt-1 text-teal-300">npm run new-guideline</div>
          </div>
          <div className="rounded-xl bg-slate-950 p-3">
            <div className="text-slate-400"># ตรวจความถูกต้องของ Schema & โครงสร้าง</div>
            <div className="mt-1 text-teal-300">npm run validate-guidelines</div>
          </div>
        </div>
      </div>
    </div>
  );
}
