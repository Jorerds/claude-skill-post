<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useDataStore } from '../stores/data'

const route = useRoute()
const store = useDataStore()
const replyText = ref('')

const result = computed(() => store.topicById(route.params.id))
const topic = computed(() => result.value?.topic)
const category = computed(() => result.value?.category)

function submitReply() {
  if (!replyText.value.trim() || !topic.value) return
  if (!topic.value.replies_data) topic.value.replies_data = []
  topic.value.replies_data.push({
    id: Date.now(),
    author: store.userByName(store.users.currentUser)?.displayName || '你',
    avatar: store.userByName(store.users.currentUser)?.avatar || '🐟',
    text: replyText.value.trim(),
    time: '刚刚'
  })
  topic.value.replies++
  replyText.value = ''
}
</script>

<template>
  <div class="topic-page" v-if="topic">
    <div class="container">
      <router-link to="/forum" class="back-link">← 返回论坛</router-link>

      <div class="topic-header">
        <div v-if="category" class="topic-category">
          {{ category.icon }} {{ category.name }}
        </div>
        <div class="topic-tags">
          <span v-if="topic.pinned" class="brutal-tag brutal-tag--pink">📌 置顶</span>
          <span v-for="t in topic.tags" :key="t" class="brutal-tag brutal-tag--yellow">{{ t }}</span>
        </div>
        <h1>{{ topic.title }}</h1>
        <div class="topic-meta-top">
          <span>{{ topic.avatar }} {{ topic.author }}</span>
          <span>{{ topic.views }} 浏览 · {{ topic.replies }} 回复</span>
        </div>
      </div>

      <div class="topic-content brutal-card">
        <div class="content-author">
          <span class="content-avatar">{{ topic.avatar }}</span>
          <span class="content-name">{{ topic.author }}</span>
          <span class="content-badge">楼主</span>
        </div>
        <p class="content-text">{{ topic.content }}</p>
      </div>

      <div class="replies-section">
        <h2>✦ 回复 ({{ topic.replies }})</h2>

        <div v-if="topic.replies_data?.length" class="replies-list">
          <div v-for="r in topic.replies_data" :key="r.id" class="reply-item">
            <div class="reply-avatar">{{ r.avatar }}</div>
            <div class="reply-body">
              <div class="reply-header">
                <span class="reply-author">{{ r.author }}</span>
                <span class="reply-time">{{ r.time }}</span>
              </div>
              <p class="reply-text">{{ r.text }}</p>
            </div>
          </div>
        </div>

        <div class="reply-form">
          <h3>发表回复</h3>
          <textarea
            v-model="replyText"
            class="brutal-input"
            rows="4"
            placeholder="写下你的回复..."
          ></textarea>
          <button
            class="brutal-btn brutal-btn--pink"
            @click="submitReply"
            :disabled="!replyText.trim()"
          >发送回复</button>
        </div>
      </div>
    </div>
  </div>

  <div v-else class="container not-found">
    <h2>帖子未找到</h2>
    <router-link to="/forum" class="brutal-btn">← 返回论坛</router-link>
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
  transition: color 0.1s;
}

.back-link:hover {
  color: var(--c-black);
}

.topic-header {
  margin-bottom: 2rem;
}

.topic-category {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 0.85rem;
  color: var(--c-pink);
  margin-bottom: 0.5rem;
}

.topic-tags {
  display: flex;
  gap: 0.4rem;
  margin-bottom: 1rem;
}

.topic-header h1 {
  margin-bottom: 0.75rem;
}

.topic-meta-top {
  display: flex;
  gap: 1.5rem;
  font-size: 0.85rem;
  color: var(--text-muted);
  font-weight: 500;
}

.topic-content {
  margin-bottom: 3rem;
}

.content-author {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
  padding-bottom: 0.75rem;
  border-bottom: 2px solid var(--c-gray-dark);
}

.content-avatar {
  font-size: 1.5rem;
}

.content-name {
  font-family: var(--font-display);
  font-weight: 700;
}

.content-badge {
  font-size: 0.7rem;
  font-family: var(--font-display);
  font-weight: 700;
  padding: 2px 8px;
  background: var(--c-pink);
  color: white;
  border: 2px solid var(--c-black);
}

.content-text {
  font-size: 1rem;
  line-height: 1.8;
}

.replies-section h2 {
  margin-bottom: 1.5rem;
  padding-bottom: 0.75rem;
  border-bottom: 2px solid var(--c-black);
}

.replies-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2.5rem;
}

.reply-item {
  display: flex;
  gap: 1rem;
  padding: 1.25rem;
  border: 2px solid var(--c-gray-dark);
  background: var(--c-white);
}

.reply-avatar {
  font-size: 1.75rem;
  flex-shrink: 0;
}

.reply-body {
  flex: 1;
  min-width: 0;
}

.reply-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
}

.reply-author {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.9rem;
}

.reply-time {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.reply-text {
  font-size: 0.9rem;
  line-height: 1.6;
}

.reply-form {
  background: var(--c-gray);
  border: var(--border-width) solid var(--c-black);
  padding: 1.5rem;
}

.reply-form h3 {
  margin-bottom: 1rem;
}

.reply-form textarea {
  margin-bottom: 0.75rem;
  resize: vertical;
  min-height: 80px;
}

.reply-form button {
  float: right;
}

.not-found {
  text-align: center;
  padding: 6rem 0;
}
</style>
