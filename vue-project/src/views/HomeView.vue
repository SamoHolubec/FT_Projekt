<script setup>
import { ref } from 'vue'
import GameCard from '../components/GameCard.vue'
import { useGamesStore } from '../stores/games'
import SearchBar from '../components/SearchBar.vue'

const store = useGamesStore()
const search = ref('')
</script>

<template>
  <h1>Your library</h1>
  <SearchBar v-model="search" />
  <p v-if="store.countList('library') === 0">Your library is empty. Add games from the store.</p>
  <div class="grid">
    <template v-for="game in store.games" :key="game.id">
      <GameCard
        v-if="game.list === 'library' && store.matches(game, search)"
        :game="game"
        :info="game.hours + ' h played, ' + game.status.toLowerCase()"
        removable
        @remove="store.moveGame(game.id, 'store')"
      />
    </template>
  </div>
</template>