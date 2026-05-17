<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useDataStore } from '../stores/data'

const route = useRoute()
const store = useDataStore()

const user = computed(() => store.userByName(route.params.username))
const isCurrentUser = computed(() => route.params.username === store.users.currentUser)

const userBlogs = computed(() =>
  store.blogs.filter(b => b.author === route.params.username)
)

const userProjects = computed(() =>
  store.projects.filter(p => p.author === route.params.username)
)
</script>

<template>
  <div class="profile-page" v-if="user">
    <div class="profile-hero">
      <div class="container">
        <div class="profile-card">
          <span class="profile-avatar">{{ user.avatar }}</span>
          <div class="profile-info">
            <div class="profile-name-row">
              <h1>{{ user.displayName }}</h1>
              <span v-if="isCurrentUser" class="brutal-tag brutal-tag--pink">你</span>
            </div>
            <p class="profile-username">@{{ user.username }}</p>
            <p class="profile-bio">{{ user.bio }}</p>
            <div class="profile-details">
              <span v-if="user.location">📍 {{ user.location }}</span>
              <span>📅 {{ user.joinDate }} 加入</span>
            </div>
          </div>
          <div class="profile-nums">
            <div class="pnum">
              <span class="pnum-val">{{ user.stats?.posts || 0 }}</span>
              <span class="pnum-label">文章</span>
            </div>
            <div class="pnum">
              <span class="pnum-val">{{ user.stats?.projects || 0 }}</span>
              <span class="pnum-label">项目</span>
            </div>
            <div class="pnum">
              <span class="pnum-val">{{ user.stats?.replies || 0 }}</span>
              <span class="pnum-label">回复</span>
            </div>
            <div class="pnum">
              <span class="pnum-val">{{ user.stats?.stars || 0 }}</span>
              <span class="pnum-label">Stars</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="container">
      <div class="profile-body">
        <div class="profile-main">
          <section v-if="user.skills?.length">
            <h2>✦ 技能</h2>
            <div class="skills-list">
              <span v-for="s in user.skills" :key="s" class="skill-tag">{{ s }}</span>
            </div>
          </section>

          <section>
            <h2>✦ 最近动态</h2>
            <div class="activity-list" v-if="user.activity?.length">
              <div v-for="act in user.activity" :key="act.text" class="activity-item">
                <span class="activity-dot"></span>
                <div>
                  <p v-if="act.link">
                    <router-link :to="act.link">{{ act.text }}</router-link>
                  </p>
                  <p v-else>{{ act.text }}</p>
                  <span class="activity-date">{{ act.date }}</span>
                </div>
              </div>
            </div>
            <p v-else class="empty-text">暂无动态</p>
          </section>
        </div>

        <aside class="profile-sidebar">
          <section v-if="userBlogs.length">
            <h3>✦ 文章</h3>
            <div class="sidebar-list">
              <router-link
                v-for="b in userBlogs"
                :key="b.slug"
                :to="`/blog/${b.slug}`"
                class="sidebar-item"
              >
                {{ b.coverEmoji }} {{ b.title }}
              </router-link>
            </div>
          </section>

          <section v-if="userProjects.length">
            <h3>✦ 项目</h3>
            <div class="sidebar-list">
              <router-link
                v-for="p in userProjects"
                :key="p.slug"
                :to="`/projects/${p.slug}`"
                class="sidebar-item"
              >
                {{ p.emoji }} {{ p.name }}
              </router-link>
            </div>
          </section>
        </aside>
      </div>
    </div>
  </div>

  <div v-else class="container not-found">
    <h2>用户未找到</h2>
    <router-link to="/" class="brutal-btn">← 返回首页</router-link>
  </div>
</template>

<style scoped>
.profile-hero {
  background: var(--c-cyan);
  border-bottom: var(--border-width) solid var(--c-black);
  padding: 3rem 0;
  margin-bottom: 2.5rem;
}

.profile-card {
  display: flex;
  gap: 2rem;
  align-items: flex-start;
  background: var(--c-white);
  border: var(--border-width) solid var(--c-black);
  box-shadow: var(--shadow);
  padding: 2rem;
}

.profile-avatar {
  font-size: 4rem;
  width: 96px;
  height: 96px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--c-gray);
  border: var(--border-width) solid var(--c-black);
  flex-shrink: 0;
}

.profile-info {
  flex: 1;
  min-width: 0;
}

.profile-name-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.15rem;
}

.profile-name-row h1 {
  margin: 0;
}

.profile-username {
  font-size: 0.9rem;
  color: var(--text-muted);
  margin-bottom: 0.75rem;
}

.profile-bio {
  font-size: 0.95rem;
  line-height: 1.6;
  margin-bottom: 0.75rem;
  max-width: 500px;
}

.profile-details {
  display: flex;
  gap: 1.5rem;
  font-size: 0.85rem;
  color: var(--text-muted);
}

.profile-nums {
  display: flex;
  gap: 0.75rem;
  flex-shrink: 0;
}

.pnum {
  text-align: center;
  padding: 0.75rem 1rem;
  background: var(--c-gray);
  border: 2px solid var(--c-black);
}

.pnum-val {
  display: block;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.25rem;
}

.pnum-label {
  font-size: 0.7rem;
  color: var(--text-muted);
  text-transform: uppercase;
}

.profile-body {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 2.5rem;
}

.profile-main section {
  margin-bottom: 2.5rem;
}

.profile-main h2 {
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid var(--c-black);
}

.skills-list {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.skill-tag {
  padding: 0.35rem 0.85rem;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 0.8rem;
  background: var(--c-yellow);
  border: 2px solid var(--c-black);
  box-shadow: 2px 2px 0px var(--c-black);
}

.activity-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding-left: 1rem;
  border-left: 3px solid var(--c-black);
}

.activity-item {
  display: flex;
  gap: 0.75rem;
}

.activity-dot {
  width: 10px;
  height: 10px;
  background: var(--c-pink);
  border: 2px solid var(--c-black);
  flex-shrink: 0;
  margin-top: 5px;
  margin-left: calc(-1rem - 6px);
}

.activity-item p {
  font-size: 0.9rem;
  line-height: 1.5;
}

.activity-item a {
  color: var(--c-black);
  font-weight: 500;
}

.activity-item a:hover {
  color: var(--c-pink);
}

.activity-date {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.profile-sidebar section {
  margin-bottom: 2rem;
}

.profile-sidebar h3 {
  margin-bottom: 0.75rem;
  padding-bottom: 0.4rem;
  border-bottom: 2px solid var(--c-gray-dark);
}

.sidebar-list {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.sidebar-item {
  display: block;
  padding: 0.5rem 0.75rem;
  font-size: 0.85rem;
  font-weight: 500;
  border: 2px solid var(--c-gray-dark);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: all 0.1s;
}

.sidebar-item:hover {
  border-color: var(--c-black);
  background: var(--c-gray);
}

.empty-text {
  font-size: 0.9rem;
  color: var(--text-muted);
  padding: 1rem 0;
}

.not-found {
  text-align: center;
  padding: 6rem 0;
}

@media (max-width: 768px) {
  .profile-card {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .profile-details {
    justify-content: center;
  }

  .profile-nums {
    width: 100%;
    justify-content: center;
  }

  .profile-bio {
    max-width: 100%;
  }

  .profile-body {
    grid-template-columns: 1fr;
  }
}
</style>
