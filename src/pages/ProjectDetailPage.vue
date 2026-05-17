<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useDataStore } from '../stores/data'

const route = useRoute()
const store = useDataStore()

const project = computed(() => store.projectBySlug(route.params.slug))
const author = computed(() => {
  if (!project.value) return null
  return store.userByName(project.value.author)
})
</script>

<template>
  <div class="project-detail" v-if="project">
    <div class="container">
      <router-link to="/projects" class="back-link">← 返回项目列表</router-link>

      <header class="detail-header">
        <span class="detail-emoji">{{ project.emoji }}</span>
        <div class="detail-tags">
          <span v-for="t in project.tags" :key="t" class="brutal-tag brutal-tag--cyan">{{ t }}</span>
        </div>
        <h1>{{ project.name }}</h1>
        <p class="detail-tagline">{{ project.tagline }}</p>

        <div class="detail-meta">
          <router-link
            v-if="author"
            :to="`/profile/${author.username}`"
            class="author-link"
          >
            {{ author.avatar }} {{ author.displayName }}
          </router-link>
          <span v-else>{{ project.authorAvatar }} {{ project.author }}</span>
          <span class="meta-divider">·</span>
          <span class="meta-lang">{{ project.lang }}</span>
        </div>

        <div class="detail-numbers">
          <div class="num-card">
            <span class="num">★ {{ project.stars.toLocaleString() }}</span>
            <span class="num-label">Stars</span>
          </div>
          <div class="num-card">
            <span class="num">⑂ {{ project.forks }}</span>
            <span class="num-label">Forks</span>
          </div>
        </div>
      </header>

      <div class="detail-body">
        <div class="detail-desc">
          <h2>✦ 关于项目</h2>
          <p>{{ project.description }}</p>
        </div>

        <div class="detail-updates" v-if="project.updates?.length">
          <h2>✦ 更新日志</h2>
          <div class="timeline">
            <div v-for="u in project.updates" :key="u.date" class="timeline-item">
              <span class="timeline-dot"></span>
              <div>
                <span class="timeline-date">{{ u.date }}</span>
                <p class="timeline-text">{{ u.text }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="detail-actions">
        <button class="brutal-btn brutal-btn--black">★ 收藏项目</button>
        <button class="brutal-btn">⑂ Fork 项目</button>
        <button class="brutal-btn brutal-btn--cyan">📋 查看源码</button>
      </div>
    </div>
  </div>

  <div v-else class="container not-found">
    <h2>项目未找到</h2>
    <router-link to="/projects" class="brutal-btn">← 返回项目列表</router-link>
  </div>
</template>

<style scoped>
.back-link {
  display: inline-block;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.9rem;
  color: var(--text-muted);
  margin: 1.5rem 0;
}

.back-link:hover {
  color: var(--c-black);
}

.detail-header {
  padding-bottom: 2rem;
  border-bottom: var(--border-width) solid var(--c-black);
  margin-bottom: 2rem;
}

.detail-emoji {
  font-size: 4.5rem;
  display: block;
  margin-bottom: 1rem;
}

.detail-tags {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.detail-header h1 {
  margin-bottom: 0.5rem;
}

.detail-tagline {
  font-size: 1.15rem;
  color: var(--text-muted);
  margin-bottom: 1.5rem;
}

.detail-meta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  margin-bottom: 1.5rem;
}

.author-link {
  font-weight: 600;
  color: var(--c-black);
}

.author-link:hover {
  color: var(--c-pink);
}

.meta-divider {
  color: var(--c-gray-dark);
}

.meta-lang {
  color: var(--text-muted);
}

.detail-numbers {
  display: flex;
  gap: 1rem;
}

.num-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0.75rem 1.5rem;
  background: var(--c-gray);
  border: var(--border-width) solid var(--c-black);
  box-shadow: var(--shadow-sm);
}

.num {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.15rem;
}

.num-label {
  font-size: 0.7rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.detail-body {
  max-width: 720px;
}

.detail-body h2 {
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid var(--c-gray-dark);
}

.detail-desc {
  margin-bottom: 2.5rem;
}

.detail-desc p {
  font-size: 1.05rem;
  line-height: 1.8;
}

.detail-updates {
  margin-bottom: 2.5rem;
}

.timeline {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding-left: 1rem;
  border-left: 3px solid var(--c-black);
}

.timeline-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
}

.timeline-dot {
  width: 12px;
  height: 12px;
  background: var(--c-yellow);
  border: 2px solid var(--c-black);
  flex-shrink: 0;
  margin-top: 4px;
  margin-left: calc(-1rem - 7.5px);
}

.timeline-date {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.8rem;
  color: var(--c-pink);
}

.timeline-text {
  font-size: 0.9rem;
  color: var(--text);
  margin-top: 0.15rem;
}

.detail-actions {
  display: flex;
  gap: 1rem;
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: var(--border-width) solid var(--c-black);
}

.not-found {
  text-align: center;
  padding: 6rem 0;
}
</style>
