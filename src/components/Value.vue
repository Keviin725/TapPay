<template>
    <section class="w-full py-20 md:py-32 px-6 lg:px-12 bg-slate-50">
        <div class="max-w-6xl mx-auto">

            <div class="mb-16">
                <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                    Funcionalidades principais
                </h2>
                <p class="text-lg text-slate-600">
                    Tudo que você precisa para gerenciar seu evento de forma segura e eficiente.
                </p>
            </div>

            <!-- GRID -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div v-for="item in features" :key="item.title"
                    class="p-8 bg-white rounded-xl border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all">

                    <div class="flex items-start gap-4">
                        <div class="flex-shrink-0">
                            <div class="flex items-center justify-center h-12 w-12 rounded-lg bg-blue-100">
                                <component :is="item.icon" class="h-6 w-6 text-blue-600" />
                            </div>
                        </div>
                        <div>
                            <h3 class="text-xl font-semibold text-slate-900 mb-2">{{ item.title }}</h3>
                            <p class="text-slate-600">{{ item.desc }}</p>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </section>
</template>

<script setup>
import {
    BoltIcon,
    WifiIcon,
    ShieldCheckIcon,
    ArrowPathIcon
} from '@heroicons/vue/24/outline'

const features = [
    {
        title: 'Operação por Zona',
        desc: 'Cada operador trabalha em sua zona do evento (Bar, Restaurante, etc). Sistema registra automaticamente onde cada venda aconteceu.',
        icon: BoltIcon
    },
    {
        title: 'Offline Completo',
        desc: 'Internet caiu? Operadores continuam vendendo normalmente. Tudo sincroniza automaticamente quando a conexão voltar.',
        icon: WifiIcon
    },
    {
        title: 'Segurança Garantida',
        desc: 'Detecção automática de padrões suspeitos. Auditoria completa de cada transação e cada operador. Cartões sem dados pessoais.',
        icon: ShieldCheckIcon
    },
    {
        title: 'Dashboard Ao Vivo',
        desc: 'Administrador acompanha consumo total, maiores consumos, horário de pico. Tudo atualizado em tempo real no painel.',
        icon: ArrowPathIcon
    }
]
</script>

<style scoped>
</style>
