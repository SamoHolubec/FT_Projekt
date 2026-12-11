<script setup>
import { ref } from 'vue'
import GameCard from '../components/GameCard.vue'
import { useGamesStore } from '../stores/games'
import SearchBar from '../components/SearchBar.vue'

const store = useGamesStore()
const search = ref('')
</script>

<template>
  <h1>Wishlist</h1>
  <SearchBar v-model="search" />
  <p v-if="store.countList('wishlist') === 0">Your wishlist is empty. Add games from the store.</p>
  <div class="grid">
    <template v-for="game in store.games" :key="game.id">
      <GameCard
        v-if="game.list === 'wishlist' && store.matches(game, search)"
        :game="game"
        :info="game.price + '€'"
        action-label="Buy"
        removable
        @action="store.moveGame(game.id, 'library')"
        @remove="store.moveGame(game.id, 'store')"
      />
    </template>
  </div>
</template>