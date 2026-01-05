<template>
    <div class="p-6 md:p-8 max-w-[1600px] mx-auto space-y-8">

        <!-- Header -->
        <div class="flex flex-col md:flex-row justify-between items-end gap-4">
            <div>
                <router-link to="/admin" class="inline-flex items-center gap-2 text-sm text-indigo-300 hover:text-indigo-200 mb-3 transition-colors">
                    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Voltar ao Dashboard
                </router-link>
                <h1 class="text-3xl font-bold text-white mb-2">Gestão de Cartões</h1>
                <p class="text-indigo-200 text-sm">Criar, editar e gerenciar cartões do evento</p>
            </div>

            <div class="flex gap-3">
                <BaseButton @click="showCreateCardModal = true" variant="primary" size="sm">
                    <PlusIcon class="w-4 h-4 mr-2" />
                    Novo Cartão
                </BaseButton>
            </div>
        </div>

        <!-- Filters & Stats -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div class="glass-card p-4">
                <p class="text-xs text-gray-400 uppercase tracking-widest mb-1">Total de Cartões</p>
                <p class="text-2xl font-bold text-white">{{ allCards.length }}</p>
            </div>
            <div class="glass-card p-4">
                <p class="text-xs text-gray-400 uppercase tracking-widest mb-1">Ativos</p>
                <p class="text-2xl font-bold text-emerald-400">{{ activeCardsCount }}</p>
            </div>
            <div class="glass-card p-4">
                <p class="text-xs text-gray-400 uppercase tracking-widest mb-1">Saldo Total</p>
                <p class="text-2xl font-bold text-white">{{ formatCurrency(totalBalance) }}</p>
            </div>
            <div class="glass-card p-4">
                <p class="text-xs text-gray-400 uppercase tracking-widest mb-1">Total Gasto</p>
                <p class="text-2xl font-bold text-indigo-400">{{ formatCurrency(totalSpent) }}</p>
            </div>
        </div>

        <!-- Filters -->
        <div class="glass-card p-4 flex flex-wrap gap-4 items-end">
            <div class="flex-1 min-w-[200px]">
                <label class="block text-xs text-gray-400 uppercase tracking-widest mb-2">Buscar</label>
                <input v-model="searchQuery" type="text" placeholder="Código ou tipo..."
                    class="glass-input w-full h-10" />
            </div>
            <div class="min-w-[150px]">
                <label class="block text-xs text-gray-400 uppercase tracking-widest mb-2">Tipo</label>
                <select v-model="filterType" class="glass-input w-full h-10">
                    <option value="">Todos</option>
                    <option value="Ouro">Ouro</option>
                    <option value="Prata">Prata</option>
                    <option value="Bronze">Bronze</option>
                </select>
            </div>
            <div class="min-w-[150px]">
                <label class="block text-xs text-gray-400 uppercase tracking-widest mb-2">Status</label>
                <select v-model="filterStatus" class="glass-input w-full h-10">
                    <option value="">Todos</option>
                    <option value="active">Ativos</option>
                    <option value="inactive">Inativos</option>
                </select>
            </div>
        </div>

        <!-- Cards Table -->
        <div class="glass-card p-6">
            <div v-if="loading" class="flex items-center justify-center py-12">
                <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div>
            </div>

            <div v-else class="overflow-x-auto">
                <table class="w-full text-left border-separate border-spacing-y-2">
                    <thead>
                        <tr class="text-xs font-bold text-gray-500 uppercase tracking-wider">
                            <th class="pb-3 pl-4">Código</th>
                            <th class="pb-3">Tipo</th>
                            <th class="pb-3 text-right">Valor Inicial</th>
                            <th class="pb-3 text-right">Saldo Atual</th>
                            <th class="pb-3 text-right">Total Gasto</th>
                            <th class="pb-3 text-center">Status</th>
                            <th class="pb-3 text-right">Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="card in filteredCards" :key="card.code" class="group hover:bg-white/5">
                            <td
                                class="py-3 pl-4 bg-white/5 rounded-l-xl group-hover:bg-white/10 border-y border-l border-white/5">
                                <span class="font-mono text-sm font-bold" :class="getCardColorClass(card.type)">
                                    {{ card.code }}
                                </span>
                            </td>
                            <td class="py-3 bg-white/5 group-hover:bg-white/10 border-y border-white/5">
                                <span class="text-sm text-gray-300">{{ card.type }}</span>
                            </td>
                            <td
                                class="py-3 bg-white/5 group-hover:bg-white/10 border-y border-white/5 text-right font-mono text-sm text-white">
                                {{ formatCurrency(card.initialValue) }}
                            </td>
                            <td
                                class="py-3 bg-white/5 group-hover:bg-white/10 border-y border-white/5 text-right font-mono text-sm font-bold text-white">
                                {{ formatCurrency(card.balance) }}
                            </td>
                            <td
                                class="py-3 bg-white/5 group-hover:bg-white/10 border-y border-white/5 text-right font-mono text-sm text-gray-400">
                                {{ formatCurrency(card.totalSpent) }}
                            </td>
                            <td class="py-3 bg-white/5 group-hover:bg-white/10 border-y border-white/5 text-center">
                                <span v-if="card.active"
                                    class="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold">
                                    <div class="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                                    Ativo
                                </span>
                                <span v-else
                                    class="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-red-500/20 text-red-400 text-xs font-bold">
                                    <div class="w-1.5 h-1.5 rounded-full bg-red-500"></div>
                                    Inativo
                                </span>
                            </td>
                            <td
                                class="py-3 pr-4 bg-white/5 rounded-r-xl group-hover:bg-white/10 border-y border-r border-white/5">
                                <div class="flex justify-end gap-2">
                                    <button @click="openAdjustBalanceModal(card)"
                                        class="p-2 hover:bg-white/10 rounded-lg transition-colors"
                                        title="Ajustar Saldo">
                                        <BanknotesIcon class="w-4 h-4 text-indigo-400" />
                                    </button>
                                    <button @click="toggleCardStatus(card)"
                                        class="p-2 hover:bg-white/10 rounded-lg transition-colors"
                                        :title="card.active ? 'Desativar' : 'Ativar'">
                                        <component :is="card.active ? LockClosedIcon : LockOpenIcon"
                                            class="w-4 h-4 text-gray-400" />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>

                <div v-if="filteredCards.length === 0" class="text-center py-12">
                    <p class="text-gray-500">Nenhum cartão encontrado</p>
                </div>
            </div>
        </div>

        <!-- Create Card Modal -->
        <transition name="fade">
            <div v-if="showCreateCardModal"
                class="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md p-4">
                <div class="glass-card p-8 max-w-md w-full animate-scale-up border-indigo-500/30">
                    <div class="flex justify-between items-center mb-6">
                        <h2 class="text-2xl font-bold text-white">Novo Cartão</h2>
                        <button @click="closeCreateModal" class="p-2 hover:bg-white/10 rounded-lg transition-colors">
                            <XMarkIcon class="w-5 h-5 text-gray-400" />
                        </button>
                    </div>

                    <form @submit.prevent="handleCreateCard" class="space-y-4">
                        <div>
                            <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Código
                                do Cartão</label>
                            <input v-model="newCard.code" type="text" required class="glass-input w-full uppercase"
                                placeholder="CARD999" />
                        </div>

                        <div>
                            <label
                                class="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Tipo</label>
                            <select v-model="newCard.type" class="glass-input w-full">
                                <option value="Ouro">Ouro (Premium)</option>
                                <option value="Prata">Prata (Médio)</option>
                                <option value="Bronze">Bronze (Básico)</option>
                            </select>
                        </div>

                        <div>
                            <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Valor
                                Inicial (MT)</label>
                            <input v-model.number="newCard.initialValue" type="number" required min="0" step="50"
                                class="glass-input w-full" placeholder="5000" />
                        </div>

                        <div v-if="cardError" class="p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                            <p class="text-sm text-red-200">{{ cardError }}</p>
                        </div>

                        <div class="flex gap-3 pt-4">
                            <BaseButton type="button" @click="closeCreateModal" variant="secondary" block>
                                Cancelar
                            </BaseButton>
                            <BaseButton type="submit" :loading="creatingCard" block>
                                Criar Cartão
                            </BaseButton>
                        </div>
                    </form>
                </div>
            </div>
        </transition>

        <!-- Adjust Balance Modal -->
        <transition name="fade">
            <div v-if="showAdjustBalanceModal"
                class="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md p-4">
                <div class="glass-card p-8 max-w-md w-full animate-scale-up border-indigo-500/30">
                    <div class="flex justify-between items-center mb-6">
                        <h2 class="text-2xl font-bold text-white">Ajustar Saldo</h2>
                        <button @click="closeAdjustBalanceModal"
                            class="p-2 hover:bg-white/10 rounded-lg transition-colors">
                            <XMarkIcon class="w-5 h-5 text-gray-400" />
                        </button>
                    </div>

                    <div v-if="selectedCard" class="mb-6 p-4 bg-white/5 rounded-xl">
                        <p class="text-xs text-gray-400 uppercase tracking-widest mb-1">Cartão</p>
                        <p class="text-lg font-bold font-mono text-white mb-3">{{ selectedCard.code }}</p>
                        <p class="text-xs text-gray-400 uppercase tracking-widest mb-1">Saldo Atual</p>
                        <p class="text-2xl font-bold text-indigo-400">{{ formatCurrency(selectedCard.balance) }}</p>
                    </div>

                    <form @submit.prevent="handleAdjustBalance" class="space-y-4">
                        <div>
                            <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Tipo de
                                Ajuste</label>
                            <select v-model="balanceAdjustment.type" class="glass-input w-full">
                                <option value="add">Adicionar Saldo</option>
                                <option value="subtract">Remover Saldo</option>
                                <option value="set">Definir Saldo</option>
                            </select>
                        </div>

                        <div>
                            <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                                {{ balanceAdjustment.type === 'set' ? 'Novo Saldo (MT)' : 'Valor (MT)' }}
                            </label>
                            <input v-model.number="balanceAdjustment.amount" type="number" required min="0" step="10"
                                class="glass-input w-full" placeholder="1000" />
                        </div>

                        <div>
                            <label
                                class="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Motivo</label>
                            <textarea v-model="balanceAdjustment.reason" class="glass-input w-full resize-none" rows="3"
                                placeholder="Descreva o motivo do ajuste..."></textarea>
                        </div>

                        <div v-if="balanceError" class="p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                            <p class="text-sm text-red-200">{{ balanceError }}</p>
                        </div>

                        <div class="flex gap-3 pt-4">
                            <BaseButton type="button" @click="closeAdjustBalanceModal" variant="secondary" block>
                                Cancelar
                            </BaseButton>
                            <BaseButton type="submit" :loading="adjustingBalance" block>
                                Confirmar Ajuste
                            </BaseButton>
                        </div>
                    </form>
                </div>
            </div>
        </transition>

    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { PlusIcon, BanknotesIcon, LockClosedIcon, LockOpenIcon, XMarkIcon } from '@heroicons/vue/24/outline'
