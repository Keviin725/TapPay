<template>
  <div class="p-6 md:p-8 max-w-[1600px] mx-auto space-y-8">

    <!-- Header Area -->
    <div class="flex flex-col md:flex-row justify-between items-end gap-4">
      <div>
        <h1 class="text-3xl font-bold text-white mb-2">Dashboard de Evento</h1>
        <p class="text-indigo-200 text-sm">Visão geral em tempo real e gestão de consumidores</p>
      </div>

      <div class="flex gap-3">
        <BaseButton @click="showEventModal = true" variant="secondary" size="sm">Gerenciar Eventos</BaseButton>
        <BaseButton @click="handleExport" variant="secondary" size="sm">Exportar Relatório</BaseButton>
        <BaseButton @click="showOperatorsModal = true" variant="primary" size="sm">Adicionar Operador</BaseButton>
      </div>
    </div>

    <!-- Quick Access Cards -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <router-link to="/admin/cards" class="group">
        <div
          class="glass-card p-6 hover:bg-white/10 transition-all cursor-pointer border border-white/5 hover:border-indigo-500/30">
          <div class="flex items-center gap-4">
            <div
              class="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center group-hover:bg-indigo-500/30 transition-colors">
              <CreditCardIcon class="w-6 h-6 text-indigo-400" />
            </div>
            <div>
              <h3 class="text-white font-bold text-lg">Gestão de Cartões</h3>
              <p class="text-gray-400 text-sm">Criar e gerenciar cartões</p>
            </div>
          </div>
        </div>
      </router-link>

      <div @click="showOperatorsModal = true" class="group cursor-pointer">
        <div class="glass-card p-6 hover:bg-white/10 transition-all border border-white/5 hover:border-purple-500/30">
          <div class="flex items-center gap-4">
            <div
              class="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center group-hover:bg-purple-500/30 transition-colors">
              <UserGroupIcon class="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <h3 class="text-white font-bold text-lg">Operadores</h3>
              <p class="text-gray-400 text-sm">Gerenciar equipe</p>
            </div>
          </div>
        </div>
      </div>

      <div @click="handleExport" class="group cursor-pointer">
        <div class="glass-card p-6 hover:bg-white/10 transition-all border border-white/5 hover:border-emerald-500/30">
          <div class="flex items-center gap-4">
            <div
              class="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center group-hover:bg-emerald-500/30 transition-colors">
              <DocumentArrowDownIcon class="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <h3 class="text-white font-bold text-lg">Relatórios</h3>
              <p class="text-gray-400 text-sm">Exportar dados</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div v-for="stat in stats" :key="stat.label" class="glass-card p-6 relative overflow-hidden group">
        <div class="relative z-10">
          <p class="text-xs font-bold text-indigo-300 uppercase tracking-widest mb-4">{{ stat.label }}</p>
          <div class="flex items-end justify-between">
            <span class="text-3xl font-bold text-white tracking-tight">{{ stat.value }}</span>
            <span class="text-xs font-medium px-2 py-1 rounded bg-white/10"
              :class="stat.trend > 0 ? 'text-emerald-400' : 'text-red-400'">
              {{ stat.trend > 0 ? '+' : '' }}{{ stat.trend }}%
            </span>
          </div>
        </div>
        <div
          class="absolute -right-6 -bottom-6 w-24 h-24 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500">
        </div>
      </div>
    </div>

    <!-- Main Content Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">

      <!-- Live Transaction Feed -->
      <div class="lg:col-span-2 glass-card p-6 flex flex-col h-[600px]">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-lg font-bold text-white">Transações Recentes</h2>
          <div class="flex gap-2">
            <input type="text" placeholder="Filtrar por ID..." class="glass-input h-9 text-xs w-48" />
          </div>
        </div>

        <div class="flex-1 overflow-auto pr-2 custom-scrollbar">
          <div v-if="loading" class="flex items-center justify-center py-12">
            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div>
          </div>
          <div v-else-if="recentCards.length === 0" class="text-center py-12">
            <p class="text-gray-500">Nenhum cartão encontrado</p>
          </div>
          <table v-else class="w-full text-left border-separate border-spacing-y-2">
            <thead>
              <tr class="text-xs font-bold text-gray-500 uppercase tracking-wider">
                <th class="pb-2 pl-4">Cartão / ID</th>
                <th class="pb-2">Tipo</th>
                <th class="pb-2">Zona</th>
                <th class="pb-2 text-right">Valor</th>
                <th class="pb-2 text-center">Status</th>
                <th class="pb-2 text-right pr-4">Histórico</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="card in recentCards" :key="card.id" class="group transition-all hover:bg-white/5 relative">
                <td
                  class="py-3 pl-4 bg-white/5 rounded-l-xl group-hover:bg-white/10 first:rounded-l-xl border-y border-l border-white/5 group-hover:border-white/10">
                  <span class="font-mono text-xs font-bold transition-colors" :class="getCardColorClass(card.type)">
                    {{ card.code }}
                  </span>
                </td>
                <td class="py-3 bg-white/5 group-hover:bg-white/10 border-y border-white/5 group-hover:border-white/10">
                  <span class="text-xs text-gray-300">{{ card.type }}</span>
                </td>
                <td class="py-3 bg-white/5 group-hover:bg-white/10 border-y border-white/5 group-hover:border-white/10">
                  <span class="text-xs text-gray-400">{{ card.lastTransaction?.zone || '-' }}</span>
                </td>
                <td
                  class="py-3 bg-white/5 group-hover:bg-white/10 text-right font-mono text-sm font-bold text-white border-y border-white/5 group-hover:border-white/10">
                  {{ formatCurrency(card.balance) }}
                </td>
                <td
                  class="py-3 pr-2 bg-white/5 group-hover:bg-white/10 text-center border-y border-white/5 group-hover:border-white/10">
                  <div class="w-2 h-2 rounded-full mx-auto"
                    :class="card.active ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-red-500'"></div>
                </td>
                <td class="py-3 pr-4 bg-white/5 rounded-r-xl group-hover:bg-white/10 text-right border-y border-r border-white/5 group-hover:border-white/10">
                  <BaseButton variant="secondary" size="sm" @click="openHistory(card)">
                    Ver
                  </BaseButton>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Right Column: Alerts & Logs -->
      <div class="flex flex-col gap-6 h-[600px]">

        <!-- Suspicious Activity Alert -->
        <div class="glass-card p-6 border-l-4 border-l-yellow-500 bg-yellow-500/5">
          <div class="flex items-start gap-4">
            <ExclamationTriangleIcon class="w-6 h-6 text-yellow-500 shrink-0" />
            <div>
              <h3 class="text-sm font-bold text-yellow-100 uppercase tracking-wide mb-1">Padrão Suspeito Detectado</h3>
              <p class="text-xs text-gray-400 leading-relaxed mb-3">
                O cartão <span class="text-indigo-300 font-mono">TAG:11022-B</span> realizou 5 consumos em menos de 2
                minutos no Bar Principal.
              </p>
              <button class="text-xs font-bold text-yellow-500 hover:text-yellow-400 underline">Ver Detalhes</button>
            </div>
          </div>
        </div>

        <!-- System Logs -->
        <div class="flex-1 glass-card p-6 flex flex-col relative overflow-hidden">
          <h3 class="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Logs do Sistema</h3>

          <div v-if="logsLoading" class="flex-1 flex items-center justify-center">
            <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-indigo-500"></div>
          </div>

          <div v-else class="flex-1 overflow-auto pr-2 space-y-4 custom-scrollbar relative z-10">
            <div v-for="log in activityLog" :key="log.id" class="flex gap-3 text-xs border-l border-white/10 pl-3 pb-1">
              <span class="text-gray-500 font-mono whitespace-nowrap">{{ log.time }}</span>
              <span class="text-gray-300">{{ log.text }}</span>
            </div>
          </div>
        </div>

      </div>

    </div>

    <!-- Event Management Modal -->
    <transition name="fade">
      <div v-if="showEventModal"
        class="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md p-4 overflow-y-auto">
        <div class="glass-card p-8 max-w-2xl w-full my-8 animate-scale-up border-indigo-500/30">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-2xl font-bold text-white">Gestão de Eventos</h2>
            <button @click="closeEventModal" class="p-2 hover:bg-white/10 rounded-lg transition-colors">
              <XMarkIcon class="w-5 h-5 text-gray-400" />
            </button>
          </div>

          <!-- Create New Event -->
          <div class="mb-6 p-4 bg-white/5 rounded-lg border border-white/10">
            <h3 class="text-sm font-bold text-gray-300 mb-4">Criar Novo Evento</h3>
            <form @submit.prevent="handleCreateEvent" class="space-y-3">
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Nome do Evento</label>
                  <input v-model="newEvent.name" type="text" required class="glass-input w-full" placeholder="Festival de Verão 2026" />
                </div>
                <div>
                  <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Data</label>
                  <input v-model="newEvent.date" type="date" required class="glass-input w-full" />
                </div>
              </div>
              
              <div>
                <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                  Zonas (separadas por vírgula)
                </label>
                <input v-model="newEvent.zonesInput" type="text" class="glass-input w-full" 
                  placeholder="VIP, Bar, Entrada, Palco, Camarote" />
              </div>

              <div v-if="eventError" class="p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                <p class="text-sm text-red-200">{{ eventError }}</p>
              </div>

              <BaseButton type="submit" :loading="creatingEvent" size="sm">
                Criar Evento
              </BaseButton>
            </form>
          </div>

          <!-- Events List -->
          <div>
            <h3 class="text-sm font-bold text-gray-300 mb-3">Eventos Existentes</h3>
            <div v-if="loadingEvents" class="flex justify-center py-8">
              <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-indigo-500"></div>
            </div>
            <div v-else-if="allEvents.length === 0" class="text-center py-8">
              <p class="text-gray-500 text-sm">Nenhum evento cadastrado</p>
            </div>
            <div v-else class="space-y-2 max-h-96 overflow-y-auto custom-scrollbar">
              <div v-for="event in allEvents" :key="event.id" 
                class="p-4 rounded-lg border transition-colors"
                :class="event.active ? 'bg-indigo-500/10 border-indigo-500/30' : 'bg-white/5 border-white/10'">
                <div class="flex justify-between items-start mb-2">
                  <div>
                    <h4 class="font-bold text-white flex items-center gap-2">
                      {{ event.name }}
                      <span v-if="event.active" class="text-xs px-2 py-0.5 bg-emerald-500/20 text-emerald-400 rounded-full">ATIVO</span>
                    </h4>
                    <p class="text-xs text-gray-400">{{ new Date(event.date).toLocaleDateString('pt-BR') }}</p>
                  </div>
                  <BaseButton v-if="!event.active" @click="handleActivateEvent(event.id)" variant="secondary" size="sm">
                    Ativar
                  </BaseButton>
                </div>
                <div class="flex flex-wrap gap-1 mt-2">
                  <span v-for="zone in event.zones" :key="zone" 
                    class="text-xs px-2 py-1 bg-white/10 text-gray-300 rounded">
                    {{ zone }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </transition>

    <!-- Operators Management Modal -->
    <transition name="fade">
      <div v-if="showOperatorsModal"
        class="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md p-4 overflow-y-auto">
        <div class="glass-card p-8 max-w-3xl w-full my-8 animate-scale-up border-indigo-500/30">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-2xl font-bold text-white">Gestão de Operadores</h2>
            <button @click="closeOperatorsModal" class="p-2 hover:bg-white/10 rounded-lg transition-colors">
              <XMarkIcon class="w-5 h-5 text-gray-400" />
            </button>
          </div>

          <!-- Add Operator Form -->
          <div class="mb-6 p-4 bg-white/5 rounded-lg border border-white/10">
            <h3 class="text-sm font-bold text-gray-300 mb-4">Adicionar Novo Operador</h3>
            <form @submit.prevent="handleAddOperator" class="space-y-3">
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Nome</label>
                  <input v-model="newOperatorForm.name" type="text" required class="glass-input w-full" placeholder="João Silva" />
                </div>
                <div>
                  <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Email</label>
                  <input v-model="newOperatorForm.email" type="email" required class="glass-input w-full" placeholder="joao@tappay.com" />
                </div>
              </div>

              <div>
                <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Função</label>
                <select v-model="newOperatorForm.role" class="glass-input w-full">
                  <option value="operator">Operador</option>
                  <option value="admin">Administrador</option>
                </select>
              </div>

              <div v-if="operatorError" class="p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                <p class="text-sm text-red-200">{{ operatorError }}</p>
              </div>

              <BaseButton type="submit" :loading="creatingNewOperator" size="sm">
                Adicionar Operador
              </BaseButton>
            </form>
          </div>

          <!-- Operators List -->
          <div>
            <h3 class="text-sm font-bold text-gray-300 mb-3">Operadores Cadastrados</h3>
            <div v-if="loadingOperators" class="flex justify-center py-8">
              <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-indigo-500"></div>
            </div>
            <div v-else-if="filteredOperators.length === 0" class="text-center py-8">
              <p class="text-gray-500 text-sm">Nenhum operador cadastrado</p>
            </div>
            <div v-else class="space-y-2 max-h-96 overflow-y-auto custom-scrollbar">
              <div v-for="op in filteredOperators" :key="op.id" 
                class="p-4 rounded-lg border bg-white/5 border-white/10 hover:bg-white/10 transition-colors">
                <div class="flex justify-between items-start">
                  <div class="flex-1">
                    <div class="flex items-center gap-2 mb-2">
                      <h4 class="font-bold text-white">{{ op.name }}</h4>
                      <span class="text-xs px-2 py-0.5 rounded-full"
                        :class="op.role === 'admin' ? 'bg-red-500/20 text-red-400' : 'bg-blue-500/20 text-blue-400'">
                        {{ op.role === 'admin' ? 'Admin' : 'Operador' }}
                      </span>
                      <span class="text-xs px-2 py-0.5 rounded-full"
                        :class="op.active ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'">
                        {{ op.active ? 'Ativo' : 'Inativo' }}
                      </span>
                    </div>
                    <p class="text-xs text-gray-400">{{ op.email }}</p>
                  </div>
                  <div class="flex gap-2">
                    <button @click="openEditOperator(op)" 
                      class="px-3 py-1.5 text-xs font-bold rounded-lg bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/30 transition-colors">
                      Editar
                    </button>
                    <button @click="toggleOperatorStatus(op)" 
                      class="px-3 py-1.5 text-xs font-bold rounded-lg transition-colors"
                      :class="op.active ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' : 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30'">
                      {{ op.active ? 'Desativar' : 'Ativar' }}
                    </button>
                    <button @click="deleteOperatorConfirm(op)" 
                      class="px-3 py-1.5 text-xs font-bold rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-colors">
                      Deletar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </transition>

    <!-- Edit Operator Modal -->
    <transition name="fade">
      <div v-if="showEditOperatorModal"
        class="fixed inset-0 z-[101] flex items-center justify-center bg-black/60 backdrop-blur-md p-4">
        <div class="glass-card p-8 max-w-md w-full animate-scale-up border-indigo-500/30">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-2xl font-bold text-white">Editar Operador</h2>
            <button @click="closeEditOperator" class="p-2 hover:bg-white/10 rounded-lg transition-colors">
              <XMarkIcon class="w-5 h-5 text-gray-400" />
            </button>
          </div>

          <form @submit.prevent="handleUpdateOperator" class="space-y-4">
            <div>
              <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Nome</label>
              <input v-model="editingOperator.name" type="text" required class="glass-input w-full" />
            </div>

            <div>
              <label class="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Função</label>
              <select v-model="editingOperator.role" class="glass-input w-full">
                <option value="operator">Operador</option>
                <option value="admin">Administrador</option>
              </select>
            </div>

            <div v-if="editError" class="p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
              <p class="text-sm text-red-200">{{ editError }}</p>
            </div>

            <div class="flex gap-3 pt-4">
              <BaseButton type="button" @click="closeEditOperator" variant="secondary" block>
                Cancelar
              </BaseButton>
              <BaseButton type="submit" :loading="updatingOperator" block>
                Guardar
              </BaseButton>
            </div>
          </form>
        </div>
      </div>
    </transition>

    <!-- New Operator Password Modal -->
    <transition name="fade">
      <div v-if="showOperatorPasswordModal"
        class="fixed inset-0 z-[102] flex items-center justify-center bg-black/60 backdrop-blur-md p-4">
        <div class="glass-card p-8 max-w-md w-full animate-scale-up border-emerald-500/30">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-2xl font-bold text-white">Senha Temporária Gerada</h2>
            <button @click="showOperatorPasswordModal = false" class="p-2 hover:bg-white/10 rounded-lg transition-colors">
              <XMarkIcon class="w-5 h-5 text-gray-400" />
            </button>
          </div>

          <div class="space-y-4">
            <p class="text-sm text-gray-300">
              Senha gerada para <strong>{{ newOperatorName }}</strong>:
            </p>

            <div class="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
              <p class="font-mono text-lg font-bold text-emerald-400 break-all">{{ generatedPassword }}</p>
            </div>

            <p class="text-xs text-gray-400">
              ⚠️ Copie esta senha e compartilhe com o operador de forma segura. Esta senha será exibida apenas uma vez.
            </p>

            <div class="flex gap-3">
              <BaseButton type="button" @click="copyToClipboard(generatedPassword)" variant="secondary" block>
                Copiar Senha
              </BaseButton>
              <BaseButton type="button" @click="showOperatorPasswordModal = false" block>
                Fechado
              </BaseButton>
            </div>
          </div>
        </div>
      </div>
    </transition>

  </div>

  <TransactionHistoryModal :show="showHistoryModal" :card="selectedCard" @close="closeHistory" />
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue'
import { ExclamationTriangleIcon, XMarkIcon, CreditCardIcon, UserGroupIcon, DocumentArrowDownIcon } from '@heroicons/vue/24/outline'
import BaseButton from '../components/ui/BaseButton.vue'
import { useCards } from '../composables/useCards'
import { useAuth } from '../composables/useAuth'
import { useEvents } from '../composables/useEvents'
import TransactionHistoryModal from '../components/TransactionHistoryModal.vue'

const { getAllCards, getSystemLogs, addSystemLog } = useCards()
const { getAllOperators, createOperator, updateOperator, deleteOperator } = useAuth()
const { getAllEvents, createEvent, activateEvent } = useEvents()

// Data
const recentCards = ref([])
const activityLog = ref([])
const loading = ref(true)
const logsLoading = ref(false)

// Event modal state
const showEventModal = ref(false)
const allEvents = ref([])
const loadingEvents = ref(false)
const creatingEvent = ref(false)
const eventError = ref('')
const newEvent = ref({
  name: '',
  date: '',
  zonesInput: 'VIP, Bar, Entrada, Palco'
})

// Modal state
const showOperatorsModal = ref(false)
const showEditOperatorModal = ref(false)
const creatingNewOperator = ref(false)
const updatingOperator = ref(false)
const operatorError = ref('')
const editError = ref('')
const newOperatorForm = ref({
  name: '',
  email: '',
  role: 'operator'
})
const editingOperator = ref({
  id: '',
  name: '',
  email: '',
  role: 'operator',
  active: true
})
const allOperators = ref([])
const loadingOperators = ref(false)

// New operator password modal
const showOperatorPasswordModal = ref(false)
const generatedPassword = ref('')
const newOperatorName = ref('')

const filteredOperators = computed(() => {
  return allOperators.value.filter(op => !op.deletedAt)
})

// Computed Stats
const stats = computed(() => {
  const cards = recentCards.value
  const totalArrecadado = cards.reduce((acc, card) => acc + card.totalSpent, 0)
  const activeCards = cards.filter(c => c.active).length
  const avgTicket = activeCards > 0 ? totalArrecadado / activeCards : 0

  return [
    {
      label: 'Total Arrecadado',
      value: formatCurrency(totalArrecadado),
      trend: 12
    },
    {
      label: 'Cartões Ativos',
      value: activeCards.toString(),
      trend: 5
    },
    {
      label: 'Gasto Médio / Cartão',
      value: formatCurrency(avgTicket),
      trend: -2
    },
    {
      label: 'Transações Totais',
      value: cards.filter(c => c.totalSpent > 0).length + ' recentes',
      trend: 24
    }
  ]
})

// History modal
const showHistoryModal = ref(false)
const selectedCard = ref(null)

// Formatting
const formatCurrency = (val) => new Intl.NumberFormat('pt-MZ', { style: 'currency', currency: 'MZN' }).format(val).replace('MZN', 'MT')

const getCardColorClass = (type) => {
  const t = type?.toLowerCase() || ''
  if (t.includes('ouro') || t.includes('gold')) return 'text-yellow-400 font-bold'
  if (t.includes('prata') || t.includes('silver')) return 'text-gray-300 font-bold'
  if (t.includes('bronze')) return 'text-orange-400 font-bold'
  return 'text-indigo-300'
}

const openHistory = (card) => {
  selectedCard.value = card
  showHistoryModal.value = true
}

const closeHistory = () => {
  showHistoryModal.value = false
  selectedCard.value = null
}

// Event Actions
const handleCreateEvent = async () => {
  creatingEvent.value = true
  eventError.value = ''

  try {
    const zones = newEvent.value.zonesInput
      .split(',')
      .map(z => z.trim())
      .filter(z => z.length > 0)

    await createEvent({
      name: newEvent.value.name,
      date: newEvent.value.date,
      zones: zones.length > 0 ? zones : ['VIP', 'Bar', 'Entrada', 'Palco'],
      active: false
    })

    await loadEvents()
    newEvent.value = {
      name: '',
      date: '',
      zonesInput: 'VIP, Bar, Entrada, Palco'
    }
    
    await addSystemLog(`Evento "${newEvent.value.name}" criado`)
  } catch (error) {
    eventError.value = error.message || 'Erro ao criar evento'
  } finally {
    creatingEvent.value = false
  }
}

const handleActivateEvent = async (eventId) => {
  try {
    await activateEvent(eventId)
    await loadEvents()
    const event = allEvents.value.find(e => e.id === eventId)
    await addSystemLog(`Evento "${event?.name}" ativado`)
  } catch (error) {
    console.error('Error activating event:', error)
    alert('Erro ao ativar evento')
  }
}

const loadEvents = async () => {
  try {
    loadingEvents.value = true
    allEvents.value = await getAllEvents()
  } catch (error) {
    console.error('Error loading events:', error)
  } finally {
    loadingEvents.value = false
  }
}

const closeEventModal = () => {
  showEventModal.value = false
  eventError.value = ''
}

// Watch para carregar eventos quando modal abre
watch(showEventModal, (isOpen) => {
  if (isOpen) {
    loadEvents()
  }
})

// Actions
const handleExport = () => {
  const csvContent = "data:text/csv;charset=utf-8,"
    + "ID,Tipo,Saldo,Gasto Total\n"
    + recentCards.value.map(c => `${c.code},${c.type},${c.balance},${c.totalSpent}`).join("\n");

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `relatorio_evento_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();

  addSystemLog('Relatório exportado por Admin')
}

// Operators Management
const loadOperators = async () => {
  try {
    loadingOperators.value = true
    allOperators.value = await getAllOperators()
  } catch (error) {
    console.error('Error loading operators:', error)
  } finally {
    loadingOperators.value = false
  }
}

const handleAddOperator = async () => {
  creatingNewOperator.value = true
  operatorError.value = ''

  try {
    const result = await createOperator(newOperatorForm.value)
    await loadOperators()

    generatedPassword.value = result.tempPassword
    newOperatorName.value = newOperatorForm.value.name
    showOperatorPasswordModal.value = true

    await addSystemLog(`Novo ${newOperatorForm.value.role === 'admin' ? 'administrador' : 'operador'} criado: ${newOperatorForm.value.name}`)

    newOperatorForm.value = {
      name: '',
      email: '',
      role: 'operator'
    }
  } catch (error) {
    operatorError.value = error.message
  } finally {
    creatingNewOperator.value = false
  }
}

const openEditOperator = (operator) => {
  editingOperator.value = { ...operator }
  showEditOperatorModal.value = true
  editError.value = ''
}

const closeEditOperator = () => {
  showEditOperatorModal.value = false
  editError.value = ''
  editingOperator.value = {
    id: '',
    name: '',
    email: '',
    role: 'operator',
    active: true
  }
}

const handleUpdateOperator = async () => {
  updatingOperator.value = true
  editError.value = ''

  try {
    await updateOperator(editingOperator.value.id, {
      name: editingOperator.value.name,
      role: editingOperator.value.role
    })

    await loadOperators()
    await addSystemLog(`Operador "${editingOperator.value.name}" atualizado`)
    closeEditOperator()
  } catch (error) {
    editError.value = error.message
  } finally {
    updatingOperator.value = false
  }
}

const toggleOperatorStatus = async (operator) => {
  try {
    await updateOperator(operator.id, {
      active: !operator.active
    })

    await loadOperators()
    await addSystemLog(`Operador "${operator.name}" ${operator.active ? 'desativado' : 'ativado'}`)
  } catch (error) {
    console.error('Error toggling operator status:', error)
    alert('Erro ao atualizar status do operador')
  }
}

const deleteOperatorConfirm = (operator) => {
  if (confirm(`Tem certeza que quer deletar o operador "${operator.name}"?`)) {
    deleteOperatorFinal(operator)
  }
}

const deleteOperatorFinal = async (operator) => {
  try {
    await deleteOperator(operator.id)
    await loadOperators()
    await addSystemLog(`Operador "${operator.name}" deletado`)
  } catch (error) {
    console.error('Error deleting operator:', error)
    alert('Erro ao deletar operador')
  }
}

const closeOperatorsModal = () => {
  showOperatorsModal.value = false
  operatorError.value = ''
}

const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text)
    alert('Senha copiada para a área de transferência!')
  } catch (error) {
    console.error('Erro ao copiar:', error)
  }
}

watch(showOperatorsModal, (isOpen) => {
  if (isOpen) {
    loadOperators()
  }
})

// Initialization
onMounted(async () => {
  const refreshData = async () => {
    try {
      loading.value = true
      recentCards.value = await getAllCards()
    } catch (error) {
      console.error('Error loading cards:', error)
    } finally {
      loading.value = false
    }
  }

  const refreshLogs = async () => {
    try {
      logsLoading.value = true
      const logs = await getSystemLogs()
      activityLog.value = logs.map(log => ({
        ...log,
        time: log.timestamp ? new Date(log.timestamp).toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' }) : '--:--'
      }))
    } catch (error) {
      console.error('Error loading logs:', error)
    } finally {
      logsLoading.value = false
    }
  }

  await refreshData()
  await refreshLogs()
})
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.02);
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 2px;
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
