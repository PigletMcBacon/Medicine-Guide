import { useMemo } from 'react';
import { marked } from 'marked';
import DOMPurify from 'dompurify';

marked.setOptions({
  gfm: true,
  breaks: false,
});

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

export function MarkdownRenderer({
  markdown,
  variant = 'default',
}: {
  markdown: string;
  variant?: 'default' | 'danger';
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
