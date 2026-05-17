<script setup>
import { useDataStore } from '../stores/data'

const store = useDataStore()
const topics = store.site.topics
</script>

<template>
  <div class="topics-bar">
    <span class="topics-label">热门话题</span>
    <div class="topics-scroll">
      <button
        v-for="topic in topics"
        :key="topic.name"
        class="topic-pill"
      >
        <span class="pill-icon">{{ topic.icon }}</span>
        <span class="pill-name">{{ topic.name }}</span>
        <span class="pill-count">{{ topic.count }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.topics-bar {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem 0;
  margin-bottom: 3rem;
  border-bottom: 2px solid var(--c-gray-dark);
}

.topics-label {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-muted);
  flex-shrink: 0;
}

.topics-scroll {
  display: flex;
  gap: 0.5rem;
  overflow-x: auto;
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.topics-scroll::-webkit-scrollbar {
  display: none;
}

.topic-pill {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.4rem 0.85rem;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 0.8rem;
  background: var(--c-white);
  border: 2px solid var(--c-black);
  box-shadow: 2px 2px 0px var(--c-black);
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.1s ease;
}

.topic-pill:hover {
  transform: translate(1px, 1px);
  box-shadow: 1px 1px 0px var(--c-black);
  background: var(--c-yellow);
}

.pill-icon {
  font-size: 0.9rem;
}

.pill-name {
  color: var(--c-black);
}

.pill-count {
  font-size: 0.7rem;
  color: var(--text-muted);
}

@media (max-width: 768px) {
  .topics-bar {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
  }
}
</style>
