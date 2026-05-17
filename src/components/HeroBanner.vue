<script setup>
import { useDataStore } from '../stores/data'

const store = useDataStore()
const hero = store.site.hero
</script>

<template>
  <section class="hero">
    <div class="hero-bg-pattern"></div>
    <div class="container hero-content">
      <div class="hero-badge brutal-tag brutal-tag--pink">BETA</div>
      <h1 class="hero-title">{{ hero.title }}</h1>
      <p class="hero-subtitle">{{ hero.subtitle }}</p>
      <router-link :to="hero.ctaLink" class="hero-cta brutal-btn brutal-btn--black">
        {{ hero.cta }}
        <span class="cta-arrow">↗</span>
      </router-link>
      <div class="hero-stats">
        <div class="stat">
          <span class="stat-num">2.4k+</span>
          <span class="stat-label">社区成员</span>
        </div>
        <div class="stat">
          <span class="stat-num">128</span>
          <span class="stat-label">技术文章</span>
        </div>
        <div class="stat">
          <span class="stat-num">56</span>
          <span class="stat-label">开源项目</span>
        </div>
      </div>
    </div>
    <div class="hero-decor">
      <span class="deco-shape shape-1">◆</span>
      <span class="deco-shape shape-2">●</span>
      <span class="deco-shape shape-3">▲</span>
      <span class="deco-shape shape-4">■</span>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  background: var(--c-yellow);
  border-bottom: var(--border-width) solid var(--c-black);
  padding: 5rem 0;
  overflow: hidden;
  margin-bottom: 3rem;
}

.hero-bg-pattern {
  position: absolute;
  inset: 0;
  background-image:
    repeating-linear-gradient(
      45deg,
      transparent,
      transparent 10px,
      rgba(0, 0, 0, 0.03) 10px,
      rgba(0, 0, 0, 0.03) 20px
    );
}

.hero-content {
  position: relative;
  z-index: 1;
  max-width: 700px;
}

.hero-badge {
  margin-bottom: 1.5rem;
}

.hero-title {
  margin: 0 0 1.5rem;
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.03em;
}

.hero-subtitle {
  font-size: 1.15rem;
  color: rgba(26, 26, 26, 0.75);
  line-height: 1.7;
  margin-bottom: 2rem;
  max-width: 520px;
}

.hero-cta {
  font-size: 1rem;
  padding: 0.85rem 2rem;
}

.cta-arrow {
  font-size: 1.1rem;
}

.hero-stats {
  display: flex;
  gap: 3rem;
  margin-top: 3.5rem;
  padding-top: 2rem;
  border-top: 2px solid rgba(26, 26, 26, 0.2);
}

.stat {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.stat-num {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.75rem;
  color: var(--c-black);
}

.stat-label {
  font-size: 0.85rem;
  color: rgba(26, 26, 26, 0.6);
  font-weight: 500;
}

.hero-decor {
  position: absolute;
  right: -30px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  gap: 1rem;
  z-index: 0;
}

.deco-shape {
  font-size: 3rem;
  color: rgba(26, 26, 26, 0.1);
  animation: float 4s ease-in-out infinite;
}

.shape-1 { animation-delay: 0s; }
.shape-2 { animation-delay: 0.8s; font-size: 2rem; }
.shape-3 { animation-delay: 1.6s; font-size: 2.5rem; }
.shape-4 { animation-delay: 2.4s; font-size: 1.5rem; }

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-12px); }
}

@media (max-width: 768px) {
  .hero {
    padding: 3rem 0;
  }

  .hero-decor {
    display: none;
  }

  .hero-stats {
    gap: 1.5rem;
    margin-top: 2rem;
  }
}
</style>
