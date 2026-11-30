<script setup>
import { ref, computed } from 'vue'
import { Instagram, Facebook, MessageCircle, Music2, ArrowUpRight } from 'lucide-vue-next'

const props = defineProps({ link: { type: Object, required: true } })
const icons = { whatsapp: MessageCircle, instagram: Instagram, facebook: Facebook, tiktok: Music2 }
const icon = computed(() => icons[props.link.id])

const ripples = ref([])
function ripple(e) {
  const r = e.currentTarget.getBoundingClientRect()
  const id = Date.now()
  ripples.value.push({ id, x: e.clientX - r.left, y: e.clientY - r.top })
  setTimeout(() => (ripples.value = ripples.value.filter((p) => p.id !== id)), 650)
}

// Effet "projecteur" qui suit la souris
const mx = ref('50%'), my = ref('50%')
function track(e) {
  const r = e.currentTarget.getBoundingClientRect()
  mx.value = ((e.clientX - r.left) / r.width) * 100 + '%'
  my.value = ((e.clientY - r.top) / r.height) * 100 + '%'
}
</script>

<template>
  <a
    class="btn"
    :class="'btn--' + link.id"
    :href="link.url"
    target="_blank"
    rel="noopener noreferrer"
    :style="{ '--brand': link.color, '--grad': link.gradient, '--mx': mx, '--my': my }"
    @pointerdown="ripple"
    @pointermove="track"
  >
    <span class="btn__fill" />
    <span class="btn__shine" />
    <span class="btn__icon"><component :is="icon" :size="22" :stroke-width="2" /></span>
    <span class="btn__text">
      <strong>{{ link.label }}</strong>
      <small>{{ link.sub }}</small>
    </span>
    <span class="btn__arrow"><ArrowUpRight :size="20" /></span>
    <span v-for="p in ripples" :key="p.id" class="ripple" :style="{ left: p.x + 'px', top: p.y + 'px' }" />
  </a>
</template>
