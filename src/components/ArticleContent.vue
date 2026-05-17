<script setup>
defineProps({
  content: { type: Array, required: true }
})
</script>

<template>
  <div class="article-content">
    <template v-for="(block, idx) in content" :key="idx">
      <h3 v-if="block.type === 'heading'" class="content-heading">{{ block.text }}</h3>
      <p v-else-if="block.type === 'paragraph'" class="content-paragraph">{{ block.text }}</p>
      <pre v-else-if="block.type === 'code'" class="content-code"><code>{{ block.text }}</code></pre>
    </template>
  </div>
</template>

<style scoped>
.article-content {
  max-width: 720px;
  margin: 0 auto;
}

.content-heading {
  margin: 2.5rem 0 0.75rem;
  padding-left: 1rem;
  border-left: 4px solid var(--c-yellow);
}

.content-heading:first-child {
  margin-top: 0;
}

.content-paragraph {
  font-size: 1.05rem;
  line-height: 1.8;
  color: var(--text);
  margin-bottom: 1.25rem;
}

.content-code {
  background: var(--c-black);
  color: var(--c-cyan);
  padding: 1.25rem 1.5rem;
  margin: 1.5rem 0;
  font-family: var(--font-mono);
  font-size: 0.85rem;
  line-height: 1.7;
  overflow-x: auto;
  border: 2px solid var(--c-black);
  box-shadow: 4px 4px 0px var(--c-gray-dark);
}

.content-code code {
  background: none;
  padding: 0;
  color: inherit;
  font-size: inherit;
}
</style>
