import { useMemo, useState } from 'react';
import { marked } from 'marked';
import DOMPurify from 'dompurify';
import {
  Activity,
  AlertOctagon,
  ClipboardCheck,
  HeartHandshake,
  LayoutGrid,
  Pill,
  Stethoscope,
  Table2,
} from 'lucide-react';
import { normalizeClinicalBold } from '../lib/markdownUtils';
import { MermaidDiagram } from './MermaidDiagram';

marked.setOptions({
  gfm: true,
  breaks: false,
});

interface ContentSegment {
  type: 'markdown' | 'mermaid';
  content: string;
}

type SubCardRole =
  | 'diag-summary'
  | 'immediate'
  | 'pharmacologic'
  | 'non-pharmacologic'
  | 'supportive'
  | 'monitoring'
  | 'default';

interface SubCardBlock {
  heading?: string;
  role: SubCardRole;
  segments: ContentSegment[];
}

interface ParsedHtmlPart {
  type: 'prose' | 'table';
  html: string;
  colCount: number;
}

function detectSubCardRole(heading: string): SubCardRole {
  if (/สรุปเกณฑ์วินิจฉัย|how\s*to\s*diagnose|diagnostic\s*summary/i.test(heading)) {
    return 'diag-summary';
  }
  if (/^\s*(?:\d+\.?\s*)?(immediate|ทำทันที|resuscitation|emergency\s*step)/i.test(heading)) {
    return 'immediate';
  }
  if (
    /^\s*(?:\d+\.?\s*)?(pharmacologic|การใช้ยา|drug\s*therapy|medication)/i.test(heading) &&
    !/non-pharmacologic/i.test(heading)
  ) {
    return 'pharmacologic';
  }
  if (/non-pharmacologic|procedure|หัตถการ|อาหาร|lifestyle/i.test(heading)) {
    return 'non-pharmacologic';
  }
  if (/^\s*(?:\d+\.?\s*)?(supportive|ประคับประคอง|fluid|prophylaxis)/i.test(heading)) {
    return 'supportive';
  }
  if (/monitoring|lab\s*follow|follow-up|ติดตาม|เฝ้าระวัง/i.test(heading)) {
    return 'monitoring';
  }
  return 'default';
}

function getSubCardMeta(role: SubCardRole): {
  containerClass: string;
  headerBorderClass: string;
  badgeClass: string;
  badgeLabel?: string;
  titleClass: string;
  Icon?: typeof AlertOctagon;
} {
  switch (role) {
    case 'diag-summary':
      return {
        containerClass:
          'rounded-xl sm:rounded-2xl border border-teal-300/90 bg-teal-50/70 px-3 py-3.5 sm:p-5 shadow-xs dark:border-teal-800/80 dark:bg-teal-950/35',
        headerBorderClass: 'border-teal-200/80 dark:border-teal-800/60',
        badgeClass: 'bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950',
        badgeLabel: 'HOW TO DIAGNOSE',
        titleClass: 'text-teal-950 dark:text-teal-100',
        Icon: Stethoscope,
      };
    case 'immediate':
      return {
        containerClass:
          'rounded-xl sm:rounded-2xl border border-rose-200/90 border-l-4 border-l-rose-500 bg-rose-50/45 px-3 py-3.5 sm:p-5 dark:border-rose-900/70 dark:border-l-rose-500 dark:bg-rose-950/25',
        headerBorderClass: 'border-rose-200/70 dark:border-rose-900/50',
        badgeClass: 'bg-rose-600 text-white',
        badgeLabel: '1. IMMEDIATE',
        titleClass: 'text-rose-950 dark:text-rose-100',
        Icon: AlertOctagon,
      };
    case 'pharmacologic':
      return {
        containerClass:
          'rounded-xl sm:rounded-2xl border border-emerald-200/90 border-l-4 border-l-emerald-600 bg-emerald-50/30 px-3 py-3.5 sm:p-5 dark:border-emerald-900/70 dark:border-l-emerald-500 dark:bg-emerald-950/20',
        headerBorderClass: 'border-emerald-200/70 dark:border-emerald-900/50',
        badgeClass: 'bg-emerald-700 text-white dark:bg-emerald-600',
        badgeLabel: '2. PHARMACOLOGIC',
        titleClass: 'text-emerald-950 dark:text-emerald-100',
        Icon: Pill,
      };
    case 'non-pharmacologic':
      return {
        containerClass:
          'rounded-xl sm:rounded-2xl border border-sky-200/90 border-l-4 border-l-sky-600 bg-sky-50/30 px-3 py-3.5 sm:p-5 dark:border-sky-900/70 dark:border-l-sky-500 dark:bg-sky-950/20',
        headerBorderClass: 'border-sky-200/70 dark:border-sky-900/50',
        badgeClass: 'bg-sky-700 text-white dark:bg-sky-600',
        badgeLabel: '3. NON-PHARMACOLOGIC',
        titleClass: 'text-sky-950 dark:text-sky-100',
        Icon: ClipboardCheck,
      };
    case 'supportive':
      return {
        containerClass:
          'rounded-xl sm:rounded-2xl border border-amber-200/90 border-l-4 border-l-amber-500 bg-amber-50/35 px-3 py-3.5 sm:p-5 dark:border-amber-900/70 dark:border-l-amber-500 dark:bg-amber-950/20',
        headerBorderClass: 'border-amber-200/70 dark:border-amber-900/50',
        badgeClass: 'bg-amber-600 text-white',
        badgeLabel: '4. SUPPORTIVE',
        titleClass: 'text-amber-950 dark:text-amber-100',
        Icon: HeartHandshake,
      };
    case 'monitoring':
      return {
        containerClass:
          'rounded-xl sm:rounded-2xl border border-indigo-200/90 border-l-4 border-l-indigo-500 bg-indigo-50/30 px-3 py-3.5 sm:p-5 dark:border-indigo-900/70 dark:border-l-indigo-400 dark:bg-indigo-950/20',
        headerBorderClass: 'border-indigo-200/70 dark:border-indigo-900/50',
        badgeClass: 'bg-indigo-600 text-white',
        badgeLabel: '5. MONITORING & F/U',
        titleClass: 'text-indigo-950 dark:text-indigo-100',
        Icon: Activity,
      };
    default:
      return {
        containerClass:
          'rounded-xl sm:rounded-2xl border border-slate-200/75 bg-slate-50/45 px-3 py-3.5 sm:p-5 dark:border-slate-800 dark:bg-slate-950/35',
        headerBorderClass: 'border-slate-200/80 dark:border-slate-800',
        badgeClass: '',
        titleClass: 'text-slate-900 dark:text-slate-100',
      };
  }
}

