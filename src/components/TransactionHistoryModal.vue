<template>
    <transition name="fade">
        <div v-if="show"
            class="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md p-4">
            <div
                class="glass-card p-8 max-w-3xl w-full max-h-[80vh] flex flex-col animate-scale-up border-indigo-500/30">

                <!-- Header -->
                <div class="flex justify-between items-center mb-6">
                    <div>
                        <h2 class="text-2xl font-bold text-white">Histórico de Transações</h2>
                        <p class="text-sm text-gray-400 mt-1">Cartão: <span
                                class="font-mono font-bold text-indigo-400">{{ card?.code }}</span></p>
                    </div>
                    <button @click="$emit('close')" class="p-2 hover:bg-white/10 rounded-lg transition-colors">
                        <XMarkIcon class="w-5 h-5 text-gray-400" />
                    </button>
                </div>

                <!-- Card Info Summary -->
                <div v-if="card" class="grid grid-cols-3 gap-4 mb-6">
                    <div class="bg-white/5 rounded-lg p-4 border border-white/10">
                        <p class="text-xs text-gray-400 uppercase tracking-widest mb-1">Tipo</p>
                        <p class="text-lg font-bold" :class="getCardColorClass(card.type)">{{ card.type }}</p>
                    </div>
                    <div class="bg-white/5 rounded-lg p-4 border border-white/10">
                        <p class="text-xs text-gray-400 uppercase tracking-widest mb-1">Saldo Atual</p>
                        <p class="text-lg font-bold text-emerald-400 font-mono">{{ formatCurrency(card.balance) }}</p>
                    </div>
                    <div class="bg-white/5 rounded-lg p-4 border border-white/10">
                        <p class="text-xs text-gray-400 uppercase tracking-widest mb-1">Total Gasto</p>
                        <p class="text-lg font-bold text-white font-mono">{{ formatCurrency(card.totalSpent) }}</p>
                    </div>
                </div>

                <!-- Transactions Table -->
                <div class="flex-1 overflow-auto custom-scrollbar">
                    <div v-if="loading" class="flex items-center justify-center py-12">
                        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div>
                    </div>

                    <div v-else-if="transactions.length === 0" class="text-center py-12">
                        <p class="text-gray-500">Nenhuma transação encontrada</p>
                    </div>

                    <table v-else class="w-full text-left">
                        <thead class="sticky top-0 bg-zinc-950/90 backdrop-blur-md">
                            <tr
                                class="text-xs font-bold text-gray-500 uppercase tracking-wider border-b border-white/10">
                                <th class="pb-3 pl-4">Data/Hora</th>
                                <th class="pb-3">Zona</th>
                                <th class="pb-3">Operador</th>
                                <th class="pb-3 text-right pr-4">Valor</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="transaction in transactions" :key="transaction.id"
                                class="border-b border-white/5 hover:bg-white/5 transition-colors">
                                <td class="py-4 pl-4">
                                    <p class="text-sm text-white font-medium">{{ formatDate(transaction.date) }}</p>
                                    <p class="text-xs text-gray-500 font-mono">{{ formatTime(transaction.date) }}</p>
                                </td>
                                <td class="py-4">
                                    <span class="text-sm text-gray-300">{{ transaction.zone }}</span>
                                </td>
                                <td class="py-4">
                                    <span class="text-xs text-gray-400 font-mono">{{ transaction.operator }}</span>
                                </td>
                                <td class="py-4 text-right pr-4">
                                    <span class="text-sm font-bold font-mono text-red-400">-{{
                                        formatCurrency(transaction.amount) }}</span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <!-- Footer -->
                <div class="mt-6 pt-4 border-t border-white/10 flex justify-between items-center">
                    <p class="text-xs text-gray-500">
                        Total de {{ transactions.length }} transação(ões)
                    </p>
                    <BaseButton @click="$emit('close')" variant="secondary">
                        Fechar
                    </BaseButton>
                </div>

            </div>
        </div>
    </transition>
</template>

<script setup>
import { ref, watch } from 'vue'
import { XMarkIcon } from '@heroicons/vue/24/outline'
import BaseButton from './ui/BaseButton.vue'
import { useCards } from '../composables/useCards'

const props = defineProps({
    show: Boolean,
    card: Object
})

defineEmits(['close'])

const { getCardTransactions } = useCards()

const transactions = ref([])
const loading = ref(false)

const formatCurrency = (val) => {
    return new Intl.NumberFormat('pt-MZ', {
        style: 'currency',
        currency: 'MZN'
    }).format(val).replace('MZN', 'MT')
}

const formatDate = (date) => {
    return new Date(date).toLocaleDateString('pt-PT', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    })
}

const formatTime = (date) => {
    return new Date(date).toLocaleTimeString('pt-PT', {
        hour: '2-digit',
        minute: '2-digit'
    })
}

const getCardColorClass = (type) => {
    const t = type?.toLowerCase() || ''
    if (t.includes('ouro') || t.includes('gold')) return 'text-yellow-400'
    if (t.includes('prata') || t.includes('silver')) return 'text-gray-300'
    if (t.includes('bronze')) return 'text-orange-400'
    return 'text-indigo-300'
}

const loadTransactions = async () => {
    if (!props.card) return

    loading.value = true
    try {
        transactions.value = await getCardTransactions(props.card.code)
    } catch (error) {
        console.error('Error loading transactions:', error)
    } finally {
        loading.value = false
    }
}

watch(() => props.show, (newVal) => {
    if (newVal && props.card) {
        loadTransactions()
    }
})
</script>

<style scoped>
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

.custom-scrollbar::-webkit-scrollbar {
    width: 6px;
}

.custom-scrollbar::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.02);
}

.custom-scrollbar::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 3px;
}
</style>
