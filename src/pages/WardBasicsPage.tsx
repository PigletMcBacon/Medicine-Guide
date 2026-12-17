import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Droplets,
  ExternalLink,
  HeartPulse,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Utensils,
  Wind,
} from 'lucide-react';
import { WARD_BASICS, type WardBasicModule } from '../data/wardBasics';
import { MarkdownRenderer } from '../components/MarkdownRenderer';
import { BackToTopButton } from '../components/BackToTopButton';

function ModuleIcon({ id, className = 'h-4 w-4' }: { id: string; className?: string }) {
  switch (id) {
    case 'electrolyte-orders':
    case 'iv-fluids':
      return <Droplets className={className} />;
    case 'blood-transfusion':
      return <HeartPulse className={className} />;
    case 'hospital-diets':
      return <Utensils className={className} />;
    case 'oxygen-therapy':
      return <Wind className={className} />;
    case 'symptom-orders':
      return <Stethoscope className={className} />;
    case 'prophylaxis':
      return <ShieldCheck className={className} />;
    default:
      return <ClipboardList className={className} />;
  }
}

export function WardBasicsPage() {
  const { moduleId } = useParams<{ moduleId?: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const current: WardBasicModule =
    WARD_BASICS.find((m) => m.slug === moduleId) ?? WARD_BASICS[0];

  const targetSection = searchParams.get('section');
  const [highlightSec, setHighlightSec] = useState<string | null>(null);

  useEffect(() => {
    if (!targetSection) {
      window.scrollTo({ top: 0 });
      setHighlightSec(null);
      return;
    }

    const timer = window.setTimeout(() => {
      const el = document.getElementById(`sec-${targetSection}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setHighlightSec(targetSection);
        window.setTimeout(() => setHighlightSec(null), 2200);
      }
    }, 80);

    return () => window.clearTimeout(timer);
  }, [current.slug, targetSection]);

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          to="/"
          className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-teal-700 dark:text-slate-400 dark:hover:text-teal-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          หน้าหลัก
        </Link>
        <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-bold text-teal-800 dark:bg-teal-950/60 dark:text-teal-300">
          <Sparkles className="h-3 w-3" />
          8 Basic Ward Order Modules
        </span>
      </div>

      <div>
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-teal-600 text-white shadow-xs">
            <ClipboardList className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Basic Ward Management & Orders
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              คู่มือสั่ง Order พื้นฐานบนหอผู้ป่วยสำหรับ Extern & Intern (แก้เกลือแร่, ให้เลือด, สารน้ำ, อาหาร BD, ออกซิเจน, ยา PRN, DVT/SUP)
            </p>
          </div>
        </div>
      </div>

      {/* 8-Module Selector Grid */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {WARD_BASICS.map((mod) => {
          const active = mod.slug === current.slug;
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => navigate(`/ward-basics/${mod.slug}`)}
              className={`flex items-start gap-2.5 rounded-2xl border p-3 text-left transition ${
                active
                  ? 'border-teal-600 bg-teal-50/90 shadow-xs dark:border-teal-500 dark:bg-teal-950/60'
                  : 'border-slate-200 bg-white hover:border-teal-400 dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <div
                className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                  active
                    ? 'bg-teal-600 text-white'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                <ModuleIcon id={mod.id} className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div
                  className={`truncate text-xs font-bold ${
                    active
                      ? 'text-teal-900 dark:text-teal-200'
                      : 'text-slate-900 dark:text-slate-100'
                  }`}
                >
                  {mod.shortLabel}
                </div>
                <div className="mt-0.5 line-clamp-1 text-[11px] text-slate-500 dark:text-slate-400">
                  {mod.category}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Module Header Card */}
      <header className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:rounded-3xl sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-800 dark:bg-teal-950/60 dark:text-teal-300">
            {current.category}
          </span>
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            IPD / ER / Ward Order
          </span>
        </div>
        <h2 className="mt-2.5 text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
          {current.title}
        </h2>
        <p className="mt-1 text-sm font-medium text-teal-700 dark:text-teal-400">
          {current.titleTh}
        </p>
        <p className="mt-2 max-w-[72ch] text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {current.summary}
        </p>
      </header>

      {/* Sticky Section Jump Strip */}
      {current.sections.length > 1 && (
        <div className="sticky top-[57px] z-20 -mx-2.5 border-b border-slate-200/90 bg-slate-50/95 px-2.5 py-2 backdrop-blur-md sm:-mx-4 sm:px-4 dark:border-slate-800/90 dark:bg-slate-950/95">
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto sm:flex-wrap sm:overflow-visible">
            {current.sections.map((sec) => (
              <button
                key={`jump-${sec.id}`}
                type="button"
                onClick={() => {
                  const el = document.getElementById(`sec-${sec.id}`);
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="shrink-0 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-teal-500 hover:text-teal-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-teal-300"
              >
                {sec.heading}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Module Sections */}
      <div className="space-y-4 sm:space-y-5">
        {current.sections.map((sec) => {
          const isHighlighted = highlightSec === sec.id;
          return (
            <section
              key={sec.id}
              id={`sec-${sec.id}`}
              className={`scroll-mt-32 rounded-xl border bg-white p-3.5 shadow-xs transition-all sm:rounded-2xl sm:p-6 dark:bg-slate-900 ${
                isHighlighted
                  ? 'section-jump-highlight border-teal-500 ring-2 ring-teal-500/40'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-3 dark:border-slate-800">
                <div className="flex flex-wrap items-center gap-2">
                  <ModuleIcon id={current.id} className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                    {sec.heading}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-teal-200 bg-teal-50 px-2 py-0.5 text-[10px] font-bold text-teal-800 dark:border-teal-800/80 dark:bg-teal-950/50 dark:text-teal-300">
                  <CheckCircle2 className="h-3 w-3" />
                  Ward Order Reference
                </span>
              </div>

              <MarkdownRenderer markdown={sec.markdown} />
            </section>
          );
        })}
      </div>

      {/* Primary References */}
      {current.sources.length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
            <BookOpen className="h-4 w-4 text-teal-600 dark:text-teal-400" />
            แหล่งอ้างอิงมาตรฐาน (Primary References)
          </h3>
          <ul className="space-y-2 text-xs">
            {current.sources.map((src, idx) => (
              <li
                key={idx}
                className="flex flex-col gap-2 rounded-xl border border-slate-100 bg-slate-50/70 p-3 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-950/50"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded bg-teal-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-teal-800 dark:bg-teal-950 dark:text-teal-300">
                      {src.label}
                    </span>
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      {src.title}
                    </span>
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                    {src.org} • {src.year}
                  </div>
                </div>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-teal-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-teal-700 transition hover:bg-teal-50 dark:border-teal-800 dark:bg-slate-900 dark:text-teal-300"
                >
                  ตรวจสอบต้นฉบับ
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
      <BackToTopButton />
    </div>
  );
}
