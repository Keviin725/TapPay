<template>
    <section class="w-full py-20 md:py-32 px-6 lg:px-12 bg-white">
        <div class="max-w-6xl mx-auto">

            <div class="mb-16">
                <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                    Como funciona
                </h2>
                <p class="text-lg text-slate-600">
                    Do operador ao administrador, tudo funciona em conjunto para controle total do seu evento.
                </p>
            </div>

            <!-- STEPS -->
            <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div v-for="(step, index) in steps" :key="step.num" class="relative">
                    <div class="bg-white border border-slate-200 rounded-xl p-6">
                        <div class="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-blue-600 font-bold text-lg mb-4">
                            {{ step.num }}
                        </div>
                        <h3 class="font-semibold text-slate-900 mb-3">{{ step.title }}</h3>
                        <p class="text-sm text-slate-600">{{ step.desc }}</p>
                    </div>
                    
                    <div v-if="index < steps.length - 1" class="hidden md:flex absolute top-1/3 -right-3 items-center justify-center w-6 h-6 bg-blue-500 text-white rounded-full text-xs font-bold">
                        →
                    </div>
                </div>
            </div>

        </div>
    </section>
</template>

<script setup>
const steps = [
    {
        num: '01',
        title: 'QR Code ou Código',
        desc: 'Operador lê o QR Code ou digita o código manualmente. Sistema identifica o cartão e seu saldo instantaneamente.'
    },
    {
        num: '02',
        title: 'Registrar Consumo',
        desc: 'Seleciona valor rápido ou digita. Sistema valida se há saldo suficiente. Subtrai do cartão automaticamente.'
    },
    {
        num: '03',
        title: 'Sincronizar',
        desc: 'Dados salvos localmente em tempo real. Quando há internet, sincroniza automaticamente com a nuvem.'
    },
    {
        num: '04',
        title: 'Dashboard Admin',
        desc: 'Administrador vê tudo ao vivo: cartões ativos, consumo por zona, padrões suspeitos, horários de pico.'
    },
]
</script>

<style scoped>
</style>
