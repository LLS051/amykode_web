<script setup>
import Navbar from './components/Navbar.vue'
import HeroSection from './components/HeroSection.vue'
import ServicesSection from './components/ServicesSection.vue'
import SolutionsSection from './components/SolutionsSection.vue'
import EquipmentSection from './components/EquipmentSection.vue'
import AboutSection from './components/AboutSection.vue'
import ContactSection from './components/ContactSection.vue'
import Footer from './components/Footer.vue'
import WhatsAppButton from './components/WhatsAppButton.vue'
import PrivacyDialog from './components/PrivacyDialog.vue'
import { useTheme } from './composables/useTheme.js'

// Inicializa el tema (preferencia del sistema o elección guardada)
useTheme()
</script>

<template>
  <a class="skip-link" href="#main">Saltar al contenido</a>

  <Navbar />

  <main id="main">
    <HeroSection />
    <ServicesSection />
    <SolutionsSection />
    <EquipmentSection />
    <AboutSection />
    <ContactSection />
  </main>

  <Footer />
  <WhatsAppButton />
  <PrivacyDialog />
</template>
