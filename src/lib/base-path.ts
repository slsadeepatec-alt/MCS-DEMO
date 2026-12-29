const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/**
 * Prefixes root-relative asset paths (e.g. "/images/...") with the configured
 * Next.js basePath when deploying to a subdirectory such as GitHub Pages.
 */
export function withBasePath(src: string): string {
  if (!src || !BASE_PATH) return src;
  if (
    src.startsWith('/') &&
    !src.startsWith('//') &&
    !src.startsWith(`${BASE_PATH}/`)
  ) {
    return `${BASE_PATH}${src}`;
  }
  return src;
}
