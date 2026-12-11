<script setup>
import GameCard from '../components/GameCard.vue'
import data from '../data.json'
</script>

<template>
  <h1>Your library</h1>
  <div class="grid">
    <template v-for="game in data.games" :key="game.id">
      <GameCard v-if="game.list === 'library'" :game="game" />
    </template>
  </div>
</template>