<script setup>
defineProps({
  author: { type: Object, default: () => ({}) },
  date: { type: String, default: '' },
  readTime: { type: String, default: '' }
})
</script>

<template>
  <div class="author-badge">
    <span class="author-avatar">{{ author.avatar || '🐟' }}</span>
    <div class="author-info">
      <router-link
        v-if="author.username"
        :to="`/profile/${author.username}`"
        class="author-name"
      >{{ author.displayName || author.username }}</router-link>
      <span v-else class="author-name">{{ author.displayName || '未知作者' }}</span>
      <span class="author-detail">{{ date }} · {{ readTime }}</span>
    </div>
  </div>
</template>

<style scoped>
.author-badge {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.author-avatar {
  font-size: 2.25rem;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--c-gray);
  border: 2px solid var(--c-black);
}

.author-info {
  display: flex;
  flex-direction: column;
}

.author-name {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1rem;
  color: var(--c-black);
}

.author-detail {
  font-size: 0.8rem;
  color: var(--text-muted);
}
</style>
