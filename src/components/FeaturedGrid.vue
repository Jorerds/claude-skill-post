<script setup>
import { useDataStore } from '../stores/data'
import HomePostCard from './HomePostCard.vue'

const store = useDataStore()
const featured = store.featuredPosts.slice(0, 4)
</script>

<template>
  <div class="featured-grid">
    <HomePostCard
      v-for="(post, idx) in featured"
      :key="post.slug"
      :post="post"
      :large="idx === 0"
      :color="['cyan', 'yellow', 'pink', 'cyan'][idx]"
    />
  </div>
</template>

<style scoped>
.featured-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-bottom: 3rem;
}

@media (max-width: 768px) {
  .featured-grid {
    grid-template-columns: 1fr;
  }
}
</style>
