import { Link } from 'react-router-dom';
import { Bookmark, Clock, AlertTriangle, CheckCircle2, FileEdit } from 'lucide-react';
import { computeStaleness, ParsedGuideline, SPECIALTY_MAP } from '../types/guideline';

export function StalenessBadge({
  meta,
}: {
  meta: ParsedGuideline['meta'];
}) {
  const info = computeStaleness(meta);
  if (info.level === 'current') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
        <CheckCircle2 className="h-3 w-3" />
        {info.label}
      </span>
    );
  }
  if (info.level === 'review-soon') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
        <Clock className="h-3 w-3" />
        {info.labelTh}
      </span>
    );
  }
  if (info.level === 'draft') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
        <FileEdit className="h-3 w-3" />
        {info.labelTh}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-medium text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
      <AlertTriangle className="h-3 w-3" />
      {info.labelTh}
    </span>
  );
}

export function UrgencyBadge({ urgency }: { urgency: ParsedGuideline['meta']['urgency'] }) {
  if (urgency === 'emergency') {
    return (
      <span className="rounded-full bg-red-100 px-2 py-0.5 text-[11px] font-semibold text-red-700 dark:bg-red-950/70 dark:text-red-300">
        EMERGENCY
      </span>
    );
  }
  if (urgency === 'urgent') {
    return (
      <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
        URGENT
      </span>
    );
  }
  return (
    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
      ROUTINE
    </span>
  );
}

export function GuidelineCard({
  guideline,
  bookmarked,
  onToggleBookmark,
  hasNote,
}: {
  guideline: ParsedGuideline;
  bookmarked: boolean;
  onToggleBookmark: (slug: string) => void;
  hasNote?: boolean;
}) {
  const { meta } = guideline;
  const spec = SPECIALTY_MAP[meta.specialty];

  return (
    <div className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition hover:border-teal-500/60 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-teal-500/50">
      <div>
        <div className="mb-2 flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${spec.badgeBg} ${spec.badgeText}`}
            >
              {spec.shortName}
            </span>
            <UrgencyBadge urgency={meta.urgency} />
            <StalenessBadge meta={meta} />
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onToggleBookmark(meta.slug);
            }}
            className={`rounded-lg p-1.5 transition ${
              bookmarked
                ? 'bg-amber-50 text-amber-500 dark:bg-amber-950/50 dark:text-amber-400'
                : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800'
            }`}
            aria-label={bookmarked ? 'เอาออกจากบุ๊กมาร์ก' : 'ปักหมุดบุ๊กมาร์ก'}
            title={bookmarked ? 'เอาออกจากบุ๊กมาร์ก' : 'ปักหมุดบุ๊กมาร์ก'}
          >
            <Bookmark className={`h-4 w-4 ${bookmarked ? 'fill-current' : ''}`} />
          </button>
        </div>

        <Link to={`/guideline/${meta.slug}`} className="block focus:outline-none">
          <h3 className="text-base font-bold text-slate-900 transition group-hover:text-teal-700 dark:text-slate-100 dark:group-hover:text-teal-400">
            {meta.title}
          </h3>
          <p className="mt-0.5 text-sm font-medium text-teal-700/90 dark:text-teal-400/90">
            {meta.titleTh}
          </p>
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {meta.summary}
          </p>
        </Link>
      </div>

      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <span className="truncate font-medium">
          {meta.guidelineOrg} ({meta.guidelineYear})
        </span>
        <div className="flex items-center gap-1">
          {hasNote && (
            <span className="rounded bg-indigo-50 px-1.5 py-0.5 font-medium text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
              มีโน้ต
            </span>
          )}
          {meta.setting.map((s) => (
            <span
              key={s}
              className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
