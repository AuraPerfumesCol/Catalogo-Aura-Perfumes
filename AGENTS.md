# AURA — Parfum Inspiré · Reglas Globales de Marca y Proyecto

Estas reglas aplican a **todos los agentes, skills y tareas** dentro de este repositorio (`Catalogo`).

## 1. Identidad de Marca
- **Nombre oficial:** AURA — Parfum Inspiré *(slogan: "La Esencia de tu Energía")*.
- **Público objetivo:** Clientes en Colombia (domicilio gratis en Bogotá en promos confirmadas y envíos a toda Colombia).
- **Canales oficiales:**
  - **WhatsApp:** `313 296 0576` (`+57 313 296 0576`)
  - **Instagram:** `@aura_pcol`
- **Tono de comunicación:** Elegante, cercano al público colombiano, moderno y comercial (estilo perfumería de lujo accesible). Sin exageraciones ni promesas falsas.
- **Paleta visual oficial:**
  - Negro profundo: `#0C0C0C`
  - Dorado cálido: `#F5D076` / `#C59E59`
  - Blanco limpio: `#FFFFFF`
  - Tipografía recomendada: **Montserrat** (`ExtraBold` titulares/precios, `Medium` textos secundarios).

## 2. Catálogo y Precios Oficiales de Referencia
- **Presentaciones estándar:**
  - `10 ml` (bolsillo): `$10.000 COP`
  - `30 ml`: `$22.000 COP`
  - `50 ml` *(Más vendida)*: `$35.000 COP`
  - `100 ml`: `$50.000 COP`
- **Promoción destacada (confirmada):** `2 perfumes (50 ml) + obsequio (10 ml de bolsillo) por $65.000 COP` *(domicilio gratis en Bogotá)*.
- **Fuente de verdad de fragancias:** `data/perfumes.json` y `js/perfumes-data.js` (siempre mantener ambos sincronizados; más de 60 referencias de dama y caballero).

## 3. Restricciones Estrictas (Nunca Violar)
1. **No generar frascos artificiales por IA:** Usar únicamente fotos y grabaciones reales de los productos y empaques AURA (`assets/perfumes/`, `assets/brand/`, `Publicidad/`).
2. **No modificar el logotipo oficial:** Usar `assets/brand/aura_logo.jpeg` intacto.
3. **No inventar promociones ni precios:** Usar únicamente precios y ofertas confirmados por el dueño.
4. **Seguridad del panel admin:** Nunca volver a mostrar un enlace público a `admin.html` en `index.html`. El acceso es solo por URL directa o atajo secreto (`5 clics en el logo` / `Ctrl + Shift + A`) protegido con contraseña.
5. **Referencias olfativas:** Las marcas originales se mencionan únicamente como referencia olfativa orientativa.

## 4. Agentes Especializados Disponibles (`.agents/skills/`)
- **`aura-videos-reels`:** Producción de videos y Reels para Instagram Ads con InVideo CLI y voz Salomé Elegante.
- **`aura-publicaciones-diarias`:** Creación de contenido diario para Instagram, Stories y WhatsApp basado en el catálogo real.
- **`aura-catalogo-web`:** Gestión de productos, precios, diseño web y despliegues a GitHub Pages.

