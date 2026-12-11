<script setup>
defineProps({
  game: { type: Object, required: true }
})
</script>

<template>
  <article class="card">
    <img :src="'/images/' + game.image" :alt="game.name">
    <div class="card-body">
      <h2>{{ game.name }}</h2>
      <p class="rating">★ {{ game.rating }}</p>
      <p>{{ game.description }}</p>
    </div>
  </article>
</template>