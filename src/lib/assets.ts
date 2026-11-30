const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefixes public asset paths with the configured GitHub Pages basePath. */
export function assetPath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${basePath}${normalized}`;
}
