<script setup>
import { computed } from 'vue'
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Youtube, ArrowUp } from 'lucide-vue-next'
import AmykodeLogo from './AmykodeLogo.vue'
import BrandIcon from './icons/BrandIcon.vue'
import { navLinks, services } from '../data/content.js'
import { site } from '../config/site.js'
import { usePrivacyDialog } from '../composables/usePrivacyDialog.js'

const { openPrivacy } = usePrivacyDialog()
const year = new Date().getFullYear()

const socialIcons = { facebook: Facebook, instagram: Instagram, linkedin: Linkedin, youtube: Youtube }

const contactItems = computed(() =>
  [
    site.contact.email && { icon: Mail, value: site.contact.email, href: `mailto:${site.contact.email}` },
    site.contact.phone && {
      icon: Phone,
      value: site.contact.phone,
      href: `tel:${site.contact.phone.replace(/[^\d+]/g, '')}`,
    },
    site.contact.address && { icon: MapPin, value: site.contact.address },
  ].filter(Boolean),
)
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer__top">
        <div class="footer__brand">
          <a href="#inicio" class="footer__logo" aria-label="Amykode — volver al inicio">
            <AmykodeLogo :size="34" />
          </a>
          <p class="footer__slogan">{{ site.slogan }}</p>
          <p class="footer__desc">{{ site.description }}</p>

          <ul v-if="site.social.length" class="footer__social" aria-label="Redes sociales">
            <li v-for="item in site.social" :key="item.id">
              <a
                :href="item.url"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="`${item.label} de Amykode (se abre en una nueva pestaña)`"
              >
                <BrandIcon v-if="item.id === 'x'" name="x" :size="16" />
                <component :is="socialIcons[item.id]" v-else :size="18" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

        <nav class="footer__col" aria-labelledby="footer-nav-title">
          <h2 id="footer-nav-title" class="footer__heading">Navegación</h2>
          <ul>
            <li v-for="link in navLinks" :key="link.id">
              <a :href="`#${link.id}`">{{ link.label }}</a>
            </li>
          </ul>
        </nav>

        <div class="footer__col">
          <h2 class="footer__heading">Servicios</h2>
          <ul>
            <li v-for="service in services.slice(0, 6)" :key="service.title">
              <a href="#servicios">{{ service.title }}</a>
            </li>
          </ul>
        </div>

        <div class="footer__col">
          <h2 class="footer__heading">Contacto</h2>
          <ul class="footer__contact">
            <li v-for="item in contactItems" :key="item.value">
              <component :is="item.icon" :size="16" aria-hidden="true" />
              <a v-if="item.href" :href="item.href">{{ item.value }}</a>
              <span v-else>{{ item.value }}</span>
            </li>
            <li v-if="site.whatsapp.link">
              <BrandIcon name="whatsapp" :size="16" />
              <a :href="site.whatsapp.link" target="_blank" rel="noopener noreferrer">WhatsApp</a>
            </li>
          </ul>
          <a href="#contacto" class="btn btn-primary btn-sm footer__cta">Solicitar asesoría</a>
        </div>
      </div>

      <div class="footer__bottom">
        <p>© {{ year }} Amykode. Todos los derechos reservados.</p>
        <div class="footer__legal">
          <button type="button" class="footer__link" @click="openPrivacy">Política de privacidad</button>
          <a href="#inicio" class="footer__top-link">
            Volver arriba <ArrowUp :size="14" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  position: relative;
  padding-top: clamp(3.5rem, 2.5rem + 4vw, 5.5rem);
  border-top: 1px solid var(--border);
  background: var(--surface);
}

.footer::before {
  content: '';
  position: absolute;
  top: -1px;
  left: 50%;
  width: min(480px, 80%);
  height: 1px;
  background: var(--gradient-brand);
  transform: translateX(-50%);
  opacity: 0.8;
}

[data-theme='dark'] .footer {
  background: #060c16;
}

.footer__top {
  display: grid;
  grid-template-columns: 1.6fr repeat(3, 1fr);
  gap: 2.5rem;
  padding-bottom: 3rem;
}

.footer__logo {
  display: inline-flex;
  border-radius: var(--radius-sm);
}

.footer__slogan {
  margin-top: 1rem;
  font-family: var(--font-heading);
  font-weight: 700;
  font-size: 1.05rem;
  background: var(--gradient-brand);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  width: fit-content;
}

.footer__desc {
  max-width: 340px;
  margin-top: 0.6rem;
  font-size: var(--fs-sm);
  line-height: 1.7;
  color: var(--text-muted);
}

.footer__social {
  display: flex;
  gap: 0.6rem;
  margin-top: 1.5rem;
}

.footer__social a {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid var(--border);
  color: var(--text-muted);
  transition:
    color var(--dur) var(--ease),
    border-color var(--dur) var(--ease),
    transform var(--dur) var(--ease);
}

.footer__social a:hover {
  color: var(--text);
  border-color: var(--primary-text);
  transform: translateY(-2px);
}

.footer__heading {
  margin-bottom: 1.1rem;
  font-family: var(--font-body);
  font-size: var(--fs-xs);
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--text);
}

.footer__col ul {
  display: grid;
  gap: 0.7rem;
}

.footer__col a,
.footer__contact span {
  font-size: var(--fs-sm);
  color: var(--text-muted);
  transition: color var(--dur) var(--ease);
}

.footer__col a:hover {
  color: var(--text);
}

.footer__contact li {
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  color: var(--text-muted);
  word-break: break-word;
}

.footer__contact svg {
  flex-shrink: 0;
  margin-top: 3px;
  color: var(--primary-text);
}

.footer__col .footer__cta {
  margin-top: 1.25rem;
  color: #fff;
}

.footer__bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-block: 1.5rem;
  border-top: 1px solid var(--border);
  font-size: var(--fs-sm);
  color: var(--text-muted);
}

.footer__legal {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.footer__link,
.footer__top-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: var(--fs-sm);
  color: var(--text-muted);
  transition: color var(--dur) var(--ease);
}

.footer__link:hover,
.footer__top-link:hover {
  color: var(--text);
}

@media (max-width: 960px) {
  .footer__top {
    grid-template-columns: repeat(3, 1fr);
  }

  .footer__brand {
    grid-column: 1 / -1;
  }
}

@media (max-width: 640px) {
  .footer__top {
    grid-template-columns: 1fr 1fr;
    gap: 2rem 1.5rem;
  }

  .footer__col:last-child {
    grid-column: 1 / -1;
  }

  .footer__bottom {
    flex-direction: column;
    align-items: flex-start;
    padding-bottom: 5.5rem; /* espacio para el botón de WhatsApp */
  }
}
</style>
