import { useMemo } from 'react';
import { marked } from 'marked';
import DOMPurify from 'dompurify';

marked.setOptions({
  gfm: true,
  breaks: false,
});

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
    const wrappedTables = rawHtml
      .replaceAll('<table>', '<div class="table-wrap"><table>')
      .replaceAll('</table>', '</table></div>');
    return DOMPurify.sanitize(wrappedTables);
  }, [markdown]);

  if (!html) return null;

  return (
    <div
      className={`clinical-prose ${variant === 'danger' ? 'clinical-prose-danger' : ''}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
