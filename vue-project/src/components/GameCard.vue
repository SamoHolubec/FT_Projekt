<script setup>
import BaseButton from './BaseButton.vue'
import StarRating from './StarRating.vue'
import TagList from './TagList.vue'
import { RouterLink } from 'vue-router'

defineProps({
  game: { type: Object, required: true },
  info: { type: String, required: true },
  actionLabel: { type: String, default: '' },
  actionDisabled: { type: Boolean, default: false },
  removable: { type: Boolean, default: false }
})

defineEmits(['action', 'remove'])
</script>

<template>
  <article class="card">
    <img :src="'/images/' + game.image" :alt="game.name">
    <div class="card-body">
      <h2>
        <RouterLink :to="'/game/' + game.slug">{{ game.name }}</RouterLink>
      </h2>
      <StarRating :rating="game.rating" />
      <p>{{ game.description }}</p>
      <TagList :tags="game.tags" />
      <p class="info">{{ info }}</p>
      <div class="actions">
        <BaseButton v-if="actionLabel" :disabled="actionDisabled" @click="$emit('action')">
          {{ actionLabel }}
        </BaseButton>
        <BaseButton v-if="removable" secondary @click="$emit('remove')">Remove</BaseButton>
      </div>
    </div>
  </article>
</template>

<style scoped>
h2 a {
  color: inherit;
  text-decoration: none;
}

h2 a:hover {
  color: var(--red);
}
</style>