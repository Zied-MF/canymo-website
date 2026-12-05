// French typography: non-breaking space (U+00A0) before ":" and "?".
// Applied at render time (H1, <title>, og:title) so the data stays plain.
const NBSP = ' '

export function frenchTypo(text) {
  if (!text) return text
  return text.replace(/\s+([:?])/g, `${NBSP}$1`)
}
