<script setup>
import { ref, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { Menu, X, ArrowRight } from 'lucide-vue-next'
import AmykodeLogo from './AmykodeLogo.vue'
import ThemeToggle from './ThemeToggle.vue'
import { navLinks } from '../data/content.js'

const isScrolled = ref(false)
const isOpen = ref(false)
const activeId = ref('inicio')
const toggleButton = ref(null)
const mobileMenu = ref(null)

let sectionObserver
let desktopQuery

function onScroll() {
  isScrolled.value = window.scrollY > 12
}

function closeMenu() {
  isOpen.value = false
}

function toggleMenu() {
  isOpen.value = !isOpen.value
}

function onKeydown(event) {
  if (event.key === 'Escape' && isOpen.value) {
    closeMenu()
    toggleButton.value?.focus()
  }
}

function onDesktopChange(event) {
  if (event.matches) closeMenu()
}

// Con el menú abierto, el contenido de fondo queda inerte: Tab no puede llegar a elementos tapados
function setBackgroundInert(inert) {
  document.querySelectorAll('main, footer, .wa-button').forEach((el) => {
    el.inert = inert
  })
}

watch(isOpen, async (open) => {
  document.body.classList.toggle('no-scroll', open)
  setBackgroundInert(open)
  if (open) {
    await nextTick()
    mobileMenu.value?.querySelector('a')?.focus()
  }
})

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)

  desktopQuery = window.matchMedia('(min-width: 961px)')
  desktopQuery.addEventListener('change', onDesktopChange)

  // Resalta el enlace de la sección visible
  sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) activeId.value = entry.target.id
      })
    },
    { rootMargin: '-45% 0px -50% 0px' },
  )
  navLinks.forEach(({ id }) => {
    const section = document.getElementById(id)
    if (section) sectionObserver.observe(section)
  })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
  desktopQuery?.removeEventListener('change', onDesktopChange)
  sectionObserver?.disconnect()
  document.body.classList.remove('no-scroll')
  setBackgroundInert(false)
})
</script>

<template>
  <header class="navbar" :class="{ 'is-scrolled': isScrolled || isOpen }">
    <nav class="container navbar__inner" aria-label="Navegación principal">
      <a href="#inicio" class="navbar__brand" aria-label="Amykode — ir al inicio" @click="closeMenu">
        <AmykodeLogo />
      </a>

      <ul class="navbar__links">
        <li v-for="link in navLinks" :key="link.id">
          <a
            :href="`#${link.id}`"
            class="navbar__link"
            :class="{ 'is-active': activeId === link.id }"
            :aria-current="activeId === link.id ? 'location' : undefined"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>

      <div class="navbar__actions">
        <ThemeToggle />
        <a href="#contacto" class="btn btn-primary navbar__cta">
          Solicitar asesoría
          <ArrowRight :size="16" class="icon-shift" aria-hidden="true" />
        </a>
        <button
          ref="toggleButton"
          type="button"
          class="navbar__toggle"
          :aria-expanded="isOpen"
          aria-controls="mobile-menu"
          :aria-label="isOpen ? 'Cerrar menú' : 'Abrir menú'"
          @click="toggleMenu"
        >
          <X v-if="isOpen" :size="22" aria-hidden="true" />
          <Menu v-else :size="22" aria-hidden="true" />
        </button>
      </div>
    </nav>

    <Transition name="menu">
      <div v-show="isOpen" id="mobile-menu" ref="mobileMenu" class="mobile-menu">
        <div class="container">
          <ul class="mobile-menu__links">
            <li v-for="(link, index) in navLinks" :key="link.id" :style="{ '--i': index }">
              <a
                :href="`#${link.id}`"
                class="mobile-menu__link"
                :class="{ 'is-active': activeId === link.id }"
                @click="closeMenu"
              >
                {{ link.label }}
                <ArrowRight :size="18" aria-hidden="true" />
              </a>
            </li>
          </ul>
          <a href="#contacto" class="btn btn-primary btn-lg mobile-menu__cta" @click="closeMenu">
            Solicitar asesoría
          </a>
        </div>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.navbar {
  position: fixed;
  inset: 0 0 auto;
  z-index: var(--z-header);
  border-bottom: 1px solid transparent;
  transition:
    background-color var(--dur) var(--ease),
    border-color var(--dur) var(--ease),
    backdrop-filter var(--dur) var(--ease);
}

.navbar.is-scrolled {
  background: var(--header-bg);
  border-bottom-color: var(--border);
  backdrop-filter: saturate(160%) blur(14px);
  -webkit-backdrop-filter: saturate(160%) blur(14px);
}

.navbar__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  height: var(--header-h);
}

.navbar__brand {
  display: inline-flex;
  border-radius: var(--radius-sm);
}

.navbar__links {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.navbar__link {
  position: relative;
  display: inline-flex;
  padding: 0.5rem 0.9rem;
  font-size: 0.925rem;
  font-weight: 500;
  color: var(--text-muted);
  border-radius: var(--radius-full);
  transition:
    color var(--dur) var(--ease),
    background-color var(--dur) var(--ease);
}

.navbar__link:hover {
  color: var(--text);
}

.navbar__link.is-active {
  color: var(--text);
}

.navbar__link::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 2px;
  width: 16px;
  height: 2px;
  border-radius: 2px;
  background: var(--gradient-brand);
  transform: translateX(-50%) scaleX(0);
  transition: transform var(--dur) var(--ease);
}

.navbar__link.is-active::after {
  transform: translateX(-50%) scaleX(1);
}

.navbar__actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.navbar__toggle {
  display: none;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-full);
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
}

/* ---------- Menú móvil ---------- */
.mobile-menu {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  height: calc(100dvh - var(--header-h));
  overflow-y: auto;
  padding-block: 1.5rem 2rem;
  background: var(--bg);
  border-top: 1px solid var(--border);
}

.mobile-menu__links {
  display: grid;
  gap: 0.25rem;
}

.mobile-menu__link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 0.25rem;
  font-family: var(--font-heading);
  font-size: 1.35rem;
  font-weight: 600;
  color: var(--text);
  border-bottom: 1px solid var(--border);
}

.mobile-menu__link svg {
  color: var(--text-soft);
  transition: transform var(--dur) var(--ease), color var(--dur) var(--ease);
}

.mobile-menu__link.is-active svg,
.mobile-menu__link:hover svg {
  color: var(--primary-text);
  transform: translateX(4px);
}

.mobile-menu__cta {
  width: 100%;
  margin-top: 2rem;
}

.menu-enter-active {
  transition:
    opacity 0.25s var(--ease-out),
    transform 0.3s var(--ease-out);
}

.menu-leave-active {
  transition:
    opacity 0.16s var(--ease),
    transform 0.16s var(--ease);
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.menu-enter-active .mobile-menu__links li {
  animation: menu-item 0.4s var(--ease-out) both;
  animation-delay: calc(var(--i) * 40ms + 60ms);
}

@keyframes menu-item {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
}

@media (max-width: 960px) {
  .navbar__links,
  .navbar__cta {
    display: none;
  }

  .navbar__toggle {
    display: grid;
  }
}

@media (min-width: 961px) {
  .mobile-menu {
    display: none !important;
  }
}
</style>
