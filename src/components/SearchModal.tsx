import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, ClipboardList, Pill, Search, Sparkles, X } from 'lucide-react';
import { ParsedGuideline } from '../types/guideline';
import { createGuidelineSearch } from '../lib/search';

const QUICK_CHIPS = [
  'KCl',
  'PRC',
  'Blenderized',
  'IV Fluid',
  'HTN',
  'DLP',
  'DM',
  'Sepsis',
  'Dengue',
  'Brugada',
  'IE',
  'Acid-Base',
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
        navigate(results[activeIdx].route);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, results, activeIdx, navigate, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 p-3 pt-[8vh] backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="ค้นหา Guideline และ Basic Ward Orders"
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
            placeholder="ค้นหาโรค, รายละเอียดในไกด์ไลน์, ยา, Lab, หรือ Ward Orders..."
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
              ค้นหายอดนิยม (Ward Orders & Guidelines)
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

        <div className="max-h-[62vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
              ไม่พบ Guideline หรือ Ward Order ที่ตรงกับ &ldquo;{query}&rdquo;
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((hit, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <li key={hit.uid}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={() => {
                        navigate(hit.route);
                        onClose();
                      }}
                      className={`flex w-full items-start justify-between gap-3 rounded-xl px-3.5 py-3 text-left transition ${
                        isSelected
                          ? 'bg-teal-50/90 ring-1 ring-teal-500/40 dark:bg-teal-950/50 dark:ring-teal-400/30'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {hit.kind === 'ward-basic' && (
                            <ClipboardList className="h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                          )}
                          <span className="font-semibold text-slate-900 dark:text-slate-100">
                            {hit.title}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${hit.badgeBg} ${hit.badgeText}`}
                          >
                            {hit.badge}
                          </span>
                          {hit.year && (
                            <span className="rounded-full bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                              {hit.year}
                            </span>
                          )}
                        </div>

                        <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                          {hit.titleTh} — {hit.summary}
                        </p>

                        {/* Deep Match Snippet + Section Badge */}
                        {hit.snippet && hit.matchedSectionLabel && (
                          <div className="mt-2 rounded-lg border border-teal-200/80 bg-white/90 px-2.5 py-1.5 text-xs dark:border-teal-900/70 dark:bg-slate-950/70">
                            <div className="mb-0.5 flex flex-wrap items-center gap-1.5 text-[10px] font-bold text-teal-700 dark:text-teal-400">
                              <BookOpen className="h-3 w-3 shrink-0" />
                              <span>เจอใน: {hit.matchedSectionLabel}</span>
                              {hit.matchedSourceLabel && (
                                <span className="rounded bg-teal-100/80 px-1.5 py-0.2 text-[10px] dark:bg-teal-950">
                                  {hit.matchedSourceLabel}
                                </span>
                              )}
                              {hit.matchCount > 1 && (
                                <span className="text-slate-500 dark:text-slate-400">
                                  (+อีก {hit.matchCount - 1} หัวข้อ)
                                </span>
                              )}
                            </div>
                            <div className="line-clamp-2 leading-relaxed text-slate-700 dark:text-slate-200">
                              {hit.snippet.before}
                              <mark className="rounded bg-amber-200 px-0.5 font-semibold text-slate-950 dark:bg-amber-500/40 dark:text-amber-100">
                                {hit.snippet.match}
                              </mark>
                              {hit.snippet.after}
                            </div>
                          </div>
                        )}

                        {!hit.snippet && hit.drugs.length > 0 && (
                          <div className="mt-1.5 flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                            <Pill className="h-3 w-3 shrink-0" />
                            <span className="truncate">{hit.drugs.slice(0, 5).join(', ')}</span>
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
          <span>พบ {results.length} รายการ (ค้นหาลึกถึงเนื้อหาใน Guideline & Basic Ward Orders)</span>
          <span className="hidden sm:inline">↑↓ เลือก • Enter กระโดดไปหัวข้อ</span>
        </div>
      </div>
    </div>
  );
}
