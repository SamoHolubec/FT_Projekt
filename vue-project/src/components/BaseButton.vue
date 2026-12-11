<script setup>
defineProps({
  secondary: { type: Boolean, default: false }
})
</script>

<template>
  <button type="button" :class="{ secondary }">
    <slot />
  </button>
</template>