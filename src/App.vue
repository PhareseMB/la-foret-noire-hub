<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import LinkButton from './LinkButton.vue'
import QrPage from './QrPage.vue'
import { links } from './links.js'
import { QrCode, Share2, Check } from 'lucide-vue-next'

const route = ref(window.location.hash)
const onHash = () => (route.value = window.location.hash)
onMounted(() => window.addEventListener('hashchange', onHash))
onBeforeUnmount(() => window.removeEventListener('hashchange', onHash))

const isQr = computed(() => route.value === '#/qr')
const visibleLinks = computed(() => links.filter((l) => l.url))
const shared = ref(false)

async function share() {
  const url = window.location.origin
  if (navigator.share) {
    try { await navigator.share({ title: 'La Forêt Noire', url }) } catch {}
  } else {
    await navigator.clipboard.writeText(url)
    shared.value = true
    setTimeout(() => (shared.value = false), 1800)
  }
}
</script>

<template>
  <div class="bg">
    <span class="leaf l1" /><span class="leaf l2" /><span class="leaf l3" /><span class="leaf l4" />
  </div>

  <QrPage v-if="isQr" />

  <main v-else class="hub">
    <header class="head">
      <div class="logo-wrap">
        <img src="/logo.jpg" alt="La Forêt Noire" class="logo" />
      </div>
      <p class="tagline">Retrouvez-nous sur nos réseaux</p>
    </header>

    <nav class="links">
      <LinkButton
        v-for="(link, i) in visibleLinks"
        :key="link.id"
        :link="link"
        :style="{ animationDelay: 0.15 + i * 0.1 + 's' }"
      />
    </nav>

    <footer class="foot">
      <button class="ghost" @click="share" aria-label="Partager">
        <component :is="shared ? Check : Share2" :size="16" />
        {{ shared ? 'Lien copié' : 'Partager' }}
      </button>
      <a class="ghost" href="#/qr" aria-label="QR code">
        <QrCode :size="16" /> QR code
      </a>
    </footer>
    <p class="copy">© {{ new Date().getFullYear() }} La Forêt Noire · Gabon</p>
  </main>
</template>
