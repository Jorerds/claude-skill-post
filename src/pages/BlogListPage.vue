<script setup>
import { ref, computed } from 'vue'
import { useDataStore } from '../stores/data'
import BlogCard from '../components/BlogCard.vue'

const store = useDataStore()
const allPosts = store.blogs
const activeTag = ref(null)

const tags = computed(() => {
  const tagSet = new Set(allPosts.flatMap(p => p.tags))
  return [...tagSet]
})

const filtered = computed(() => {
  if (!activeTag.value) return allPosts
  return allPosts.filter(p => p.tags.includes(activeTag.value))
})
</script>

<template>
  <div class="blog-page">
    <section class="page-header container">
      <h1>📝 博客</h1>
      <p>技术探索、项目复盘与生活随笔</p>
    </section>

    <section class="container">
      <div class="blog-toolbar">
        <div class="tag-filter">
          <button
            class="filter-btn brutal-btn"
            :class="{ active: !activeTag }"
            @click="activeTag = null"
          >全部</button>
          <button
            v-for="tag in tags"
            :key="tag"
            class="filter-btn brutal-btn"
            :class="{ active: activeTag === tag }"
            @click="activeTag = tag"
          >{{ tag }}</button>
        </div>
      </div>

      <div class="blog-grid">
        <BlogCard
          v-for="post in filtered"
          :key="post.slug"
          :post="post"
        />
      </div>

      <div v-if="filtered.length === 0" class="empty">
        <p>暂无该分类的文章</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.blog-toolbar {
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 2px solid var(--c-gray-dark);
}

.tag-filter {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.filter-btn {
  font-size: 0.75rem;
  padding: 0.35rem 0.85rem;
  background: var(--c-white);
  color: var(--c-black);
  border-width: 2px;
  box-shadow: 2px 2px 0px var(--c-black);
}

.filter-btn.active {
  background: var(--c-black);
  color: var(--c-white);
}

.filter-btn.active:hover {
  background: var(--c-black);
  color: var(--c-white);
}

.blog-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

.empty {
  text-align: center;
  padding: 4rem 0;
  font-size: 1.1rem;
  color: var(--text-muted);
}

@media (max-width: 768px) {
  .blog-grid {
    grid-template-columns: 1fr;
  }
}
</style>
