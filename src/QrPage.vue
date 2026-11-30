<script setup>
import { ref, onMounted } from 'vue'
import QRCode from 'qrcode'
import { Download, ArrowLeft } from 'lucide-vue-next'

const canvas = ref(null)
const url = window.location.origin + '/'
const SIZE = 1024

onMounted(async () => {
  const c = canvas.value
  await QRCode.toCanvas(c, url, {
    width: SIZE,
    margin: 3,
    errorCorrectionLevel: 'H', // tolère le logo au centre
    color: { dark: '#1f4f4b', light: '#ffffff' },
  })
  // Logo (arbre) au centre
  const img = new Image()
  img.src = '/logo.jpg'
  await img.decode()
  const ctx = c.getContext('2d')
  const box = SIZE * 0.22
  const x = (SIZE - box) / 2
  ctx.fillStyle = '#fff'
  ctx.beginPath()
  ctx.roundRect(x - 12, x - 12, box + 24, box + 24, 28)
  ctx.fill()
  // on recadre uniquement l'emblème de l'arbre (haut du logo)
  const s = img.naturalWidth
  ctx.drawImage(img, s * 0.355, s * 0.19, s * 0.29, s * 0.29, x, x, box, box)
})

function download() {
  const a = document.createElement('a')
  a.download = 'qr-la-foret-noire.png'
  a.href = canvas.value.toDataURL('image/png')
  a.click()
}
</script>

<template>
  <main class="hub qr">
    <h1 class="qr__title">QR code</h1>
    <p class="tagline">Pointe vers <b>Hub Forêt Noire</b></p>
    <div class="qr__card"><canvas ref="canvas" /></div>
    <footer class="foot">
      <a class="ghost" href="#/"><ArrowLeft :size="16" /> Retour</a>
      <button class="ghost ghost--solid" @click="download"><Download :size="16" /> Télécharger PNG</button>
    </footer>
  </main>
</template>
