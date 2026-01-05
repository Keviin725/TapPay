<script setup>
import { ref } from 'vue'
import BaseButton from './ui/BaseButton.vue'

const emit = defineEmits(['close', 'scanned'])

const scanning = ref(false)
const scanResult = ref('')

const startScan = () => {
  scanning.value = true
  scanResult.value = ''
  // Simula leitura
  setTimeout(() => {
    scanResult.value = 'CARD-123456'
    scanning.value = false
  }, 1500)
}

const confirmScan = () => {
  if (scanResult.value) {
    emit('scanned', { code: scanResult.value, balance: 100 })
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
            <h3 class="text-2xl font-bold tracking-tight text-zinc-900">Digitalizar Cartão</h3>
            <p class="text-zinc-500 text-sm mt-1">Aponte a câmara para o QR/Tag do cartão.</p>
          </div>
          <button @click="$emit('close')" class="text-zinc-400 hover:text-zinc-600 transition-colors">
            <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-width="2.5" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div
          class="relative h-56 rounded-2xl border border-dashed border-zinc-200 bg-zinc-50 flex items-center justify-center overflow-hidden">
          <template v-if="scanning">
            <div class="flex flex-col items-center">
              <svg class="animate-spin h-10 w-10 text-zinc-700" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                <path class="opacity-75" fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <p class="mt-4 text-[12px] font-bold uppercase tracking-widest text-zinc-400">A ler…</p>
            </div>
          </template>
          <template v-else-if="scanResult">
            <div class="text-center p-6">
              <div class="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-green-50 border border-green-200 text-green-700 mb-3">
                <span class="h-2 w-2 rounded-full bg-green-500"></span>
                <span class="text-xs font-bold uppercase tracking-widest">Cartão detetado</span>
              </div>
              <div class="text-zinc-900 font-mono text-lg font-bold">{{ scanResult }}</div>
            </div>
          </template>
          <template v-else>
            <div class="text-center p-6">
              <svg class="h-10 w-10 text-zinc-300 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12" />
              </svg>
              <p class="text-zinc-400 text-sm">Pronto para iniciar a leitura</p>
            </div>
          </template>
        </div>

        <div class="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <BaseButton v-if="!scanning && !scanResult" @click="startScan" class="sm:col-span-3" block>
            Iniciar Leitura
          </BaseButton>

          <BaseButton v-else-if="scanResult" variant="secondary" @click="confirmScan">Confirmar</BaseButton>
          <BaseButton v-else variant="ghost" disabled>Em leitura…</BaseButton>

          <BaseButton v-if="scanResult" variant="ghost" @click="startScan">Ler Novamente</BaseButton>
          <BaseButton variant="ghost" @click="$emit('close')">Fechar</BaseButton>
        </div>
      </div>
    </div>
  </div>
</template>
