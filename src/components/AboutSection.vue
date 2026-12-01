<script setup>
import { pillars } from '../data/content.js'
import isotipo from '../assets/logo/amykode-isotipo.svg'
</script>

<template>
  <section id="nosotros" class="section section--alt about" aria-labelledby="about-title">
    <div class="container">
      <div class="about__intro">
        <div v-reveal>
          <p class="eyebrow">Nosotros</p>
          <h2 id="about-title" class="section-title">
            Más que tecnología, <span class="gradient-text">soluciones que funcionan.</span>
          </h2>
        </div>

        <div class="about__copy" v-reveal="100">
          <p class="about__text">
            En Amykode creemos que cada negocio tiene necesidades diferentes. Por eso desarrollamos
            soluciones digitales personalizadas, combinando tecnología, conocimiento y acompañamiento
            para convertir ideas en herramientas que generan resultados.
          </p>
          <div class="about__signature">
            <img :src="isotipo" width="28" height="28" alt="" aria-hidden="true" />
            <span>Ideas que funcionan.</span>
          </div>
        </div>
      </div>

      <ul class="about__pillars">
        <li v-for="(pillar, index) in pillars" :key="pillar.title" class="pillar" v-reveal="index * 90">
          <div class="pillar__top">
            <span class="pillar__icon" aria-hidden="true">
              <component :is="pillar.icon" :size="22" :stroke-width="1.75" />
            </span>
            <span class="pillar__num" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
          </div>
          <h3 class="pillar__title">{{ pillar.title }}</h3>
          <p class="pillar__text">{{ pillar.description }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.about__intro {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(1.5rem, 1rem + 4vw, 5rem);
  align-items: end;
  margin-bottom: clamp(2.5rem, 2rem + 3vw, 4.5rem);
}

.about__text {
  font-size: var(--fs-md);
  line-height: 1.75;
  color: var(--text-muted);
}

.about__signature {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  margin-top: 1.5rem;
  font-family: var(--font-heading);
  font-weight: 700;
  color: var(--text);
}

.about__pillars {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
}

.pillar {
  position: relative;
  padding: 2rem 1.75rem;
  border-radius: var(--radius-lg);
  border: 1px solid var(--border);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
  overflow: hidden;
  transition:
    transform 0.35s var(--ease-out),
    box-shadow 0.35s var(--ease-out);
}

.pillar::before {
  content: '';
  position: absolute;
  inset: 0 0 auto;
  height: 3px;
  background: var(--gradient-brand);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.5s var(--ease-out);
}

.pillar:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow);
}

.pillar:hover::before {
  transform: scaleX(1);
}

.pillar__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
}

.pillar__icon {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 14px;
  color: #fff;
  background: var(--gradient-primary);
  box-shadow: var(--shadow-primary);
}

.pillar__num {
  font-family: var(--font-heading);
  font-size: 2.25rem;
  font-weight: 800;
  line-height: 1;
  color: transparent;
  -webkit-text-stroke: 1px var(--border-strong);
}

[data-theme='dark'] .pillar__num {
  -webkit-text-stroke-color: #34466a;
}

.pillar__title {
  font-size: 1.25rem;
}

.pillar__text {
  margin-top: 0.6rem;
  font-size: 0.95rem;
  line-height: 1.7;
  color: var(--text-muted);
}

@media (max-width: 960px) {
  .about__intro {
    grid-template-columns: 1fr;
    align-items: start;
  }

  .about__pillars {
    grid-template-columns: 1fr;
  }
}

@media (min-width: 640px) and (max-width: 960px) {
  .about__pillars {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .pillar:last-child {
    grid-column: 1 / -1;
  }
}
</style>
