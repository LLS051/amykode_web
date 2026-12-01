<script setup>
/*
 * Portada de Amykode — tasteskill 2.5 (design-taste-frontend)
 * kind: software · hero dealt: centred (layout-history: .taste-skill/layout-history.json)
 * Marca del cliente por encima del deal: paleta morado-azul-cian, Montserrat + Inter, dark/light.
 * Composición: pill con dato concreto, h1 centrado con el isotipo en línea, lead, dos acciones,
 * y la ventana del producto en un marco iluminado al pie del hero.
 *
 * Ejemplos de sistemas (src/data/heroScenarios.js):
 *  - Desktop/tablet: selector de ejemplos + una ventana animada. Al terminar la animación de un
 *    ejemplo pasa al siguiente, en bucle. Un clic salta a ese ejemplo y la rotación sigue desde ahí.
 *    Botón de pausa (corre más de 5 s); reposa con movimiento reducido, fuera de pantalla o con la
 *    pestaña oculta.
 *  - Teléfono: carrusel deslizable (scroll-snap), un ejemplo por diapositiva, con puntos.
 *    Desviación consciente del skill (que evita carruseles), pedida por el cliente.
 */
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { ArrowRight, Pause, Play } from 'lucide-vue-next'
import isotipo from '../assets/logo/amykode-isotipo.svg'
import ScenarioWindow from './ScenarioWindow.vue'
import { heroScenarios } from '../data/heroScenarios.js'

const total = heroScenarios.length

/* ---------- Desktop: rotación con la animación de pasos ---------- */
const current = ref(0)
const scenario = computed(() => heroScenarios[current.value])

const TOTAL_STEPS = 3
const shown = ref(TOTAL_STEPS)
const paused = ref(false)
const canAnimate = ref(false)
const frame = ref(null)

let runId = 0
let timer
let onScreen = true
let observer
let motionQuery
let wideQuery

const wait = (ms) => new Promise((resolve) => (timer = setTimeout(resolve, ms)))

function stop() {
  runId++
  clearTimeout(timer)
  shown.value = TOTAL_STEPS
}

// Reproduce los pasos del ejemplo actual: total → acción automática → resultado
async function playSteps(alive) {
  shown.value = 0
  await wait(420) // deja terminar el fundido del cambio de ejemplo
  for (let n = 1; n <= TOTAL_STEPS; n++) {
    await wait(n === 1 ? 300 : 900)
    if (!alive()) return false
    shown.value = n
  }
  return true
}

// Ciclo: el ejemplo termina, se sostiene 2.6 s y pasa al siguiente, en bucle
async function run({ playFirst = false } = {}) {
  const id = ++runId
  const alive = () => id === runId
  if (playFirst) {
    if (!(await playSteps(alive))) return
  } else {
    shown.value = TOTAL_STEPS
  }
  while (alive()) {
    await wait(2600)
    if (!alive()) return
    current.value = (current.value + 1) % total
    if (!(await playSteps(alive))) return
  }
}

const isRunning = () => canAnimate.value && !paused.value && onScreen && !document.hidden

function sync() {
  canAnimate.value = !motionQuery.matches && wideQuery.matches
  if (isRunning()) {
    if (shown.value === TOTAL_STEPS) run()
  } else {
    stop()
  }
}

function pick(index) {
  current.value = index
  if (isRunning()) run({ playFirst: true })
  else stop()
}

function togglePause() {
  paused.value = !paused.value
  sync()
}

const pauseLabel = computed(() =>
  paused.value ? 'Reanudar la rotación de ejemplos' : 'Pausar la rotación de ejemplos',
)

/* ---------- Teléfono: carrusel ---------- */
const track = ref(null)
const slide = ref(0)
let scrollFrame

function slideStep() {
  const el = track.value
  const first = el?.children[0]
  if (!first) return 0
  const gap = parseFloat(getComputedStyle(el).columnGap) || 0
  return first.offsetWidth + gap
}

function onTrackScroll() {
  cancelAnimationFrame(scrollFrame)
  scrollFrame = requestAnimationFrame(() => {
    const step = slideStep()
    if (!step) return
    slide.value = Math.min(total - 1, Math.max(0, Math.round(track.value.scrollLeft / step)))
  })
}

function goToSlide(index) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  track.value?.scrollTo({ left: index * slideStep(), behavior: reduce ? 'auto' : 'smooth' })
  slide.value = index
}

