import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import siteData from '../data/site.json'
import blogData from '../data/blog.json'
import forumData from '../data/forum.json'
import projectsData from '../data/projects.json'
import usersData from '../data/users.json'
import messagesData from '../data/messages.json'

export const useDataStore = defineStore('data', () => {
  const site = ref(siteData)
  const blogs = ref(blogData)
  const forum = ref(forumData)
  const projects = ref(projectsData)
  const users = ref(usersData)
  const messages = ref(messagesData)

  const blogBySlug = (slug) => blogs.value.find(b => b.slug === slug)
  const projectBySlug = (slug) => projects.value.find(p => p.slug === slug)
  const userByName = (username) => users.value.users[username]

  const forumCategoryById = (id) => forum.value.categories.find(c => c.id === Number(id))
  const topicById = (id) => {
    for (const cat of forum.value.categories) {
      const topic = cat.topics.find(t => t.id === Number(id))
      if (topic) return { topic, category: cat }
    }
    return null
  }

  const featuredPosts = computed(() => blogs.value.filter(b => b.featured))
  const featuredProjects = computed(() => projects.value.filter(p => p.featured))

  const unreadNotifications = computed(() =>
    messages.value.notifications.filter(n => !n.read)
  )

  const unreadMessages = computed(() =>
    messages.value.messages.filter(m => m.unread)
  )

  return {
    site,
    blogs,
    forum,
    projects,
    users,
    messages,
    blogBySlug,
    projectBySlug,
    userByName,
    forumCategoryById,
    topicById,
    featuredPosts,
    featuredProjects,
    unreadNotifications,
    unreadMessages
  }
})
