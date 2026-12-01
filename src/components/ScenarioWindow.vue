<script setup>
/*
 * Ventana de producto del hero: un ejemplo de sistema (src/data/heroScenarios.js).
 * `shown` controla los pasos visibles (0-3): total → acción automática → resultado.
 * `compact` es la versión de teléfono (sin columna lateral, módulo ni acciones).
 */
defineProps({
  scenario: { type: Object, required: true },
  shown: { type: Number, default: 3 },
  compact: { type: Boolean, default: false },
})
</script>

<template>
  <div class="win" :class="{ 'win--compact': compact }" role="img" :aria-label="scenario.alt">
    <div class="win__bar" aria-hidden="true">
      <span class="win__dots"><i></i><i></i><i></i></span>
      <span class="win__title"><b>{{ scenario.title }}</b> · {{ scenario.subtitle }}</span>
      <span class="win__spacer"></span>
      <span class="win__meta">{{ scenario.module }}</span>
    </div>

    <Transition name="swap" mode="out-in">
      <div :key="scenario.id" class="win__body" aria-hidden="true">
        <aside class="win__list">
          <p class="win__list-head">{{ scenario.listHead }}</p>
          <div v-for="r in scenario.list" :key="r.id" class="win__row" :class="{ 'is-on': r.active }">
            <b>{{ r.id }}</b><span>{{ r.name }}</span>
            <em class="tag-mini" :class="{ 'tag-mini--info': r.tone === 'info' }">{{ r.status }}</em>
          </div>
        </aside>

        <div class="win__doc">
          <div v-for="it in scenario.items" :key="it.name" class="doc__item">
            <span class="doc__name">{{ it.name }}</span>
            <span class="doc__qty">{{ it.qty }}</span>
            <span class="doc__price">{{ it.amount }}</span>
          </div>

          <div class="doc__total" :class="{ 'is-off': shown < 1 }">
            <span>{{ scenario.total.label }}</span><strong>{{ scenario.total.value }}</strong>
          </div>

          <div class="doc__event" :class="{ 'is-off': shown < 2 }">
            <component :is="scenario.event.icon" :size="15" />
            <span class="doc__event-text">{{ scenario.event.text }}</span>
          </div>

          <div class="doc__event doc__event--ok" :class="{ 'is-off': shown < 3 }">
            <component :is="scenario.done.icon" :size="15" />
            <span class="doc__event-text">{{ scenario.done.text }}</span>
            <span class="doc__act doc__act--primary">{{ scenario.done.actions[0] }}</span>
            <span class="doc__act">{{ scenario.done.actions[1] }}</span>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.win {
  width: 100%;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: var(--surface);
  box-shadow: 0 30px 60px -24px rgba(4, 12, 30, 0.55);
  overflow: hidden;
  font-size: 13px;
  color: var(--text);
  font-variant-numeric: tabular-nums;
}

.win__bar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 9px 14px;
  border-bottom: 1px solid var(--border);
  background: var(--surface-2);
  color: var(--text-muted);
  white-space: nowrap;
}

.win__dots {
  display: inline-flex;
  gap: 6px;
}

.win__dots i {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--border-strong);
}

.win__title {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

.win__title b {
  color: var(--text);
  font-weight: 600;
}

.win__spacer {
  flex: 1;
}

.win__body {
  display: grid;
  grid-template-columns: 240px 1fr;
}

.win__list {
  padding: 12px 14px;
  border-right: 1px solid var(--border);
}

.win__list-head {
  margin-bottom: 6px;
  font-size: 12px;
  font-weight: 600;
  color: var(--text-muted);
}

.win__row {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
  border-radius: 8px;
  color: var(--text-muted);
}

.win__row b {
  color: var(--text);
  font-weight: 600;
  white-space: nowrap;
}

.win__row span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.win__row.is-on {
  background: var(--blue-soft);
}

.tag-mini {
  padding: 1px 7px;
  border-radius: 99px;
  font-size: 11px;
  font-style: normal;
  font-weight: 600;
  white-space: nowrap;
  color: var(--accent-text);
  background: var(--accent-soft);
}

.tag-mini--info {
  color: var(--blue);
  background: var(--blue-soft);
}

.win__doc {
  display: grid;
  align-content: start;
  gap: 8px;
  padding: 10px 18px 14px;
}

.doc__item {
  display: grid;
  grid-template-columns: 1fr auto 96px;
  gap: 16px;
  padding: 6px 0;
  border-bottom: 1px solid var(--border);
}

.doc__name {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.doc__qty {
  color: var(--text-muted);
}

.doc__price {
  text-align: right;
  font-weight: 500;
}

.doc__total {
  display: flex;
  justify-content: space-between;
  padding-top: 2px;
  color: var(--text-muted);
}

.doc__total strong {
  font-family: var(--font-heading);
  font-size: 16px;
  color: var(--text);
}

.doc__event {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
  border-radius: 8px;
  background: var(--blue-soft);
  color: var(--text);
}

.doc__event svg {
  flex-shrink: 0;
  color: var(--blue);
}

.doc__event--ok {
  background: var(--accent-soft);
}

.doc__event--ok svg {
  color: var(--accent-text);
}

.doc__event-text {
  flex: 1;
  min-width: 0;
}

.doc__act {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  border-radius: 8px;
  border: 1px solid var(--border);
}

.doc__act--primary {
  color: #fff;
  border-color: transparent;
  background: var(--gradient-primary);
}

/* Cada paso llega en su sitio; nada viaja */
.doc__total,
.doc__event {
  transition:
    opacity 0.35s var(--ease-out),
    transform 0.35s var(--ease-out);
}

.is-off {
  opacity: 0;
  transform: translateY(6px);
}

/* Cambio de ejemplo: fundido corto (la salida más rápida que la entrada) */
.swap-enter-active {
  transition: opacity 0.3s var(--ease-out);
}

.swap-leave-active {
  transition: opacity 0.15s var(--ease);
}

.swap-enter-from,
.swap-leave-to {
  opacity: 0;
}

/* Pantallas bajas: una sola línea en el documento para que la historia quede entera */
@media (max-height: 880px) and (min-width: 640px) {
  .win__bar {
    padding-block: 7px;
  }
  /* sin columna lateral: la historia (total → acción → resultado) cabe en el marco */
  .win__body {
    grid-template-columns: 1fr;
  }
  .win__list {
    display: none;
  }
  .win__doc {
    gap: 6px;
    padding-block: 8px 12px;
  }
  .doc__item:nth-child(n + 2) {
    display: none;
  }
  .doc__event {
    padding-block: 5px;
  }
}

/* Tablet: sin columna lateral */
@media (max-width: 960px) {
  .win__body {
    grid-template-columns: 1fr;
  }
  .win__list {
    display: none;
  }
}

/* Versión de teléfono (carrusel) */
.win--compact .win__body {
  grid-template-columns: 1fr;
}

.win--compact .win__list,
.win--compact .win__meta,
.win--compact .doc__act {
  display: none;
}

.win--compact .win__doc {
  padding: 10px 14px 14px;
}

.win--compact .doc__item {
  grid-template-columns: 1fr auto 78px;
  gap: 10px;
}
</style>
