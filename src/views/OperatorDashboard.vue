<template>
  <div class="h-[calc(100vh-64px)] flex flex-col md:flex-row gap-4 p-4 overflow-hidden">

    <!-- LEFT PANEL: SCANNER & INPUT -->
    <div class="flex-1 flex flex-col gap-4">

      <!-- Scan Mode Selector -->
      <div class="flex p-1 glass rounded-2xl shrink-0">
        <button @click="activeMode = 'scan'"
          class="flex-1 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300"
          :class="activeMode === 'scan' ? 'bg-indigo-500 text-white shadow-lg' : 'text-gray-400 hover:text-white'">
          Scanner
        </button>
        <button @click="activeMode = 'manual'"
          class="flex-1 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300"
          :class="activeMode === 'manual' ? 'bg-indigo-500 text-white shadow-lg' : 'text-gray-400 hover:text-white'">
          Manual
        </button>
      </div>

      <!-- Main Interaction Area -->
      <div class="flex-1 glass-card p-1 rounded-[32px] relative overflow-hidden group">
        <div v-if="activeMode === 'scan'"
          class="h-full flex flex-col items-center justify-center cursor-pointer hover:bg-white/5 transition-colors"
          @click="simulateScan">
          <div
            class="w-48 h-48 border-2 border-indigo-500/50 rounded-2xl flex items-center justify-center relative mb-8">
            <div class="absolute inset-0 bg-indigo-500/10 animate-pulse rounded-2xl"></div>
            <QrCodeIcon class="w-24 h-24 text-indigo-400" />

            <!-- Scan Line Animation -->
            <div class="absolute left-0 right-0 h-0.5 bg-indigo-400 shadow-[0_0_15px_rgba(99,102,241,1)] animate-scan">
            </div>
          </div>
          <p class="text-sm font-bold text-indigo-200 uppercase tracking-widest">A aguardar leitura...</p>
          <p class="text-xs text-gray-400 mt-2">Clique para simular scan</p>
        </div>

        <div v-else class="h-full flex flex-col items-center justify-center p-8">
          <div class="w-full max-w-sm space-y-8">
            <div class="text-center space-y-2">
              <h3 class="text-xl font-bold text-white">Entrada Manual</h3>
              <p class="text-gray-400 text-sm">Digite o código impresso no verso do cartão</p>
            </div>

            <input v-model="manualCode" placeholder="CARD-000"
              class="w-full bg-black/20 border-2 border-white/10 rounded-2xl py-6 text-center text-3xl font-mono font-bold text-white placeholder-gray-600 focus:border-indigo-500 focus:outline-none transition-all uppercase"
              @keyup.enter="handleManualLoad" />

            <BaseButton @click="handleManualLoad" :disabled="!manualCode" :loading="loadingCard" block size="lg">
              Consultar Cartão
            </BaseButton>
          </div>
        </div>
      </div>
    </div>

    <!-- RIGHT PANEL: CARD DETAILS & POS -->
    <div class="w-full md:w-[440px] flex flex-col gap-3">

      <!-- Card Status Display -->
      <transition name="card-flip" mode="out-in">
        <div v-if="currentCard" key="card-active"
          class="glass-card p-6 relative overflow-hidden transition-all duration-500 shrink-0"
          :class="getCardGradient(currentCard.type)">

          <div class="absolute -top-24 -right-24 w-48 h-48 bg-white/20 rounded-full blur-[80px]"></div>
          <div
            class="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay">
          </div>

          <div class="relative z-10 flex flex-col justify-between h-full">
            <div class="flex justify-between items-start">
              <div>
                <span
                  class="inline-block px-3 py-1 rounded-full bg-black/20 backdrop-blur-sm text-[10px] font-bold uppercase tracking-widest text-white/90 mb-2 shadow-sm border border-white/5">
                  {{ currentCard.type }}
                </span>
                <h2 class="text-xl font-bold font-mono text-white tracking-tight drop-shadow-md">{{ currentCard.code }}
                </h2>
              </div>
              <div class="flex items-center gap-2">
                <span v-if="currentCard.balance < currentCard.initialValue * 0.2"
                  class="flex items-center gap-1.5 px-2 py-1 bg-red-500/80 rounded-lg border border-red-400/50 shadow-lg">
                  <ExclamationTriangleIcon class="w-3 h-3 text-white" />
                  <span class="text-[9px] font-bold text-white uppercase">Saldo Baixo</span>
                </span>
              </div>
            </div>

            <div class="space-y-1 mt-4 mb-2">
              <p class="text-[10px] font-medium text-white/70 uppercase tracking-widest drop-shadow-sm">Saldo Disponível
              </p>
              <div class="text-5xl font-bold text-white drop-shadow-lg shadow-black tracking-tight">
                {{ formatCurrency(currentCard.balance) }}
              </div>
            </div>

            <!-- Hidden details as per user request to save space -->
          </div>
        </div>

        <div v-else key="card-empty"
          class="h-[220px] glass-card flex flex-col items-center justify-center text-center p-6 border-dashed border-2 border-white/5 shrink-0">
          <div class="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4">
            <SignalSlashIcon class="w-6 h-6 text-gray-600" />
          </div>
          <p class="text-gray-300 font-medium text-sm">Nenhum cartão ativo</p>
          <p class="text-xs text-gray-500 mt-1">Escaneie para iniciar</p>
        </div>
      </transition>

      <!-- POS Keypad -->
      <div class="flex-1 glass-card p-5 flex flex-col">
        <div class="flex justify-between items-center mb-4 shrink-0">
          <h3 class="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Registrar Consumo</h3>
          <button @click="amount = 0"
            class="text-[10px] text-red-400 hover:text-red-300 transition-colors font-medium">LIMPAR</button>
        </div>

        <!-- Zone Selector -->
        <div class="mb-4 shrink-0">
          <label class="block text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-2">
            {{ activeEventName || 'Zona de Atendimento' }}
          </label>
          <select v-model="selectedZone" 
            class="w-full bg-black/30 border border-white/10 rounded-lg py-2 px-3 text-sm font-medium text-white focus:outline-none focus:border-indigo-500/50 transition-all">
            <option v-for="zone in zones" :key="zone" :value="zone">{{ zone }}</option>
          </select>
        </div>

        <div class="grid grid-cols-3 gap-2 mb-4 shrink-0">
          <button v-for="val in quickValues" :key="val" @click="amount = val"
            class="h-10 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 transition-all font-mono font-bold text-sm text-gray-300"
            :class="{ '!bg-indigo-500 !text-white !border-indigo-400': amount === val }">
            {{ val }}
          </button>
        </div>

        <div class="relative mb-4 shrink-0">
          <input v-model.number="amount" type="number" placeholder="0"
            class="w-full bg-black/30 border border-white/10 rounded-xl py-3 pr-10 pl-4 text-right text-3xl font-bold text-white focus:outline-none focus:border-indigo-500/50 transition-all" />
          <span class="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-500">MT</span>
        </div>

        <BaseButton @click="processTransaction"
          :disabled="!currentCard || amount <= 0 || amount > currentCard.balance || processing || !selectedZone" :loading="processing"
          block size="lg" class="mt-auto py-5 text-base font-bold tracking-wide">
          CONFIRMAR DÉBITO
        </BaseButton>
      </div>

    </div>

    <!-- Success Feedback Overlay -->
    <transition name="fade">
      <div v-if="successTransaction"
        class="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md">
        <div
          class="glass-card p-10 flex flex-col items-center text-center max-w-sm mx-4 animate-scale-up border-emerald-500/30 shadow-[0_0_50px_rgba(16,185,129,0.2)]">
          <div class="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mb-6">
            <CheckIcon class="w-8 h-8 text-emerald-400" />
          </div>
          <h2 class="text-xl font-bold text-white mb-1">Transação Aprovada</h2>
          <p class="text-sm text-gray-400 mb-6">Valor debitado: <strong class="text-white">{{ formatCurrency(lastAmount)
          }}</strong></p>

          <!-- Remaining Balance Highlight -->
          <!-- <div class="bg-white/5 rounded-xl p-4 w-full mb-6 border border-white/5">
            <p class="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Saldo Restante</p>
            <p class="text-2xl font-bold text-emerald-400 font-mono">{{ formatCurrency(currentCard.balance) }}</p>
          </div> -->

          <BaseButton @click="resetTransaction" block>Novo Atendimento</BaseButton>
        </div>
      </div>
    </transition>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { QrCodeIcon, CreditCardIcon, SignalSlashIcon, ExclamationTriangleIcon, CheckIcon } from '@heroicons/vue/24/outline'
