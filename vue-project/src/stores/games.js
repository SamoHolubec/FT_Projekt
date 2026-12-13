import { ref } from 'vue'
import { defineStore } from 'pinia'
import data from '../data.json'

export const useGamesStore = defineStore('games', () => {
  const games = ref(data.games)

  function moveGame(id, list) {
    for (const game of games.value) {
      if (game.id === id) {
        game.list = list
      }
    }
  }

  function getGameBySlug(slug) {
  for (const game of games.value) {
    if (game.slug === slug) {
      return game
    }
  }
  return null
}

  function countList(list) {
    let count = 0
    for (const game of games.value) {
      if (game.list === list) {
        count++
      }
    }
    return count
  }

  function matches(game, search) {
    return game.name.toLowerCase().includes(search.toLowerCase())
  }

  return { games, moveGame, countList, matches, getGameBySlug }
})