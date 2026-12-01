import { ref } from 'vue'

/*
 * Permite que cualquier sección pida al formulario de contacto que preseleccione un servicio
 * (p. ej. "Consultar sobre Aplicaciones móviles"). `stamp` cambia en cada petición para que
 * pedir dos veces el mismo servicio también se aplique.
 */
const request = ref({ service: '', stamp: 0 })

export function useContactPrefill() {
  function prefillService(service) {
    request.value = { service, stamp: Date.now() }
  }
  return { request, prefillService }
}
