import type { H3Event } from 'h3'

// Shared by /llms.txt (index) and /llms-full.txt (everything in one file)
export async function loadSiteContent(event: H3Event) {
  const [club, faq, features, entrenadores, patrocinadores, posts] = await Promise.all([
    queryCollection(event, 'club').first(),
    queryCollection(event, 'paginas').order('orden', 'ASC').all(),
    queryCollection(event, 'features').order('orden', 'ASC').all(),
    queryCollection(event, 'entrenadores').all(),
    queryCollection(event, 'patrocinadores').all(),
    queryCollection(event, 'posts').order('stem', 'DESC').all(),
  ])
  return { club, faq, features, entrenadores, patrocinadores, posts }
}

export const CONTACT_LINES = [
  `- WhatsApp: ${WHATSAPP_NUMBER} (${WHATSAPP_URL})`,
  `- Email: ${CONTACT_EMAIL}`,
  `- Foro del club: ${FORO_URL}`,
  ...SOCIAL.map((s) => `- ${s.label}: ${s.href}`),
]

export const SUMMARY = `> ${SITE_DESCRIPTION}`

export function textResponse(event: H3Event, text: string) {
  setHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return text.replace(/\n{3,}/g, '\n\n').trim() + '\n'
}
