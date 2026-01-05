<template>
    <div class="min-h-screen p-6 md:p-12">
        <div class="max-w-6xl mx-auto space-y-8">

            <!-- Header -->
            <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 class="text-3xl font-bold text-white mb-2">Cartão Virtual</h1>
                    <p class="text-indigo-200 text-sm">Visualize e imprima seu cartão de consumo</p>
                </div>

                <div class="flex gap-3">
                    <BaseButton @click="printCard" variant="secondary" size="sm">
                        <PrinterIcon class="w-4 h-4 mr-2" />
                        Imprimir
                    </BaseButton>
                    <BaseButton @click="downloadCard" variant="primary" size="sm">
                        <ArrowDownTrayIcon class="w-4 h-4 mr-2" />
                        Download PNG
                    </BaseButton>
                </div>
            </div>

            <!-- Card Display -->
            <div class="flex flex-col lg:flex-row gap-8 items-start">

                <!-- 3D Card Preview -->
                <div class="flex-1 flex flex-col items-center gap-6">
                    <div id="card-preview" class="flex justify-center">
                        <VirtualCard :card="selectedCard" :interactive="true" />
                    </div>

                    <p class="text-sm text-gray-400 text-center">
                        <span class="inline-block w-2 h-2 bg-indigo-500 rounded-full mr-2 animate-pulse"></span>
                        Clique no cartão para ver o verso
                    </p>
                </div>

                <!-- Card Info Panel -->
                <div class="w-full lg:w-96 space-y-4">

                    <!-- Card Selector -->
                    <div class="glass-card p-6">
                        <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Selecionar
                            Cartão</label>
                        <div v-if="loading" class="flex items-center justify-center py-8">
                            <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-indigo-500"></div>
                        </div>
                        <select v-else v-model="selectedCardCode" @change="loadCard" class="glass-input w-full">
                            <option value="">Escolha um cartão...</option>
                            <option v-for="card in availableCards" :key="card.code" :value="card.code">
                                {{ card.code }} - {{ card.type }} ({{ formatCurrency(card.balance) }})
                            </option>
                        </select>
                    </div>

                    <!-- Card Details -->
                    <div v-if="selectedCard" class="glass-card p-6 space-y-4">
                        <h3 class="text-lg font-bold text-white mb-4">Detalhes do Cartão</h3>

                        <div class="space-y-3">
                            <div class="flex justify-between items-center pb-3 border-b border-white/10">
                                <span class="text-sm text-gray-400">Código</span>
                                <span class="text-sm font-mono font-bold text-white">{{ selectedCard.code }}</span>
                            </div>

                            <div class="flex justify-between items-center pb-3 border-b border-white/10">
                                <span class="text-sm text-gray-400">Tipo</span>
                                <span class="text-sm font-bold" :class="getCardColorClass(selectedCard.type)">
                                    {{ selectedCard.type }}
                                </span>
                            </div>

                            <div class="flex justify-between items-center pb-3 border-b border-white/10">
                                <span class="text-sm text-gray-400">Valor Inicial</span>
                                <span class="text-sm font-mono font-bold text-white">{{
                                    formatCurrency(selectedCard.initialValue) }}</span>
                            </div>

                            <div class="flex justify-between items-center pb-3 border-b border-white/10">
                                <span class="text-sm text-gray-400">Saldo Atual</span>
                                <span class="text-sm font-mono font-bold text-emerald-400">{{
                                    formatCurrency(selectedCard.balance) }}</span>
                            </div>

                            <div class="flex justify-between items-center pb-3 border-b border-white/10">
                                <span class="text-sm text-gray-400">Total Gasto</span>
                                <span class="text-sm font-mono font-bold text-gray-300">{{
                                    formatCurrency(selectedCard.totalSpent) }}</span>
                            </div>

                            <div class="flex justify-between items-center">
                                <span class="text-sm text-gray-400">Status</span>
                                <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold"
                                    :class="selectedCard.active ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'">
                                    <div class="w-1.5 h-1.5 rounded-full"
                                        :class="selectedCard.active ? 'bg-emerald-500' : 'bg-red-500'"></div>
                                    {{ selectedCard.active ? 'Ativo' : 'Inativo' }}
                                </span>
                            </div>
                        </div>
                    </div>

                    <!-- Print Options -->
                    <div v-if="selectedCard" class="glass-card p-6">
                        <h3 class="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Opções de Impressão
                        </h3>

                        <div class="space-y-3">
                            <label class="flex items-center gap-3 cursor-pointer">
                                <input type="checkbox" v-model="printOptions.includeFront"
                                    class="w-4 h-4 rounded border-gray-600 text-indigo-500 focus:ring-indigo-500 focus:ring-offset-0 bg-white/10">
                                <span class="text-sm text-gray-300">Incluir frente do cartão</span>
                            </label>

                            <label class="flex items-center gap-3 cursor-pointer">
                                <input type="checkbox" v-model="printOptions.includeBack"
                                    class="w-4 h-4 rounded border-gray-600 text-indigo-500 focus:ring-indigo-500 focus:ring-offset-0 bg-white/10">
                                <span class="text-sm text-gray-300">Incluir verso do cartão</span>
                            </label>

                            <label class="flex items-center gap-3 cursor-pointer">
                                <input type="checkbox" v-model="printOptions.includeDetails"
                                    class="w-4 h-4 rounded border-gray-600 text-indigo-500 focus:ring-indigo-500 focus:ring-offset-0 bg-white/10">
                                <span class="text-sm text-gray-300">Incluir detalhes</span>
                            </label>
                        </div>
                    </div>

                </div>
            </div>

        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { PrinterIcon, ArrowDownTrayIcon } from '@heroicons/vue/24/outline'
