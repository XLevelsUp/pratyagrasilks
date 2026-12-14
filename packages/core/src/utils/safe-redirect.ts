// Returns raw only if it is a same-site path (blocks open redirects), else fallback
export function safeRedirectPath(raw: string | null | undefined, fallback: string): string {
    if (!raw) return fallback;
    if (!raw.startsWith('/')) return fallback;
    if (raw.startsWith('//') || raw.startsWith('/\\')) return fallback;
    return raw;
}
