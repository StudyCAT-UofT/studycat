// A relative path: URL-safe segments separated by "/", optionally starting with "./" or "../"
const RELATIVE_PATH = /^(\.{1,2}\/)*[\w.~%+-]+(\/[\w.~%+-]+)*$/
// The last segment of a path has a file extension, e.g. "fig1.png"
const HAS_EXTENSION = /\.[A-Za-z0-9]+$/

/**
 * Returns the figure URL to display, or null when the value is not a usable image location.
 *
 * Accepted values:
 * - absolute http(s) URLs, e.g. "https://example.com/fig.png"
 * - data:image URLs
 * - root-relative paths, e.g. "/images/fig.png" or "/api/figures/12"
 * - relative paths to a file, e.g. "images/fig.png" or "./fig.png"
 *
 * Anything else, such as placeholder text like "[none]", "none" or "N/A", returns null.
 */
export function getDisplayableFigureUrl(value: string | null | undefined): string | null {
    if (typeof value !== 'string') return null
    const trimmed = value.trim()
    if (trimmed.length === 0) return null

    if (/^[a-z][a-z0-9+.-]*:/i.test(trimmed)) {
        if (/^data:image\//i.test(trimmed)) return trimmed
        try {
            const url = new URL(trimmed)
            return url.protocol === 'http:' || url.protocol === 'https:' ? trimmed : null
        } catch {
            return null
        }
    }

    if (trimmed.startsWith('/')) {
        // Root-relative path, or a protocol-relative URL ("//host/fig.png")
        return /\s/.test(trimmed) ? null : trimmed
    }

    return RELATIVE_PATH.test(trimmed) && HAS_EXTENSION.test(trimmed) ? trimmed : null
}
