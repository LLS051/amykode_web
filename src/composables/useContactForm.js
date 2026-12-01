import { reactive, ref, computed } from 'vue'
import { submitContactForm, ContactSubmissionError } from '../services/contactService.js'
import { serviceOptions } from '../data/content.js'

export const MESSAGE_MAX = 2000
export const FIELD_ORDER = ['name', 'company', 'email', 'phone', 'service', 'message', 'privacy']

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^\+?[\d\s().-]{7,22}$/

const createInitialState = () => ({
  name: '',
  company: '',
  email: '',
  phone: '',
  service: '',
  message: '',
  privacy: false,
  _gotcha: '', // honeypot: los humanos nunca lo ven ni lo llenan
})

const validators = {
  name(v) {
    const value = v.trim()
    if (!value) return 'Ingresa tu nombre completo.'
    if (value.length < 3) return 'El nombre debe tener al menos 3 caracteres.'
    if (value.length > 100) return 'El nombre no puede superar los 100 caracteres.'
    return ''
  },
  company(v) {
    return v.trim().length > 120 ? 'El nombre de la empresa no puede superar los 120 caracteres.' : ''
  },
  email(v) {
    const value = v.trim()
    if (!value) return 'Ingresa tu correo electrónico.'
    if (!EMAIL_RE.test(value) || value.length > 254) return 'Ingresa un correo válido, por ejemplo: nombre@empresa.com.'
    return ''
  },
  phone(v) {
    const value = v.trim()
    if (!value) return 'Ingresa tu número de teléfono o WhatsApp.'
    const digits = value.replace(/\D/g, '').length
    if (!PHONE_RE.test(value) || digits < 7 || digits > 15) {
      return 'Ingresa un número válido. Incluye el código de país si es necesario.'
    }
    return ''
  },
  service(v) {
    if (!v) return 'Selecciona el servicio de tu interés.'
    if (!serviceOptions.includes(v)) return 'Selecciona una opción válida.'
    return ''
  },
  message(v) {
    const value = v.trim()
    if (!value) return 'Cuéntanos brevemente sobre tu proyecto.'
    if (value.length < 20) return 'Describe tu proyecto con al menos 20 caracteres.'
    if (value.length > MESSAGE_MAX) return `La descripción no puede superar los ${MESSAGE_MAX} caracteres.`
    return ''
  },
  privacy(v) {
    return v ? '' : 'Debes aceptar la política de privacidad para continuar.'
  },
}

/**
 * Estado, validación y envío del formulario de contacto.
 * Independiente de la UI y del proveedor (Formspree hoy, Laravel mañana).
 */
export function useContactForm() {
  const form = reactive(createInitialState())
  const errors = reactive({})
  const touched = reactive({})
  const status = ref('idle') // idle | submitting | success | error
  const errorKind = ref(null) // 'validation' (campos) | 'server' (envío)
  const feedback = ref('')

  const isSubmitting = computed(() => status.value === 'submitting')

  function validateField(field) {
    const message = validators[field]?.(form[field]) ?? ''
    if (message) errors[field] = message
    else delete errors[field]
    return !message
  }

  // Sin validación prematura: al salir de un campo solo se valida si tiene contenido
  // (o si ya mostraba un error). Los obligatorios vacíos se reportan al enviar.
  function onBlur(field) {
    const value = form[field]
    const hasContent = typeof value === 'string' && value.trim() !== ''
    if (!hasContent && !errors[field]) return
    touched[field] = true
    validateField(field)
  }

  function onInput(field) {
    if (touched[field] || errors[field]) validateField(field)
  }

  function validateAll() {
    FIELD_ORDER.forEach((field) => {
      touched[field] = true
      validateField(field)
    })
    return FIELD_ORDER.filter((field) => errors[field])
  }

  function resetForm() {
    Object.assign(form, createInitialState())
    Object.keys(errors).forEach((key) => delete errors[key])
    Object.keys(touched).forEach((key) => delete touched[key])
  }

  function resetStatus() {
    status.value = 'idle'
    errorKind.value = null
    feedback.value = ''
  }

  async function submit() {
    if (isSubmitting.value) return { ok: false }

    const invalid = validateAll()
    if (invalid.length) {
      status.value = 'error'
      errorKind.value = 'validation'
      feedback.value =
        invalid.length === 1
          ? 'Revisa el campo marcado antes de enviar.'
          : `Revisa los ${invalid.length} campos marcados antes de enviar.`
      return { ok: false, invalid }
    }

    status.value = 'submitting'
    errorKind.value = null
    feedback.value = ''

    try {
      await submitContactForm({
        name: form.name.trim(),
        company: form.company.trim() || 'No especificada',
        email: form.email.trim(),
        phone: form.phone.trim(),
        service: form.service,
        message: form.message.trim(),
        privacy_accepted: 'Sí',
        _subject: `Nueva solicitud desde el sitio web — ${form.service}`,
        _gotcha: form._gotcha,
      })

      // Solo llegamos aquí si el servicio confirmó la recepción
      resetForm()
      status.value = 'success'
      feedback.value = 'Tu solicitud fue enviada correctamente. Te contactaremos muy pronto.'
      return { ok: true }
    } catch (error) {
      status.value = 'error'
      feedback.value =
        error instanceof ContactSubmissionError
          ? error.message
          : 'Ocurrió un error inesperado. Por favor, inténtalo nuevamente.'

      const invalid = []
      Object.entries(error?.fieldErrors ?? {}).forEach(([field, message]) => {
        if (field in validators) {
          errors[field] = message
          touched[field] = true
          invalid.push(field)
        }
      })
      // Si el servidor señaló campos concretos, se muestran como errores de campo
      errorKind.value = invalid.length ? 'validation' : 'server'
      return { ok: false, invalid }
    }
  }

  return {
    form,
    errors,
    status,
    errorKind,
    feedback,
    isSubmitting,
    onBlur,
    onInput,
    submit,
    resetStatus,
  }
}
