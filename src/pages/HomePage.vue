<script setup>
import { useDataStore } from '../stores/data'
import HeroBanner from '../components/HeroBanner.vue'
import TopicPills from '../components/TopicPills.vue'
import FeaturedGrid from '../components/FeaturedGrid.vue'

const store = useDataStore()
</script>

<template>
  <div class="home-page">
    <HeroBanner />
    <section class="container">
      <TopicPills />
    </section>
    <section class="container">
      <div class="section-header">
        <h2 class="section-title">✦ 精选内容</h2>
        <router-link to="/blog" class="section-link">全部文章 →</router-link>
      </div>
      <FeaturedGrid />
    </section>
    <section class="container">
      <div class="section-header">
        <h2 class="section-title">✦ 热门项目</h2>
        <router-link to="/projects" class="section-link">全部项目 →</router-link>
      </div>
      <div class="projects-row">
        <router-link
          v-for="p in store.featuredProjects"
          :key="p.slug"
          :to="`/projects/${p.slug}`"
          class="project-card brutal-card brutal-card--pink"
        >
          <span class="project-emoji">{{ p.emoji }}</span>
          <div>
            <h4>{{ p.name }}</h4>
            <p>{{ p.tagline }}</p>
          </div>
          <div class="project-meta">
            <span class="brutal-tag brutal-tag--cyan">{{ p.lang }}</span>
            <span class="stars">★ {{ p.stars }}</span>
          </div>
        </router-link>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-page {
  padding-bottom: 4rem;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 1.5rem;
  padding-bottom: 0.75rem;
  border-bottom: 2px solid var(--c-black);
}

.section-title {
  margin: 0;
}

.section-link {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.9rem;
  color: var(--c-pink);
  text-transform: uppercase;
  letter-spacing: 0.03em;
  transition: color 0.1s;
}

.section-link:hover {
  color: var(--c-black);
}

.projects-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.project-card {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.project-emoji {
  font-size: 2.25rem;
}

.project-card h4 {
  font-size: 1.1rem;
  margin-bottom: 0.25rem;
}

.project-card p {
  font-size: 0.85rem;
  color: var(--text-muted);
  line-height: 1.5;
}

.project-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
}

.stars {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.85rem;
}

@media (max-width: 768px) {
  .projects-row {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 480px) {
  .projects-row {
    grid-template-columns: 1fr;
  }
}
</style>
