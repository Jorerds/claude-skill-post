<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useDataStore } from '../stores/data'
import ArticleContent from '../components/ArticleContent.vue'
import AuthorBadge from '../components/AuthorBadge.vue'
import CommentThread from '../components/CommentThread.vue'

const route = useRoute()
const store = useDataStore()

const post = computed(() => store.blogBySlug(route.params.slug))
const author = computed(() => {
  if (!post.value) return null
  return store.userByName(post.value.author)
})

const related = computed(() =>
  store.blogs
    .filter(b => b.slug !== route.params.slug)
    .filter(b => b.tags.some(t => post.value?.tags.includes(t)))
    .slice(0, 3)
)
</script>

<template>
  <div class="blog-detail" v-if="post">
    <article class="container">
      <header class="article-header">
        <span class="article-emoji">{{ post.coverEmoji }}</span>
        <div class="article-tags">
          <span v-for="t in post.tags" :key="t" class="brutal-tag brutal-tag--pink">{{ t }}</span>
        </div>
        <h1>{{ post.title }}</h1>
        <div class="article-meta">
          <AuthorBadge :author="author ?? {}" :date="post.date" :readTime="post.readTime" />
        </div>
      </header>

      <ArticleContent :content="post.content" />

      <div class="article-footer">
        <div class="footer-tags">
          <span class="brutal-tag" v-for="t in post.tags" :key="t">{{ t }}</span>
        </div>
        <div class="share-btns">
          <button class="brutal-btn">◆ 分享</button>
          <button class="brutal-btn brutal-btn--pink">♥ 收藏</button>
        </div>
      </div>
    </article>

    <section class="container">
      <CommentThread :postSlug="post.slug" />
    </section>

    <section class="container" v-if="related.length">
      <div class="section-header">
        <h2 class="section-title">✦ 相关文章</h2>
      </div>
      <div class="related-grid">
        <router-link
          v-for="r in related"
          :key="r.slug"
          :to="`/blog/${r.slug}`"
          class="related-card brutal-card brutal-card--cyan"
        >
          <span class="related-emoji">{{ r.coverEmoji }}</span>
          <h4>{{ r.title }}</h4>
          <span class="related-meta">{{ r.date }}</span>
        </router-link>
      </div>
    </section>
  </div>

  <div v-else class="container not-found">
    <h2>文章未找到</h2>
    <router-link to="/blog" class="brutal-btn">← 返回博客列表</router-link>
  </div>
</template>

<style scoped>
.article-header {
  padding: 3rem 0 2rem;
  border-bottom: var(--border-width) solid var(--c-black);
  margin-bottom: 2.5rem;
}

.article-emoji {
  font-size: 4rem;
  display: block;
  margin-bottom: 1rem;
}

.article-tags {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.25rem;
}

.article-header h1 {
  margin-bottom: 1.5rem;
}

.article-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 2rem 0;
  margin-top: 3rem;
  border-top: 2px solid var(--c-gray-dark);
  border-bottom: 2px solid var(--c-gray-dark);
}

.footer-tags {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.share-btns {
  display: flex;
  gap: 0.75rem;
  flex-shrink: 0;
}

.section-header {
  border-bottom: 2px solid var(--c-black);
  padding-bottom: 0.75rem;
  margin: 3rem 0 1.5rem;
}

.section-title {
  margin: 0;
}

.related-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
  margin-bottom: 3rem;
}

.related-card {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.related-emoji {
  font-size: 2rem;
}

.related-card h4 {
  font-size: 1rem;
  line-height: 1.3;
}

.related-meta {
  font-size: 0.78rem;
  color: var(--text-muted);
  margin-top: auto;
}

.not-found {
  text-align: center;
  padding: 6rem 0;
}

@media (max-width: 768px) {
  .related-grid {
    grid-template-columns: 1fr;
  }

  .article-footer {
    flex-direction: column;
    gap: 1rem;
  }

  .share-btns {
    width: 100%;
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
}
</style>
