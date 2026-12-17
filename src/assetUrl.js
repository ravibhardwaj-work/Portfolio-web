// Vite rewrites HTML and CSS automatically. Apply its base to file paths from React data too.
export function assetUrl(path) {
  // Leave external URLs, including protocol-relative links, unchanged.
  if (!path?.startsWith('/') || path.startsWith('//')) return path

  // Replace the leading slash with the current site's base directory.
  return import.meta.env.BASE_URL + path.slice(1)
}
