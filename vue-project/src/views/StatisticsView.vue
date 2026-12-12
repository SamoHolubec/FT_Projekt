<script setup>
import { computed } from 'vue'
import StatBox from '../components/StatBox.vue'
import { useGamesStore } from '../stores/games'

const store = useGamesStore()

const stats = computed(() => {
  let completed = 0
  let hours = 0
  let ratings = 0
  let wishlistPrice = 0
  let mostHours = 1
  for (const game of store.games) {
    if (game.list === 'library') {
      hours += game.hours
      ratings += game.rating
      if (game.status === 'Completed') {
        completed++
      }
      if (game.hours > mostHours) {
        mostHours = game.hours
      }
    }
    if (game.list === 'wishlist') {
      wishlistPrice += game.price
    }
  }
  const owned = store.countList('library')
  const average = owned ? (ratings / owned).toFixed(1) : '0'
  return { owned, completed, hours, average, wishlistPrice, mostHours }
})
</script>

<template>
  <h1>Statistics</h1>
  <div class="stats">
    <StatBox label="Games owned" :value="stats.owned" />
    <StatBox label="Completed" :value="stats.completed" />
    <StatBox label="Hours played" :value="stats.hours" />
    <StatBox label="Average rating" :value="stats.average" />
    <StatBox label="Wishlist value" :value="'€' + stats.wishlistPrice.toFixed(2)" />
  </div>
  <h2>Hours per game</h2>
  <template v-for="game in store.games" :key="game.id">
    <div v-if="game.list === 'library'" class="bar-row">
      <span>{{ game.name }}, {{ game.hours }} h</span>
      <div class="bar" :style="{ width: (game.hours / stats.mostHours) * 100 + '%' }"></div>
    </div>
  </template>
</template>