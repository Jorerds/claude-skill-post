<script setup>
import { ref, computed } from 'vue'
import { useDataStore } from '../stores/data'

const store = useDataStore()
const projects = store.projects
const sortBy = ref('stars')

const sorted = computed(() => {
  const list = [...projects]
  if (sortBy.value === 'stars') list.sort((a, b) => b.stars - a.stars)
  if (sortBy.value === 'newest') list.reverse()
  return list
})

const allTags = computed(() => {
  const tags = new Set(projects.flatMap(p => p.tags))
  return [...tags]
})
</script>

<template>
  <div class="projects-page">
    <section class="page-header container">
      <h1>🚀 项目展示</h1>
      <p>发现社区成员的创意作品与开源项目</p>
    </section>

    <section class="container">
      <div class="toolbar">
        <div class="sort-btns">
          <button
            class="brutal-btn"
            :class="{ active: sortBy === 'stars' }"
            @click="sortBy = 'stars'"
          >★ 最热门</button>
          <button
            class="brutal-btn"
            :class="{ active: sortBy === 'newest' }"
            @click="sortBy = 'newest'"
          >🕐 最新</button>
        </div>
        <div class="tag-cloud">
          <span v-for="t in allTags" :key="t" class="brutal-tag brutal-tag--cyan">{{ t }}</span>
        </div>
      </div>

      <div class="projects-grid">
        <router-link
          v-for="p in sorted"
          :key="p.slug"
          :to="`/projects/${p.slug}`"
          class="project-tile brutal-card brutal-card--cyan"
          :class="{ 'project-featured': p.featured }"
        >
          <div class="tile-top">
            <span class="tile-emoji">{{ p.emoji }}</span>
            <div class="tile-stats">
              <span v-if="p.featured" class="featured-star">★ 精选</span>
              <span class="stars">★ {{ p.stars }}</span>
              <span class="forks">⑂ {{ p.forks }}</span>
            </div>
          </div>
          <h3>{{ p.name }}</h3>
          <p>{{ p.tagline }}</p>
          <div class="tile-footer">
            <span class="brutal-tag">{{ p.lang }}</span>
            <span class="tile-author">{{ p.authorAvatar }} {{ p.author }}</span>
          </div>
        </router-link>
      </div>
    </section>
  </div>
</template>

<style scoped>
.toolbar {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 2px solid var(--c-gray-dark);
}

.sort-btns {
  display: flex;
  gap: 0.5rem;
}

.sort-btns .brutal-btn {
  font-size: 0.8rem;
  padding: 0.4rem 1rem;
  background: var(--c-white);
  color: var(--c-black);
  border-width: 2px;
  box-shadow: 2px 2px 0px var(--c-black);
}

.sort-btns .brutal-btn.active {
  background: var(--c-black);
  color: var(--c-white);
}

.tag-cloud {
  display: flex;
  gap: 0.4rem;
  flex-wrap: wrap;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.project-tile {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.project-featured {
  border-color: var(--c-yellow);
  position: relative;
}

.tile-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.tile-emoji {
  font-size: 2.25rem;
}

.tile-stats {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.15rem;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.78rem;
}

.featured-star {
  color: var(--c-yellow);
  font-size: 0.7rem;
}

.project-tile h3 {
  font-size: 1.15rem;
}

.project-tile p {
  font-size: 0.85rem;
  color: var(--text-muted);
  line-height: 1.5;
  flex: 1;
}

.tile-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
}

.tile-author {
  font-size: 0.78rem;
  font-weight: 600;
}

@media (max-width: 768px) {
  .projects-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 480px) {
  .projects-grid {
    grid-template-columns: 1fr;
  }
}
</style>
