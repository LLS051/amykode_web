<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { Send, LoaderCircle, CircleAlert, CircleCheck, Mail, Phone, MapPin, ChevronDown } from 'lucide-vue-next'
import { useContactForm, MESSAGE_MAX, FIELD_ORDER } from '../composables/useContactForm.js'
import { usePrivacyDialog } from '../composables/usePrivacyDialog.js'
import { useContactPrefill } from '../composables/useContactPrefill.js'
import { serviceOptions } from '../data/content.js'
import { site } from '../config/site.js'
import BrandIcon from './icons/BrandIcon.vue'

const { form, errors, status, errorKind, feedback, isSubmitting, onBlur, onInput, submit, resetStatus } =
  useContactForm()
const { openPrivacy } = usePrivacyDialog()
const { request: prefillRequest } = useContactPrefill()

// "Consultar sobre [servicio]": llega con el servicio ya elegido
watch(prefillRequest, async ({ service }) => {
  if (!service || !serviceOptions.includes(service)) return
  if (status.value === 'success') resetStatus()
  form.service = service
  onInput('service') // limpia un error previo de ese campo, si lo había
  await nextTick()
  // Foco al primer campo solo con ratón/trackpad: en móvil abriría el teclado de golpe
  if (window.matchMedia('(pointer: fine)').matches) {
    document.getElementById('cf-name')?.focus({ preventScroll: true })
  }
})

const successHeading = ref(null)
const summaryEl = ref(null)
const liveMessage = ref('')

const FIELD_LABELS = {
  name: 'Nombre completo',
  company: 'Empresa',
  email: 'Correo electrónico',
  phone: 'Teléfono / WhatsApp',
  service: 'Servicio de interés',
  message: 'Descripción del proyecto',
  privacy: 'Política de privacidad',
}

// Resumen de errores: se actualiza en vivo y desaparece cuando todo está corregido
const summaryItems = computed(() =>
  FIELD_ORDER.filter((field) => errors[field]).map((field) => ({
    field,
    label: FIELD_LABELS[field],
    message: errors[field],
  })),
)
const showSummary = computed(() => errorKind.value === 'validation' && summaryItems.value.length > 0)

function focusField(field) {
  document.getElementById(`cf-${field}`)?.focus()
}

const steps = [
  'Revisamos tu solicitud con atención.',
  'Te contactamos para conocer más detalles.',
  'Te presentamos una propuesta a tu medida.',
]

const channels = computed(() =>
  [
    site.contact.email && { icon: Mail, label: 'Correo', value: site.contact.email, href: `mailto:${site.contact.email}` },
    site.contact.phone && {
      icon: Phone,
      label: 'Teléfono',
      value: site.contact.phone,
      href: `tel:${site.contact.phone.replace(/[^\d+]/g, '')}`,
    },
    site.contact.address && { icon: MapPin, label: 'Dirección', value: site.contact.address },
  ].filter(Boolean),
)

const describedBy = (field, extra) =>
  [errors[field] ? `cf-${field}-error` : null, extra].filter(Boolean).join(' ') || undefined

async function onSubmit() {
  liveMessage.value = ''
  const result = await submit()

  if (result.ok) {
    liveMessage.value = feedback.value
    await nextTick()
    successHeading.value?.focus()
    return
  }

  if (result.invalid?.length) {
    await nextTick()
    // Varios errores → foco al resumen; uno solo → foco directo al campo
    if (result.invalid.length > 1) summaryEl.value?.focus()
    else focusField(result.invalid[0])
  }
}

function sendAnother() {
  resetStatus()
  liveMessage.value = ''
  nextTick(() => document.getElementById('cf-name')?.focus())
}
</script>

