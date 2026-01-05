<template>
  <div class="w-full">
    <label v-if="label" :for="id" class="block text-xs font-bold uppercase tracking-widest text-indigo-200 mb-2 ml-1">
      {{ label }}
    </label>
    <div class="relative">
      <input :id="id" :type="type" :placeholder="placeholder" :value="modelValue"
        @input="$emit('update:modelValue', $event.target.value)" :aria-invalid="Boolean(error)"
        :aria-describedby="error ? `${id}-error` : undefined"
        class="glass-input block w-full h-12 px-4 rounded-xl focus:outline-none transition-all text-sm placeholder-gray-400"
        :class="{ 'border-red-500/50 focus:border-red-500': error }" />
      <div v-if="$slots.right" class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
        <slot name="right" />
      </div>
    </div>
    <p v-if="helper && !error" class="mt-2 text-[11px] text-gray-400">{{ helper }}</p>
    <p v-if="error" :id="`${id}-error`" role="alert" class="mt-2 text-[11px] text-red-400 font-medium">{{ error }}</p>
  </div>
</template>

<script setup>
defineProps({
  id: { type: String, default: () => `in-${Math.random().toString(36).slice(2, 8)}` },
  modelValue: { type: [String, Number], default: '' },
  type: { type: String, default: 'text' },
  label: { type: String, default: '' },
  placeholder: { type: String, default: '' },
  helper: { type: String, default: '' },
  error: { type: String, default: '' }
})
</script>
