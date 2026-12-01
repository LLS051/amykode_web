<script setup>
import { site } from '../config/site.js'
import BrandIcon from './icons/BrandIcon.vue'

// Si VITE_WHATSAPP_NUMBER no está configurado, el botón no se muestra.
const link = site.whatsapp.link
</script>

<template>
  <a
    v-if="link"
    :href="link"
    class="wa-button"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Escríbenos por WhatsApp (se abre en una nueva pestaña)"
  >
    <span class="wa-button__label" aria-hidden="true">¿Hablamos?</span>
    <span class="wa-button__icon">
      <BrandIcon name="whatsapp" :size="28" />
    </span>
  </a>
</template>

<style scoped>
.wa-button {
  position: fixed;
  right: max(1.25rem, env(safe-area-inset-right));
  bottom: max(1.25rem, env(safe-area-inset-bottom));
  z-index: var(--z-float);
  display: flex;
  align-items: center;
  gap: 0.75rem;
  animation: wa-in 0.6s var(--ease-out) 1.2s both;
}

@keyframes wa-in {
  from {
    opacity: 0;
    transform: translateY(16px) scale(0.9);
  }
}

.wa-button__icon {
  position: relative;
  display: grid;
  place-items: center;
  width: 58px;
  height: 58px;
  border-radius: 50%;
  color: #fff;
  background: var(--whatsapp);
  box-shadow:
    0 10px 25px -8px rgba(37, 211, 102, 0.55),
    0 4px 10px rgba(0, 0, 0, 0.15);
  transition: transform var(--dur) var(--ease);
}

.wa-button__icon::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 2px solid var(--whatsapp);
  animation: wa-pulse 2.8s var(--ease-out) 2s 3;
  opacity: 0;
}

@keyframes wa-pulse {
  0% {
    transform: scale(1);
    opacity: 0.6;
  }
  100% {
    transform: scale(1.45);
    opacity: 0;
  }
}

.wa-button__label {
  padding: 0.5rem 0.9rem;
  border-radius: var(--radius-full);
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  font-size: var(--fs-sm);
  font-weight: 600;
  box-shadow: var(--shadow);
  opacity: 0;
  transform: translateX(8px);
  pointer-events: none;
  transition:
    opacity var(--dur) var(--ease),
    transform var(--dur) var(--ease);
}

.wa-button:hover .wa-button__icon,
.wa-button:focus-visible .wa-button__icon {
  transform: scale(1.06);
}

.wa-button:hover .wa-button__label,
.wa-button:focus-visible .wa-button__label {
  opacity: 1;
  transform: none;
}

.wa-button:focus-visible {
  outline: none;
}

.wa-button:focus-visible .wa-button__icon {
  outline: 2px solid var(--blue);
  outline-offset: 3px;
}

@media (max-width: 560px) {
  .wa-button {
    right: max(1rem, env(safe-area-inset-right));
    bottom: max(1rem, env(safe-area-inset-bottom));
  }

  .wa-button__icon {
    width: 52px;
    height: 52px;
  }

  .wa-button__label {
    display: none;
  }
}
</style>
