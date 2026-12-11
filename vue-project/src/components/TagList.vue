<script setup>
defineProps({
  tags: { type: Array, required: true }
})
</script>

<template>
  <div class="tags">
    <span v-for="tag in tags" :key="tag" class="tag">{{ tag }}</span>
  </div>
</template>