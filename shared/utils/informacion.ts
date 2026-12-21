export const FORO_URL = 'https://foro.triatlonaguaverde.org/'
export const CONTACT_EMAIL = 'triatlonaguaverde@gmail.com'
export const WHATSAPP_NUMBER = '632 098 456'
export const WHATSAPP_URL = `https://wa.me/34${WHATSAPP_NUMBER.replace(/\s/g, '')}`
export const HAZTE_SOCIO = '/info#hazte-socio'

export const SOCIAL = [
  { label: 'Instagram', href: 'https://www.instagram.com/triatlonaguaverde/' },
  { label: 'Facebook', href: 'https://www.facebook.com/triaguaverde/' },
  { label: 'Twitter', href: 'https://x.com/triaguaverde' },
]

export const NAV_LINKS = [
  { label: 'El club', to: '/info' },
  { label: 'Noticias', to: '/blog' },
  { label: 'Mujer', to: '/mujer' },
  { label: 'Calendario', to: '/cal' },
  { label: 'Contacto', to: '/contacto' },
]

// Files are named YYYY-MM-DD-slug.md; `fecha` in the frontmatter overrides it
export function postDate(post: { stem: string; fecha?: string | Date }) {
  let y: number, m: number, d: number
  if (post.fecha) {
    const f = new Date(post.fecha)
    ;[y, m, d] = [f.getUTCFullYear(), f.getUTCMonth() + 1, f.getUTCDate()]
  } else {
    const match = post.stem.match(/(\d{4})-(\d{2})-(\d{2})/)
    if (!match) return null
    ;[y, m, d] = [Number(match[1]), Number(match[2]), Number(match[3])]
  }
  const date = new Date(y, m - 1, d)
  return {
    iso: `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`,
    label: date.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }),
  }
}

export const SITE_URL = 'https://triatlonaguaverde.org'
export const SITE_NAME = 'Triatlón Aguaverde'
export const SITE_DESCRIPTION =
  'Club Triatlón Aguaverde: tu club de triatlón en Madrid desde 2004. Entrenamientos de natación, carrera y ciclismo para todos los niveles y cuotas asequibles.'
export const DEFAULT_OG_IMAGE = '/og.jpg'

export function absoluteUrl(path: string) {
  return path.startsWith('http') ? path : `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`
}

// posts/2022-06-27-swimrun → /blog/2022-06-27-swimrun
export function postPath(post: { stem: string }) {
  return `/blog/${post.stem.replace(/^posts\//, '')}`
}

// Markdown → plain text, for meta descriptions and FAQ structured data
export function markdownToText(md: string) {
  return md
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/^#+\s*/gm, '')
    .replace(/[*_`>]/g, '')
    .replace(/\n{2,}/g, '\n')
    .trim()
}
