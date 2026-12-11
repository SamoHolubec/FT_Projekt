<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header>
    <nav>
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/store">Store</RouterLink>
      <RouterLink to="/wishlist">Wishlist</RouterLink>
      <RouterLink to="/statistics">Statistics</RouterLink>
    </nav>
  </header>
  <main>
    <RouterView />
  </main>
</template>