<template>
  <section id="contacto" class="section contact" aria-labelledby="contact-title">
    <div class="contact__bg" aria-hidden="true"></div>

    <div class="container contact__inner">
      <!-- Columna informativa -->
      <div class="contact__info">
        <header v-reveal>
          <p class="eyebrow">Contacto</p>
          <h2 id="contact-title" class="section-title">
            Cuéntanos tu idea. <span class="gradient-text">Nosotros te ayudamos a hacerla realidad.</span>
          </h2>
          <p class="section-lead">
            Escríbenos y cuéntanos qué necesitas. Analizamos tu caso y te proponemos la solución más
            adecuada para tu negocio.
          </p>
        </header>

        <div class="contact__steps" v-reveal="100">
          <p class="contact__steps-title">¿Qué sigue después de enviar?</p>
          <ol>
            <li v-for="(step, i) in steps" :key="step">
              <span aria-hidden="true">{{ i + 1 }}</span>
              {{ step }}
            </li>
          </ol>
        </div>

        <ul v-if="channels.length || site.whatsapp.link" class="contact__channels" v-reveal="160">
          <li v-for="channel in channels" :key="channel.label">
            <component :is="channel.href ? 'a' : 'div'" :href="channel.href" class="channel">
              <span class="channel__icon" aria-hidden="true"><component :is="channel.icon" :size="18" /></span>
              <span>
                <small>{{ channel.label }}</small>
                <span class="channel__value">{{ channel.value }}</span>
              </span>
            </component>
          </li>
          <li v-if="site.whatsapp.link">
            <a :href="site.whatsapp.link" target="_blank" rel="noopener noreferrer" class="channel">
              <span class="channel__icon channel__icon--wa" aria-hidden="true">
                <BrandIcon name="whatsapp" :size="18" />
              </span>
              <span>
                <small>WhatsApp</small>
                <span class="channel__value">Escríbenos directamente</span>
              </span>
            </a>
          </li>
        </ul>
      </div>

      <!-- Formulario -->
      <div class="contact__card card" v-reveal="120">
        <p class="sr-only" role="status" aria-live="polite">{{ liveMessage }}</p>

        <Transition name="fade" mode="out-in">
          <div v-if="status === 'success'" key="success" class="success">
            <span class="success__icon" aria-hidden="true"><CircleCheck :size="34" /></span>
            <h3 ref="successHeading" tabindex="-1" class="success__title">¡Gracias! Recibimos tu solicitud.</h3>
            <p class="success__text">
              Nuestro equipo revisará tu idea y te contactará muy pronto por los medios que nos
              compartiste.
            </p>
            <button type="button" class="btn btn-secondary" @click="sendAnother">Enviar otra solicitud</button>
          </div>

          <form v-else key="form" class="form" novalidate @submit.prevent="onSubmit">
            <p class="form__note">Los campos marcados con <span aria-hidden="true">*</span><span class="sr-only">asterisco</span> son obligatorios.</p>

            <!-- Resumen de errores enlazado a cada campo (WCAG / GOV.UK) -->
            <div
              v-if="showSummary"
              ref="summaryEl"
              class="summary"
              role="alert"
              tabindex="-1"
              aria-labelledby="cf-summary-title"
            >
              <p id="cf-summary-title" class="summary__title">
                <CircleAlert :size="18" aria-hidden="true" />
                {{ summaryItems.length === 1 ? 'Revisa este campo antes de enviar:' : `Revisa estos ${summaryItems.length} campos antes de enviar:` }}
              </p>
              <ul class="summary__list">
                <li v-for="item in summaryItems" :key="item.field">
                  <a :href="`#cf-${item.field}`" @click.prevent="focusField(item.field)">
                    <strong>{{ item.label }}:</strong> {{ item.message }}
                  </a>
                </li>
              </ul>
            </div>

            <div class="form__grid">
              <!-- Nombre -->
              <div class="field" :class="{ 'has-error': errors.name }">
                <label for="cf-name" class="field__label">Nombre completo <span class="field__req" aria-hidden="true">*</span></label>
                <input
                  id="cf-name"
                  v-model="form.name"
                  type="text"
                  name="name"
                  autocomplete="name"
                  maxlength="100"
                  required
                  placeholder="Tu nombre y apellido"
                  :aria-invalid="!!errors.name"
                  :aria-describedby="describedBy('name')"
                  @blur="onBlur('name')"
                  @input="onInput('name')"
                />
                <p v-if="errors.name" id="cf-name-error" class="field__error"><CircleAlert :size="14" aria-hidden="true" />{{ errors.name }}</p>
              </div>

              <!-- Empresa -->
              <div class="field" :class="{ 'has-error': errors.company }">
                <label for="cf-company" class="field__label">Empresa <span class="field__optional">(opcional)</span></label>
                <input
                  id="cf-company"
                  v-model="form.company"
                  type="text"
                  name="company"
                  autocomplete="organization"
                  maxlength="120"
                  placeholder="Nombre de tu empresa"
                  :aria-invalid="!!errors.company"
                  :aria-describedby="describedBy('company')"
                  @blur="onBlur('company')"
                  @input="onInput('company')"
                />
                <p v-if="errors.company" id="cf-company-error" class="field__error"><CircleAlert :size="14" aria-hidden="true" />{{ errors.company }}</p>
              </div>

              <!-- Correo -->
              <div class="field" :class="{ 'has-error': errors.email }">
                <label for="cf-email" class="field__label">Correo electrónico <span class="field__req" aria-hidden="true">*</span></label>
                <input
                  id="cf-email"
                  v-model="form.email"
                  type="email"
                  name="email"
                  autocomplete="email"
                  inputmode="email"
                  maxlength="254"
                  required
                  placeholder="nombre@empresa.com"
                  :aria-invalid="!!errors.email"
                  :aria-describedby="describedBy('email')"
                  @blur="onBlur('email')"
                  @input="onInput('email')"
                />
                <p v-if="errors.email" id="cf-email-error" class="field__error"><CircleAlert :size="14" aria-hidden="true" />{{ errors.email }}</p>
              </div>

              <!-- Teléfono -->
              <div class="field" :class="{ 'has-error': errors.phone }">
                <label for="cf-phone" class="field__label">Teléfono / WhatsApp <span class="field__req" aria-hidden="true">*</span></label>
                <input
                  id="cf-phone"
                  v-model="form.phone"
                  type="tel"
                  name="phone"
                  autocomplete="tel"
                  inputmode="tel"
                  maxlength="22"
                  required
                  placeholder="+000 0000 0000"
                  :aria-invalid="!!errors.phone"
                  :aria-describedby="describedBy('phone')"
                  @blur="onBlur('phone')"
                  @input="onInput('phone')"
                />
                <p v-if="errors.phone" id="cf-phone-error" class="field__error"><CircleAlert :size="14" aria-hidden="true" />{{ errors.phone }}</p>
              </div>

              <!-- Servicio -->
              <div class="field field--full" :class="{ 'has-error': errors.service }">
                <label for="cf-service" class="field__label">Servicio de interés <span class="field__req" aria-hidden="true">*</span></label>
                <div class="field__select">
                  <select
                    id="cf-service"
                    v-model="form.service"
                    name="service"
                    required
                    :class="{ 'is-placeholder': !form.service }"
                    :aria-invalid="!!errors.service"
                    :aria-describedby="describedBy('service')"
                    @blur="onBlur('service')"
                    @change="onInput('service')"
                  >
                    <option value="" disabled>Selecciona una opción</option>
                    <option v-for="option in serviceOptions" :key="option" :value="option">{{ option }}</option>
                  </select>
                  <ChevronDown :size="18" class="field__chevron" aria-hidden="true" />
                </div>
                <p v-if="errors.service" id="cf-service-error" class="field__error"><CircleAlert :size="14" aria-hidden="true" />{{ errors.service }}</p>
              </div>

              <!-- Mensaje -->
              <div class="field field--full" :class="{ 'has-error': errors.message }">
                <label for="cf-message" class="field__label">Descripción del proyecto <span class="field__req" aria-hidden="true">*</span></label>
                <textarea
                  id="cf-message"
                  v-model="form.message"
                  name="message"
                  rows="5"
                  :maxlength="MESSAGE_MAX"
                  required
                  placeholder="Cuéntanos qué necesitas, qué problema quieres resolver o qué idea tienes en mente."
                  :aria-invalid="!!errors.message"
                  :aria-describedby="describedBy('message', 'cf-message-count')"
                  @blur="onBlur('message')"
                  @input="onInput('message')"
                ></textarea>
                <div class="field__meta">
                  <p v-if="errors.message" id="cf-message-error" class="field__error"><CircleAlert :size="14" aria-hidden="true" />{{ errors.message }}</p>
                  <p id="cf-message-count" class="field__count">{{ form.message.length }} / {{ MESSAGE_MAX }}</p>
                </div>
              </div>

              <!-- Honeypot antispam (oculto para personas y lectores de pantalla) -->
              <div class="hp" aria-hidden="true">
                <label for="cf-website">No llenar este campo</label>
                <input id="cf-website" v-model="form._gotcha" type="text" name="_gotcha" tabindex="-1" autocomplete="off" />
              </div>

              <!-- Privacidad -->
              <div class="field field--full" :class="{ 'has-error': errors.privacy }">
                <div class="check">
                  <input
                    id="cf-privacy"
                    v-model="form.privacy"
                    type="checkbox"
                    name="privacy"
                    required
                    :aria-invalid="!!errors.privacy"
                    :aria-describedby="describedBy('privacy')"
                    @change="onInput('privacy')"
                    @blur="onBlur('privacy')"
                  />
                  <label for="cf-privacy">
                    He leído y acepto la
                    <button type="button" class="link" @click="openPrivacy">política de privacidad</button>.
                    <span class="field__req" aria-hidden="true">*</span>
                  </label>
                </div>
                <p v-if="errors.privacy" id="cf-privacy-error" class="field__error"><CircleAlert :size="14" aria-hidden="true" />{{ errors.privacy }}</p>
              </div>
            </div>

            <div v-if="status === 'error' && errorKind === 'server' && feedback" class="alert" role="alert">
              <CircleAlert :size="18" aria-hidden="true" />
              <p>{{ feedback }}</p>
            </div>

            <button type="submit" class="btn btn-primary btn-lg form__submit" :disabled="isSubmitting" :aria-busy="isSubmitting">
              <template v-if="isSubmitting">
                <LoaderCircle :size="18" class="spin" aria-hidden="true" />
                Enviando…
              </template>
              <template v-else>
                Enviar solicitud
                <Send :size="17" class="icon-shift" aria-hidden="true" />
              </template>
            </button>
          </form>
        </Transition>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact {
  overflow: hidden;
  isolation: isolate;
}

