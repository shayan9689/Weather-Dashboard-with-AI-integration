/**
 * Levenshtein distance between two strings.
 */
function levenshtein(a: string, b: string): number {
  const an = a.length
  const bn = b.length
  const matrix: number[][] = Array(bn + 1)
  for (let i = 0; i <= bn; i++) matrix[i] = [i]
  for (let j = 0; j <= an; j++) matrix[0][j] = j
  for (let i = 1; i <= bn; i++) {
    for (let j = 1; j <= an; j++) {
      const cost = b[i - 1] === a[j - 1] ? 0 : 1
      matrix[i][j] = Math.min(
        matrix[i - 1][j - 1] + cost,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j] + 1
      )
    }
  }
  return matrix[bn][an]
}

/**
 * Normalize for comparison: lowercase, trim, collapse spaces.
 */
function normalize(s: string): string {
  return s.trim().toLowerCase().replace(/\s+/g, ' ')
}

/**
 * Suggest the closest city name from a list. Returns null if input is empty
 * or no close match (by distance threshold).
 */
export function suggestCity(input: string, cityList: string[]): string | null {
  const normalized = normalize(input)
  if (!normalized) return null
  if (cityList.some((c) => normalize(c) === normalized)) return null // exact match

  let best: { name: string; distance: number } | null = null
  const maxDistance = Math.min(4, Math.ceil(normalized.length / 2) + 1)

  for (const city of cityList) {
    const candidate = normalize(city)
    const d = levenshtein(normalized, candidate)
    if (d <= maxDistance && (!best || d < best.distance)) {
      best = { name: city, distance: d }
    }
  }
  return best ? best.name : null
}