import BaseButton from '../components/ui/BaseButton.vue'
import { useCards } from '../composables/useCards'
import { useEvents } from '../composables/useEvents'
import { useAuth } from '../composables/useAuth'

const { getCard, updateCardBalance } = useCards()
const { getActiveEvent } = useEvents()
const { user } = useAuth()

const activeMode = ref('scan')
const manualCode = ref('')
const currentCard = ref(null)
const loadingCard = ref(false)
const amount = ref(0)
const processing = ref(false)
const successTransaction = ref(false)
const lastAmount = ref(0)
const quickValues = [50, 100, 200, 500, 1000, 2000]
const zones = ref([])
const selectedZone = ref('')
const activeEventName = ref('')

const formatCurrency = (val) => new Intl.NumberFormat('pt-MZ', { style: 'currency', currency: 'MZN' }).format(val).replace('MZN', 'MT')

const getCardGradient = (type) => {
  const t = type.toLowerCase()
  if (t.includes('ouro') || t.includes('gold')) return 'bg-gradient-to-br from-yellow-500 via-orange-500 to-yellow-600 border border-yellow-400/30'
  if (t.includes('prata') || t.includes('silver')) return 'bg-gradient-to-br from-gray-400 via-zinc-400 to-slate-500 border border-zinc-400/30'
  if (t.includes('bronze')) return 'bg-gradient-to-br from-orange-700 via-amber-800 to-orange-900 border border-orange-500/30'
  return 'glass-card'
}

