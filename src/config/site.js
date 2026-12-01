/**
 * Configuración pública del sitio, leída desde variables de entorno (.env).
 * Ningún dato de contacto está escrito en el código: si una variable está
 * vacía, el elemento correspondiente simplemente no se muestra.
 */
const env = import.meta.env
const read = (key) => (typeof env[key] === 'string' ? env[key].trim() : '')

const whatsappNumber = read('VITE_WHATSAPP_NUMBER').replace(/\D/g, '')
const whatsappMessage =
  read('VITE_WHATSAPP_MESSAGE') || 'Hola Amykode, me gustaría recibir asesoría sobre un proyecto.'

export const site = {
  name: 'Amykode',
  slogan: 'Ideas que funcionan.',
  concept: 'Tu idea, en buenas manos.',
  description:
    'Soluciones digitales personalizadas para empresas, emprendedores y negocios: software, aplicaciones, plataformas web, equipos y asesoría tecnológica.',

  formEndpoint: read('VITE_FORMSPREE_ENDPOINT'),

  whatsapp: {
    number: whatsappNumber,
    message: whatsappMessage,
    link: whatsappNumber
      ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
      : '',
  },

  contact: {
    email: read('VITE_CONTACT_EMAIL'),
    phone: read('VITE_CONTACT_PHONE'),
    address: read('VITE_CONTACT_ADDRESS'),
  },

  social: [
    { id: 'facebook', label: 'Facebook', url: read('VITE_SOCIAL_FACEBOOK') },
    { id: 'instagram', label: 'Instagram', url: read('VITE_SOCIAL_INSTAGRAM') },
    { id: 'linkedin', label: 'LinkedIn', url: read('VITE_SOCIAL_LINKEDIN') },
    { id: 'x', label: 'X', url: read('VITE_SOCIAL_X') },
    { id: 'youtube', label: 'YouTube', url: read('VITE_SOCIAL_YOUTUBE') },
  ].filter((item) => item.url),
}

if (import.meta.env.DEV) {
  const pending = []
  if (!site.formEndpoint) pending.push('VITE_FORMSPREE_ENDPOINT')
  if (!site.whatsapp.number) pending.push('VITE_WHATSAPP_NUMBER')
  if (pending.length) {
    console.info(`[Amykode] Variables pendientes de configurar en .env: ${pending.join(', ')}`)
  }
}
