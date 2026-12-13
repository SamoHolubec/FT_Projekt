<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import StarRating from '../components/StarRating.vue'
import TagList from '../components/TagList.vue'
import { useGamesStore } from '../stores/games'

const route = useRoute()
const store = useGamesStore()

const game = computed(() => store.getGameBySlug(route.params.slug))

const listNames = {
  library: 'In your library',
  wishlist: 'On your wishlist',
  store: 'In the store'
}
</script>

<template>
  <p v-if="!game">This game does not exist.</p>
  <article v-else class="detail">
    <img :src="'/images/' + game.image" :alt="game.name">
    <div class="detail-info">
      <h1>{{ game.name }}</h1>
      <StarRating :rating="game.rating" />
      <p>{{ game.description }}</p>
      <TagList :tags="game.tags" />
      <dl class="facts">
        <dt>Price</dt>
        <dd>{{ game.price }}€</dd>
        <dt>Status</dt>
        <dd>{{ game.status }}</dd>
        <dt>Hours played</dt>
        <dd>{{ game.hours }} h</dd>
        <dt>Location</dt>
        <dd>{{ listNames[game.list] }}</dd>
      </dl>
    </div>
  </article>
</template>