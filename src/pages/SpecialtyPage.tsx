import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import {
  ClinicalSetting,
  ParsedGuideline,
  SETTING_VALUES,
  SPECIALTY_MAP,
  type SpecialtyId,
} from '../types/guideline';
import { SpecialtyIcon } from '../components/SpecialtyIcon';
import { GuidelineCard } from '../components/GuidelineCard';
import type { WardNoteEntry } from '../hooks/useLocalStore';

export function SpecialtyPage({
  guidelines,
  bookmarks,
  notes,
  onToggleBookmark,
}: {
  guidelines: ParsedGuideline[];
  bookmarks: string[];
  notes: Record<string, WardNoteEntry>;
  onToggleBookmark: (slug: string) => void;
}) {
  const { specialtyId } = useParams<{ specialtyId: string }>();
  const [settingFilter, setSettingFilter] = useState<ClinicalSetting | 'ALL'>('ALL');

  const spec = specialtyId ? SPECIALTY_MAP[specialtyId as SpecialtyId] : undefined;

  const items = useMemo(() => {
    if (!spec) return [];
    return guidelines.filter((g) => {
      if (g.meta.specialty !== spec.id) return false;
      if (settingFilter !== 'ALL' && !g.meta.setting.includes(settingFilter)) return false;
      return true;
    });
  }, [guidelines, spec, settingFilter]);

  if (!spec) {
    return (
      <div className="py-16 text-center">
        <p className="text-slate-500">ไม่พบสาขาที่ระบุ</p>
        <Link to="/" className="mt-4 inline-block text-sm font-semibold text-teal-600 underline">
          กลับหน้าหลัก
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-teal-700 dark:text-slate-400 dark:hover:text-teal-400"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        กลับหน้าหลัก
      </Link>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-4">
          <div className={`rounded-2xl p-3.5 ${spec.badgeBg} ${spec.badgeText}`}>
            <SpecialtyIcon name={spec.icon} className="h-7 w-7" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
              {spec.nameEn}
            </h1>
            <p className="text-sm font-medium text-teal-700 dark:text-teal-400">{spec.nameTh}</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{spec.descriptionTh}</p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setSettingFilter('ALL')}
            className={`rounded-lg px-3 py-1 text-xs font-semibold ${
              settingFilter === 'ALL'
                ? 'bg-teal-600 text-white'
                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            ทั้งหมด
          </button>
          {SETTING_VALUES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSettingFilter(s)}
              className={`rounded-lg px-3 py-1 font-mono text-xs font-semibold ${
                settingFilter === s
                  ? 'bg-teal-600 text-white'
                  : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((g) => (
          <GuidelineCard
            key={g.meta.id}
            guideline={g}
            bookmarked={bookmarks.includes(g.meta.slug)}
            onToggleBookmark={onToggleBookmark}
            hasNote={Boolean(notes[g.meta.slug])}
          />
        ))}
      </div>

      {items.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
          ยังไม่มี Guideline ในตัวกรองนี้ — สามารถเพิ่มโรคใหม่ได้ด้วยคำสั่ง{' '}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 dark:bg-slate-800">
            npm run new-guideline
          </code>
        </div>
      )}
    </div>
  );
}
