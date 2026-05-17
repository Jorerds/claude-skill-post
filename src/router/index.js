import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../pages/HomePage.vue')
  },
  {
    path: '/blog',
    name: 'blog',
    component: () => import('../pages/BlogListPage.vue')
  },
  {
    path: '/blog/:slug',
    name: 'blog-detail',
    component: () => import('../pages/BlogDetailPage.vue')
  },
  {
    path: '/forum',
    name: 'forum',
    component: () => import('../pages/ForumPage.vue')
  },
  {
    path: '/forum/topic/:id',
    name: 'forum-topic',
    component: () => import('../pages/ForumTopicPage.vue')
  },
  {
    path: '/projects',
    name: 'projects',
    component: () => import('../pages/ProjectsPage.vue')
  },
  {
    path: '/projects/:slug',
    name: 'project-detail',
    component: () => import('../pages/ProjectDetailPage.vue')
  },
  {
    path: '/profile/:username',
    name: 'profile',
    component: () => import('../pages/ProfilePage.vue')
  },
  {
    path: '/messages',
    name: 'messages',
    component: () => import('../pages/MessagesPage.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
