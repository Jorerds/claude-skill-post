<script setup>
import { ref } from 'vue'
import { useDataStore } from '../stores/data'

const store = useDataStore()
const tab = ref('notifications')

const notifications = ref([...store.messages.notifications])
const messages = ref([...store.messages.messages])

function markRead(type, id) {
  if (type === 'notification') {
    const n = notifications.value.find(x => x.id === id)
    if (n) n.read = true
  } else {
    const m = messages.value.find(x => x.id === id)
    if (m) m.unread = false
  }
}

const unreadNotifs = () => notifications.value.filter(n => !n.read).length
const unreadMsgs = () => messages.value.filter(m => m.unread).length
</script>

<template>
  <div class="messages-page">
    <section class="page-header container">
      <h1>📬 消息中心</h1>
      <p>通知、私信与系统消息</p>
    </section>

    <div class="container">
      <div class="tab-bar">
        <button
          class="tab-btn brutal-btn"
          :class="{ active: tab === 'notifications' }"
          @click="tab = 'notifications'"
        >
          🔔 通知
          <span v-if="unreadNotifs() > 0" class="tab-badge">{{ unreadNotifs() }}</span>
        </button>
        <button
          class="tab-btn brutal-btn"
          :class="{ active: tab === 'messages' }"
          @click="tab = 'messages'"
        >
          💬 私信
          <span v-if="unreadMsgs() > 0" class="tab-badge">{{ unreadMsgs() }}</span>
        </button>
      </div>

      <div v-if="tab === 'notifications'" class="notif-list">
        <div
          v-for="n in notifications"
          :key="'n' + n.id"
          class="notif-item"
          :class="{ unread: !n.read }"
          @click="markRead('notification', n.id)"
        >
          <span class="notif-icon">{{ n.avatar }}</span>
          <div class="notif-body">
            <div class="notif-header">
              <span class="notif-title">{{ n.text }}</span>
              <span class="notif-time">{{ n.time }}</span>
            </div>
            <p class="notif-detail">{{ n.detail }}</p>
            <router-link
              v-if="n.link"
              :to="n.link"
              class="notif-link"
            >查看详情 →</router-link>
          </div>
          <span v-if="!n.read" class="unread-dot"></span>
        </div>
      </div>

      <div v-if="tab === 'messages'" class="msg-list">
        <div
          v-for="m in messages"
          :key="'m' + m.id"
          class="msg-item"
          :class="{ unread: m.unread }"
          @click="markRead('message', m.id)"
        >
          <span class="msg-avatar">{{ m.avatar }}</span>
          <div class="msg-body">
            <div class="msg-header">
              <span class="msg-from">{{ m.from }}</span>
              <span class="msg-time">{{ m.time }}</span>
            </div>
            <p class="msg-preview">{{ m.preview }}</p>
          </div>
          <span v-if="m.unread" class="unread-dot"></span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tab-bar {
  display: flex;
  gap: 0.75rem;
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 2px solid var(--c-gray-dark);
}

.tab-btn {
  position: relative;
  font-size: 0.9rem;
  padding: 0.5rem 1.25rem;
  background: var(--c-white);
  color: var(--c-black);
  border-width: 2px;
  box-shadow: 2px 2px 0px var(--c-black);
}

.tab-btn.active {
  background: var(--c-black);
  color: var(--c-white);
}

.tab-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  margin-left: 0.35rem;
  background: var(--c-pink);
  color: white;
  font-size: 0.7rem;
  border-radius: 0;
  border: 1px solid var(--c-black);
}

.notif-list, .msg-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.notif-item, .msg-item {
  display: flex;
  gap: 1rem;
  padding: 1.25rem;
  background: var(--c-white);
  border: 2px solid var(--c-gray-dark);
  cursor: pointer;
  transition: all 0.1s;
  position: relative;
}

.notif-item.unread, .msg-item.unread {
  border-color: var(--c-black);
  border-left: 4px solid var(--c-pink);
  background: rgba(255, 107, 107, 0.03);
}

.notif-item:hover, .msg-item:hover {
  border-color: var(--c-black);
  background: var(--c-gray);
}

.notif-icon, .msg-avatar {
  font-size: 1.75rem;
  flex-shrink: 0;
}

.notif-body, .msg-body {
  flex: 1;
  min-width: 0;
}

.notif-header, .msg-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 0.35rem;
}

.notif-title, .msg-from {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.9rem;
}

.notif-time, .msg-time {
  font-size: 0.75rem;
  color: var(--text-muted);
  flex-shrink: 0;
}

.notif-detail, .msg-preview {
  font-size: 0.85rem;
  color: var(--text-muted);
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.notif-link {
  display: inline-block;
  margin-top: 0.4rem;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.8rem;
  color: var(--c-pink);
}

.notif-link:hover {
  color: var(--c-black);
}

.unread-dot {
  position: absolute;
  top: 50%;
  right: 1rem;
  transform: translateY(-50%);
  width: 10px;
  height: 10px;
  background: var(--c-pink);
  border: 2px solid var(--c-black);
}

@media (max-width: 768px) {
  .notif-header, .msg-header {
    flex-direction: column;
    gap: 0.15rem;
  }

  .unread-dot {
    top: 1rem;
    right: 0.75rem;
    transform: none;
  }
}
</style>
