# Dogfood Report: Amykode — sitio corporativo

| Field | Value |
|-------|-------|
| **Date** | 2026-11-30 |
| **App URL** | http://localhost:5179/ |
| **Session** | amykode-c0396ddd10da |
| **Scope** | App completa (landing de una página), desktop y móvil, dark y light |

## Summary

| Severity | Count |
|----------|-------|
| Critical | 0 |
| High | 0 |
| Medium | 2 |
| Low | 1 |
| **Total** | **3** |

## Issues

<!-- Copy this block for each issue found. Interactive issues need video + step-by-step screenshots. Static issues (typos, visual glitches) only need a single screenshot -- set Repro Video to N/A. -->

### ISSUE-001: A 320 px la página entera se desplaza de lado (sección Soluciones)

| Field | Value |
|-------|-------|
| **Severity** | medium |
| **Category** | visual |
| **URL** | http://localhost:5179/#soluciones |
| **Repro Video** | N/A |

**Estado: CORREGIDO** (aprobado por el cliente). `SolutionsSection.vue`: la rejilla móvil usa `minmax(0, 1fr)`. Verificado: a 320 px el documento mide 320 px.
![Fixed](screenshots/issue-001-fixed.png)

**Description**

En pantallas de 320 px (iPhone SE 1.ª gen., Android pequeños) el documento mide 330 px: toda la página se puede arrastrar 10 px hacia los lados. La tira de pestañas de Soluciones (`.solutions__tabs`) termina en x=330. Causa: en móvil la rejilla `.solutions__layout` usa `grid-template-columns: 1fr` (en desktop es `minmax(0, …)`), así que la columna crece al ancho mínimo de su contenido (la ventana mockup y las pestañas) en vez de ajustarse a la pantalla.

**Repro Steps**

1. Abrir http://localhost:5179/ con viewport 320×640.
2. **Observe:** `document.documentElement.scrollWidth` = 330 > 320; la tira de pestañas sobresale 10 px.
   ![Result](screenshots/issue-001.png)

---

### ISSUE-002: En laptops 1366×768 la ventana del hero no muestra los pasos que cuentan la historia

| Field | Value |
|-------|-------|
| **Severity** | medium |
| **Category** | visual / ux |
| **URL** | http://localhost:5179/ |
| **Repro Video** | N/A |

**Estado: CORREGIDO** (aprobado por el cliente, opción "compactar en pantallas bajas"). Hasta 880 px de alto la ventana oculta la columna lateral y la segunda línea, y los chips son más delgados; hasta 760 px el titular y el aire superior se reducen; el desvanecido empieza al 92 %. Verificado: el último paso queda entero en 1366×657, 1280×720, 1280×800, 1024×768, 1536×864, 1440×900, 1920×1080 y 820×1180. Durante la corrección se introdujo y se corrigió un icono de pausa comprimido a 4 px.
![Fixed](screenshots/issue-002-fixed.png)

**Description**

Con 657 px visibles (laptop 1366×768 con la interfaz del navegador abierta, la resolución de laptop más común), el marco del hero mide 184 px: la fila de ejemplos ocupa 46 px y la ventana empieza en y=517. Solo se ven la primera línea y el total; la acción automática ("Stock por talla actualizado…") y el resultado ("Pago con tarjeta aprobado…") quedan por debajo del pie del hero (último paso en y=725, el hero termina en y=657). La rotación de ejemplos pierde su sentido justo en el tamaño más usado.

**Repro Steps**

1. Abrir http://localhost:5179/ con viewport 1366×657 y esperar a que termine la animación.
2. **Observe:** dentro del marco solo se ven la barra, una línea y el total; los pasos 2 y 3 nunca aparecen en pantalla.
   ![Result](screenshots/issue-002.png)

---

### ISSUE-003: "Consultar sobre [servicio]" no preselecciona ese servicio en el formulario

| Field | Value |
|-------|-------|
| **Severity** | low |
| **Category** | ux |
| **URL** | http://localhost:5179/#servicios |
| **Repro Video** | N/A (ffmpeg no instalado; evidencia con capturas paso a paso) |

**Estado: CORREGIDO** (aprobado por el cliente). Cada "Consultar" preselecciona su servicio (`content.js` → `option`, `useContactPrefill.js`) y, con ratón, pone el foco en "Nombre completo". Verificado con Aplicaciones móviles, Recursos humanos y payroll, y Equipos y asesoría tecnológica.

**Description**

Cada tarjeta de Servicios tiene un enlace "Consultar sobre [servicio]" que lleva al formulario de contacto, pero el campo "Servicio de interés" queda en "Selecciona una opción". El visitante ya dijo qué le interesa y tiene que volver a buscarlo en el desplegable. Se esperaba que el servicio llegara preseleccionado.

**Repro Steps**

1. Abrir http://localhost:5179/#servicios.
   ![Step 1](screenshots/issue-003-step-1.png)

2. Clic en "Consultar" de la tarjeta "Aplicaciones móviles".

3. **Observe:** el formulario aparece con "Servicio de interés" vacío ("Selecciona una opción").
   ![Result](screenshots/issue-003-result.png)

---

## Notas (no son fallos)

- **Probado y correcto:** navegación por anclas y sección activa, tema claro/oscuro y su persistencia, enlace "Saltar al contenido", diálogo de privacidad (Escape, foco de vuelta, desbloqueo del scroll), pestañas de Soluciones con flechas, ejemplos del hero (selección, rotación, pausa), menú móvil (abre, bloquea el fondo, navega y cierra), carrusel móvil (deslizar y puntos), formulario (resumen de errores, validación por campo, no finge envío sin endpoint, conserva lo escrito). Consola sin errores ni advertencias.
- **Pendiente de configuración:** sin `VITE_FORMSPREE_ENDPOINT` el formulario dice "contáctanos por otro medio", pero sin `VITE_WHATSAPP_NUMBER` ni datos de contacto en `.env` no se muestra ningún otro medio. Se resuelve al configurar `.env`.
- **Vídeos:** no se grabaron porque ffmpeg no está instalado; los problemas interactivos tienen capturas paso a paso.