import BaseButton from '../components/ui/BaseButton.vue'
import { useCards } from '../composables/useCards'

const { getAllCards, createCard, deactivateCard } = useCards()

// Data
const allCards = ref([])
const loading = ref(true)
const searchQuery = ref('')
const filterType = ref('')
const filterStatus = ref('')

// Modals
const showCreateCardModal = ref(false)
const showAdjustBalanceModal = ref(false)
const selectedCard = ref(null)

// Form states
const creatingCard = ref(false)
const adjustingBalance = ref(false)
const cardError = ref('')
const balanceError = ref('')

const newCard = ref({
    code: '',
    type: 'Ouro',
    initialValue: 5000
})

const balanceAdjustment = ref({
    type: 'add',
    amount: 0,
    reason: ''
})

// Computed
const filteredCards = computed(() => {
    let cards = allCards.value

    if (searchQuery.value) {
        const query = searchQuery.value.toLowerCase()
        cards = cards.filter(c =>
            c.code.toLowerCase().includes(query) ||
            c.type.toLowerCase().includes(query)
        )
    }

    if (filterType.value) {
        cards = cards.filter(c => c.type === filterType.value)
    }

    if (filterStatus.value) {
        cards = cards.filter(c =>
            filterStatus.value === 'active' ? c.active : !c.active
        )
    }

    return cards
})