onMounted(() => {
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  wideQuery = window.matchMedia('(min-width: 640px)')
  motionQuery.addEventListener('change', sync)
  wideQuery.addEventListener('change', sync)
  document.addEventListener('visibilitychange', sync)
  observer = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting
    sync()
  })
  if (frame.value) observer.observe(frame.value)
  sync()
})

onBeforeUnmount(() => {
  stop()
  cancelAnimationFrame(scrollFrame)
  observer?.disconnect()
  motionQuery?.removeEventListener('change', sync)
  wideQuery?.removeEventListener('change', sync)
  document.removeEventListener('visibilitychange', sync)
})
</script>

<template>
  <section id="inicio" class="hero hero--centred" data-enter aria-labelledby="hero-title">
    <div class="container wrap hero__inner">
      <div class="hero__c">
        <p class="hero__pill">
          <span class="hero__pill-dot" aria-hidden="true"></span>
          8 servicios para empresas y emprendedores
        </p>

        <h1 id="hero-title" class="hero__title">
          <span class="hero__line"><img class="hero__mark" :src="isotipo" alt="" aria-hidden="true" />Tu idea,</span>
          <span class="hero__line gradient-text">en buenas manos.</span>
        </h1>

        <p class="hero__lead">
          Transformamos tus ideas en soluciones digitales. Desarrollamos software, aplicaciones y
          plataformas diseñadas para optimizar tu negocio y ayudarte a crecer.
        </p>

        <div class="hero__actions">
          <a href="#contacto" class="btn btn-primary">
            Solicitar asesoría
            <ArrowRight :size="18" class="icon-shift" aria-hidden="true" />
          </a>
          <a href="#servicios" class="btn btn-secondary">Ver los servicios</a>
        </div>
      </div>

      <!-- Marco iluminado con los ejemplos de sistemas -->
      <div ref="frame" class="hero__frame hero__window">
        <!-- Desktop / tablet: selector + ventana animada -->
        <div class="hero__desk">
          <div class="hero__picker" role="group" aria-label="Ejemplos de sistemas que desarrollamos">
            <button
              v-for="(item, index) in heroScenarios"
              :key="item.id"
              type="button"
              class="chip"
              :aria-pressed="index === current"
              @click="pick(index)"
            >
              <component :is="item.icon" :size="15" aria-hidden="true" />
              {{ item.label }}
            </button>

            <button
              v-if="canAnimate"
              type="button"
              class="chip chip--icon"
              :aria-pressed="paused"
              :aria-label="pauseLabel"
              :title="pauseLabel"
              @click="togglePause"
            >
              <Play v-if="paused" :size="15" aria-hidden="true" />
              <Pause v-else :size="15" aria-hidden="true" />
            </button>
          </div>

          <ScenarioWindow class="hero__win" :scenario="scenario" :shown="shown" />
        </div>

        <!-- Teléfono: carrusel deslizable -->
        <div class="carousel" role="region" aria-roledescription="carrusel" aria-label="Ejemplos de sistemas que desarrollamos">
          <div ref="track" class="carousel__track" @scroll.passive="onTrackScroll">
            <div
              v-for="(item, index) in heroScenarios"
              :key="item.id"
              class="carousel__slide"
              role="group"
              aria-roledescription="diapositiva"
              :aria-label="`${index + 1} de ${total}: ${item.label}`"
            >
              <p class="carousel__label">
                <span class="carousel__name">
                  <component :is="item.icon" :size="15" aria-hidden="true" />
                  {{ item.label }}
                </span>
                <span class="carousel__count" aria-hidden="true">{{ index + 1 }} / {{ total }}</span>
              </p>
              <ScenarioWindow :scenario="item" compact />
            </div>
          </div>

          <div class="carousel__dots">
            <button
              v-for="(item, index) in heroScenarios"
              :key="item.id"
              type="button"
              class="carousel__dot"
              :aria-label="`Ver ejemplo: ${item.label}`"
              :aria-current="index === slide ? 'true' : undefined"
              @click="goToSlide(index)"
            >
              <span aria-hidden="true"></span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ---------- El hero: exactamente la primera pantalla ---------- */
.hero {
  position: relative;
  height: 100svh;
  min-height: 560px;
  padding-top: calc(var(--header-h) + 48px);
  padding-bottom: 48px;
  overflow: hidden;
  isolation: isolate;
  /* Luz cenital azul-cian (sin violeta), un solo gesto de fondo */
  background:
    radial-gradient(60% 50% at 50% 0%, rgba(56, 130, 246, 0.16), transparent 70%),
    var(--bg);
}

