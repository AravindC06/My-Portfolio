/** True on static hosts (GitHub Pages): no API — use bundled content and a mailto contact form. */
export const IS_STATIC = import.meta.env.VITE_STATIC === 'true'

/** Router basename without the trailing slash ("/My-Portfolio" or ""). */
export const BASENAME = import.meta.env.BASE_URL.replace(/\/$/, '')

/** Prefix a public-folder path ("/projects/x.jpg") with the deploy base. */
export const asset = (path) => (path?.startsWith('/') ? `${BASENAME}${path}` : path)
