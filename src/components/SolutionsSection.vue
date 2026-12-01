<script setup>
import { ref, computed } from 'vue'
import {
  Check,
  CircleCheck,
  LoaderCircle,
  ShoppingCart,
  Receipt,
  Boxes,
  Bell,
  FileText,
  Search,
  TrendingUp,
  TrendingDown,
} from 'lucide-vue-next'
import { solutions } from '../data/content.js'

const activeIndex = ref(0)
const active = computed(() => solutions[activeIndex.value])
const tabRefs = ref([])

function select(index) {
  activeIndex.value = index

  // En móvil las pestañas son una tira horizontal: centra la activa sin mover la página
  const tab = tabRefs.value[index]
  const strip = tab?.parentElement
  if (strip && strip.scrollWidth > strip.clientWidth) {
    const target = tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2
    strip.scrollTo({ left: target, behavior: 'smooth' })
  }
}

// Navegación con teclado (patrón WAI-ARIA Tabs)
function onKeydown(event) {
  const last = solutions.length - 1
  const keys = {
    ArrowDown: activeIndex.value === last ? 0 : activeIndex.value + 1,
    ArrowRight: activeIndex.value === last ? 0 : activeIndex.value + 1,
    ArrowUp: activeIndex.value === 0 ? last : activeIndex.value - 1,
    ArrowLeft: activeIndex.value === 0 ? last : activeIndex.value - 1,
    Home: 0,
    End: last,
  }
  if (!(event.key in keys)) return
  event.preventDefault()
  select(keys[event.key])
  tabRefs.value[activeIndex.value]?.focus()
}

// Datos ilustrativos de los mockups
const workflow = [
  { icon: ShoppingCart, title: 'Nuevo pedido recibido', meta: 'Tienda en línea', state: 'done' },
  { icon: Receipt, title: 'Factura generada', meta: 'Automático', state: 'done' },
  { icon: Boxes, title: 'Inventario actualizado', meta: '−3 unidades', state: 'done' },
  { icon: Bell, title: 'Cliente notificado', meta: 'Correo y WhatsApp', state: 'running' },
]
const documents = [
  { name: 'Contratos de proveedores', count: '128 archivos', progress: 100 },
  { name: 'Expedientes de personal', count: '64 archivos', progress: 100 },
  { name: 'Órdenes de compra 2024', count: '412 archivos', progress: 72 },
  { name: 'Facturas históricas', count: '1,920 archivos', progress: 45 },
]
const bars = [42, 58, 50, 72, 64, 86, 78]
const barLabels = ['L', 'M', 'M', 'J', 'V', 'S', 'D']
const records = [
  { name: 'Comercial Norte', type: 'Cliente', area: 'Ventas', status: 'Activo' },
  { name: 'Suministros Delta', type: 'Proveedor', area: 'Compras', status: 'Activo' },
  { name: 'Grupo Sol', type: 'Cliente', area: 'Ventas', status: 'Revisión' },
  { name: 'Logística Express', type: 'Proveedor', area: 'Operaciones', status: 'Activo' },
  { name: 'Clínica Vida', type: 'Cliente', area: 'Servicios', status: 'Activo' },
]
const metrics = [
  { label: 'Tiempo de despacho', value: '−32%', good: true, icon: TrendingDown },
  { label: 'Pedidos por día', value: '+18%', good: true, icon: TrendingUp },
  { label: 'Errores de captura', value: '−64%', good: true, icon: TrendingDown },
]
</script>