.contact__bg {
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    radial-gradient(600px 400px at 0% 20%, var(--glow-purple), transparent 70%),
    radial-gradient(500px 400px at 100% 90%, var(--glow-cyan), transparent 70%);
  opacity: 0.6;
}

.contact__inner {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: clamp(2.5rem, 2rem + 4vw, 5rem);
  align-items: start;
}

/* ---------- Info ---------- */
.contact__steps {
  margin-top: 2.5rem;
}

.contact__steps-title {
  margin-bottom: 1rem;
  font-weight: 600;
}

.contact__steps ol {
  display: grid;
  gap: 0.85rem;
}

.contact__steps li {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  color: var(--text-muted);
}

.contact__steps li span {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  font-size: var(--fs-xs);
  font-weight: 700;
  color: var(--accent-text);
  background: var(--accent-soft);
}

.contact__channels {
  display: grid;
  gap: 0.75rem;
  margin-top: 2.5rem;
}

.channel {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  padding: 0.85rem 1rem;
  border-radius: var(--radius);
  border: 1px solid var(--border);
  background: var(--surface);
  transition:
    border-color var(--dur) var(--ease),
    transform var(--dur) var(--ease);
}

a.channel:hover {
  border-color: var(--primary-text);
  transform: translateX(3px);
}

