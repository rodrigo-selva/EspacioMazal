# Espacio Mazal · web

Web de Espacio Mazal (peluquería y Hair Spa, Murcia). Hecha con **Astro** (rápida y segura, sin base de datos), editable con **Decap CMS** y alojada en **Netlify** (HTTPS gratis).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera /dist
```

## Antes de publicar (pendiente)

- [x] **Tipografías**: Brown Sugar y Moontime ya están en `public/fonts/` (copiadas de la web actual).
- [ ] **Fotos**: logo definitivo, portada, peluquería, hair spa, local, tratamientos. Se pueden subir desde el panel (`/admin`) o dejarlas en `public/uploads/`.
- [x] **Carta de servicios y precios**: cargada desde la carta real (precios «desde» por categoría).
- [ ] **Rituales Hair Spa**: ya están los 7 nombres reales; faltan fotos y, si quiere, una descripción de cada uno (duración, precio).
- [ ] **Horario** y **Instagram** (opcionales).
- [ ] **Textos legales**: rellenar `[NOMBRE Y APELLIDOS O RAZÓN SOCIAL]` y `[NIF O CIF]` en `src/pages/privacidad.astro` y `src/pages/aviso-legal.astro`. Conviene que alguien los revise.
- [ ] **Opiniones**: añadir solo opiniones reales (la sección se oculta si está vacía).
- [ ] Imagen para compartir en redes (`og:image`), opcional.

## Publicación en Netlify

1. Subir este proyecto a un repositorio de **GitHub** (privado vale).
2. En Netlify: *Add new site → Import from Git* y elegir el repo. Netlify lee `netlify.toml` (build `npm run build`, carpeta `dist`).
3. **Dominio**: *Domain management → Add domain* → `espaciomazal.es`. Netlify indica los registros DNS que hay que poner en el proveedor del dominio. El HTTPS se activa solo (Let's Encrypt). Tras el cambio de DNS, `http://espaciomazal.es` pasará a redirigir a `https://www.espaciomazal.es`.
4. **Formulario de contacto**: ya está preparado (`data-netlify`). En Netlify: *Forms → Form notifications* → añadir aviso por email a `maria@espaciomazal.es`.

## Panel de edición (`/admin`)

La web se edita en `https://www.espaciomazal.es/admin`. Decap guarda los cambios en GitHub y Netlify republica la web en 1-2 minutos.

Configuración única:
1. En `public/admin/config.yml`, cambiar `repo: USUARIO/espaciomazal` por el repo real.
2. En GitHub: *Settings → Developer settings → OAuth Apps → New OAuth App*. Homepage: la URL de la web. Callback: `https://api.netlify.com/auth/done`.
3. En Netlify: *Project configuration → Access & security → OAuth → Install provider → GitHub* y pegar *Client ID* y *Secret*.
4. Dar a Mazal acceso al repo (cuenta de GitHub gratuita, como colaboradora).

> Netlify Identity/Git Gateway está en desuso; por eso se usa el login con GitHub. Revisar la [guía oficial de Decap](https://decapcms.org/docs/github-backend/) por si los pasos cambian.

Para probar el panel en local: descomentar `local_backend: true` en `config.yml` y ejecutar `npx decap-server` junto a `npm run dev`; luego abrir `http://localhost:4321/admin`.

## Qué puede cambiar ella desde el panel

| Sección del panel | Qué controla |
|---|---|
| Servicios y precios | La carta de peluquería (categorías, subtítulos y precios «desde») y los textos de Hair Spa |
| Rituales Hair Spa | Los rituales capilares (nombre, foto, texto, orden). También alimentan la carta de /servicios |
| Galería y opiniones | Fotos de galería y opiniones de clientes |
| Datos y textos de la web | Teléfono, WhatsApp, dirección, horario, portada, textos principales |

## Estructura

```
src/data/*.json          contenido editable (servicios, datos, galería, opiniones)
src/content/tratamientos tratamientos Hair Spa (Markdown)
src/pages                páginas (inicio, nosotros, peluquería, hair-spa, servicios, contacto, legales)
src/components           cabecera, pie, carta de precios, botón de WhatsApp…
src/styles/global.css    colores y tipografías
public/admin             panel Decap CMS
```

Colores y tipografías se cambian en `:root` de `src/styles/global.css`.

## Privacidad

No hay analítica ni cookies de seguimiento, así que no hace falta banner de cookies. Si se añade Google Analytics, mapas incrustados o similares, habrá que añadir un banner de consentimiento y actualizar `src/pages/cookies.astro`.
