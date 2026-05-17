<script setup>
defineProps({
  post: { type: Object, required: true }
})
</script>

<template>
  <router-link
    :to="`/blog/${post.slug}`"
    class="blog-card brutal-card brutal-card--yellow"
  >
    <div class="card-cover">{{ post.coverEmoji }}</div>
    <div class="card-body">
      <div class="card-tags">
        <span
          v-for="tag in post.tags"
          :key="tag"
          class="brutal-tag brutal-tag--yellow"
        >{{ tag }}</span>
      </div>
      <h3>{{ post.title }}</h3>
      <p class="card-excerpt">{{ post.excerpt }}</p>
      <div class="card-meta">
        <span>{{ post.authorAvatar }} {{ post.author }}</span>
        <span>{{ post.date }} · {{ post.readTime }}</span>
      </div>
    </div>
  </router-link>
</template>

<style scoped>
.blog-card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  height: 100%;
}

.card-cover {
  font-size: 3rem;
  line-height: 1;
}

.card-body {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex: 1;
}

.card-tags {
  display: flex;
  gap: 0.35rem;
  flex-wrap: wrap;
}

.card-body h3 {
  font-size: 1.15rem;
  line-height: 1.3;
}

.card-excerpt {
  font-size: 0.85rem;
  color: var(--text-muted);
  line-height: 1.55;
  flex: 1;
}

.card-meta {
  display: flex;
  justify-content: space-between;
  font-size: 0.78rem;
  color: var(--text-muted);
  margin-top: auto;
  font-weight: 500;
}
</style>
