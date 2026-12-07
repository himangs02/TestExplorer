export type SchoolMessageRole = 'principal' | 'director' | 'other'

/**
 * Normalizes a stored message role to one of the supported values.
 * Defaults to 'principal' for legacy records.
 */
export function normalizeMessageRole(role?: string | null): SchoolMessageRole {
  if (role === 'director' || role === 'other') {
    return role
  }
  return 'principal'
}

/**
 * Returns the heading displayed under the uploaded photo on the school page.
 * Preserves "Principal's Desk" when the role is principal.
 */
export function getSchoolMessageTitle(
  role?: string | null,
  customRole?: string | null
): string {
  const normalized = normalizeMessageRole(role)

  if (normalized === 'principal') {
    return "Principal's Desk"
  }

  if (normalized === 'director') {
    return "Director's Message"
  }

  const trimmed = customRole?.trim()
  if (!trimmed) {
    return 'Leadership Message'
  }

  if (/\b(message|desk)\s*$/i.test(trimmed)) {
    return trimmed
  }

  return `${trimmed}'s Message`
}

/**
 * Returns a short role label (e.g. "Principal", "Director", "Board Member")
 * for form labels and image alt text.
 */
export function getSchoolMessageRoleLabel(
  role?: string | null,
  customRole?: string | null
): string {
  const normalized = normalizeMessageRole(role)

  if (normalized === 'director') return 'Director'
  if (normalized === 'other') return customRole?.trim() || 'Author'
  return 'Principal'
}
