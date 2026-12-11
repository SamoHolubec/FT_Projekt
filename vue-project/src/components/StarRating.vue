<script setup>
import { computed } from 'vue'

const props = defineProps({
  rating: { type: Number, required: true }
})

const stars = computed(() => {
  const full = Math.round(props.rating / 2)
  return '★'.repeat(full) + '☆'.repeat(5 - full)
})
</script>

<template>
  <p class="rating">{{ stars }} {{ rating.toFixed(1) }}</p>
</template>