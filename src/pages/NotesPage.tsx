import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Download, StickyNote, Trash2, Upload } from 'lucide-react';
import type { ParsedGuideline } from '../types/guideline';
import type { BackupPayload, WardNoteEntry } from '../hooks/useLocalStore';

export function NotesPage({
  guidelines,
  bookmarks,
  notes,
  onDeleteNote,
  onExportBackup,
  onImportBackup,
}: {
  guidelines: ParsedGuideline[];
  bookmarks: string[];
  notes: Record<string, WardNoteEntry>;
  onDeleteNote: (slug: string) => void;
  onExportBackup: () => BackupPayload;
  onImportBackup: (payload: unknown) => { ok: boolean; message: string };
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [statusMsg, setStatusMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const bySlug = Object.fromEntries(guidelines.map((g) => [g.meta.slug, g]));
  const noteList = Object.values(notes).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  const handleExport = () => {
    const data = onExportBackup();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `medguide-th-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg({ ok: true, text: 'ดาวน์โหลดไฟล์สำรอง JSON เรียบร้อยแล้ว' });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const res = onImportBackup(parsed);
      setStatusMsg({ ok: res.ok, text: res.message });
    } catch {
      setStatusMsg({ ok: false, text: 'ไม่สามารถอ่านไฟล์ JSON ได้ กรุณาตรวจสอบไฟล์' });
    }
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <StickyNote className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Personal Ward Notes & Backup
            </h1>
          </div>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            โน้ตส่วนตัวและบุ๊กมาร์กทั้งหมดเก็บอยู่ในเบราว์เซอร์ของคุณ สามารถ Export เป็นไฟล์ JSON สำรองไว้ย้ายเครื่องได้
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-teal-700"
          >
            <Download className="h-4 w-4" />
            Export JSON
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-teal-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <Upload className="h-4 w-4" />
            Import JSON
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      </div>

      {statusMsg && (
        <div
          className={`rounded-xl border px-4 py-3 text-xs font-semibold ${
            statusMsg.ok
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'
              : 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200'
          }`}
        >
          {statusMsg.text}
        </div>
      )}

      {/* Notes Section */}
      <section className="space-y-3">
        <h2 className="text-sm font-bold text-slate-800 dark:text-slate-200">
          โน้ตส่วนตัว ({noteList.length})
        </h2>
        {noteList.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
            ยังไม่มีโน้ตส่วนตัว — เปิดหน้า Guideline ใดก็ได้แล้วกดปุ่ม &ldquo;จด Ward Note&rdquo; เพื่อเริ่มจดบันทึก
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {noteList.map((entry) => {
              const g = bySlug[entry.slug];
              return (
                <div
                  key={entry.slug}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/guideline/${entry.slug}`}
                        className="font-bold text-slate-900 hover:text-teal-700 dark:text-slate-100 dark:hover:text-teal-400"
                      >
                        {g?.meta.title ?? entry.slug}
                      </Link>
                      <button
                        type="button"
                        onClick={() => onDeleteNote(entry.slug)}
                        className="rounded-lg p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/50"
                        aria-label="ลบโน้ต"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-2 whitespace-pre-wrap text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {entry.content}
                    </p>
                  </div>
                  <div className="mt-3 border-t border-slate-100 pt-2 text-[11px] text-slate-400 dark:border-slate-800">
                    อัปเดต: {new Date(entry.updatedAt).toLocaleString('th-TH')}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Bookmarks Overview */}
      <section className="space-y-3">
        <h2 className="flex items-center gap-1.5 text-sm font-bold text-slate-800 dark:text-slate-200">
          <Bookmark className="h-4 w-4 fill-amber-400 text-amber-500" />
          บุ๊กมาร์กที่ปักหมุด ({bookmarks.length})
        </h2>
        {bookmarks.length === 0 ? (
          <p className="text-xs text-slate-500 dark:text-slate-400">ยังไม่มีรายการบุ๊กมาร์ก</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {bookmarks.map((slug) => {
              const g = bySlug[slug];
              return (
                <Link
                  key={slug}
                  to={`/guideline/${slug}`}
                  className="rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-100 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200"
                >
                  {g?.meta.title ?? slug}
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
