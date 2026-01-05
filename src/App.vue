<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Header from './components/Header.vue'
import { useOffline } from './composables/useOffline'
import { useAuth } from './composables/useAuth'
import { NoSymbolIcon } from '@heroicons/vue/24/outline'

const route = useRoute()
const { isOnline, pendingSync } = useOffline()
const { authReady } = useAuth()

const showHeader = computed(() => !route.meta.hideHeader)
</script>

<template>
  <div class="relative min-h-screen flex flex-col font-sans text-gray-100 overflow-x-hidden">
    <!-- Global Loading Indicator -->
    <div v-if="!authReady" class="fixed inset-0 z-[9999] flex items-center justify-center bg-zinc-950">
      <div class="text-center space-y-4">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500 mx-auto"></div>
        <p class="text-gray-400 text-sm">Carregando...</p>
      </div>
    </div>

    <template v-else>
      <Header v-if="showHeader" />

      <!-- Offline Indicator (Floating) -->
      <transition name="fade">
        <div v-if="!isOnline"
          class="fixed bottom-4 right-4 z-[999] glass bg-yellow-500/20 border-yellow-500/50 px-4 py-3 rounded-xl flex items-center shadow-lg backdrop-blur-md">
          <NoSymbolIcon class="w-5 h-5 text-yellow-500 mr-2 animate-pulse" />
          <div>
            <p class="text-sm font-semibold text-yellow-100">Modo Offline</p>
            <p class="text-xs text-yellow-200/80">{{ pendingSync.length }} transações pendentes</p>
          </div>
        </div>
      </transition>

      <!-- Main Content -->
      <main class="flex-1 w-full relative">
        <router-view v-slot="{ Component }">
          <transition name="page" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
    </template>
  </div>
</template>

<style scoped>
.page-enter-active,
.page-leave-active {
  transition: all 0.25s ease-out;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(10px) scale(0.99);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-10px) scale(0.99);
}
</style>
