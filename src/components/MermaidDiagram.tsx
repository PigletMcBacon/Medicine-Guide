import { useEffect, useId, useState } from 'react';
import { ChevronDown, ChevronUp, GitBranch, Maximize2, Minus, Plus, X } from 'lucide-react';

let mermaidLoader: Promise<typeof import('mermaid')> | null = null;

function loadMermaid() {
  if (!mermaidLoader) {
    mermaidLoader = import('mermaid');
  }
  return mermaidLoader;
}

function getIsDark(): boolean {
  if (typeof document === 'undefined') return false;
  return document.documentElement.classList.contains('dark');
}

export function MermaidDiagram({ code }: { code: string }) {
  const reactId = useId();
  const safeId = `mmd-${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const [svg, setSvg] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [isDark, setIsDark] = useState<boolean>(getIsDark);
  const [collapsed, setCollapsed] = useState<boolean>(false);
  const [zoomOpen, setZoomOpen] = useState<boolean>(false);
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const observer = new MutationObserver(() => {
      setIsDark(getIsDark());
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!zoomOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setZoomOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomOpen]);

  useEffect(() => {
    let cancelled = false;

    async function renderDiagram() {
      try {
        const mod = await loadMermaid();
        const mermaid = mod.default;
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: isDark ? 'dark' : 'base',
          fontFamily: "'Noto Sans Thai', 'Inter', system-ui, sans-serif",
          flowchart: {
            useMaxWidth: true,
            htmlLabels: true,
            curve: 'basis',
            nodeSpacing: 36,
            rankSpacing: 42,
            padding: 12,
          },
          themeVariables: isDark
            ? {
                primaryColor: '#134e4a',
                primaryTextColor: '#f8fafc',
                primaryBorderColor: '#2dd4bf',
                lineColor: '#94a3b8',
                secondaryColor: '#1e293b',
                tertiaryColor: '#0f172a',
                fontSize: '13px',
              }
            : {
                primaryColor: '#f0fdfa',
                primaryTextColor: '#0f172a',
                primaryBorderColor: '#0d9488',
                lineColor: '#475569',
                secondaryColor: '#f8fafc',
                tertiaryColor: '#ffffff',
                fontSize: '13px',
              },
        });

        const uniqueRenderId = `${safeId}-${isDark ? 'd' : 'l'}-${Date.now()}`;
        const { svg: renderedSvg } = await mermaid.render(uniqueRenderId, code.trim());
        if (!cancelled) {
          setSvg(renderedSvg);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Diagram render error');
          setSvg('');
        }
      }
    }

    renderDiagram();
    return () => {
      cancelled = true;
    };
  }, [code, isDark, safeId]);

  return (
    <>
      <div className="my-4 overflow-hidden rounded-xl border border-teal-200/80 bg-slate-50/70 sm:rounded-2xl dark:border-teal-900/60 dark:bg-slate-950/60">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-teal-200/60 bg-teal-50/70 px-3 py-2 text-xs font-semibold text-teal-800 dark:border-teal-900/50 dark:bg-teal-950/40 dark:text-teal-300">
          <span className="inline-flex items-center gap-1.5">
            <GitBranch className="h-3.5 w-3.5 shrink-0" />
            แผนผังช่วยตัดสินใจ (Flowchart)
          </span>
          <div className="flex items-center gap-1.5">
            {svg && !error && (
              <button
                type="button"
                onClick={() => {
                  setZoomLevel(1);
                  setZoomOpen(true);
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-teal-300/80 bg-white/90 px-2 py-1 text-[11px] font-semibold text-teal-800 transition hover:bg-white dark:border-teal-700 dark:bg-slate-900 dark:text-teal-200 dark:hover:bg-slate-800"
                aria-label="ขยายแผนผังเต็มจอ"
              >
                <Maximize2 className="h-3 w-3" />
                <span>ขยาย</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setCollapsed((prev) => !prev)}
              className="inline-flex items-center gap-1 rounded-lg border border-teal-300/80 bg-white/90 px-2 py-1 text-[11px] font-semibold text-teal-800 transition hover:bg-white dark:border-teal-700 dark:bg-slate-900 dark:text-teal-200 dark:hover:bg-slate-800"
              aria-expanded={!collapsed}
              aria-label={collapsed ? 'แสดงแผนผัง' : 'พับเก็บแผนผัง'}
            >
              {collapsed ? (
                <>
                  <ChevronDown className="h-3 w-3" />
                  <span>แสดงแผนผัง</span>
                </>
              ) : (
                <>
                  <ChevronUp className="h-3 w-3" />
                  <span>พับเก็บ</span>
                </>
              )}
            </button>
          </div>
        </div>

        {!collapsed && (
          <>
            {error ? (
              <pre className="overflow-x-auto p-3.5 font-mono text-xs text-slate-600 dark:text-slate-300">
                {code}
              </pre>
            ) : svg ? (
              <div
                className="mermaid-svg-wrap overflow-x-auto p-3 sm:p-4 [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:max-w-full"
                dangerouslySetInnerHTML={{ __html: svg }}
              />
            ) : (
              <div className="p-6 text-center text-xs text-slate-400">
                กำลังสร้างแผนผัง Flowchart...
              </div>
            )}
          </>
        )}
      </div>

      {zoomOpen && svg && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-slate-950/85 backdrop-blur-xs"
          onClick={() => setZoomOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="ขยายแผนผังช่วยตัดสินใจเต็มจอ"
        >
          <div
            className="flex items-center justify-between gap-3 border-b border-slate-800 bg-slate-900 px-4 py-3 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 text-xs font-semibold sm:text-sm">
              <GitBranch className="h-4 w-4 text-teal-400" />
              <span>Flowchart (เต็มจอ)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setZoomLevel((z) => Math.max(0.75, +(z - 0.25).toFixed(2)))}
                className="rounded-lg border border-slate-700 bg-slate-800 p-1.5 text-slate-200 hover:bg-slate-700"
                aria-label="ย่อแผนผัง"
              >
                <Minus className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoomLevel(1)}
                className="min-w-[54px] rounded-lg border border-slate-700 bg-slate-800 px-2 py-1 text-center font-mono text-xs font-semibold text-slate-200 hover:bg-slate-700"
                title="รีเซ็ตขนาด"
              >
                {Math.round(zoomLevel * 100)}%
              </button>
              <button
                type="button"
                onClick={() => setZoomLevel((z) => Math.min(2.25, +(z + 0.25).toFixed(2)))}
                className="rounded-lg border border-slate-700 bg-slate-800 p-1.5 text-slate-200 hover:bg-slate-700"
                aria-label="ขยายแผนผัง"
              >
                <Plus className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                className="ml-2 rounded-lg bg-slate-800 p-1.5 text-slate-200 hover:bg-slate-700"
                aria-label="ปิดหน้าต่างขยายแผนผัง"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            className="flex-1 overflow-auto p-4 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="mx-auto inline-block min-w-full rounded-2xl bg-white p-4 shadow-xl dark:bg-slate-900 [&_svg]:mx-auto"
              style={{
                transform: `scale(${zoomLevel})`,
                transformOrigin: 'top left',
              }}
              dangerouslySetInnerHTML={{ __html: svg }}
            />
          </div>
        </div>
      )}
    </>
  );
}