const simulateScan = async () => {
  manualCode.value = 'CARD001'
  await handleManualLoad()
}

const handleManualLoad = async () => {
  if (!manualCode.value) return
  loadingCard.value = true

  try {
    const card = await getCard(manualCode.value)
    if (card) {
      currentCard.value = card
    } else {
      // Small shake animation or toast here would be nice
      alert('Cartão não encontrado')
    }
  } catch (error) {
    console.error(error)
  } finally {
    loadingCard.value = false
    manualCode.value = ''
  }
}

const processTransaction = async () => {
  if (!currentCard.value || amount.value <= 0 || !selectedZone.value) return

  processing.value = true
  lastAmount.value = amount.value

  try {
    const updatedCard = await updateCardBalance(
      currentCard.value.code,
      amount.value,
      user.value?.email || 'operador@tappay.com',
      selectedZone.value
    )
    currentCard.value = updatedCard
    successTransaction.value = true
  } catch (error) {
    alert(error.message)
  } finally {
    processing.value = false
  }
}

const resetTransaction = () => {
  successTransaction.value = false
  amount.value = 0
  currentCard.value = null
}

onMounted(async () => {
  try {
    const event = await getActiveEvent()
    if (event) {
      zones.value = event.zones || ['VIP', 'Bar', 'Entrada', 'Palco']
      activeEventName.value = event.name
      if (zones.value.length > 0) {
        selectedZone.value = zones.value[0]
      }
    } else {
      // Fallback se não houver evento ativo
      zones.value = ['VIP', 'Bar', 'Entrada', 'Palco']
      selectedZone.value = 'Bar'
    }
  } catch (error) {
    console.error('Error loading event zones:', error)
    // Fallback
    zones.value = ['VIP', 'Bar', 'Entrada', 'Palco']
    selectedZone.value = 'Bar'
  }
})
</script>

<style scoped>
@keyframes scan {

  0%,
  100% {
    top: 0%;
    opacity: 0;
  }

  10% {
    opacity: 1;
  }

  90% {
    opacity: 1;
  }

  100% {
    top: 100%;
    opacity: 0;
  }
}

.animate-scan {
  animation: scan 2s linear infinite;
}

.card-flip-enter-active,
.card-flip-leave-active {
  transition: all 0.4s ease;
}

.card-flip-enter-from,
.card-flip-leave-to {
  opacity: 0;
  transform: rotateY(90deg);
}

.animate-scale-up {
  animation: scaleUp 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

@keyframes scaleUp {
  from {
    opacity: 0;
    transform: scale(0.8);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