<template>
  <section id="soluciones" class="section section--alt solutions" aria-labelledby="solutions-title">
    <div class="container">
      <header class="section-header" v-reveal>
        <p class="eyebrow">Soluciones</p>
        <h2 id="solutions-title" class="section-title">
          Soluciones que transforman <span class="gradient-text">la forma en que trabajas</span>
        </h2>
        <p class="section-lead">
          Cada empresa tiene retos distintos. Diseñamos herramientas digitales que resuelven problemas
          reales de tu operación diaria.
        </p>
      </header>

      <div class="solutions__layout">
        <!-- Pestañas -->
        <div class="solutions__tabs" role="tablist" aria-label="Tipos de solución" aria-orientation="vertical" v-reveal>
          <button
            v-for="(item, index) in solutions"
            :id="`tab-${item.id}`"
            :key="item.id"
            :ref="(el) => (tabRefs[index] = el)"
            type="button"
            role="tab"
            class="solution-tab"
            :class="{ 'is-active': index === activeIndex }"
            :aria-selected="index === activeIndex"
            :aria-controls="`panel-${item.id}`"
            :tabindex="index === activeIndex ? 0 : -1"
            @click="select(index)"
            @keydown="onKeydown"
          >
            <span class="solution-tab__icon" aria-hidden="true">
              <component :is="item.icon" :size="20" :stroke-width="1.85" />
            </span>
            <span class="solution-tab__body">
              <span class="solution-tab__title">{{ item.title }}</span>
              <span class="solution-tab__desc">{{ item.description }}</span>
            </span>
          </button>
        </div>

        <!-- Panel -->
        <div
          :id="`panel-${active.id}`"
          class="solutions__panel"
          role="tabpanel"
          :aria-labelledby="`tab-${active.id}`"
          tabindex="0"
          v-reveal="120"
        >
          <div class="window">
            <div class="window__bar" aria-hidden="true">
              <span></span><span></span><span></span>
              <p class="window__url">app.tuempresa.com/{{ active.id }}</p>
            </div>

            <div class="window__body" aria-hidden="true">
              <Transition name="swap" mode="out-in">
                <!-- Automatización -->
                <div v-if="active.id === 'automatizacion'" key="a" class="mock">
                  <div class="mock__head">
                    <p class="mock__title">Flujo: Pedido → Entrega</p>
                    <span class="mock__pill mock__pill--lime">Activo</span>
                  </div>
                  <ol class="flow">
                    <li v-for="step in workflow" :key="step.title" class="flow__step" :class="`is-${step.state}`">
                      <span class="flow__icon"><component :is="step.icon" :size="16" /></span>
                      <div class="flow__text">
                        <p>{{ step.title }}</p>
                        <span>{{ step.meta }}</span>
                      </div>
                      <CircleCheck v-if="step.state === 'done'" :size="18" class="flow__state" />
                      <LoaderCircle v-else :size="18" class="flow__state spin" />
                    </li>
                  </ol>
                </div>

                <!-- Digitalización -->
                <div v-else-if="active.id === 'digitalizacion'" key="b" class="mock">
                  <div class="mock__head">
                    <p class="mock__title">Archivo digital</p>
                    <span class="mock__pill">2,524 documentos</span>
                  </div>
                  <ul class="docs">
                    <li v-for="doc in documents" :key="doc.name" class="docs__item">
                      <span class="docs__icon"><FileText :size="16" /></span>
                      <div class="docs__body">
                        <div class="docs__row">
                          <p>{{ doc.name }}</p>
                          <span>{{ doc.progress }}%</span>
                        </div>
                        <div class="bar"><span :style="{ width: doc.progress + '%' }"></span></div>
                        <small>{{ doc.count }}</small>
                      </div>
                    </li>
                  </ul>
                </div>

                <!-- Control administrativo -->
                <div v-else-if="active.id === 'control'" key="c" class="mock">
                  <div class="mock__head">
                    <p class="mock__title">Control semanal</p>
                    <span class="mock__pill">Esta semana</span>
                  </div>
                  <div class="kpis">
                    <div><small>Ingresos</small><strong>$12,480</strong></div>
                    <div><small>Gastos</small><strong>$4,920</strong></div>
                    <div><small>Por cobrar</small><strong>$2,140</strong></div>
                  </div>
                  <div class="chart">
                    <div v-for="(h, i) in bars" :key="i" class="chart__col">
                      <span class="chart__bar" :style="{ '--h': h + '%', '--d': i * 60 + 'ms' }"></span>
                      <small>{{ barLabels[i] }}</small>
                    </div>
                  </div>
                </div>

                <!-- Gestión de información -->
                <div v-else-if="active.id === 'informacion'" key="d" class="mock">
                  <div class="mock__head">
                    <div class="search"><Search :size="14" /> Buscar registros…</div>
                    <span class="mock__pill">Exportar</span>
                  </div>
                  <div class="table">
                    <div class="table__row table__row--head">
                      <span>Nombre</span><span>Tipo</span><span class="hide-sm">Área</span><span>Estado</span>
                    </div>
                    <div v-for="r in records" :key="r.name" class="table__row">
                      <span class="table__name">{{ r.name }}</span>
                      <span>{{ r.type }}</span>
                      <span class="hide-sm">{{ r.area }}</span>
                      <span><em class="status" :class="{ 'is-review': r.status === 'Revisión' }">{{ r.status }}</em></span>
                    </div>
                  </div>
                </div>

                <!-- Optimización operativa -->
                <div v-else key="e" class="mock mock--split">
                  <div class="gauge">
                    <div class="gauge__ring" style="--value: 78">
                      <div class="gauge__inner">
                        <strong>78%</strong>
                        <small>Eficiencia</small>
                      </div>
                    </div>
                  </div>
                  <ul class="metrics">
                    <li v-for="m in metrics" :key="m.label">
                      <span>{{ m.label }}</span>
                      <strong class="metrics__value"><component :is="m.icon" :size="14" /> {{ m.value }}</strong>
                    </li>
                  </ul>
                </div>
              </Transition>
            </div>
          </div>

          <ul class="solutions__points">
            <li v-for="point in active.points" :key="point">
              <Check :size="14" :stroke-width="3" aria-hidden="true" />
              {{ point }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.solutions__layout {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: clamp(1.5rem, 1rem + 3vw, 3.5rem);
  align-items: start;
}

/* ---------- Tabs ---------- */
.solutions__tabs {
  position: relative; /* referencia para offsetLeft de las pestañas */
  display: grid;
  gap: 0.6rem;
}

.solution-tab {
  display: flex;
  gap: 1rem;
  width: 100%;
  padding: 1.1rem 1.25rem;
  text-align: left;
  border-radius: var(--radius);
  border: 1px solid transparent;
  transition:
    background-color var(--dur) var(--ease),
    border-color var(--dur) var(--ease),
    box-shadow var(--dur) var(--ease);
}

.solution-tab:hover {
  background: color-mix(in srgb, var(--surface) 60%, transparent);
}

.solution-tab.is-active {
  background: var(--surface);
  border-color: var(--border);
  box-shadow: var(--shadow);
}

.solution-tab__icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 42px;
  height: 42px;
  border-radius: 12px;
  color: var(--text-muted);
  background: var(--surface);
  border: 1px solid var(--border);
  transition: all var(--dur) var(--ease);
}

