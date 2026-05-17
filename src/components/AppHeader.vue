<script setup>
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useDataStore } from '../stores/data'

const router = useRouter()
const route = useRoute()
const store = useDataStore()

const navItems = store.site.nav

const isActive = (path) => {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

const unreadCount = computed(() =>
  store.unreadNotifications.length + store.unreadMessages.length
)
</script>

<template>
  <header class="app-header">
    <div class="container header-inner">
      <router-link to="/" class="logo">
        <span class="logo-icon">◆</span>
        <span class="logo-text">DevHub</span>
      </router-link>

      <nav class="main-nav">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="nav-link"
          :class="{ active: isActive(item.path) }"
        >
          {{ item.label }}
        </router-link>
      </nav>

      <div class="header-actions">
        <router-link
          to="/messages"
          class="icon-btn"
          :class="{ 'has-badge': unreadCount > 0 }"
        >
          💬
          <span v-if="unreadCount > 0" class="badge">{{ unreadCount }}</span>
        </router-link>
        <router-link
          :to="`/profile/${store.users.currentUser}`"
          class="avatar-btn"
        >
          {{ store.userByName(store.users.currentUser)?.avatar }}
        </router-link>
      </div>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--c-yellow);
  border-bottom: var(--border-width) solid var(--c-black);
}

.header-inner {
  display: flex;
  align-items: center;
  gap: 2rem;
  height: 64px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.35rem;
  color: var(--c-black);
  flex-shrink: 0;
}

.logo-icon {
  font-size: 1.5rem;
}

.main-nav {
  display: flex;
  gap: 0;
  flex: 1;
}

.nav-link {
  padding: 0.5rem 1rem;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 0.9rem;
  color: var(--c-black);
  border: 2px solid transparent;
  transition: all 0.1s ease;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

.nav-link:hover {
  background: var(--c-black);
  color: var(--c-yellow);
}

.nav-link.active {
  border-color: var(--c-black);
  background: var(--c-white);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-shrink: 0;
}

.icon-btn {
  position: relative;
  font-size: 1.3rem;
  padding: 0.4rem;
  border: 2px solid transparent;
  transition: all 0.1s;
  line-height: 1;
}

.icon-btn:hover {
  border-color: var(--c-black);
  background: var(--c-white);
}

.avatar-btn {
  font-size: 1.5rem;
  padding: 0.3rem;
  border: 2px solid transparent;
  transition: all 0.1s;
  line-height: 1;
}

.avatar-btn:hover {
  border-color: var(--c-black);
  background: var(--c-white);
}

.badge {
  position: absolute;
  top: -2px;
  right: -2px;
  background: var(--c-pink);
  color: white;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.65rem;
  padding: 2px 5px;
  border: 2px solid var(--c-black);
  min-width: 18px;
  text-align: center;
}

@media (max-width: 768px) {
  .main-nav {
    display: none;
  }

  .header-inner {
    gap: 1rem;
  }
}
</style>
