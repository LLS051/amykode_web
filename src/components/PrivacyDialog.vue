<script setup>
import { ref, watch, onMounted } from 'vue'
import { X } from 'lucide-vue-next'
import { usePrivacyDialog } from '../composables/usePrivacyDialog.js'
import { site } from '../config/site.js'

/*
 * Texto base de política de privacidad.
 * IMPORTANTE: revísalo con asesoría legal y ajústalo a la legislación
 * aplicable en tu país antes de publicar el sitio.
 */
const { isOpen, closePrivacy } = usePrivacyDialog()
const dialog = ref(null)
let lastFocused = null

watch(isOpen, (open) => {
  const el = dialog.value
  if (!el) return
  if (open && !el.open) {
    lastFocused = document.activeElement
    el.showModal()
    document.body.classList.add('no-scroll')
  } else if (!open && el.open) {
    el.close()
  }
})

function onClose() {
  isOpen.value = false
  document.body.classList.remove('no-scroll')
  lastFocused?.focus?.()
}

// Cierra al hacer clic en el fondo
function onBackdropClick(event) {
  if (event.target === dialog.value) closePrivacy()
}

onMounted(() => {
  if (window.location.hash === '#privacidad') isOpen.value = true
})
</script>

<template>
  <dialog
    ref="dialog"
    class="privacy"
    aria-labelledby="privacy-title"
    @close="onClose"
    @click="onBackdropClick"
  >
    <div class="privacy__panel">
      <header class="privacy__header">
        <h2 id="privacy-title">Política de privacidad</h2>
        <button type="button" class="privacy__close" aria-label="Cerrar política de privacidad" @click="closePrivacy">
          <X :size="20" aria-hidden="true" />
        </button>
      </header>

      <div class="privacy__body">
        <p>
          En Amykode respetamos tu privacidad. Esta política explica qué datos recopilamos a través de
          este sitio web y cómo los utilizamos.
        </p>

        <h3>Datos que recopilamos</h3>
        <p>
          Únicamente los datos que nos proporcionas voluntariamente en el formulario de contacto:
          nombre, empresa (opcional), correo electrónico, teléfono o WhatsApp, servicio de interés y la
          descripción de tu proyecto.
        </p>

        <h3>Para qué los usamos</h3>
        <ul>
          <li>Responder a tu solicitud y contactarte.</li>
          <li>Preparar una propuesta o asesoría relacionada con tu proyecto.</li>
          <li>Dar seguimiento a la comunicación que inicies con nosotros.</li>
        </ul>

        <h3>Con quién los compartimos</h3>
        <p>
          No vendemos ni cedemos tus datos a terceros. El formulario se procesa mediante un proveedor
          externo de gestión de formularios, que actúa únicamente como encargado del tratamiento para
          hacernos llegar tu mensaje.
        </p>

        <h3>Conservación</h3>
        <p>
          Conservamos tus datos solo durante el tiempo necesario para atender tu solicitud y mantener la
          relación comercial, o mientras la ley lo exija.
        </p>

        <h3>Tus derechos</h3>
        <p>
          Puedes solicitar en cualquier momento el acceso, la corrección o la eliminación de tus datos
          <template v-if="site.contact.email">
            escribiendo a <a :href="`mailto:${site.contact.email}`">{{ site.contact.email }}</a>.
          </template>
          <template v-else>a través de nuestros canales de contacto.</template>
        </p>
      </div>

      <footer class="privacy__footer">
        <button type="button" class="btn btn-primary" @click="closePrivacy">Entendido</button>
      </footer>
    </div>
  </dialog>
</template>

<style scoped>
.privacy {
  width: min(640px, calc(100% - 2rem));
  max-height: min(85dvh, 760px);
  margin: auto;
  padding: 0;
  border: 1px solid var(--border);
  border-radius: var(--radius-xl);
  background: var(--surface);
  color: var(--text);
  box-shadow: var(--shadow-lg);
  overflow: hidden;
}

.privacy[open] {
  animation: dialog-in 0.35s var(--ease-out);
}

.privacy::backdrop {
  background: var(--overlay);
  backdrop-filter: blur(4px);
}

@keyframes dialog-in {
  from {
    opacity: 0;
    transform: translateY(12px) scale(0.98);
  }
}

.privacy__panel {
  display: flex;
  flex-direction: column;
  max-height: inherit;
}

.privacy__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.5rem 1.75rem 1rem;
  border-bottom: 1px solid var(--border);
}

.privacy__header h2 {
  font-size: 1.35rem;
}

.privacy__close {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  color: var(--text-muted);
  transition:
    background-color var(--dur) var(--ease),
    color var(--dur) var(--ease);
}

.privacy__close:hover {
  color: var(--text);
  background: var(--surface-2);
}

.privacy__body {
  overflow-y: auto;
  padding: 1.25rem 1.75rem;
  font-size: 0.95rem;
  line-height: 1.7;
  color: var(--text-muted);
}

.privacy__body h3 {
  margin: 1.5rem 0 0.4rem;
  font-size: 1rem;
  color: var(--text);
}

.privacy__body ul {
  list-style: disc;
  padding-left: 1.25rem;
}

.privacy__body a {
  color: var(--primary-text);
  text-decoration: underline;
}

.privacy__footer {
  display: flex;
  justify-content: flex-end;
  padding: 1rem 1.75rem 1.5rem;
  border-top: 1px solid var(--border);
}

@media (max-width: 480px) {
  .privacy__header,
  .privacy__body,
  .privacy__footer {
    padding-inline: 1.25rem;
  }

  .privacy__footer .btn {
    width: 100%;
  }
}
</style>