const activeCardsCount = computed(() => allCards.value.filter(c => c.active).length)
const totalBalance = computed(() => allCards.value.reduce((acc, c) => acc + c.balance, 0))
const totalSpent = computed(() => allCards.value.reduce((acc, c) => acc + c.totalSpent, 0))

// Methods
const formatCurrency = (val) => new Intl.NumberFormat('pt-MZ', { style: 'currency', currency: 'MZN' }).format(val).replace('MZN', 'MT')

const getCardColorClass = (type) => {
    const t = type?.toLowerCase() || ''
    if (t.includes('ouro') || t.includes('gold')) return 'text-yellow-400'
    if (t.includes('prata') || t.includes('silver')) return 'text-gray-300'
    if (t.includes('bronze')) return 'text-orange-400'
    return 'text-indigo-300'
}

const handleCreateCard = async () => {
    creatingCard.value = true
    cardError.value = ''

    try {
        await createCard(newCard.value)
        await refreshCards()
        closeCreateModal()
    } catch (error) {
        cardError.value = error.message
    } finally {
        creatingCard.value = false
    }
}

const openAdjustBalanceModal = (card) => {
    selectedCard.value = card
    showAdjustBalanceModal.value = true
}

const handleAdjustBalance = async () => {
    adjustingBalance.value = true
    balanceError.value = ''

    try {
        // Mock implementation - will be replaced with actual API call
        const card = selectedCard.value
        let newBalance = card.balance

        if (balanceAdjustment.value.type === 'add') {
            newBalance += balanceAdjustment.value.amount
        } else if (balanceAdjustment.value.type === 'subtract') {
            newBalance -= balanceAdjustment.value.amount
            if (newBalance < 0) {
                throw new Error('Saldo não pode ser negativo')
            }
        } else {
            newBalance = balanceAdjustment.value.amount
        }

        // Update card balance (mock)
        card.balance = newBalance

        await refreshCards()
        closeAdjustBalanceModal()
    } catch (error) {
        balanceError.value = error.message
    } finally {
        adjustingBalance.value = false
    }
}

const toggleCardStatus = async (card) => {
    try {
        if (card.active) {
            await deactivateCard(card.code)
        } else {
            // Reactivate logic (mock)
            card.active = true
        }
        await refreshCards()
    } catch (error) {
        alert(error.message)
    }
}

const closeCreateModal = () => {
    showCreateCardModal.value = false
    cardError.value = ''
    newCard.value = {
        code: '',
        type: 'Ouro',
        initialValue: 5000
    }
}

const closeAdjustBalanceModal = () => {
    showAdjustBalanceModal.value = false
    balanceError.value = ''
    selectedCard.value = null
    balanceAdjustment.value = {
        type: 'add',
        amount: 0,
        reason: ''
    }
}

const refreshCards = async () => {
    try {
        loading.value = true
        allCards.value = await getAllCards()
    } catch (error) {
        console.error('Error loading cards:', error)
    } finally {
        loading.value = false
    }
}

onMounted(refreshCards)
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
</style>
