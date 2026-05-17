<script setup>
import { ref } from 'vue'

defineProps({
  postSlug: { type: String, required: true }
})

const comments = ref([
  { id: 1, author: '前端好鱼', avatar: '🐠', text: '好文章！Composition API 确实让代码组织清晰了很多。我们团队从 Options API 迁移后，代码可维护性提升明显。', time: '3 小时前' },
  { id: 2, author: '水族馆馆长', avatar: '🐡', text: '关于 ref 和 reactive 的选择，我的经验是：ref 更安全（不会丢失响应性），reactive 更方便但需要注意解构和展开的问题。', time: '5 小时前' },
  { id: 3, author: '深海鱼', avatar: '🦈', text: '补充一点：在 TypeScript 项目中，ref 的类型推断比 reactive 更好，这也是我推荐 ref 的原因之一。', time: '1 天前' }
])

const newComment = ref('')

function submitComment() {
  if (!newComment.value.trim()) return
  comments.value.push({
    id: Date.now(),
    author: '你',
    avatar: '🦀',
    text: newComment.value.trim(),
    time: '刚刚'
  })
  newComment.value = ''
}
</script>

<template>
  <div class="comment-section">
    <h2 class="section-title">✦ 讨论 ({{ comments.length }})</h2>

    <div class="comment-list">
      <div v-for="c in comments" :key="c.id" class="comment-item">
        <span class="comment-avatar">{{ c.avatar }}</span>
        <div class="comment-body">
          <div class="comment-header">
            <span class="comment-author">{{ c.author }}</span>
            <span class="comment-time">{{ c.time }}</span>
          </div>
          <p class="comment-text">{{ c.text }}</p>
        </div>
      </div>
    </div>

    <div class="comment-form">
      <textarea
        v-model="newComment"
        class="brutal-input"
        rows="3"
        placeholder="写下你的想法..."
      ></textarea>
      <button
        class="brutal-btn brutal-btn--black"
        @click="submitComment"
        :disabled="!newComment.trim()"
      >发表评论</button>
    </div>
  </div>
</template>

<style scoped>
.comment-section {
  max-width: 720px;
  margin: 0 auto;
}

.section-title {
  margin-bottom: 1.5rem;
  padding-bottom: 0.75rem;
  border-bottom: 2px solid var(--c-black);
}

.comment-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-bottom: 2.5rem;
}

.comment-item {
  display: flex;
  gap: 1rem;
  padding: 1.25rem;
  background: var(--c-white);
  border: 2px solid var(--c-gray-dark);
}

.comment-avatar {
  font-size: 1.75rem;
  flex-shrink: 0;
}

.comment-body {
  flex: 1;
  min-width: 0;
}

.comment-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.comment-author {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.9rem;
}

.comment-time {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.comment-text {
  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--text);
}

.comment-form {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.comment-form textarea {
  resize: vertical;
  min-height: 80px;
}

.comment-form button {
  align-self: flex-end;
}
</style>
