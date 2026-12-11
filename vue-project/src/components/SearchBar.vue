<script setup>
const search = defineModel({ type: String, required: true })
</script>

<template>
  <input v-model="search" class="search" type="search" placeholder="Search games" aria-label="Search games">
</template>