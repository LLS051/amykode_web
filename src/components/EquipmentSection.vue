<script setup>
import { ArrowRight, Monitor, Laptop, Server, Printer, Router, HardDrive } from 'lucide-vue-next'
import { equipmentItems, processSteps } from '../data/content.js'

const hardware = [
  { icon: Laptop, label: 'Laptops' },
  { icon: Monitor, label: 'Equipos de escritorio' },
  { icon: Server, label: 'Servidores' },
  { icon: Router, label: 'Redes' },
  { icon: Printer, label: 'Impresión' },
  { icon: HardDrive, label: 'Respaldos' },
]
</script>

<template>
  <section id="equipos" class="section equipment" aria-labelledby="equipment-title">
    <div class="container equipment__inner">
      <div class="equipment__content">
        <header class="section-header" v-reveal>
          <p class="eyebrow">Equipos y asesoría</p>
          <h2 id="equipment-title" class="section-title">
            No solo desarrollamos software. <span class="gradient-text">Te acompañamos en todo.</span>
          </h2>
          <p class="section-lead">
            Tu operación necesita más que un buen sistema. Te ayudamos con los equipos, la
            infraestructura y el soporte para que todo funcione en conjunto.
          </p>
        </header>

        <ul class="equipment__list">
          <li v-for="(item, index) in equipmentItems" :key="item.title" class="equipment__item" v-reveal="index * 60">
            <span class="equipment__icon" aria-hidden="true">
              <component :is="item.icon" :size="20" :stroke-width="1.85" />
            </span>
            <div>
              <h3 class="equipment__title">{{ item.title }}</h3>
              <p class="equipment__text">{{ item.description }}</p>
            </div>
          </li>
        </ul>

        <a href="#contacto" class="btn btn-lime equipment__cta" v-reveal>
          Solicitar recomendación
          <ArrowRight :size="18" class="icon-shift" aria-hidden="true" />
        </a>
      </div>

      <div class="equipment__visual" v-reveal="150">
        <div class="process card">
          <div class="process__hardware" aria-hidden="true">
            <div v-for="hw in hardware" :key="hw.label" class="process__chip">
              <component :is="hw.icon" :size="22" :stroke-width="1.6" />
              <span>{{ hw.label }}</span>
            </div>
          </div>

          <div class="process__divider" aria-hidden="true"></div>

          <h3 class="process__heading">Así trabajamos contigo</h3>
          <ol class="process__steps">
            <li v-for="(step, index) in processSteps" :key="step.title" class="process__step">
              <span class="process__num" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
              <div>
                <p class="process__title">{{ step.title }}</p>
                <p class="process__text">{{ step.description }}</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.equipment__inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(2.5rem, 2rem + 4vw, 5rem);
  align-items: center;
}

.equipment .section-header {
  margin-bottom: 2.25rem;
}

.equipment__list {
  display: grid;
  gap: 1.25rem;
}

.equipment__item {
  display: flex;
  gap: 1rem;
}

.equipment__icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 42px;
  height: 42px;
  border-radius: 12px;
  color: var(--primary-text);
  background: var(--primary-soft);
}

.equipment__title {
  font-size: 1rem;
  font-weight: 700;
}

.equipment__text {
  margin-top: 0.2rem;
  font-size: 0.925rem;
  color: var(--text-muted);
}

.equipment__cta {
  margin-top: 2.25rem;
}

/* ---------- Tarjeta de proceso ---------- */
.equipment__visual {
  position: relative;
}

.equipment__visual::before {
  content: '';
  position: absolute;
  inset: 10% 5%;
  border-radius: 50%;
  background: var(--glow-blue);
  filter: blur(70px);
  z-index: -1;
}

.process {
  padding: clamp(1.5rem, 1rem + 2vw, 2.25rem);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-lg);
}

.process__hardware {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
}

.process__chip {
  display: grid;
  justify-items: center;
  gap: 0.5rem;
  padding: 1rem 0.5rem;
  border-radius: var(--radius);
  border: 1px solid var(--border);
  background: var(--surface-2);
  color: var(--text-muted);
  font-size: var(--fs-xs);
  font-weight: 500;
  text-align: center;
  transition:
    color var(--dur) var(--ease),
    border-color var(--dur) var(--ease),
    transform var(--dur) var(--ease);
}

.process__chip svg {
  color: var(--blue);
}

.process__chip:hover {
  color: var(--text);
  border-color: var(--primary-text);
  transform: translateY(-2px);
}

.process__divider {
  height: 1px;
  margin: 1.75rem 0 1.5rem;
  background: linear-gradient(90deg, transparent, var(--border), transparent);
}

.process__heading {
  margin-bottom: 1.25rem;
  font-size: 1.05rem;
}

.process__steps {
  position: relative;
  display: grid;
  gap: 1.25rem;
}

.process__steps::before {
  content: '';
  position: absolute;
  left: 17px;
  top: 8px;
  bottom: 8px;
  width: 2px;
  background: linear-gradient(var(--purple), var(--blue), var(--cyan));
  opacity: 0.35;
}

.process__step {
  position: relative;
  display: flex;
  gap: 1rem;
}

.process__num {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  font-family: var(--font-heading);
  font-size: var(--fs-xs);
  font-weight: 700;
  color: var(--text);
  background: var(--surface);
  border: 1px solid var(--border);
}

.process__step:first-child .process__num {
  color: #fff;
  border-color: transparent;
  background: var(--gradient-primary);
}

.process__title {
  font-weight: 600;
}

.process__text {
  font-size: var(--fs-sm);
  color: var(--text-muted);
}

@media (max-width: 960px) {
  .equipment__inner {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .process__hardware {
    grid-template-columns: repeat(2, 1fr);
  }

  .equipment__cta {
    width: 100%;
  }
}
</style>
