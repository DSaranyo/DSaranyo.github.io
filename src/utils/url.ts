/**
 * Safely validates external links and normalizes local /uploads/ media paths
 * against Vite's configured base URL.
 */
export function isValidExternalUrl(url?: string): boolean {
  if (!url || !url.trim()) return false;
  const trimmed = url.trim();
  if (trimmed.includes('USERNAME') || trimmed.includes('example.edu')) {
    return false;
  }
  return /^https?:\/\//i.test(trimmed);
}

export function isConfiguredLink(url?: string): boolean {
  if (!url || !url.trim()) return false;
  return /^https?:\/\//i.test(url.trim());
}

export function resolveAssetUrl(path?: string): string {
  if (!path || !path.trim()) return '';
  const trimmed = path.trim();
  if (/^https?:\/\//i.test(trimmed) || trimmed.startsWith('data:')) {
    return trimmed;
  }
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = trimmed.startsWith('/') ? trimmed.slice(1) : trimmed;
  return `${normalizedBase}${normalizedPath}`;
}

export function formatDoiUrl(doi?: string): string {
  if (!doi || !doi.trim()) return '';
  const trimmed = doi.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://doi.org/${trimmed}`;
}

export function hasTemplateFlag(items: Array<{ isTemplate?: boolean }>): boolean {
  return items.some((item) => Boolean(item.isTemplate));
}
