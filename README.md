# web-aguaverde

Web del Club Triatlón Aguaverde ([triatlonaguaverde.org](https://triatlonaguaverde.org)). Nuxt 4 + Nuxt Content 3 + Tailwind CSS 4, generada como sitio estático y editable con Decap CMS en `/admin`.

## Requisitos

Node 22.5 o superior (ver `.nvmrc`). Nuxt Content usa el conector SQLite nativo de Node.

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # sitio estático en .output/public
npm run preview
```

## Estructura

| Ruta | Qué es |
|---|---|
| `app/pages/` | `/`, `/info` (El club), `/blog` (Noticias), `/mujer`, `/cal`, `/contacto` |
| `app/components/` | Cabecera, pie, banda "Ven a entrenar", calendario, aviso de cookies |
| `shared/utils/informacion.ts` | Enlaces de la cabecera, email, WhatsApp, foro, redes |
| `app/assets/css/main.css` | Colores, tipografías (Barlow / Barlow Condensed) y botones |
| `content/club.yml` | Texto de El club, "Qué ofrecemos" y cuotas |
| `content/paginas/` | Preguntas frecuentes de El club (`pagina` es el ancla: `/info#natacion`) |
| `content/posts/` | Noticias (`AAAA-MM-DD-titulo.md` → `/blog/AAAA-MM-DD-titulo`; `fecha` y `lugar` opcionales) |
| `content/features/`, `entrenadores/`, `patrocinadores/` | Bloques de la home |
| `content.config.ts` | Esquema de cada colección |
| `public/admin/` | Decap CMS |
| `public/img/` | Imágenes subidas desde el CMS |

Las URLs antiguas de información (`/natacion`, `/precios`…) redirigen a su pregunta en `/info` (`routeRules` en `nuxt.config.ts`).

El calendario lee en el navegador el Google Calendar público del club y deduce la disciplina por el título del evento (natación, ciclismo, running; triatlones y duatlones cuentan como competición). La clave está en `nuxt.config.ts` (`runtimeConfig.public`) y se puede sobrescribir con `NUXT_PUBLIC_GOOGLE_CALENDAR_KEY`.

## SEO y LLMs

- Cada página define título, descripción, URL canónica y tarjetas para redes con `usePageSeo` (`app/composables/usePageSeo.ts`). La imagen por defecto para compartir es `public/og.jpg` (1200×630).
- Datos estructurados (schema.org, JSON-LD): el club (`SportsOrganization`) en todas las páginas, `FAQPage` en `/info` y `NewsArticle` en cada noticia.
- `/sitemap.xml`, `/llms.txt` y `/llms-full.txt` se generan desde el contenido en cada build (`server/routes/`), así que se actualizan solos al publicar desde el CMS. `public/robots.txt` apunta al sitemap.
- Las URLs antiguas (`/natacion`…) devuelven 301 en Netlify (`netlify.toml`).

## Despliegue

`netlify.toml` ejecuta `npm run generate` y publica `.output/public` con Node 22. El CMS usa Netlify Identity + Git Gateway sobre `master`.
