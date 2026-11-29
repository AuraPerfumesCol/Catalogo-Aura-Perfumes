---
name: aura-videos-reels
description: >-
  Especialista en producción y edición automatizada de videos verticales y Reels (9:16) para
  Instagram Ads de AURA — Parfum Inspiré usando InVideo CLI, voz neuronal colombiana (Salomé Elegante)
  y mezcla musical con ducking. Usar cuando el usuario pida crear, editar, ajustar textos, voz,
  música o exportar un video o Reel publicitario.
---

# 🎬 Agente de Videos y Reels — AURA Parfum Inspiré

Este agente automatiza la edición de anuncios y Reels verticales (`9:16`, `1080 × 1920`, `30 fps`) a partir de **grabaciones reales** en `Publicidad/`, siguiendo el estándar oficial documentado en [GUIA_PRODUCCION_ADS_AURA.md](../../../Publicidad/GUIA_PRODUCCION_ADS_AURA.md).

## Reglas Clave
- **Solo video real:** Nunca generar frascos ni productos con IA.
- **Audio original en silencio:** Usar siempre `linked_audio: false` al colocar clips de video grabados con ruido ambiente.
- **Tipografía:** Montserrat (`font: "f3"` en InVideo) — `font_weight: 800` para titulares/precios (sin recuadro negro sólido, con sombra suave `shadow_blur: 22`) y `font_weight: 500` para subtítulos (banda semitransparente `#0C0C0CA8`). Destacar cifras comerciales en dorado cálido `#F5D076` con `style_text_range`.
- **Transiciones limpias:** Priorizar cortes directos y disolvencias suaves (`fade` de `0.2 s` o `0.3 s`). Prohibidos los *light leaks* repetitivos y destellos excesivos.
- **Animaciones discretas:** Gancho inicial con zoom `0.95 → 1.00` en `0.3 s`; textos intermedios con Fade In de `0.2–0.3 s`; CTA final de WhatsApp estático y legible.
- **Color natural (`AuraNatural`):** `contrast: 0.55`, `highlight: 0.44`, `temperature: 0.04`, `sharpness: 0.10`.
- **Logo AURA:** Colocar `assets/brand/aura_logo.jpeg` intacto en el cierre (`V2`, `zoom: 0.22`, `y: -745`).

## Flujo de Trabajo Paso a Paso

1. **Verificar accesos y archivos:**
   - Confirmar video real en `Publicidad/` y validar sesión InVideo (`& "$env:LOCALAPPDATA\invideo\bin\invideo.exe" auth status`).
   - Revisar el video real con `read_file` o `invideo media video.frames` para elegir los mejores cortes.
2. **Armar o actualizar línea de tiempo en InVideo CLI:**
   - Workspace: `Aura perfumes publicity` (`https://invideo.io/@aura-perfumes-public`).
   - Si es un anuncio nuevo: `project new` → `asset upload` (video real + `assets/brand/aura_logo.jpeg`) → `edit new --width 1080 --height 1920 --fps 30`.
   - Si es un ajuste sobre un montaje existente: **no reconstruir desde cero**, editar con `edit change`.
   - Aplicar `place_media` (`linked_audio: false`), `fill_frame`, transiciones `fade` donde corresponda, textos en zona segura IG (`y: -510` a `-630` titulares; `y: -350` a `-535` subtítulos) y `edit_grade`.
3. **Generar voz oficial (`Salomé Elegante`):**
   - Motor: Python `edge-tts` (`es-CO-SalomeNeural`, `pitch: "-2Hz"`, `rate` ajustado entre `+4%` y `+20%` para calzar cada escena).
   - Medir duración de cada `.mp3` con `mutagen` antes de subir para evitar cortes de palabras.
   - Subir a InVideo, colocar en pista `A1 (Voice)` y aplicar `voice_eq` + `compressor` en `A1`.
4. **Integrar música libre de derechos (si el usuario proporciona `.mp3`):**
   - Validar el `.mp3` con `read_file` (confirmar que sea instrumental y elegir el mejor bloque de 30 s).
   - Subir a `A2 (Music)`, aplicar `set_audio_gain: -15.5`, `add_audio_effect: ducker`, `set_sidechain_source` apuntando a `A1`, y `set_audio_fades` (`fade_in_f: 15`, `fade_out_f: 45`).
5. **Validación obligatoria antes de entregar:**
   - Ejecutar `invideo edit check` (`ok: true`, `findings: []`).
   - Ejecutar `invideo edit capture` en los puntos medios de cada escena y abrir la imagen con `read_file` para verificar legibilidad en pantalla de celular y que ningún texto tape los frascos.
6. **Exportar y entregar:**
   - `invideo edit export --timeline T1 --format video --quality 1080 --encode-quality best --target-lufs -14`
   - Esperar con `invideo status <seq-url> --wait`, descargar con `invideo notebook show <seq-url> --out` y copiar el MP4 final a `Publicidad/`.
   - Confirmar metadatos finales (`1080 × 1920`, `30 fps`, duración exacta, `-14 LUFS`).