.solution-tab.is-active .solution-tab__icon {
  color: #fff;
  border-color: transparent;
  background: var(--gradient-primary);
}

.solution-tab__body {
  display: grid;
  gap: 0.25rem;
  padding-top: 0.55rem;
}

.solution-tab__title {
  font-family: var(--font-heading);
  font-weight: 700;
  font-size: 1.02rem;
  color: var(--text-muted);
  transition: color var(--dur) var(--ease);
}

.solution-tab.is-active .solution-tab__title {
  color: var(--text);
}

.solution-tab__desc {
  display: grid;
  grid-template-rows: 0fr;
  overflow: hidden;
  font-size: 0.92rem;
  line-height: 1.6;
  color: var(--text-muted);
  opacity: 0;
  max-height: 0;
  transition:
    opacity var(--dur) var(--ease),
    max-height 0.4s var(--ease-out);
}

.solution-tab.is-active .solution-tab__desc {
  opacity: 1;
  max-height: 8rem;
}

/* ---------- Ventana mockup ---------- */
.solutions__panel {
  position: sticky;
  top: calc(var(--header-h) + 1.5rem);
  border-radius: var(--radius-lg);
}

.window {
  border-radius: var(--radius-lg);
  border: 1px solid var(--border);
  background: var(--mock-bg);
  box-shadow: var(--shadow-lg);
  overflow: hidden;
}

.window__bar {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0.8rem 1rem;
  border-bottom: 1px solid var(--border);
  background: var(--surface);
}

.window__bar > span {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--border-strong);
}

.window__bar > span:nth-child(1) {
  background: #f87171;
}
.window__bar > span:nth-child(2) {
  background: #fbbf24;
}
.window__bar > span:nth-child(3) {
  background: #34d399;
}

.window__url {
  flex: 1;
  max-width: 280px;
  margin-inline: auto;
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-full);
  background: var(--surface-2);
  font-size: var(--fs-xs);
  color: var(--text-soft);
  text-align: center;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.window__body {
  min-height: 360px;
  padding: 1.5rem;
  background: var(--bg);
}

.swap-enter-active {
  transition:
    opacity 0.25s var(--ease-out),
    transform 0.3s var(--ease-out);
}

.swap-leave-active {
  transition:
    opacity 0.15s var(--ease),
    transform 0.15s var(--ease);
}

.swap-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.swap-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

