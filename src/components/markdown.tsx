import { useMemo } from 'react'

/**
 * Minimal markdown-like renderer: supports headings, bold, italic,
 * inline code, and line breaks. Keeps output safe (no raw HTML).
 */
export function Markdown({ content }: { content: string }) {
  const html = useMemo(() => renderMarkdown(content), [content])
  return <div className="space-y-2 text-sm" dangerouslySetInnerHTML={{ __html: html }} />
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function renderInline(text: string): string {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code class="rounded bg-muted px-1 py-0.5 text-xs">$1</code>')
}

function renderMarkdown(content: string): string {
  const lines = content.split('\n')
  const blocks: string[] = []
  let listItems: string[] = []

  const flushList = () => {
    if (listItems.length) {
      blocks.push(`<ul class="list-disc pl-5 space-y-1">${listItems.join('')}</ul>`)
      listItems = []
    }
  }

  for (const rawLine of lines) {
    const line = rawLine.replace(/\s+$/, '')
    if (line.startsWith('### ')) {
      flushList()
      blocks.push(`<h4 class="font-semibold">${renderInline(line.slice(4))}</h4>`)
    } else if (line.startsWith('## ')) {
      flushList()
      blocks.push(`<h3 class="font-semibold text-base">${renderInline(line.slice(3))}</h3>`)
    } else if (line.startsWith('# ')) {
      flushList()
      blocks.push(`<h2 class="font-bold text-lg">${renderInline(line.slice(2))}</h2>`)
    } else if (line.startsWith('- ') || line.startsWith('* ')) {
      listItems.push(`<li>${renderInline(line.slice(2))}</li>`)
    } else if (line.trim() === '') {
      flushList()
    } else {
      flushList()
      blocks.push(`<p>${renderInline(line)}</p>`)
    }
  }
  flushList()

  return blocks.join('\n')
}
