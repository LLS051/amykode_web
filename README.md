# Amykode — Website corporativo

> **Ideas que funcionan.** · Tu idea, en buenas manos.

Landing page corporativa de Amykode construida con **Vue 3 + Vite**, Composition API (`<script setup>`), CSS3 personalizado y **Lucide Vue Next**. Sin Tailwind, sin backend y sin dependencias extra.

## Inicio rápido

```bash
npm install
cp .env.example .env   # y completa los valores
npm run dev            # http://localhost:5173
npm run build          # genera /dist
npm run preview        # sirve /dist localmente
```

## Variables de entorno

Todas son **públicas** (Vite incrusta las variables `VITE_*` en el JavaScript del navegador). **Nunca** pongas contraseñas, tokens ni claves privadas aquí.

| Variable | Uso | Si está vacía |
| --- | --- | --- |
| `VITE_FORMSPREE_ENDPOINT` | Endpoint que recibe el formulario de contacto | El formulario muestra un error y **nunca** confirma un envío |
| `VITE_WHATSAPP_NUMBER` | Número internacional, solo dígitos (sin `+`) | No se muestra el botón flotante ni los enlaces de WhatsApp |
| `VITE_WHATSAPP_MESSAGE` | Mensaje inicial de la conversación | Se usa un mensaje predeterminado |
| `VITE_CONTACT_EMAIL` / `_PHONE` / `_ADDRESS` | Datos de contacto en sección Contacto y footer | No se muestran |
| `VITE_SOCIAL_FACEBOOK` / `_INSTAGRAM` / `_LINKEDIN` / `_X` / `_YOUTUBE` | URL completa del perfil | No se muestra el icono |

Después de editar `.env`, reinicia `npm run dev`. En producción, las variables se leen **en el momento del build**.

### Configurar Formspree

1. Crea una cuenta en [formspree.io](https://formspree.io) y un nuevo formulario.
2. Copia el endpoint (formato `https://formspree.io/f/xxxxxxxx`).
3. Pégalo en `.env`: `VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/xxxxxxxx`
4. Confirma el correo de verificación que envía Formspree.
5. En la configuración del formulario de Formspree, restringe los dominios permitidos al dominio del sitio.

El formulario envía JSON con: `name`, `company`, `email`, `phone`, `service`, `message`, `privacy_accepted`, `_subject` y el honeypot `_gotcha` (Formspree descarta automáticamente los envíos que lo traen lleno).

## Estructura

```
src/
  assets/logo/amykode-isotipo.svg   ← isotipo (reemplazable)
  components/
    Navbar.vue · HeroSection.vue · ServicesSection.vue · SolutionsSection.vue
    EquipmentSection.vue · AboutSection.vue · ContactSection.vue · Footer.vue
    WhatsAppButton.vue · ThemeToggle.vue · AmykodeLogo.vue · PrivacyDialog.vue
    icons/BrandIcon.vue              ← iconos de WhatsApp y X
  composables/
    useTheme.js          ← tema dark/light (sistema + localStorage)
    useContactForm.js    ← estado, validación y envío del formulario
    usePrivacyDialog.js  ← abre la política de privacidad desde cualquier lugar
  config/site.js         ← lee las variables de entorno
  data/content.js        ← textos: servicios, soluciones, pilares, opciones…
  directives/reveal.js   ← animación de aparición (respeta reduced-motion)
  services/contactService.js ← única capa que habla con el endpoint
  styles/variables.css · global.css · responsive.css
  App.vue · main.js
```

## Logo

Todos los recursos salen del branding oficial (`src/assets/logo/amykode-logo-transparent.png` y `amykode-branding-original.jpg`):

| Archivo | Qué es |
| --- | --- |
| `src/assets/logo/amykode-isotipo.svg` | Isotipo **vectorizado** desde el PNG oficial, con su degradado original (morado → azul) |
| `src/assets/logo/amykode-wordmark.png` | Letras "amykode®" recortadas del PNG oficial; se usan como máscara CSS y toman el color de texto del tema (blanco en dark, oscuro en light) |
| `src/assets/logo/amykode-tagline.png` | "IDEAS QUE FUNCIONAN" recortado (disponible, sin uso por ahora) |
| `public/favicon.svg`, `favicon-32.png` | Favicon (isotipo) |
| `public/apple-touch-icon.png` | Icono iOS: isotipo sobre fondo `#080F1A`, como el "Icono App" del branding |
| `public/favicon-192.png`, `icon-512.png`, `site.webmanifest` | Iconos para Android / PWA |

El componente `AmykodeLogo.vue` mantiene las proporciones del lockup original. El isotipo es idéntico en ambos temas y nunca usa verde lima.

> Si el diseñador entrega un SVG vectorial nativo del logo, basta con reemplazar `amykode-isotipo.svg` (mismo nombre) y `public/favicon.svg`.

## Tema dark / light

- `index.html` aplica el tema antes del primer render (sin parpadeo).
- `useTheme()` detecta `prefers-color-scheme`, guarda la elección manual en `localStorage` (`amykode-theme`) y sigue al sistema mientras el usuario no haya elegido.
- Todos los colores son variables CSS en `styles/variables.css` (`[data-theme='dark' | 'light']`).

## Migración futura a Laravel 13 + Inertia

- Los componentes no dependen de rutas ni de estado global: se pueden mover a `resources/js/Components` tal cual.
- `styles/` se importa igual desde `resources/js/app.js`.
- **Formulario:** solo cambia `services/contactService.js` → apunta a una ruta de Laravel (p. ej. `POST /contact`) y añade el encabezado CSRF. El servicio ya interpreta errores de validación 422 de Laravel (`{ errors: { campo: [mensaje] } }`) y los muestra en cada campo.
- `config/site.js` puede pasar a recibir los datos como *props* compartidos de Inertia.

## Pendientes antes de publicar

- [ ] Configurar `.env` (Formspree, WhatsApp, contacto, redes).
- [ ] Revisar el texto de la política de privacidad (`PrivacyDialog.vue`) con asesoría legal.
