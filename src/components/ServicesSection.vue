<script setup>
import { ArrowRight } from 'lucide-vue-next'
import { services } from '../data/content.js'
import { useContactPrefill } from '../composables/useContactPrefill.js'

const { prefillService } = useContactPrefill()

// Efecto "spotlight" sutil que sigue al cursor (solo con puntero fino)
function onPointerMove(event) {
  if (event.pointerType !== 'mouse') return
  const card = event.currentTarget
  const rect = card.getBoundingClientRect()
  card.style.setProperty('--mx', `${event.clientX - rect.left}px`)
  card.style.setProperty('--my', `${event.clientY - rect.top}px`)
}
</script>

<template>
  <section id="servicios" class="section services" aria-labelledby="services-title">
    <div class="container">
      <header class="section-header section-header--center" v-reveal>
        <p class="eyebrow">Servicios</p>
        <h2 id="services-title" class="section-title">
          Todo lo que tu negocio necesita, <span class="gradient-text">en un solo lugar</span>
        </h2>
        <p class="section-lead">
          Desarrollamos, implementamos y mantenemos soluciones tecnológicas pensadas para la forma en
          que trabaja tu empresa.
        </p>
      </header>

      <ul class="services__grid">
        <li
          v-for="(service, index) in services"
          :key="service.title"
          v-reveal="(index % 4) * 70"
          class="service-card"
          @pointermove="onPointerMove"
        >
          <span class="service-card__icon" aria-hidden="true">
            <component :is="service.icon" :size="22" :stroke-width="1.75" />
          </span>
          <h3 class="service-card__title">{{ service.title }}</h3>
          <p class="service-card__text">{{ service.description }}</p>
          <a href="#contacto" class="service-card__link" @click="prefillService(service.option)">
            Consultar<span class="sr-only"> sobre {{ service.title }}</span>
            <ArrowRight :size="16" aria-hidden="true" />
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.services__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.25rem;
}

.service-card {
  --mx: 50%;
  --my: 0%;
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 1.75rem 1.5rem 1.5rem;
  border-radius: var(--radius-lg);
  border: 1px solid var(--border);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
  overflow: hidden;
  isolation: isolate;
  transition:
    transform 0.35s var(--ease-out),
    box-shadow 0.35s var(--ease-out),
    border-color 0.35s var(--ease-out);
}

/* Borde con degradado al hacer hover */
.service-card::before {
  content: '';
  position: absolute;
  inset: 0;
  padding: 1px;
  border-radius: inherit;
  background: var(--gradient-brand);
  -webkit-mask:
    linear-gradient(#000 0 0) content-box,
    linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  opacity: 0;
  transition: opacity 0.35s var(--ease-out);
  pointer-events: none;
}

/* Luz que sigue al cursor */
.service-card::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: radial-gradient(320px circle at var(--mx) var(--my), var(--primary-soft), transparent 65%);
  opacity: 0;
  transition: opacity 0.35s var(--ease-out);
}

.service-card:hover {
  transform: translateY(-4px);
  border-color: transparent;
  box-shadow: var(--shadow);
}

.service-card:hover::before,
.service-card:hover::after {
  opacity: 1;
}

.service-card__icon {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  margin-bottom: 1.25rem;
  border-radius: 14px;
  color: var(--primary-text);
  background: var(--primary-soft);
  border: 1px solid color-mix(in srgb, var(--purple) 22%, transparent);
  transition:
    color 0.35s var(--ease-out),
    background 0.35s var(--ease-out),
    transform 0.35s var(--ease-out);
}

.service-card:hover .service-card__icon {
  color: #fff;
  background: var(--gradient-primary);
  transform: scale(1.04);
}

.service-card__title {
  font-size: var(--fs-h3);
  font-weight: 700;
  letter-spacing: -0.01em;
}

.service-card__text {
  flex: 1;
  margin-top: 0.6rem;
  font-size: 0.925rem;
  line-height: 1.65;
  color: var(--text-muted);
}

.service-card__link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  align-self: flex-start;
  margin-top: 1.25rem;
  font-size: var(--fs-sm);
  font-weight: 600;
  color: var(--primary-text);
}

.service-card__link svg {
  transition: transform var(--dur) var(--ease);
}

.service-card:hover .service-card__link svg {
  transform: translateX(4px);
}

/* Toda la tarjeta clicable sin romper la semántica */
.service-card__link::after {
  content: '';
  position: absolute;
  inset: 0;
}

@media (max-width: 1100px) {
  .services__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .services__grid {
    grid-template-columns: 1fr;
  }

  .service-card {
    padding: 1.5rem 1.25rem 1.25rem;
  }
}
</style>
