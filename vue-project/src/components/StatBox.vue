<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: [String, Number], required: true }
})
</script>

<template>
  <div class="stat">
    <strong>{{ value }}</strong>
    {{ label }}
  </div>
</template>