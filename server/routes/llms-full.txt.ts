// The whole site as one Markdown file, for language models
export default defineEventHandler(async (event) => {
  const { club, faq, features, entrenadores, patrocinadores, posts } = await loadSiteContent(event)

  const text = `# ${SITE_NAME}

${SUMMARY}

Web: ${SITE_URL}

## Contacto

${CONTACT_LINES.join('\n')}

## El club

${club?.intro ?? ''}

### Qué ofrecemos

${club?.ofrecemos.map((o) => `- ${o}`).join('\n') ?? ''}

### Hazte socio

${club?.cuotas_intro ?? ''}

${club?.cuotas.map((c) => `- **${c.nombre}: ${c.precio}.** ${c.detalle}`).join('\n') ?? ''}

## Mucho más que triatlón

${features.map((f) => `- **${f.title}.** ${f.description}`).join('\n')}

## Entrenadores

De alto prestigio nacional y con las titulaciones que exige la Federación Española de Triatlón.

${entrenadores.map((e) => `- **${e.nombre}:** ${e.descripcion}`).join('\n')}

## Triatlón en femenino

Sea cual sea tu edad y tu nivel, Aguaverde es el club que estabas buscando. Hacemos entrenamientos y quedadas para todos los niveles, y competimos solas o en equipo: competiciones individuales y por equipos, Campeonatos Regionales y Campeonatos de España. Más información: ${SITE_URL}/mujer

## Preguntas frecuentes

${faq.map((f) => `### ${f.pregunta}\n\n${markdownToText(f.rawbody)}\n\nMás: ${SITE_URL}/info#${f.pagina}`).join('\n\n')}

## Noticias

${posts
  .map((p) => {
    const meta = [postDate(p)?.label, p.lugar].filter(Boolean).join(', ')
    return `### ${p.title}\n\n${meta ? `${meta}. ` : ''}${absoluteUrl(postPath(p))}\n\n${markdownToText(p.rawbody)}`
  })
  .join('\n\n')}

## Patrocinadores

${patrocinadores.map((p) => `- ${p.nombre}: ${p.url}`).join('\n')}
`
  return textResponse(event, text)
})
