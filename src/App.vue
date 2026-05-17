<script setup>
import { useDataStore } from './stores/data'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'

const store = useDataStore()
</script>

<template>
  <div class="app-container">
    <AppHeader />
    <main class="main-content">
      <router-view v-slot="{ Component }">
        <transition name="slide-up" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
    <AppFooter />
  </div>
</template>
