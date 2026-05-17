<script setup>
import { useDataStore } from '../stores/data'

const store = useDataStore()
const categories = store.forum.categories

const recentTopics = categories.flatMap(c =>
  c.topics.map(t => ({ ...t, categoryName: c.name, categoryIcon: c.icon }))
).sort(() => Math.random() - 0.5).slice(0, 5)
</script>

<template>
  <div class="forum-page">
    <section class="page-header container">
      <h1>💬 论坛</h1>
      <p>在这里，思想碰撞出灵感火花</p>
    </section>

    <section class="container">
      <div class="forum-stats">
        <div class="stat-item">
          <span class="stat-num">5</span>
          <span class="stat-label">主题版块</span>
        </div>
        <div class="stat-item">
          <span class="stat-num">10</span>
          <span class="stat-label">活跃话题</span>
        </div>
        <div class="stat-item">
          <span class="stat-num">719</span>
          <span class="stat-label">总回复数</span>
        </div>
        <div class="stat-item">
          <span class="stat-num">2.4k</span>
          <span class="stat-label">社区成员</span>
        </div>
      </div>
    </section>

    <section class="container" v-for="cat in categories" :key="cat.id">
      <div class="category-header">
        <span class="cat-icon">{{ cat.icon }}</span>
        <div>
          <h2>{{ cat.name }}</h2>
          <p>{{ cat.description }}</p>
        </div>
      </div>

      <div class="topic-list">
        <router-link
          v-for="topic in cat.topics"
          :key="topic.id"
          :to="`/forum/topic/${topic.id}`"
          class="topic-row brutal-card"
        >
          <div class="topic-main">
            <div class="topic-title-row">
              <span v-if="topic.pinned" class="pinned">📌</span>
              <h3>{{ topic.title }}</h3>
            </div>
            <div class="topic-tags">
              <span v-for="t in topic.tags" :key="t" class="brutal-tag">{{ t }}</span>
            </div>
          </div>
          <div class="topic-stats">
            <div class="topic-stat">
              <span class="stat-value">{{ topic.replies }}</span>
              <span class="stat-unit">回复</span>
            </div>
            <div class="topic-stat">
              <span class="stat-value">{{ topic.views }}</span>
              <span class="stat-unit">浏览</span>
            </div>
          </div>
          <div class="topic-meta">
            <span class="topic-author">{{ topic.avatar }} {{ topic.author }}</span>
            <span class="topic-time">{{ topic.lastActive }}</span>
          </div>
        </router-link>
      </div>
    </section>

    <section class="container">
      <div class="section-header">
        <h2 class="section-title">✦ 最新动态</h2>
      </div>
      <div class="recent-list">
        <router-link
          v-for="t in recentTopics"
          :key="t.id"
          :to="`/forum/topic/${t.id}`"
          class="recent-item"
        >
          <span class="recent-icon">{{ t.categoryIcon }}</span>
          <span class="recent-title">{{ t.title }}</span>
          <span class="recent-cat">{{ t.categoryName }}</span>
          <span class="recent-time">{{ t.lastActive }}</span>
        </router-link>
      </div>
    </section>
  </div>
</template>

<style scoped>
.forum-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.25rem;
  margin-bottom: 2.5rem;
}

.stat-item {
  text-align: center;
  padding: 1.5rem;
  background: var(--c-white);
  border: var(--border-width) solid var(--c-black);
  box-shadow: var(--shadow-sm);
}

.stat-num {
  display: block;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.75rem;
  color: var(--c-black);
  margin-bottom: 0.25rem;
}

.stat-label {
  font-size: 0.8rem;
  color: var(--text-muted);
  font-weight: 500;
}

.category-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.25rem;
  padding: 1.5rem;
  background: var(--c-gray);
  border: var(--border-width) solid var(--c-black);
}

.cat-icon {
  font-size: 2.25rem;
}

.category-header h2 {
  margin-bottom: 0.25rem;
}

.category-header p {
  font-size: 0.9rem;
  color: var(--text-muted);
}

.topic-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 3rem;
}

.topic-row {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 1.25rem 1.5rem;
}

.topic-main {
  flex: 1;
  min-width: 0;
}

.topic-title-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.topic-title-row h3 {
  font-size: 1.05rem;
  margin: 0;
}

.pinned {
  font-size: 0.85rem;
}

.topic-tags {
  display: flex;
  gap: 0.35rem;
}

.topic-stats {
  display: flex;
  gap: 1rem;
  flex-shrink: 0;
}

.topic-stat {
  text-align: center;
}

.stat-value {
  display: block;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1rem;
}

.stat-unit {
  font-size: 0.7rem;
  color: var(--text-muted);
}

.topic-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.15rem;
  flex-shrink: 0;
  font-size: 0.8rem;
}

.topic-author {
  font-weight: 600;
}

.topic-time {
  color: var(--text-muted);
  font-size: 0.75rem;
}

.section-header {
  border-bottom: 2px solid var(--c-black);
  padding-bottom: 0.75rem;
  margin-bottom: 1.25rem;
}

.section-title {
  margin: 0;
}

.recent-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 3rem;
}

.recent-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.85rem 1.25rem;
  background: var(--c-white);
  border: 2px solid var(--c-gray-dark);
  transition: all 0.1s;
  font-size: 0.9rem;
}

.recent-item:hover {
  border-color: var(--c-black);
  transform: translateX(4px);
}

.recent-icon {
  font-size: 1.25rem;
}

.recent-title {
  flex: 1;
  font-weight: 600;
  color: var(--c-black);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.recent-cat {
  font-size: 0.78rem;
  color: var(--text-muted);
  flex-shrink: 0;
}

.recent-time {
  font-size: 0.78rem;
  color: var(--text-muted);
  flex-shrink: 0;
}

@media (max-width: 768px) {
  .forum-stats {
    grid-template-columns: repeat(2, 1fr);
  }

  .topic-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
  }

  .topic-stats {
    flex-direction: row;
    gap: 1.5rem;
  }

  .topic-meta {
    flex-direction: row;
    gap: 0.75rem;
    width: 100%;
  }

  .recent-item {
    flex-wrap: wrap;
    gap: 0.5rem;
  }
}
</style>
