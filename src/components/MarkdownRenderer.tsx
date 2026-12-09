import { useMemo } from 'react';
import { marked } from 'marked';
import DOMPurify from 'dompurify';
import { MermaidDiagram } from './MermaidDiagram';

marked.setOptions({
  gfm: true,
  breaks: false,
});

interface ContentSegment {
  type: 'markdown' | 'mermaid';
  content: string;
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

function enhanceTablesWithLabels(rawHtml: string): string {
  if (typeof DOMParser === 'undefined') {
    return rawHtml
      .replaceAll('<table>', '<div class="table-wrap"><table>')
      .replaceAll('</table>', '</table></div>');
  }

  const doc = new DOMParser().parseFromString(rawHtml, 'text/html');
  const tables = Array.from(doc.querySelectorAll('table'));

  for (const table of tables) {
    const headers = Array.from(table.querySelectorAll('thead th')).map((th) =>
      (th.textContent ?? '').trim(),
    );

    const bodyRows = Array.from(table.querySelectorAll('tbody tr'));
    for (const tr of bodyRows) {
      const cells = Array.from(tr.querySelectorAll('td'));
      cells.forEach((td, idx) => {
        if (headers[idx]) {
          td.setAttribute('data-label', headers[idx]);
        }
      });
    }

    const wrap = doc.createElement('div');
    wrap.className = headers.length >= 3 ? 'table-wrap table-card-mobile' : 'table-wrap';
    table.parentNode?.insertBefore(wrap, table);
    wrap.appendChild(table);
  }

  return doc.body.innerHTML;
}

function MarkdownProseChunk({
  markdown,
  variant,
}: {
  markdown: string;
  variant: 'default' | 'danger';
}) {
  const html = useMemo(() => {
    if (!markdown.trim()) return '';
    const rawHtml = marked.parse(markdown, { async: false }) as string;
    const enhanced = enhanceTablesWithLabels(rawHtml);
    return DOMPurify.sanitize(enhanced, {
      ADD_ATTR: ['data-label'],
    });
  }, [markdown]);

  if (!html) return null;

  return (
    <div
      className={`clinical-prose ${variant === 'danger' ? 'clinical-prose-danger' : ''}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export function MarkdownRenderer({
  markdown,
  variant = 'default',
}: {
  markdown: string;
  variant?: 'default' | 'danger';
}) {
  const segments = useMemo(() => splitMermaidSegments(markdown), [markdown]);

  if (segments.length === 0) return null;

  return (
    <div className="space-y-3">
      {segments.map((seg, idx) =>
        seg.type === 'mermaid' ? (
          <MermaidDiagram key={`mmd-${idx}`} code={seg.content} />
        ) : (
          <MarkdownProseChunk key={`md-${idx}`} markdown={seg.content} variant={variant} />
        ),
      )}
    </div>
  );
}
