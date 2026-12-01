import { ref } from 'vue'

// Estado compartido: cualquier componente puede abrir la política de privacidad
const isOpen = ref(false)

export function usePrivacyDialog() {
  return {
    isOpen,
    openPrivacy: () => (isOpen.value = true),
    closePrivacy: () => (isOpen.value = false),
  }
}