[data-theme='light'] .hero {
  background:
    radial-gradient(60% 50% at 50% 0%, rgba(56, 130, 246, 0.1), transparent 70%),
    var(--bg);
}

.hero__inner {
  display: flex;
  flex-direction: column;
  height: 100%;
}

/* ---------- Texto centrado ---------- */
.hero__c {
  display: grid;
  justify-items: center;
  gap: 16px;
  max-width: 880px;
  margin-inline: auto;
  text-align: center;
}

.hero__pill {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  min-height: 32px;
  padding: 0.3rem 0.9rem 0.3rem 0.75rem;
  border-radius: var(--radius-full);
  border: 1px solid var(--border);
  background: var(--surface);
  font-size: var(--fs-sm);
  font-weight: 500;
  color: var(--text-muted);
}

.hero__pill-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--lime);
  box-shadow: 0 0 0 4px var(--accent-soft);
}

.hero__title {
  max-width: none;
  font-size: clamp(2.5rem, 1.75rem + 3.05vw, 4.5rem);
  font-weight: 600;
  line-height: 1.04;
  letter-spacing: -0.035em;
}

.hero__line {
  display: block;
  white-space: nowrap;
}

.hero__mark {
  display: inline-block;
  width: 0.8em;
  height: auto;
  margin-right: 0.18em;
  vertical-align: -0.04em;
}

.hero__lead {
  max-width: 68ch;
  font-size: clamp(1.05rem, 0.98rem + 0.3vw, 1.25rem);
  line-height: 1.5;
  color: var(--text-muted);
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 12px;
}