.mock {
  display: grid;
  gap: 1rem;
  font-size: var(--fs-sm);
  font-variant-numeric: tabular-nums;
}

.mock__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.mock__title {
  font-family: var(--font-heading);
  font-weight: 700;
  font-size: 1rem;
}

.mock__pill {
  padding: 0.25rem 0.7rem;
  border-radius: var(--radius-full);
  font-size: var(--fs-xs);
  font-weight: 600;
  color: var(--text-muted);
  background: var(--surface-2);
  border: 1px solid var(--border);
  white-space: nowrap;
}

.mock__pill--lime {
  color: var(--accent-text);
  background: var(--accent-soft);
  border-color: transparent;
}

/* Flujo */
.flow {
  position: relative;
  display: grid;
  gap: 0.75rem;
}

.flow::before {
  content: '';
  position: absolute;
  left: 1.95rem;
  top: 1.5rem;
  bottom: 1.5rem;
  width: 2px;
  background: linear-gradient(var(--purple), var(--cyan));
  opacity: 0.4;
}

.flow__step {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.9rem;
  padding: 0.8rem 1rem;
  border-radius: var(--radius);
  border: 1px solid var(--border);
  background: var(--surface);
}

.flow__icon {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 10px;
  color: var(--primary-text);
  background: var(--primary-soft);
}

.flow__text {
  flex: 1;
}

.flow__text p {
  font-weight: 600;
}

.flow__text span {
  font-size: var(--fs-xs);
  color: var(--text-muted);
}

.flow__state {
  color: var(--accent-text);
}

.flow__step.is-running {
  border-color: color-mix(in srgb, var(--blue) 45%, var(--border));
}

.flow__step.is-running .flow__state {
  color: var(--blue);
}

/* Documentos */
.docs {
  display: grid;
  gap: 0.75rem;
}

.docs__item {
  display: flex;
  gap: 0.9rem;
  padding: 0.85rem 1rem;
  border-radius: var(--radius);
  border: 1px solid var(--border);
  background: var(--surface);
}

.docs__icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: 10px;
  color: var(--blue);
  background: var(--blue-soft);
}

.docs__body {
  flex: 1;
  min-width: 0;
}

.docs__row {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  font-weight: 600;
}

.docs__row span {
  color: var(--text-muted);
  font-weight: 500;
}

.docs small {
  font-size: var(--fs-xs);
  color: var(--text-muted);
}

.bar {
  height: 6px;
  margin: 0.45rem 0 0.35rem;
  border-radius: 6px;
  background: var(--surface-2);
  overflow: hidden;
}

.bar span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--gradient-brand);
  animation: grow-x 0.9s var(--ease-out) both;
  transform-origin: left;
}

@keyframes grow-x {
  from {
    transform: scaleX(0);
  }
}

/* KPIs + barras */
.kpis {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
}

.kpis > div {
  display: grid;
  gap: 0.15rem;
  padding: 0.85rem 1rem;
  border-radius: var(--radius);
  border: 1px solid var(--border);
  background: var(--surface);
}

.kpis small {
  font-size: var(--fs-xs);
  color: var(--text-muted);
}

.kpis strong {
  font-family: var(--font-heading);
  font-size: 1.1rem;
}

.chart {
  display: flex;
  align-items: flex-end;
  gap: 0.75rem;
  height: 190px;
  padding: 1rem 1rem 0.6rem;
  border-radius: var(--radius);
  border: 1px solid var(--border);
  background: var(--surface);
}

.chart__col {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  gap: 0.4rem;
  height: 100%;
}

.chart__col small {
  font-size: var(--fs-xs);
  color: var(--text-soft);
}

.chart__bar {
  width: 100%;
  max-width: 34px;
  height: var(--h);
  border-radius: 8px 8px 4px 4px;
  background: linear-gradient(180deg, var(--blue), var(--purple));
  opacity: 0.9;
  transform-origin: bottom;
  animation: grow-y 0.8s var(--ease-out) both;
  animation-delay: var(--d);
}

.chart__col:nth-child(6) .chart__bar {
  background: linear-gradient(180deg, var(--cyan), var(--blue));
  opacity: 1;
}

@keyframes grow-y {
  from {
    transform: scaleY(0);
  }
}

/* Tabla */
.search {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex: 1;
  max-width: 260px;
  padding: 0.5rem 0.8rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text-soft);
  font-size: var(--fs-xs);
}

