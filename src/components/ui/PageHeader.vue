<template>
  <div class="mb-6">
    <div class="flex items-center gap-2 text-zinc-500 mb-2" v-if="backLabel">
      <router-link :to="backTo" class="inline-flex items-center gap-2 hover:text-zinc-300 transition-colors group">
        <svg class="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path d="M10 19l-7-7m0 0l7-7m-7 7h18" stroke-width="2.5" />
        </svg>
        <span class="text-sm font-bold uppercase tracking-widest">{{ backLabel }}</span>
      </router-link>
    </div>
    <h1 class="text-3xl font-bold tracking-tight text-white">{{ title }}</h1>
    <p v-if="subtitle" class="text-zinc-500">{{ subtitle }}</p>
  </div>
</template>

<script setup>
const props = defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  backTo: { type: String, default: '/' },
  backLabel: { type: String, default: '' },
})
</script>
