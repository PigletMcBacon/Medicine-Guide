import { useEffect, useState } from 'react';
import { Save, StickyNote, Trash2, X } from 'lucide-react';
import type { WardNoteEntry } from '../hooks/useLocalStore';

export function WardNotesDrawer({
  open,
  onClose,
  slug,
  title,
  existingNote,
  onSave,
  onDelete,
}: {
  open: boolean;
  onClose: () => void;
  slug: string;
  title: string;
  existingNote?: WardNoteEntry;
  onSave: (slug: string, content: string) => void;
  onDelete: (slug: string) => void;
}) {
  const [draft, setDraft] = useState(existingNote?.content ?? '');
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    setDraft(existingNote?.content ?? '');
    setSavedToast(false);
  }, [existingNote, slug, open]);

  if (!open) return null;

  const handleSave = () => {
    onSave(slug, draft);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Personal Ward Notes"
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <StickyNote className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Personal Ward Note
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">{title}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <p className="mb-3 text-xs text-slate-500 dark:text-slate-400">
            จดโน้ตส่วนตัวเพิ่มเติม เช่น protocol เฉพาะ รพ., สูตรผสมยาของวอร์ด หรือจุดที่อาจารย์เน้น (เก็บในเครื่องและ Export สำรองเป็น JSON ได้ในหน้า Notes)
          </p>
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="เช่น สูตร Levophed วอร์ดอายุรกรรม: 4 mg in D5W 100 mL (40 mcg/mL), อาจารย์เน้นให้เช็ก lactate ซ้ำใน 2 ชม...."
            className="flex-1 resize-none rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />

          {existingNote?.updatedAt && (
            <p className="mt-2 text-[11px] text-slate-400">
              บันทึกล่าสุด: {new Date(existingNote.updatedAt).toLocaleString('th-TH')}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 px-5 py-3.5 dark:border-slate-800">
          {existingNote ? (
            <button
              type="button"
              onClick={() => {
                onDelete(slug);
                setDraft('');
              }}
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
            >
              <Trash2 className="h-4 w-4" />
              ลบโน้ต
            </button>
          ) : (
            <span />
          )}

          <div className="flex items-center gap-2">
            {savedToast && (
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                บันทึกแล้ว ✓
              </span>
            )}
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-teal-700"
            >
              <Save className="h-4 w-4" />
              บันทึกโน้ต
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
