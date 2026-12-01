import { site } from '../config/site.js'

const REQUEST_TIMEOUT_MS = 15000

export class ContactSubmissionError extends Error {
  constructor(message, code = 'unknown', fieldErrors = {}) {
    super(message)
    this.name = 'ContactSubmissionError'
    this.code = code
    this.fieldErrors = fieldErrors
  }
}

/**
 * Envía una solicitud de contacto.
 *
 * Hoy usa Formspree (VITE_FORMSPREE_ENDPOINT). Para migrar a Laravel basta con
 * cambiar el endpoint (p. ej. `/contact`) y añadir el encabezado
 * `X-XSRF-TOKEN` / `X-CSRF-TOKEN`; el contrato (JSON → 2xx | 422 con `errors`)
 * se mantiene. Solo se resuelve si el servicio confirma la recepción.
 *
 * @param {Record<string, string>} payload
 * @returns {Promise<object>}
 */
export async function submitContactForm(payload) {
  const endpoint = site.formEndpoint

  if (!endpoint) {
    throw new ContactSubmissionError(
      'El formulario aún no está disponible. Por favor, inténtalo más tarde o contáctanos por otro medio.',
      'not_configured',
    )
  }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  let response
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })
  } catch (error) {
    throw new ContactSubmissionError(
      error?.name === 'AbortError'
        ? 'El servidor tardó demasiado en responder. Inténtalo nuevamente.'
        : 'No pudimos conectar con el servidor. Revisa tu conexión e inténtalo nuevamente.',
      error?.name === 'AbortError' ? 'timeout' : 'network',
    )
  } finally {
    clearTimeout(timer)
  }

  let data = null
  try {
    data = await response.json()
  } catch {
    /* respuesta sin cuerpo JSON */
  }

  if (!response.ok || data?.ok === false) {
    // Formspree: { errors: [{ field, message }] } · Laravel: { errors: { field: [msg] } }
    const fieldErrors = {}
    if (Array.isArray(data?.errors)) {
      data.errors.forEach((e) => e.field && (fieldErrors[e.field] = e.message))
    } else if (data?.errors && typeof data.errors === 'object') {
      Object.entries(data.errors).forEach(([field, msgs]) => {
        fieldErrors[field] = Array.isArray(msgs) ? msgs[0] : String(msgs)
      })
    }

    throw new ContactSubmissionError(
      response.status === 429
        ? 'Se han enviado demasiadas solicitudes. Espera unos minutos e inténtalo nuevamente.'
        : 'No pudimos enviar tu solicitud. Revisa los datos e inténtalo nuevamente.',
      `http_${response.status}`,
      fieldErrors,
    )
  }

  return data ?? {}
}