/* ---------- Marco iluminado ---------- */
.hero__frame {
  --on-frame: #ffffff;
  --chip-bg: rgba(8, 15, 26, 0.38);
  --chip-border: rgba(255, 255, 255, 0.28);
  --chip-on-bg: #ffffff;
  --chip-on-ink: #0f172a;
  position: relative;
  flex: 1 1 0;
  min-height: clamp(170px, 28svh, 340px);
  margin-top: 32px;
  overflow: hidden;
  border-radius: var(--radius-lg);
  /* Luz de marca en azul y cian (la regla del skill: nada violeta en los fondos) */
  background:
    radial-gradient(80% 120% at 12% 0%, rgba(6, 214, 214, 0.55), transparent 60%),
    radial-gradient(70% 120% at 88% 10%, rgba(56, 130, 246, 0.75), transparent 62%),
    linear-gradient(180deg, #1d4ed8 0%, #0b1b3a 100%);
  -webkit-mask-image: linear-gradient(to bottom, #000 92%, transparent);
  mask-image: linear-gradient(to bottom, #000 92%, transparent);
}

[data-theme='light'] .hero__frame {
  --on-frame: #0f172a;
  --chip-bg: rgba(255, 255, 255, 0.6);
  --chip-border: rgba(15, 23, 42, 0.14);
  --chip-on-bg: #0f172a;
  --chip-on-ink: #ffffff;
  background:
    radial-gradient(80% 120% at 12% 0%, rgba(6, 214, 214, 0.45), transparent 60%),
    radial-gradient(70% 120% at 88% 10%, rgba(56, 130, 246, 0.55), transparent 62%),
    linear-gradient(180deg, #93c5fd 0%, #dbeafe 100%);
}

/* ---------- Desktop / tablet: selector + ventana ---------- */
.hero__desk {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  height: 100%;
  padding: 14px 40px 0;
}

.hero__picker {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px;
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 34px;
  padding: 0 14px;
  border-radius: var(--radius-full);
  border: 1px solid var(--chip-border);
  background: var(--chip-bg);
  color: var(--on-frame);
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  transition:
    background-color var(--dur) var(--ease),
    color var(--dur) var(--ease),
    transform var(--dur-fast) var(--ease);
}

.chip svg {
  flex-shrink: 0; /* el icono nunca se comprime */
}

.chip:hover {
  transform: translateY(-1px);
}

.chip:active {
  transform: translateY(0) scale(0.98);
}

.chip[aria-pressed='true']:not(.chip--icon) {
  background: var(--chip-on-bg);
  color: var(--chip-on-ink);
  border-color: transparent;
}

.chip--icon {
  width: 34px;
  padding: 0;
  justify-content: center;
}

.hero__win {
  max-width: 880px;
  flex: none;
}

/* ---------- Teléfono: carrusel ---------- */
.carousel {
  display: none;
}

/* ---------- Entrada única al cargar (data-enter) ---------- */
@media (prefers-reduced-motion: no-preference) {
  :global(html.m-enter) .hero__c > *,
  :global(html.m-enter) .hero__frame {
    animation: hero-enter 0.8s var(--ease-out) both;
  }
  :global(html.m-enter) .hero__c > :nth-child(2) {
    animation-delay: 60ms;
  }
  :global(html.m-enter) .hero__c > :nth-child(3) {
    animation-delay: 120ms;
  }
  :global(html.m-enter) .hero__c > :nth-child(4) {
    animation-delay: 180ms;
  }
  :global(html.m-enter) .hero__frame {
    animation-delay: 260ms;
  }
}

@keyframes hero-enter {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
}

/* ---------- Pantallas bajas (1024x768 y similares) ---------- */
@media (max-height: 880px) and (min-width: 640px) {
  /* menos pie para que la ventana muestre los tres pasos */
  .hero {
    padding-bottom: 24px;
  }
  .hero__title {
    font-size: clamp(2.25rem, 1.5rem + 2.6vw, 3.6rem);
  }
  .hero__frame {
    margin-top: 20px;
    -webkit-mask-image: linear-gradient(to bottom, #000 92%, transparent);
    mask-image: linear-gradient(to bottom, #000 92%, transparent);
  }
  .hero__desk {
    padding-top: 10px;
    gap: 8px;
  }
  .chip {
    min-height: 30px;
    padding-inline: 12px;
    font-size: 12.5px;
  }
  .chip--icon {
    width: 30px;
    padding: 0;
  }
}

/* Laptops 1366×768 y 1280×720 (≤760 px visibles): titular y aire más contenidos */
@media (max-height: 760px) and (min-width: 640px) {
  .hero {
    padding-top: calc(var(--header-h) + 24px);
    padding-bottom: 12px;
  }
  .hero__c {
    gap: 12px;
  }
  .hero__title {
    font-size: clamp(2.1rem, 1.4rem + 2vw, 2.7rem);
  }
  .hero__lead {
    font-size: 1rem;
  }
  .hero__frame {
    margin-top: 14px;
  }
}

/* ---------- Tablet ---------- */
@media (max-width: 960px) {
  .hero__desk {
    padding-inline: 24px;
  }
}

/* ---------- Teléfono ---------- */
@media (max-width: 639px) {
  /* El hero ocupa al menos una pantalla y crece con lo que contiene */
  .hero {
    height: auto;
    min-height: 100svh;
    padding-top: calc(var(--header-h) + 32px);
    padding-bottom: 24px;
  }
  .hero__inner {
    height: auto;
    min-height: calc(100svh - var(--header-h) - 56px);
  }
  .hero__pill {
    font-size: 13px;
    text-wrap: balance;
  }
  .hero__line {
    white-space: normal;
  }
  .hero__actions {
    width: 100%;
    flex-direction: column;
  }
  .hero__actions .btn {
    width: 100%;
  }

  .hero__frame {
    flex: 1 0 auto;
    min-height: 0;
    margin-top: 28px;
    padding: 16px 0 8px;
    -webkit-mask-image: none;
    mask-image: none;
  }

  .hero__desk {
    display: none;
  }

  .carousel {
    display: block;
  }

  .carousel__track {
    display: flex;
    gap: 12px;
    padding-inline: 16px;
    scroll-padding-inline: 16px;
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
  }

  .carousel__track::-webkit-scrollbar {
    display: none;
  }

  /* Cada diapositiva deja asomar la siguiente: invita a deslizar */
  .carousel__slide {
    flex: 0 0 calc(100% - 28px);
    scroll-snap-align: start;
    scroll-snap-stop: always;
  }

  .carousel__label {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 10px;
    color: var(--on-frame);
    font-size: 14px;
    font-weight: 600;
  }

  .carousel__name {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .carousel__count {
    font-size: 13px;
    font-weight: 500;
    opacity: 0.85;
    font-variant-numeric: tabular-nums;
  }

  .carousel__dots {
    display: flex;
    justify-content: center;
    margin-top: 4px;
  }

  /* Zona táctil de 44x44 con un punto visual pequeño */
  .carousel__dot {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
  }

  .carousel__dot span {
    width: 8px;
    height: 8px;
    border-radius: 99px;
    background: var(--on-frame);
    opacity: 0.45;
    transition:
      width var(--dur) var(--ease),
      opacity var(--dur) var(--ease);
  }

  .carousel__dot[aria-current='true'] span {
    width: 22px;
    opacity: 1;
  }
}
</style>