import VirtualCard from '../components/VirtualCard.vue'
import BaseButton from '../components/ui/BaseButton.vue'
import { useCards } from '../composables/useCards'
import html2canvas from 'html2canvas'

const { getAllCards } = useCards()

const availableCards = ref([])
const loading = ref(true)
const selectedCardCode = ref('')
const selectedCard = ref(null)

const printOptions = ref({
    includeFront: true,
    includeBack: true,
    includeDetails: false
})

const formatCurrency = (val) => {
    return new Intl.NumberFormat('pt-MZ', {
        style: 'currency',
        currency: 'MZN'
    }).format(val).replace('MZN', 'MT')
}

const getCardColorClass = (type) => {
    const t = type?.toLowerCase() || ''
    if (t.includes('ouro') || t.includes('gold')) return 'text-yellow-400'
    if (t.includes('prata') || t.includes('silver')) return 'text-gray-300'
    if (t.includes('bronze')) return 'text-orange-400'
    return 'text-indigo-300'
}

const loadCard = async () => {
    if (!selectedCardCode.value) {
        selectedCard.value = null
        return
    }

    const card = availableCards.value.find(c => c.code === selectedCardCode.value)
    if (card) {
        selectedCard.value = card
    }
}

const printCard = () => {
    window.print()
}

const downloadCard = async () => {
    const element = document.getElementById('card-preview')
    if (!element) return

    try {
        const canvas = await html2canvas(element, {
            backgroundColor: null,
            scale: 2
        })

        const link = document.createElement('a')
        link.download = `cartao-${selectedCard.value.code}.png`
        link.href = canvas.toDataURL()
        link.click()
    } catch (error) {
        console.error('Erro ao gerar imagem:', error)
        alert('Erro ao gerar imagem do cartão')
    }
}

onMounted(async () => {
    try {
        loading.value = true
        availableCards.value = await getAllCards()

        // Auto-select first card if available
        if (availableCards.value.length > 0) {
            selectedCardCode.value = availableCards.value[0].code
            await loadCard()
        }
    } catch (error) {
        console.error('Error loading cards:', error)
    } finally {
        loading.value = false
    }
})
</script>

<style>
@media print {
    body * {
        visibility: hidden;
    }

    #card-preview,
    #card-preview * {
        visibility: visible;
    }

    #card-preview {
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
    }
}
</style>
