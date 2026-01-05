<template>
    <section class="w-full py-20 md:py-32 px-6 lg:px-12 bg-slate-50">
        <div class="max-w-6xl mx-auto">
            <div class="text-center mb-16">
                <h2 class="text-4xl md:text-5xl font-bold mb-4">Sistema Cartão de Consumo</h2>
                <p class="text-lg text-slate-600 max-w-3xl mx-auto">Seguro, offline, em tempo real. Cartões sem dados pessoais, operadores por zona, auditoria completa e relatórios detalhados.</p>
            </div>

            <div class="flex flex-col sm:flex-row justify-center gap-6">
                <router-link to="/login"
                    class="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
                    Acessar Sistema
                </router-link>

                <router-link to="/check-balance"
                    class="px-8 py-3 border-2 border-slate-300 text-slate-900 font-semibold rounded-lg hover:border-slate-400 hover:bg-slate-100 transition-colors">
                    Verificar Saldo
                </router-link>
            </div>
        </div>
    </section>
</template>

<style scoped>
</style>
