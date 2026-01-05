<template>
  <button
    :class="[
      'inline-flex items-center justify-center rounded-xl font-semibold transition-all select-none',
      block ? 'w-full' : 'w-auto',
      sizeClasses,
      variantClasses,
      disabled ? 'opacity-50 cursor-not-allowed' : 'active:scale-[0.98]'
    ]"
    :disabled="disabled || loading"
    :aria-busy="loading ? 'true' : 'false'"
  >
    <span v-if="loading" class="mr-2">
      <svg class="animate-spin h-5 w-5" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
        <path class="opacity-75" fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
      </svg>
    </span>
    <slot />
  </button>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  variant: { type: String, default: 'primary' },
  size: { type: String, default: 'md' },
  block: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  loading: { type: Boolean, default: false },
})

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'sm': return 'h-9 px-3 text-sm'
    case 'lg': return 'h-12 px-6 text-base'
    default: return 'h-11 px-5 text-sm'
  }
})

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'secondary':
      return 'bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-800'
    case 'danger':
      return 'bg-red-600 hover:bg-red-500 text-white'
    case 'ghost':
      return 'bg-transparent hover:bg-zinc-900/30 text-zinc-200 border border-zinc-800'
    default:
      return 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_0_20px_rgba(79,70,229,0.2)]'
  }
})
</script>
