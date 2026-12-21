// Every public page, prerendered at build time (see nitro.prerender.routes)
const PAGES = ['/', '/info', '/blog', '/mujer', '/cal', '/contacto']

export default defineEventHandler(async (event) => {
  const posts = await queryCollection(event, 'posts').order('stem', 'DESC').all()
  const urls = [
    ...PAGES.map((path) => ({ loc: absoluteUrl(path), lastmod: undefined as string | undefined })),
    ...posts.map((post) => ({ loc: absoluteUrl(postPath(post)), lastmod: postDate(post)?.iso })),
  ]
  const body = urls
    .map(
      (u) =>
        `  <url><loc>${encodeURI(u.loc)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`,
    )
    .join('\n')

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`
})
