# REEVA — Upcycled streetwear from Panamá

Sitio web de REEVA: conecta a quienes donan ropa, a diseñadores emergentes y a compradores conscientes.
Cada prenda es única ("one of one"): se puede explorar el closet, comprar en el marketplace y donar ropa.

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

## Cuentas y Firebase
- Proyecto: `reeva-2a61c` (Authentication: correo y Google; Firestore con `firestore.rules`).
- `profile.html`: perfil, prendas del diseñador, bocetos del cliente. `u.html`: perfil público.
- `js/account.js` (login y roles), `js/community.js` (prendas publicadas y buscador), `js/comments.js` (blog).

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
