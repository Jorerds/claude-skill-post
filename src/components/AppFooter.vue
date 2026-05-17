<script setup>
import { useDataStore } from '../stores/data'

const store = useDataStore()
const footer = store.site.footer
</script>

<template>
  <footer class="app-footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <p class="footer-desc">{{ footer.description }}</p>
        <div class="footer-social">
          <a href="#" class="social-link" aria-label="GitHub">◆ GitHub</a>
          <a href="#" class="social-link" aria-label="Twitter">◆ Twitter</a>
          <a href="#" class="social-link" aria-label="RSS">◆ RSS</a>
        </div>
      </div>
      <div class="footer-links">
        <a
          v-for="link in footer.links"
          :key="link.label"
          :href="link.path"
          class="footer-link"
        >{{ link.label }}</a>
      </div>
      <div class="footer-bottom">
        <p>© 2026 DevHub · Built with Vue 3 + Vite · Neo-Brutalism</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.app-footer {
  background: var(--c-black);
  color: var(--c-white);
  border-top: var(--border-width) solid var(--c-black);
  padding: 3rem 0 1.5rem;
  margin-top: auto;
}

.footer-inner {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}

.footer-desc {
  font-size: 0.9rem;
  opacity: 0.85;
  max-width: 400px;
  line-height: 1.7;
}

.footer-social {
  display: flex;
  gap: 1.5rem;
  margin-top: 1.5rem;
}

.social-link {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 0.85rem;
  color: var(--c-yellow);
  text-transform: uppercase;
  letter-spacing: 0.03em;
  transition: color 0.1s;
}

.social-link:hover {
  color: var(--c-pink);
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  align-items: flex-end;
}

.footer-link {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 0.9rem;
  color: var(--c-white);
  opacity: 0.7;
  transition: all 0.1s;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

.footer-link:hover {
  opacity: 1;
  color: var(--c-cyan);
  transform: translateX(-4px);
}

.footer-bottom {
  grid-column: 1 / -1;
  padding-top: 1.5rem;
  border-top: 2px solid rgba(255, 255, 255, 0.15);
  text-align: center;
  font-size: 0.8rem;
  opacity: 0.5;
}

@media (max-width: 768px) {
  .footer-inner {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .footer-desc {
    max-width: 100%;
  }

  .footer-social {
    justify-content: center;
  }

  .footer-links {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    gap: 1rem;
    align-items: center;
  }
}
</style>
