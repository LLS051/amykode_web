<script setup>
/*
 * Logo oficial de Amykode.
 * - Isotipo: SVG vectorial con el degradado original (idéntico en ambos temas).
 * - Wordmark: letras originales recortadas del PNG oficial y usadas como máscara CSS,
 *   rellenas con el color de texto del tema (blanco en dark, oscuro en light).
 * Todas las medidas siguen las proporciones del lockup original (isotipo = 120 u de alto).
 */
import { computed } from 'vue'
import isotipo from '../assets/logo/amykode-isotipo.svg'
import wordmark from '../assets/logo/amykode-wordmark.png'

const props = defineProps({
  /** Alto del isotipo en px */
  size: { type: Number, default: 30 },
  /** Mostrar el wordmark "amykode" junto al isotipo */
  showText: { type: Boolean, default: true },
})

const style = computed(() => ({
  '--u': `${props.size / 120}px`,
  '--wordmark': `url("${wordmark}")`,
}))
</script>

<template>
  <span class="logo" :style="style" role="img" aria-label="Amykode">
    <img class="logo__mark" :src="isotipo" alt="" aria-hidden="true" />
    <span v-if="showText" class="logo__wordmark" aria-hidden="true"></span>
  </span>
</template>

<style scoped>
.logo {
  display: inline-flex;
  align-items: flex-start;
  gap: calc(20 * var(--u));
  line-height: 0;
}

.logo__mark {
  flex-shrink: 0;
  width: calc(148 * var(--u));
  height: calc(122 * var(--u));
  margin: calc(-1 * var(--u));
}

.logo__wordmark {
  display: block;
  width: calc(455 * var(--u));
  height: calc(103 * var(--u));
  margin-top: calc(10 * var(--u));
  background: var(--text);
  -webkit-mask: var(--wordmark) center / contain no-repeat;
  mask: var(--wordmark) center / contain no-repeat;
}
</style>