.channel__icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  color: var(--primary-text);
  background: var(--primary-soft);
}

.channel__icon--wa {
  color: #fff;
  background: var(--whatsapp);
}

.channel small {
  display: block;
  font-size: var(--fs-xs);
  color: var(--text-muted);
}

.channel__value {
  font-weight: 600;
  word-break: break-word;
}

/* ---------- Tarjeta formulario ---------- */
.contact__card {
  padding: clamp(1.5rem, 1rem + 2.5vw, 2.5rem);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-lg);
}

.form__note {
  margin-bottom: 1.5rem;
  font-size: var(--fs-sm);
  color: var(--text-muted);
}

.form__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem 1rem;
}

.field {
  display: grid;
  gap: 0.45rem;
  align-content: start;
}

.field--full {
  grid-column: 1 / -1;
}

.field__label {
  font-size: var(--fs-sm);
  font-weight: 600;
}

.field__req {
  color: var(--primary-text);
}

.field__optional {
  font-weight: 400;
  color: var(--text-muted);
}

.field input:not([type='checkbox']),
.field select,
.field textarea {
  width: 100%;
  min-height: 48px;
  padding: 0.75rem 1rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  background: var(--bg);
  color: var(--text);
  font-size: 1rem; /* ≥16px: evita el zoom automático de iOS al enfocar */
  line-height: 1.5;
  transition:
    border-color var(--dur) var(--ease),
    box-shadow var(--dur) var(--ease),
    background-color var(--dur) var(--ease);
}

.field textarea {
  resize: vertical;
  min-height: 130px;
}

.field ::placeholder {
  color: var(--text-muted);
  opacity: 1;
}

.field input:not([type='checkbox']):hover,
.field select:hover,
.field textarea:hover {
  border-color: var(--border-strong);
}

.field input:not([type='checkbox']):focus,
.field select:focus,
.field textarea:focus {
  outline: none;
  border-color: var(--blue);
  box-shadow: 0 0 0 4px var(--blue-soft);
}

