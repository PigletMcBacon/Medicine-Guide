import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Pill, Search, Sparkles, X } from 'lucide-react';
import { ParsedGuideline, SPECIALTY_MAP } from '../types/guideline';
import { createGuidelineSearch } from '../lib/search';

const QUICK_CHIPS = [
  'HIV',
  'TB',
  'Heart Failure',
  'GOLD',
  'GINA',
  'Dengue',
  'DM',
  'CKD',
  'ICH',
  'ACLS',
  'Anemia',
  'SLE',
];

export function SearchModal({
  open,
  onClose,
  guidelines,
}: {
  open: boolean;
  onClose: () => void;
  guidelines: ParsedGuideline[];
}) {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const searchEngine = useMemo(() => createGuidelineSearch(guidelines), [guidelines]);
  const results = useMemo(() => searchEngine.search(query), [searchEngine, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => Math.min(i + 1, Math.max(0, results.length - 1)));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) => Math.max(i - 1, 0));
      } else if (e.key === 'Enter' && results[activeIdx]) {
        e.preventDefault();
        navigate(`/guideline/${results[activeIdx].meta.slug}`);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, results, activeIdx, navigate, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 p-3 pt-[10vh] backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="ค้นหา Guideline"
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5 dark:border-slate-800">
          <Search className="h-5 w-5 shrink-0 text-teal-600 dark:text-teal-400" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ค้นหาโรค, ตัวย่อ, ชื่อยา, Lab หรืออาการ (ไทย/English)..."
            className="w-full bg-transparent text-base text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
              aria-label="ล้างคำค้นหา"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <kbd className="hidden rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-500 sm:inline dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
            ESC
          </kbd>
        </div>

        {!query && (
          <div className="border-b border-slate-100 bg-slate-50/70 px-4 py-2.5 dark:border-slate-800/80 dark:bg-slate-900/60">
            <div className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
              <Sparkles className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
              ค้นหายอดนิยมบนวอร์ด
            </div>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setQuery(chip)}
                  className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:border-teal-500 hover:text-teal-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-teal-400"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
              ไม่พบ Guideline ที่ตรงกับ &ldquo;{query}&rdquo;
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((g, idx) => {
                const spec = SPECIALTY_MAP[g.meta.specialty];
                const isSelected = idx === activeIdx;
                return (
                  <li key={g.meta.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={() => {
                        navigate(`/guideline/${g.meta.slug}`);
                        onClose();
                      }}
                      className={`flex w-full items-start justify-between gap-3 rounded-xl px-3.5 py-3 text-left transition ${
                        isSelected
                          ? 'bg-teal-50/90 ring-1 ring-teal-500/40 dark:bg-teal-950/50 dark:ring-teal-400/30'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold text-slate-900 dark:text-slate-100">
                            {g.meta.title}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${spec.badgeBg} ${spec.badgeText}`}
                          >
                            {spec.shortName}
                          </span>
                          <span className="rounded-full bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                            {g.meta.guidelineYear}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                          {g.meta.titleTh} — {g.meta.summary}
                        </p>
                        {g.meta.drugs.length > 0 && (
                          <div className="mt-1.5 flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                            <Pill className="h-3 w-3 shrink-0" />
                            <span className="truncate">{g.meta.drugs.slice(0, 5).join(', ')}</span>
                          </div>
                        )}
                      </div>
                      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-400" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-4 py-2 text-[11px] text-slate-500 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
          <span>พบ {results.length} รายการ (รองรับชื่อโรค ยา Lab ไทย/อังกฤษ)</span>
          <span className="hidden sm:inline">↑↓ เลือก • Enter เปิดอ่าน</span>
        </div>
      </div>
    </div>
  );
}
