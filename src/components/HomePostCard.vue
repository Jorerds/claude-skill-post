<script setup>
defineProps({
  post: { type: Object, required: true },
  large: { type: Boolean, default: false },
  color: { type: String, default: 'cyan' }
})
</script>

<template>
  <router-link
    :to="`/blog/${post.slug}`"
    class="post-card brutal-card"
    :class="[
      `brutal-card--${color}`,
      { 'post-card--large': large }
    ]"
    :style="large ? 'grid-column: 1 / -1' : ''"
  >
    <div class="post-cover">{{ post.coverEmoji }}</div>
    <div class="post-body">
      <div class="post-tags">
        <span
          v-for="tag in post.tags"
          :key="tag"
          class="brutal-tag"
          :class="`brutal-tag--${color}`"
        >{{ tag }}</span>
      </div>
      <h3 class="post-title">{{ post.title }}</h3>
      <p class="post-excerpt">{{ post.excerpt }}</p>
      <div class="post-meta">
        <span class="post-author">
          {{ post.authorAvatar }} {{ post.author }}
        </span>
        <span class="post-info">{{ post.date }} · {{ post.readTime }}</span>
      </div>
    </div>
  </router-link>
</template>

<style scoped>
.post-card {
  display: flex;
  gap: 1.25rem;
  padding: 1.5rem;
}

.post-card--large {
  flex-direction: row;
}

.post-card--large .post-cover {
  font-size: 4rem;
  min-width: 120px;
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-right: var(--border-width) solid var(--c-black);
  padding-right: 1.25rem;
}

.post-cover {
  font-size: 2.5rem;
  line-height: 1;
  flex-shrink: 0;
}

.post-body {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  min-width: 0;
}

.post-tags {
  display: flex;
  gap: 0.4rem;
  flex-wrap: wrap;
}

.post-title {
  font-size: var(--size, 1.2rem);
  line-height: 1.25;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.post-card--large .post-title {
  font-size: 1.5rem;
}

.post-excerpt {
  font-size: 0.9rem;
  color: var(--text-muted);
  line-height: 1.55;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.post-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
  font-size: 0.8rem;
  color: var(--text-muted);
}

.post-author {
  font-weight: 600;
  color: var(--c-black);
}

.post-info {
  font-size: 0.75rem;
}

@media (max-width: 768px) {
  .post-card--large {
    flex-direction: column;
  }

  .post-card--large .post-cover {
    font-size: 3rem;
    min-width: auto;
    height: auto;
    border-right: none;
    border-bottom: var(--border-width) solid var(--c-black);
    padding-right: 0;
    padding-bottom: 1rem;
  }
}
</style>
