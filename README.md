# REEVA — Upcycled streetwear from Panamá

Sitio web de REEVA: conecta a quienes donan ropa, a diseñadores emergentes y a compradores conscientes.
Cada prenda es única ("one of one"): se puede explorar el closet, comprar en el marketplace y donar ropa.

**Sitio publicado:** `https://TU-USUARIO.github.io/REEVA/` *(cambia por tu enlace)*

## Qué hace

| Página | Archivo | Qué ofrece |
|---|---|---|
| Home | `index.html` | Hero, lookbook, impacto, cómo funciona, new drops, aliados |
| Collections Centers | `collection-centers.html` | Closet interactivo: arrastra el perchero y toca una prenda para ver su historia |
| About REEVA | `about-reeva.html` | Misión, equipo, formulario de donación y red de diseñadores |
| Marketplace | `marketplace.html` | 14 piezas con filtros, favoritos ♥, búsqueda, orden (incl. A–Z), ofertas y segunda foto al pasar el mouse |
| Blog | `blog.html` | Artículos con lector, filtro y suscripción |
| Checkout | `checkout.html` | Resumen de la bolsa y pedido con formulario validado (demo) |
| FAQ / Privacy / Terms | `faq.html`, `privacy.html`, `terms.html` | Ayuda y páginas legales |
| Coming soon | `beta.html` | Destino de los botones aún no disponibles (login, redes) |
| 404 | `404.html` | Página de error personalizada (GitHub Pages la muestra sola) |

Extra: **kit de costura** (botón de aguja en el menú): permite coser, estampar y cortar sobre la página.

## Cómo se ve

*(Agrega aquí 3–4 capturas: home, closet, marketplace y checkout en celular.)*

## Estructura del proyecto

```
REEVA/
├── index.html, collection-centers.html, about-reeva.html, marketplace.html, blog.html
├── checkout.html, faq.html, privacy.html, terms.html, beta.html, 404.html
├── css/
│   ├── variables.css   ← colores, tipografía, botones y espaciados (único lugar de diseño)
│   ├── global.css      ← reset, botones, chips, tarjetas de prenda, reveal
│   ├── navbar.css, footer.css, cart.css      ← componentes compartidos (menú, footer, bolsa)
│   ├── home.css, collection-center.css, marketplace.css, about-reeva.css, blog.css  ← una por página
│   └── forms.css, checkout.css, info.css     ← validación, checkout y páginas informativas
├── js/
│   ├── products.js     ← catálogo de prendas (agregar/editar piezas aquí)
│   ├── navbar.js, components.js, cart.js, router.js  ← navbar, footer, bolsa y vista rápida: UN solo lugar para todo el sitio
│   ├── animations.js, counters.js  ← efectos compartidos
│   ├── validacion.js   ← validación de formularios (<form data-validate>)
│   └── home.js, collection-centers.js, marketplace.js, about.js, blog.js, checkout.js, beta.js  ← uno por página
├── costura/            ← kit de costura (costura.css, costura.js)
├── img/                ← fotos en WebP + favicon
└── tools/optimizar-imagenes.py  ← convierte nuevas imágenes a WebP
```

**Regla de equipo:** cada persona edita *su* página (`xxx.html` + `css/xxx.css` + `js/xxx.js`).
Colores y fuentes solo con `var(--...)`. El menú y el footer solo se tocan en `js/navbar.js` y `js/components.js`.

## Cómo probarlo en tu computadora

Abre la carpeta con **Live Server** (VS Code) o corre `python -m http.server 8000` y entra a `http://localhost:8000`.

## Publicación (GitHub Pages)

Settings → Pages → *Deploy from a branch* → `main` / `(root)`. Un solo repositorio, una sola página.

## Datos y seguridad

- La bolsa, los favoritos y los pedidos se guardan en `localStorage` (solo en ese navegador). No hay servidor, base de datos ni claves privadas en el código.
- Todos los formularios se validan (campos obligatorios, correo, teléfono, longitud) y lo que escribe la persona solo se muestra con `textContent`.
- Si más adelante se conecta Firebase o Supabase: definir quién administra la cuenta, poner reglas de acceso antes de publicar y no subir claves privadas a GitHub.
- Los datos de contacto del footer (`contacto@reeva.pa`, teléfono, dirección) son de ejemplo.

## Rendimiento

Las imágenes ya están en WebP (de 11 MB a 2 MB). Para nuevas fotos: `pip install pillow` y `python tools/optimizar-imagenes.py`.
La fuente es Outfit (Google Fonts).

## Quién hizo cada parte

| Parte | Responsable |
|---|---|
| Diseño y código base (Home, Closet, Marketplace, About, Blog) | Natalie Velarde |
| Kit de costura y productos con fotos reales | Ricardo Herrera |
| Aviso de imagen faltante (`js/animations.js`); login con Firebase queda como segunda fase | Elizabeth Reyes |
| Estructura de carpetas y CSS por componente (inspiración) | Erick Alvarado |
| Integración, páginas nuevas, validación, README | *(tu nombre)* |

## Segunda fase (no incluida)

Login con Google, cuentas de diseñador y comentarios del blog (repo de Elizabeth) usan **Firebase**. Antes de conectarlos hay que definir quién administra el proyecto, agregar el dominio de GitHub Pages en *Authentication → Authorized domains* y poner reglas de acceso en Firestore y Storage. Por ahora el botón de login lleva a `beta.html`.

## Demo (2–3 minutos)

1. **Inicio**: hero, impacto y aliados.
2. **Collections Centers**: abrir una prenda y ver su historia.
3. **Marketplace → Checkout**: filtrar, guardar un favorito, añadir una pieza y completar el pedido.
4. **About**: formulario de donación.

Respaldo: video de la demo + copia local del repositorio (carpeta o .zip) por si falla el internet.
