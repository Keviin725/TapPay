<template>
    <section class="w-full py-20 md:py-32 px-6 lg:px-12 bg-slate-900 text-white">
        <!-- BACKGROUND ELEMENTS -->
        <div class="absolute inset-0 bg-gradient-to-r from-indigo-900/10 via-transparent to-purple-900/10"></div>
        <div class="absolute top-20 left-10 w-64 h-64 bg-gradient-to-r from-indigo-500/5 to-purple-500/5 rounded-full blur-3xl animate-float-slow"></div>
        <div class="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-r from-purple-500/5 to-pink-500/5 rounded-full blur-3xl animate-float-slow-delayed"></div>

        <div class="max-w-6xl mx-auto">

            <div class="mb-16">
                <h2 class="text-4xl md:text-5xl font-bold mb-4">
                    Dois portais principais
                </h2>
                <p class="text-lg text-slate-300">
                    Cada portal foi desenhado para o seu tipo de trabalho no evento.
                </p>
            </div>

            <!-- PORTALS -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div v-for="portal in portals" :key="portal.title"
                    class="p-8 bg-slate-800 rounded-xl border border-slate-700 hover:border-slate-600 hover:bg-slate-700/50 transition-all">

                    <div class="flex items-start gap-4 mb-4">
                        <div class="flex-shrink-0">
                            <div class="flex items-center justify-center h-12 w-12 rounded-lg bg-blue-500/20">
                                <component :is="portal.icon" class="h-6 w-6 text-blue-400" />
                            </div>
                        </div>
                        <h3 class="text-xl font-semibold">{{ portal.title }}</h3>
                    </div>

                    <p class="text-slate-300 mb-6">{{ portal.desc }}</p>

                    <router-link :to="portal.path"
                        class="inline-flex items-center justify-center w-full px-4 py-2.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
                        Acessar
                    </router-link>
                </div>
            </div>

            <!-- ACCESS SUMMARY -->
            <div class="mt-24 text-center">
                <div class="inline-flex items-center gap-6 px-8 py-4 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 shadow-lg shadow-black/20">
                    <div class="flex items-center gap-3">
                        <div class="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                        <span class="text-sm font-bold text-zinc-300">Sistema Ativo</span>
                    </div>
                    <div class="w-px h-6 bg-zinc-600"></div>
                    <div class="flex items-center gap-3">
                        <svg class="w-5 h-5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                        <span class="text-sm font-medium text-zinc-400">Login Seguro</span>
                    </div>
                </div>
            </div>

        </div>
    </section>
</template>

<script setup>
import {
    DevicePhoneMobileIcon,
    TableCellsIcon,
    UserCircleIcon
} from '@heroicons/vue/24/outline'

const portals = [
    {
        title: 'Operador',
        desc: 'Lê cartões, registra consumos, consulta saldos. Botões rápidos para valores comum (50MT, 100MT, 200MT). Funciona 100% offline.',
        path: '/login?role=operator',
        icon: DevicePhoneMobileIcon
    },
    {
        title: 'Administrador',
        desc: 'Dashboard ao vivo. Total consumido, cartões ativos, consumo por zona, detecção de suspeitas. Gera relatórios e resume o evento.',
        path: '/login?role=admin',
        icon: TableCellsIcon
    },
    {
        title: 'Consulta',
        desc: 'Para participantes do evento. Verifique seu saldo disponível no cartão em tempo real.',
        path: '/check-balance',
        icon: UserCircleIcon
    }
]
</script>

<style scoped>
@keyframes float-slow {
    0%, 100% {
        transform: translateY(0px) rotate(0deg);
    }
    50% {
        transform: translateY(-15px) rotate(2deg);
    }
}

@keyframes float-slow-delayed {
    0%, 100% {
        transform: translateY(0px) rotate(0deg);
    }
    50% {
        transform: translateY(-12px) rotate(-1deg);
    }
}

.animate-float-slow {
    animation: float-slow 20s ease-in-out infinite;
}

.animate-float-slow-delayed {
    animation: float-slow-delayed 25s ease-in-out infinite;
    animation-delay: 3s;
}
</style>
