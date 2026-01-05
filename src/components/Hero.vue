<template>
    <section class="relative w-full py-20 md:py-32 px-6 lg:px-12 overflow-hidden bg-white">
        <div class="relative z-10 max-w-6xl mx-auto">

            <!-- BADGE -->
            <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 mb-10">
                <div class="w-2 h-2 rounded-full bg-blue-500"></div>
                <span class="text-xs font-semibold text-slate-700">PWA • Offline First</span>
            </div>

            <!-- TÍTULO -->
            <div class="mb-8 max-w-4xl">
                <h1 class="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 leading-tight">
                    Cartão de Consumo para seu evento
                </h1>
            </div>

            <!-- DESCRIÇÃO -->
            <p class="text-lg md:text-xl text-slate-600 leading-relaxed mb-10 max-w-3xl">
                Operadores vendem em qualquer zona. Administradores acompanham ao vivo. Funciona 100% offline. Sistema robusto, interface simples.
            </p>

            <!-- BOTÕES -->
            <div class="flex flex-col sm:flex-row gap-4">
                <router-link to="/login?role=operator"
                    class="inline-flex items-center justify-center px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
                    Acessar Operador
                </router-link>
                <router-link to="/login?role=admin"
                    class="inline-flex items-center justify-center px-8 py-3 bg-slate-900 text-white font-semibold rounded-lg hover:bg-slate-800 transition-colors">
                    Acessar Admin
                </router-link>
                <router-link to="/check-balance"
                    class="inline-flex items-center justify-center px-8 py-3 border-2 border-slate-300 text-slate-900 font-semibold rounded-lg hover:border-slate-400 hover:bg-slate-50 transition-colors">
                    Consultar Saldo
                </router-link>
            </div>

        </div>
    </section>
</template>

<style scoped>
</style>
