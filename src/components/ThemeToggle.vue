<script setup>
import { computed } from 'vue'
import { Sun, Moon } from 'lucide-vue-next'
import { useTheme } from '../composables/useTheme.js'

const { isDark, toggleTheme } = useTheme()
const label = computed(() => (isDark.value ? 'Activar modo claro' : 'Activar modo oscuro'))
</script>

<template>
  <button type="button" class="theme-toggle" :aria-label="label" :title="label" @click="toggleTheme">
    <span class="theme-toggle__icon" :class="{ 'is-active': !isDark }"><Sun :size="18" :stroke-width="2" /></span>
    <span class="theme-toggle__icon" :class="{ 'is-active': isDark }"><Moon :size="18" :stroke-width="2" /></span>
  </button>
</template>

<style scoped>
.theme-toggle {
  position: relative;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-full);
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text-muted);
  overflow: hidden;
  transition:
    color var(--dur) var(--ease),
    border-color var(--dur) var(--ease),
    transform var(--dur) var(--ease);
}

.theme-toggle:hover {
  color: var(--text);
  border-color: var(--primary-text);
}

.theme-toggle:active {
  transform: scale(0.94);
}

.theme-toggle__icon {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  opacity: 0;
  transform: translateY(70%) rotate(-60deg);
  transition:
    opacity 0.35s var(--ease-out),
    transform 0.45s var(--ease-out);
}

.theme-toggle__icon.is-active {
  opacity: 1;
  transform: none;
}
</style>
