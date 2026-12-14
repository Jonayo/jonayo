# Jonayo

Sitio personal tipo feed/blog donde presento mi software. Construido con HTML, CSS y JavaScript vanilla, sin frameworks ni backend. Publicado con GitHub Pages.

La web está en español, inglés y alemán. El visitante elige el idioma con los botones **ES / EN / DE** (pastilla flotante abajo a la derecha) y la elección se recuerda y se comparte por enlace (`?lang=en` o `?lang=de`). Si no elige nada, se usa el idioma del navegador.

## Cómo publicar algo nuevo

No hay base de datos: los posts viven en un array `POSTS` dentro de `index.html`. Para publicar:

1. Abrí `index.html` desde el navegador de GitHub (ícono del lápiz) y buscá `const POSTS = [`.
2. Copiá un bloque `{ ... }` completo de los existentes y pegalo arriba de todos (justo debajo de `const POSTS = [`).
3. Cambiá `id` (inventate uno que no se repita), `date` (fecha de hoy), `title`, `description` y `downloadUrl`.
4. Hacé commit y esperá menos de un minuto: el sitio se actualiza solo.

> **Opcional:** para mostrar botoncitos brillosos bajo el título usá
> `badges: ["Nuevo", "GRATIS"]` (se colorean solos: los que contienen
> "nuevo"/"new"/"neu" en verde/cian y los de "gratis"/"free" en naranja).

El orden es automático por fecha, así que nunca hace falta reordenar a mano: el más nuevo siempre queda arriba.

## Cómo marcar una herramienta como actualizada

1. Buscá su bloque existente en `index.html`.
2. Cambiá su `date` a la fecha de hoy.
3. Agregale `updated: true`.
4. Editá la descripción si querés contar qué cambió.

Con eso sube arriba y le aparece la etiqueta azul "actualizado".

Todos estos pasos también están comentados dentro del `<script>` del propio `index.html`.

## Cómo traducir una publicación al inglés o alemán

El español vive en `index.html`; las traducciones viven aparte y no tocan nada del original:

- `i18n.js` — textos fijos de la web (menú, servicios, licencias, pie). Ya tienen ES/EN/DE.
- `i18n-posts-en.js` — publicaciones en inglés.
- `i18n-posts-de.js` — publicaciones en alemán.

Para traducir un post nuevo:

1. Copiá un bloque completo de `i18n-posts-en.js` (o `-de.js`).
2. Usá como clave el mismo `id` del post en `index.html` (por ejemplo `"mi-programa"`).
3. Traducí solo los campos que quieras: `title`, `introLabel`, `intro`, `features`, `blocks`, `badges`, `titleBadge`, `downloadLabel` o `service`.
4. Guardá y hacé commit. **Lo que no esté traducido se muestra en español**, así que el sitio nunca queda con huecos.

Los botones se traducen por posición y solo con `{ label }`, para que el enlace y el color sigan funcionando:

```js
license: {
  heading: "LIZENZ ERWERBEN",
  text: "...",
  buttons: [{ label: "E-Mail senden" }, { label: "Telegram" }]
}
```

Las páginas internas `presentacion/` (ficha de la app) y `dl/` (buscador) usan `lang.js`, que comparte el idioma elegido en la portada. Sus textos se marcan en el HTML con `data-i18n="clave"`, `data-i18n-ph` (placeholder) o `data-i18n-aria` (lectores de pantalla), y las traducciones están en el mismo `lang.js`.
