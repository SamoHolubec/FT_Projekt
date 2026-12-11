<script setup>
import { ref } from 'vue'
import GameCard from '../components/GameCard.vue'
import { useGamesStore } from '../stores/games'
import SearchBar from '../components/SearchBar.vue'

const store = useGamesStore()
const search = ref('')
</script>

<template>
  <h1>Store</h1>
  <SearchBar v-model="search" />
  <p v-if="store.countList('store') === store.games.length">You own every game in the store.</p>
  <div class="grid">
    <template v-for="game in store.games" :key="game.id">
      <GameCard
        v-if="game.list === 'store' && store.matches(game, search)"
        :game="game"
        :info="game.price + '€'"
        :action-label="game.list === 'wishlist' ? 'In wishlist' : '+ Wishlist'"
        :action-disabled="game.list === 'wishlist'"
        @action="store.moveGame(game.id, 'wishlist')"
      />
    </template>
  </div>
</template>