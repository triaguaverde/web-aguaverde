// https://llmstxt.org: a short, link-rich summary of the site for language models
export default defineEventHandler(async (event) => {
  const { club, faq, posts } = await loadSiteContent(event)

  const text = `# ${SITE_NAME}

${SUMMARY}

El Club Triatlón Aguaverde es un club de triatlón de Madrid (España), activo desde 2004 y afiliado a la Federación Madrileña de Triatlón. Entrena natación, carrera a pie y ciclismo para todos los niveles, del supersprint al Ironman, y compite en triatlón, duatlón, acuatlón, swimrun, atletismo y travesías. Tiene un grupo femenino activo. Se puede ser socio viviendo fuera de Madrid.

${club?.cuotas.length ? `Cuotas: ${club.cuotas.map((c) => `${c.nombre}: ${c.precio}`).join('; ')}.` : ''}

Contacto:
${CONTACT_LINES.join('\n')}

## Páginas

- [Inicio](${SITE_URL}/): presentación del club, cómo entrena, entrenadores y últimas noticias
- [El club](${SITE_URL}/info): qué ofrece el club, cuotas para hacerse socio y preguntas frecuentes
- [Triatlón en femenino](${SITE_URL}/mujer): el grupo de mujeres del club
- [Calendario](${SITE_URL}/cal): entrenamientos y competiciones (Google Calendar del club)
- [Contacto](${SITE_URL}/contacto): WhatsApp y email
- [Noticias](${SITE_URL}/blog): resultados y crónicas de competiciones

## Preguntas frecuentes

${faq.map((f) => `- [${f.pregunta}](${SITE_URL}/info#${f.pagina})`).join('\n')}

## Noticias

${posts.map((p) => `- [${p.title}](${absoluteUrl(postPath(p))})${postDate(p) ? `: ${postDate(p)!.label}` : ''}`).join('\n')}

## Optional

- [Texto completo del sitio](${SITE_URL}/llms-full.txt): todo el contenido de la web en un solo archivo
`
  return textResponse(event, text)
})