.field.has-error input:not([type='checkbox']),
.field.has-error select,
.field.has-error textarea {
  border-color: var(--danger);
}

.field.has-error input:not([type='checkbox']):focus,
.field.has-error select:focus,
.field.has-error textarea:focus {
  box-shadow: 0 0 0 4px var(--danger-soft);
}

.field__select {
  position: relative;
}

.field__select select {
  appearance: none;
  padding-right: 2.75rem;
  cursor: pointer;
}

.field__select select.is-placeholder {
  color: var(--text-muted);
}

.field__select option {
  color: var(--text);
  background: var(--surface);
}

.field__chevron {
  position: absolute;
  top: 50%;
  right: 1rem;
  transform: translateY(-50%);
  color: var(--text-muted);
  pointer-events: none;
}

.field__error {
  display: flex;
  align-items: flex-start;
  gap: 0.4rem;
  font-size: 0.82rem;
  line-height: 1.45;
  color: var(--danger);
}

.field__error svg {
  flex-shrink: 0;
  margin-top: 2px;
}

.field__meta {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}

.field__count {
  margin-left: auto;
  font-size: var(--fs-xs);
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

/* Checkbox */
.check {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  font-size: var(--fs-sm);
  color: var(--text-muted);
}

.check input {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  margin-top: 1px;
  accent-color: var(--purple);
  cursor: pointer;
}

.field.has-error .check input {
  outline: 2px solid var(--danger);
  outline-offset: 1px;
  border-radius: 4px;
}

.check label {
  cursor: pointer;
}

.link {
  font-weight: 600;
  color: var(--primary-text);
  text-decoration: underline;
  text-underline-offset: 3px;
  text-decoration-thickness: 1px;
}

.link:hover {
  text-decoration-thickness: 2px;
}

/* Resumen de errores */
.summary {
  margin-bottom: 1.5rem;
  padding: 1rem 1.1rem;
  border-radius: var(--radius-sm);
  border: 1px solid color-mix(in srgb, var(--danger) 35%, transparent);
  border-left: 4px solid var(--danger);
  background: var(--danger-soft);
}

.summary:focus-visible {
  outline: 2px solid var(--danger);
  outline-offset: 3px;
}

.summary__title {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  color: var(--danger);
}

.summary__title svg {
  flex-shrink: 0;
}

.summary__list {
  display: grid;
  gap: 0.35rem;
  margin-top: 0.6rem;
  padding-left: 1.6rem;
  list-style: disc;
  color: var(--danger);
  font-size: var(--fs-sm);
}

.summary__list a {
  color: var(--danger);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.summary__list a:hover {
  text-decoration-thickness: 2px;
}

/* Honeypot */
.hp {
  position: absolute;
  left: -10000px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

.alert {
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  margin-top: 1.5rem;
  padding: 0.85rem 1rem;
  border-radius: var(--radius-sm);
  border: 1px solid color-mix(in srgb, var(--danger) 35%, transparent);
  background: var(--danger-soft);
  color: var(--danger);
  font-size: var(--fs-sm);
  font-weight: 500;
}

.alert svg {
  flex-shrink: 0;
  margin-top: 1px;
}

.form__submit {
  width: 100%;
  margin-top: 1.75rem;
}

/* Éxito */
.success {
  display: grid;
  justify-items: center;
  gap: 1rem;
  padding: clamp(2rem, 1.5rem + 3vw, 4rem) 1rem;
  text-align: center;
}

.success__icon {
  display: grid;
  place-items: center;
  width: 72px;
  height: 72px;
  border-radius: 50%;
  color: var(--accent-text);
  background: var(--accent-soft);
  animation: pop 0.5s var(--ease-out) both;
}

@keyframes pop {
  from {
    transform: scale(0.6);
    opacity: 0;
  }
}

.success__title {
  font-size: 1.5rem;
}

.success__title:focus {
  outline: none;
}

.success__text {
  max-width: 380px;
  color: var(--text-muted);
}

.success .btn {
  margin-top: 0.5rem;
}

.fade-enter-active {
  transition:
    opacity 0.3s var(--ease-out),
    transform 0.3s var(--ease-out);
}

.fade-leave-active {
  transition:
    opacity 0.18s var(--ease),
    transform 0.18s var(--ease);
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(6px);
}

/* ---------- Responsive ---------- */
@media (max-width: 960px) {
  .contact__inner {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .form__grid {
    grid-template-columns: 1fr;
  }

  .contact__card {
    border-radius: var(--radius-lg);
  }
}
</style>
