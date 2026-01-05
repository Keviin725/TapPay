<script setup>
import { ref } from 'vue'
import BaseInput from './ui/BaseInput.vue'
import BaseButton from './ui/BaseButton.vue'

const emit = defineEmits(['close', 'entered'])

const cardCode = ref('')
const error = ref('')

const submitEntry = () => {
  error.value = ''
  if (!cardCode.value.trim()) {
    error.value = 'Introduza o código do cartão'
    return
  }
  if (cardCode.value.toUpperCase() === 'CARD-123456') {
    emit('entered', { code: cardCode.value, balance: 100 })
  } else {
    error.value = 'Cartão não encontrado'
  }
}
</script>

<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center p-6">
    <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" @click="$emit('close')"></div>

    <div
      class="relative z-10 w-full max-w-lg bg-white rounded-3xl border border-zinc-200 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)] overflow-hidden">
      <div class="p-8">
        <div class="flex items-start justify-between mb-6">
          <div>
            <h3 class="text-2xl font-bold tracking-tight text-zinc-900">Entrada Manual</h3>
            <p class="text-zinc-500 text-sm mt-1">Digite o código da TAG para autenticar.</p>
          </div>
          <button @click="$emit('close')" class="text-zinc-400 hover:text-zinc-600 transition-colors">
            <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-width="2.5" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div class="space-y-4">
          <BaseInput id="cardCode" v-model="cardCode" label="Código do Cartão" placeholder="Ex: CARD-123456" tone="light"
            :error="error" @keyup.enter="submitEntry" />
        </div>

        <div class="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <BaseButton variant="ghost" @click="$emit('close')">Cancelar</BaseButton>
          <BaseButton @click="submitEntry" :disabled="!cardCode">Confirmar</BaseButton>
        </div>
      </div>
    </div>
  </div>
</template>