.table {
  border-radius: var(--radius);
  border: 1px solid var(--border);
  background: var(--surface);
  overflow: hidden;
}

.table__row {
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr 0.9fr;
  gap: 0.75rem;
  align-items: center;
  padding: 0.75rem 1rem;
  border-top: 1px solid var(--border);
  font-size: var(--fs-sm);
}

.table__row--head {
  border-top: 0;
  background: var(--surface-2);
  font-size: var(--fs-xs);
  font-weight: 600;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.table__name {
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.status {
  font-style: normal;
  padding: 0.15rem 0.55rem;
  border-radius: var(--radius-full);
  font-size: var(--fs-xs);
  font-weight: 600;
  color: var(--accent-text);
  background: var(--accent-soft);
}

.status.is-review {
  color: var(--primary-text);
  background: var(--primary-soft);
}

/* Gauge */
.mock--split {
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 2rem;
  min-height: 310px;
}

.gauge__ring {
  --size: 190px;
  display: grid;
  place-items: center;
  width: var(--size);
  height: var(--size);
  border-radius: 50%;
  background: conic-gradient(from 220deg, var(--purple), var(--blue), var(--cyan) calc(var(--value) * 1%), var(--surface-2) 0);
}

.gauge__inner {
  display: grid;
  place-items: center;
  align-content: center;
  width: calc(100% - 26px);
  height: calc(100% - 26px);
  border-radius: 50%;
  background: var(--bg);
}

.gauge__inner strong {
  font-family: var(--font-heading);
  font-size: 2.2rem;
  line-height: 1;
}

.gauge__inner small {
  margin-top: 0.3rem;
  font-size: var(--fs-xs);
  color: var(--text-muted);
}

.metrics {
  display: grid;
  gap: 0.75rem;
}

.metrics li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.9rem 1rem;
  border-radius: var(--radius);
  border: 1px solid var(--border);
  background: var(--surface);
}

.metrics span {
  color: var(--text-muted);
}

.metrics__value {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  color: var(--accent-text);
}

/* Puntos destacados */
.solutions__points {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-top: 1.25rem;
}

.solutions__points li {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.45rem 0.85rem;
  border-radius: var(--radius-full);
  border: 1px solid var(--border);
  background: var(--surface);
  font-size: var(--fs-sm);
  font-weight: 500;
}

.solutions__points svg {
  color: var(--accent-text);
}

/* ---------- Responsive ---------- */
@media (max-width: 960px) {
  .solutions__layout {
    /* minmax(0, …): la columna nunca crece más que la pantalla (evita scroll lateral a 320 px) */
    grid-template-columns: minmax(0, 1fr);
  }

  .solutions__panel {
    position: static;
  }

  .solutions__tabs {
    display: flex;
    gap: 0.5rem;
    overflow-x: auto;
    padding: 0.25rem 0.25rem 0.75rem;
    margin-inline: -0.25rem;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
  }

  .solutions__tabs::-webkit-scrollbar {
    display: none;
  }

  .solution-tab {
    flex: 0 0 auto;
    align-items: center;
    width: auto;
    gap: 0.6rem;
    padding: 0.5rem 1rem 0.5rem 0.5rem;
    border-radius: var(--radius-full);
    border-color: var(--border);
    background: var(--surface);
    scroll-snap-align: start;
  }

  .solution-tab__icon {
    width: 34px;
    height: 34px;
    border-radius: 50%;
  }

  .solution-tab__body {
    padding-top: 0;
  }

  .solution-tab__title {
    font-size: 0.9rem;
    white-space: nowrap;
  }

  .solution-tab__desc {
    display: none;
  }

  .solution-tab.is-active {
    box-shadow: var(--shadow-sm);
    border-color: var(--primary-text);
  }
}

@media (max-width: 560px) {
  .window__body {
    min-height: 0;
    padding: 1rem;
  }

  .kpis {
    grid-template-columns: 1fr 1fr;
  }

  .kpis > div:last-child {
    display: none;
  }

  .chart {
    height: 150px;
    gap: 0.4rem;
  }

  .table__row {
    grid-template-columns: 1.5fr 1fr 0.9fr;
  }

  .hide-sm {
    display: none;
  }

  .mock--split {
    grid-template-columns: 1fr;
    justify-items: center;
    gap: 1.25rem;
  }

  .metrics {
    width: 100%;
  }

  .gauge__ring {
    --size: 160px;
  }
}
</style>
