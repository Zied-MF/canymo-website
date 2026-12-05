// French typography, applied at render time so the data stays plain:
// - non-breaking space (U+00A0) before ":" and "?"
// - non-breaking space after "n°" ("n° 1")
const NBSP = String.fromCharCode(0xa0) // U+00A0, explicit (no invisible char in source)

export function frenchTypo(text) {
  if (!text) return text
  return text
    .replace(/\s+([:?])/g, `${NBSP}$1`)
    .replace(/n°\s*(\d)/g, `n°${NBSP}$1`)
}

// Same rules for the <h2>/<h3> of an HTML string (article content).
// Only text segments between tags are touched, never tag attributes.
export function frenchTypoHeadings(html) {
  if (!html) return html
  return html.replace(/(<h[23][^>]*>)([\s\S]*?)(<\/h[23]>)/g, (_, open, inner, close) => {
    const fixed = inner
      .split(/(<[^>]+>)/)
      .map((part) => (part.startsWith('<') ? part : frenchTypo(part)))
      .join('')
    return open + fixed + close
  })
}