function splitMermaidSegments(markdown: string): ContentSegment[] {
  const segments: ContentSegment[] = [];
  const regex = /```mermaid\s*\r?\n([\s\S]*?)```/gi;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(markdown)) !== null) {
    if (match.index > lastIndex) {
      const before = markdown.slice(lastIndex, match.index).trim();
      if (before) segments.push({ type: 'markdown', content: before });
    }
    const diagramCode = match[1].trim();
    if (diagramCode) {
      segments.push({ type: 'mermaid', content: diagramCode });
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < markdown.length) {
    const rest = markdown.slice(lastIndex).trim();
    if (rest) segments.push({ type: 'markdown', content: rest });
  }

  return segments;
}

function splitIntoSubCards(markdown: string): SubCardBlock[] {
  const lines = markdown.split(/\r?\n/);
  const rawBlocks: Array<{ heading?: string; lines: string[] }> = [];
  let current: { heading?: string; lines: string[] } = { lines: [] };
  let inCodeFence = false;

  for (const line of lines) {
    const trimmed = line.trim();
    if (/^```/.test(trimmed)) {
      inCodeFence = !inCodeFence;
      current.lines.push(line);
      continue;
    }

    if (!inCodeFence) {
      const h3Match = line.match(/^###\s+(.+)$/);
      if (h3Match) {
        if (current.heading || current.lines.some((l) => l.trim() !== '')) {
          rawBlocks.push(current);
        }
        current = { heading: h3Match[1].trim(), lines: [] };
        continue;
      }
    }

    current.lines.push(line);
  }

  if (current.heading || current.lines.some((l) => l.trim() !== '')) {
    rawBlocks.push(current);
  }

  return rawBlocks.map((b) => {
    const body = b.lines.join('\n').trim();
    const role = b.heading ? detectSubCardRole(b.heading) : 'default';
    return {
      heading: b.heading,
      role,
      segments: body ? splitMermaidSegments(body) : [],
    };
  });
}

function splitAndEnhanceHtmlTables(sanitizedHtml: string): ParsedHtmlPart[] {
  if (typeof DOMParser === 'undefined') {
    return [{ type: 'prose', html: sanitizedHtml, colCount: 0 }];
  }

  const doc = new DOMParser().parseFromString(sanitizedHtml, 'text/html');
  const parts: ParsedHtmlPart[] = [];
  let proseBuffer = '';

  const flushProse = () => {
    if (proseBuffer.trim()) {
      parts.push({ type: 'prose', html: proseBuffer, colCount: 0 });
    }
    proseBuffer = '';
  };

  for (const node of Array.from(doc.body.childNodes)) {
    if (node.nodeType === Node.ELEMENT_NODE && (node as Element).tagName === 'TABLE') {
      flushProse();
      const table = node as HTMLTableElement;
      const headers = Array.from(table.querySelectorAll('thead th')).map((th) =>
        (th.textContent ?? '').trim(),
      );

      for (const tr of Array.from(table.querySelectorAll('tbody tr'))) {
        const cells = Array.from(tr.querySelectorAll('td'));
        cells.forEach((td, idx) => {
          if (headers[idx]) {
            td.setAttribute('data-label', headers[idx]);
          }
        });
      }

      parts.push({
        type: 'table',
        html: table.outerHTML,
        colCount: headers.length,
      });
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      proseBuffer += (node as Element).outerHTML;
    } else if (node.nodeType === Node.TEXT_NODE && node.textContent) {
      proseBuffer += node.textContent;
    }
  }

  flushProse();
  return parts;
}

function ResponsiveClinicalTable({
  tableHtml,
  colCount,
}: {
  tableHtml: string;
  colCount: number;
}) {
  const canUseCard = colCount >= 2;
  const [mobileView, setMobileView] = useState<'card' | 'table'>(
    canUseCard ? 'card' : 'table',
  );

  const wrapClass =
    mobileView === 'card' && canUseCard
      ? 'table-wrap table-card-mobile'
      : 'table-wrap table-scroll-mobile';

  return (
    <div className="my-3">
      {canUseCard && (
        <div className="mb-1.5 flex items-center justify-between gap-2 sm:hidden">
          <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
            {mobileView === 'card' ? 'มุมมองอ่านง่ายบนมือถือ' : 'เลื่อนซ้าย-ขวาเพื่อเทียบคอลัมน์'}
          </span>
          <div
            className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-900"
            role="group"
            aria-label="สลับรูปแบบตารางบนมือถือ"
          >
            <button
              type="button"
              onClick={() => setMobileView('card')}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition ${
                mobileView === 'card'
                  ? 'bg-teal-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <LayoutGrid className="h-3 w-3" />
              การ์ด
            </button>
            <button
              type="button"
              onClick={() => setMobileView('table')}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold transition ${
                mobileView === 'table'
                  ? 'bg-teal-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <Table2 className="h-3 w-3" />
              ตาราง
            </button>
          </div>
        </div>
      )}
      <div className={wrapClass} dangerouslySetInnerHTML={{ __html: tableHtml }} />
    </div>
  );
}

function MarkdownProseChunk({
  markdown,
  variant,
}: {
  markdown: string;
  variant: 'default' | 'danger';
}) {
  const parts = useMemo(() => {
    if (!markdown.trim()) return [];
    const normalized = normalizeClinicalBold(markdown);
    const rawHtml = marked.parse(normalized, { async: false }) as string;
    const cleanHtml = DOMPurify.sanitize(rawHtml, {
      ADD_ATTR: ['data-label'],
    });
    return splitAndEnhanceHtmlTables(cleanHtml);
  }, [markdown]);

  if (parts.length === 0) return null;

  return (
    <div className={`clinical-prose ${variant === 'danger' ? 'clinical-prose-danger' : ''}`}>
      {parts.map((part, idx) =>
        part.type === 'table' ? (
          <ResponsiveClinicalTable
            key={`tbl-${idx}`}
            tableHtml={part.html}
            colCount={part.colCount}
          />
        ) : (
          <div key={`prose-${idx}`} dangerouslySetInnerHTML={{ __html: part.html }} />
        ),
      )}
    </div>
  );
}

export function MarkdownRenderer({
  markdown,
  variant = 'default',
}: {
  markdown: string;
  variant?: 'default' | 'danger';
}) {
  const subCards = useMemo(() => splitIntoSubCards(markdown), [markdown]);

  if (subCards.length === 0) return null;

  return (
    <div className="space-y-3.5 sm:space-y-4">
      {subCards.map((block, bIdx) => {
        if (!block.heading) {
          return (
            <div key={`lead-${bIdx}`} className="space-y-3">
              {block.segments.map((seg, sIdx) =>
                seg.type === 'mermaid' ? (
                  <MermaidDiagram key={`mmd-${bIdx}-${sIdx}`} code={seg.content} />
                ) : (
                  <MarkdownProseChunk
                    key={`md-${bIdx}-${sIdx}`}
                    markdown={seg.content}
                    variant={variant}
                  />
                ),
              )}
            </div>
          );
        }

        const style = getSubCardMeta(block.role);
        const RoleIcon = style.Icon;

        return (
          <div key={`sub-${bIdx}`} className={style.containerClass}>
            <div
              className={`mb-3 flex flex-wrap items-center justify-between gap-2 border-b pb-2.5 ${style.headerBorderClass}`}
            >
              <div className="flex items-center gap-2">
                {RoleIcon && <RoleIcon className={`h-4 w-4 shrink-0 ${style.titleClass}`} />}
                <h3 className={`text-[15px] font-semibold tracking-tight ${style.titleClass}`}>
                  {block.heading}
                </h3>
              </div>
              {style.badgeLabel && (
                <span
                  className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wide ${style.badgeClass}`}
                >
                  {style.badgeLabel}
                </span>
              )}
            </div>

            <div className="space-y-3">
              {block.segments.map((seg, sIdx) =>
                seg.type === 'mermaid' ? (
                  <MermaidDiagram key={`mmd-${bIdx}-${sIdx}`} code={seg.content} />
                ) : (
                  <MarkdownProseChunk
                    key={`md-${bIdx}-${sIdx}`}
                    markdown={seg.content}
                    variant={variant}
                  />
                ),
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
