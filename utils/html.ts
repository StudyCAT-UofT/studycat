// Elements that start a new line when rendered: a space is inserted after each so their text
// does not run into the next element's text once the tags are removed
const BLOCK_SELECTOR = [
  'address',
  'article',
  'aside',
  'blockquote',
  'br',
  'dd',
  'div',
  'dl',
  'dt',
  'figcaption',
  'figure',
  'footer',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'header',
  'hr',
  'li',
  'ol',
  'p',
  'pre',
  'section',
  'table',
  'td',
  'th',
  'tr',
  'ul',
].join(',')

/**
 * Converts question HTML (stem, option, justification) into plain text:
 * tags removed, entities decoded, whitespace collapsed.
 * The result is text, not HTML: render it as a React child, never as HTML.
 */
export function htmlToPlainText(html: string | null | undefined): string {
  if (!html) return ''

  // No DOM during server rendering: strip tags only (entities stay encoded)
  if (typeof DOMParser === 'undefined') {
    return html
      .replace(/<[^>]*>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
  }

  // DOMParser builds an inert document: scripts do not run and images do not load
  const doc = new DOMParser().parseFromString(html, 'text/html')
  doc.body.querySelectorAll('script, style, template').forEach((el) => el.remove())
  doc.body.querySelectorAll(BLOCK_SELECTOR).forEach((el) => el.after(' '))
  return (doc.body.textContent ?? '').replace(/\s+/g, ' ').trim()
}

/**
 * Plain text of question HTML, cut to at most maxLength characters with an ellipsis.
 */
export function plainTextExcerpt(html: string | null | undefined, maxLength: number): string {
  const text = htmlToPlainText(html)
  return text.length > maxLength ? `${text.slice(0, maxLength).trimEnd()}…` : text
}
