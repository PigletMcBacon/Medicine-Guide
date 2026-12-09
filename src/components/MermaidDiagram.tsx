import { useEffect, useId, useState } from 'react';
import { GitBranch } from 'lucide-react';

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
    let cancelled = false;

    async function renderDiagram() {
      try {
        const mod = await loadMermaid();
        const mermaid = mod.default;
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: isDark ? 'dark' : 'base',
          fontFamily: "'IBM Plex Sans Thai', 'Inter', system-ui, sans-serif",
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
    <div className="my-4 overflow-hidden rounded-2xl border border-teal-200/80 bg-slate-50/70 dark:border-teal-900/60 dark:bg-slate-950/60">
      <div className="flex items-center justify-between gap-2 border-b border-teal-200/60 bg-teal-50/70 px-3.5 py-2 text-xs font-bold text-teal-800 dark:border-teal-900/50 dark:bg-teal-950/40 dark:text-teal-300">
        <span className="inline-flex items-center gap-1.5">
          <GitBranch className="h-3.5 w-3.5 shrink-0" />
          แผนผังช่วยวินิจฉัย / Clinical Algorithm (Flowchart)
        </span>
        <span className="text-[10px] font-medium text-teal-700/75 sm:hidden dark:text-teal-300/75">
          เลื่อนซ้าย-ขวาได้
        </span>
      </div>

      {error ? (
        <pre className="overflow-x-auto p-3.5 font-mono text-xs text-slate-600 dark:text-slate-300">
          {code}
        </pre>
      ) : svg ? (
        <div
          className="mermaid-svg-wrap overflow-x-auto p-4 [&_svg]:mx-auto [&_svg]:h-auto [&_svg]:max-w-full"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ) : (
        <div className="p-6 text-center text-xs text-slate-400">กำลังสร้างแผนผัง Flowchart...</div>
      )}
    </div>
  );
}
