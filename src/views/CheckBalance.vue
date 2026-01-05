<template>
    <div class="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
        <!-- Background Decor -->
        <div class="fixed inset-0 z-0 pointer-events-none">
            <div
                class="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] mix-blend-screen animate-pulse">
            </div>
            <div
                class="absolute bottom-0 left-0 w-[300px] h-[300px] bg-purple-600/10 rounded-full blur-[100px] mix-blend-screen">
            </div>
        </div>

        <div class="relative z-10 w-full max-w-lg">
            <div class="text-center mb-10">
                <h1
                    class="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300 mb-2">
                    Consultar Saldo</h1>
                <p class="text-indigo-200/80 text-sm">Verifique o saldo do seu cartão em tempo real.</p>
            </div>

            <transition name="fade" mode="out-in">
                <!-- Input State -->
                <div v-if="!cardData" key="input" class="glass-card p-8 sm:p-10">
                    <div class="space-y-6">
                        <BaseInput v-model="cardCode" label="Código do Cartão" placeholder="Ex: CARD001"
                            :error="formattedError" @keyup.enter="handleCheckBalance" />

                        <BaseButton @click="handleCheckBalance" :disabled="!cardCode" :loading="loading" block
                            size="lg">
                            Consultar
                        </BaseButton>

                        <div class="pt-6 border-t border-white/5 text-center">
                            <router-link to="/" class="text-xs text-gray-500 hover:text-white transition-colors">Voltar
                                ao início</router-link>
                        </div>
                    </div>
                </div>

                <!-- Result State -->
                <div v-else key="result" class="space-y-6">
                    <div class="glass-card p-0 overflow-hidden relative group">
                        <!-- Card visual gradient -->
                        <div class="absolute inset-0 opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                            :class="getCardGradient(cardData.type)">
                        </div>
                        <div
                            class="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20">
                        </div>

                        <div class="relative z-10 p-10 flex flex-col items-center text-center">
                            <div
                                class="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-6 backdrop-blur-md border border-white/20 shadow-xl">
                                <CreditCardIcon class="w-8 h-8 text-white" />
                            </div>

                            <span
                                class="inline-block px-3 py-1 rounded-full bg-black/20 backdrop-blur-sm text-[10px] font-bold uppercase tracking-widest text-white/90 mb-2 border border-white/10">
                                {{ cardData.type }}
                            </span>

                            <p class="text-white/80 text-sm font-medium mb-1 drop-shadow-md">Saldo Disponível</p>
                            <div class="text-6xl font-bold text-white tracking-tight mb-8 drop-shadow-lg shadow-black">
                                {{ formatCurrency(cardData.balance) }}
                            </div>

                            <div class="grid grid-cols-2 gap-8 w-full border-t border-white/20 pt-6">
                                <div>
                                    <p class="text-[10px] font-bold uppercase tracking-widest text-white/60 mb-1">Última
                                        leitura</p>
                                    <p class="text-white font-medium text-sm drop-shadow-md">{{ new
                                        Date().toLocaleTimeString('pt-BR', {hour: '2-digit', minute:'2-digit'}) }}</p>
                                </div>
                                <div>
                                    <p class="text-[10px] font-bold uppercase tracking-widest text-white/60 mb-1">Status
                                    </p>
                                    <p
                                        class="text-emerald-300 font-medium text-sm flex items-center justify-center gap-1 drop-shadow-md">
                                        <span
                                            class="w-1.5 h-1.5 rounded-full bg-emerald-300 shadow-[0_0_5px_rgba(110,231,183,0.8)]"></span>
                                        Ativo
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <button @click="resetView"
                        class="w-full py-4 text-sm font-medium text-gray-400 hover:text-white transition-colors flex items-center justify-center gap-2 group">
                        <ArrowPathIcon class="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
                        Nova Consulta
                    </button>
                </div>
            </transition>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { CreditCardIcon, ArrowPathIcon } from '@heroicons/vue/24/outline'
import BaseInput from '../components/ui/BaseInput.vue'
import BaseButton from '../components/ui/BaseButton.vue'
import { useCards } from '../composables/useCards'

const { getCard } = useCards()

const cardCode = ref('')
const cardData = ref(null)
const loading = ref(false)
const error = ref('')

const formattedError = computed(() => error.value)

const handleCheckBalance = async () => {
    error.value = ''
    loading.value = true

    try {
        const card = await getCard(cardCode.value)
        if (card) {
            cardData.value = card
        } else {
            error.value = 'Cartão não encontrado. Verifique o código.'
        }
    } catch (err) {
        error.value = 'Erro ao consultar sistema.'
    } finally {
        loading.value = false
    }
}

const resetView = () => {
    cardData.value = null
    cardCode.value = ''
    error.value = ''
}

const formatCurrency = (val) => new Intl.NumberFormat('pt-MZ', { style: 'currency', currency: 'MZN' }).format(val).replace('MZN', 'MT')

const getCardGradient = (type) => {
    const t = type.toLowerCase()
    if (t.includes('ouro') || t.includes('gold')) return 'bg-gradient-to-br from-yellow-500 via-orange-500 to-yellow-600'
    if (t.includes('prata') || t.includes('silver')) return 'bg-gradient-to-br from-gray-300 via-gray-400 to-gray-500'
    if (t.includes('bronze')) return 'bg-gradient-to-br from-orange-700 via-amber-800 to-orange-900'
    return 'bg-gradient-to-br from-indigo-600 via-purple-700 to-indigo-900' // Default
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
    transform: translateY(10px);
}
</style>
