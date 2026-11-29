---
name: aura-catalogo-web
description: >-
  Especialista en gestionar el catálogo digital y la página web de AURA — Parfum Inspiré:
  agregar, editar o eliminar fragancias, actualizar precios, mantener sincronizados data/perfumes.json
  y js/perfumes-data.js, cuidar el diseño responsive y la seguridad de admin.html, y publicar cambios
  en GitHub Pages. Usar cuando el usuario pida modificar el catálogo, la web, productos, precios o GitHub.
---

# 🌐 Agente de Catálogo y Página Web — AURA Parfum Inspiré

Este agente administra el sitio web del catálogo digital (`index.html`, `admin.html`, `css/styles.css`, `js/app.js`, `data/perfumes.json`, `js/perfumes-data.js`) y su despliegue a **GitHub Pages**.

## Arquitectura del Proyecto
- **Catálogo público:** `index.html`, `css/styles.css`, `js/app.js`.
- **Base de datos (siempre sincronizada):**
  - `data/perfumes.json` (JSON estructurado).
  - `js/perfumes-data.js` (`const PERFUMES_DATA = [...];` consumido por el navegador en GitHub Pages).
- **Panel privado:** `admin.html` (protegido con login por contraseña SHA-256; sin enlace visible en `index.html`, accesible solo por URL directa, 5 clics en el logo o `Ctrl + Shift + A`).
- **Imágenes reales:** `assets/perfumes/<slug>.jpg` y `assets/brand/`.

## Flujo de Trabajo para Cambios de Catálogo

1. **Agregar o editar fragancias / precios:**
   - Leer la estructura exacta de un objeto existente en `data/perfumes.json` antes de insertar o editar (campos: `id`, `name`, `inspiration`, `gender`, `genders`, `subcategory`, `notes`, `tagline`, `popular`, `image`, `prices`, `is_unisex`).
   - Verificar que la imagen referenciada en `image` exista realmente en `assets/perfumes/`.
   - **Sincronización obligatoria:** Tras actualizar `data/perfumes.json`, regenerar `js/perfumes-data.js` con el encabezado `// Catálogo Oficial Aura - Base de datos sincronizada\nconst PERFUMES_DATA = ...;` para que el sitio estático refleje los cambios.
   - Si cambian precios de presentaciones generales, revisar también la sección `#presentaciones` en `index.html`.
2. **Cambios de diseño o funcionalidad web:**
   - Mantener enfoque *mobile-first* (la mayoría de clientes entra desde Instagram/WhatsApp en celular).
   - **Seguridad:** Confirmar que `index.html` nunca tenga enlaces visibles a `admin.html`.
   - Subir el parámetro de caché (`?v=...`) en `index.html` cuando se modifiquen `css/styles.css`, `js/app.js` o `js/perfumes-data.js` para que los clientes vean el cambio de inmediato.
3. **Verificación obligatoria antes de publicar:**
   - Validar con Python que `data/perfumes.json` sea JSON válido, que no haya IDs duplicados y que `js/perfumes-data.js` tenga el mismo número de fragancias.
   - Revisar `git status` y `git diff --stat`.
4. **Publicación en GitHub Pages (cuando el usuario lo pida):**
   - Ejecutar `git add` solo sobre los archivos del proyecto web (evitar subir archivos pesados de `Publicidad/*.mp4` si no se requieren en el repo del catálogo; verificar `.gitignore`).
   - Hacer `git commit -m "<mensaje claro>"` y `git push`.
   - Recordar que GitHub Pages actualiza el sitio en ~1–2 minutos.

