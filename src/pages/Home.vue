<template>
    <div class="min-h-screen flex flex-col items-center justify-center relative overflow-hidden p-6">
        <!-- Background Decor -->
        <div class="fixed inset-0 z-0 pointer-events-none">
            <div
                class="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[120px] mix-blend-screen animate-pulse">
            </div>
            <div
                class="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px] mix-blend-screen">
            </div>
        </div>

        <!-- Main Content -->
        <div class="relative z-10 w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

            <!-- Left: Branding -->
            <div class="text-center md:text-left space-y-6">

                <!-- Large Logo Image -->
                <div
                    class="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-transparent shadow-[0_0_40px_rgba(99,102,241,0.4)] mb-2 relative group overflow-hidden">
                    <img src="@/assets/tappay_logo_sem_fundo.png" alt="TapPay EventOS"
                        class="w-full h-full object-cover rounded-3xl border border-white/20" />
                    <div
                        class="absolute inset-0 bg-gradient-to-tr from-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl">
                    </div>
                </div>

                <h1
                    class="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-100 to-gray-400 tracking-tight leading-tight">
                    TapPay<br><span class="text-indigo-400">EventOS</span>
                </h1>
                <p class="text-lg text-indigo-200/60 max-w-md mx-auto md:mx-0 leading-relaxed">
                    O sistema operacional definitivo para gestão de consumo em eventos. Rápido, seguro e offline-first.
                </p>
            </div>

            <!-- Right: Navigation Cards -->
            <div class="grid gap-4 w-full max-w-sm mx-auto">

                <!-- Operator/Admin Access -->
                <router-link to="/login" class="group relative">
                    <div
                        class="absolute inset-0 bg-indigo-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-500">
                    </div>
                    <div
                        class="relative glass-card p-6 flex items-center justify-between hover:-translate-y-1 transition-transform duration-300">
                        <div class="flex items-center gap-4">
                            <div
                                class="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center border border-white/10">
                                <UserGroupIcon class="w-6 h-6 text-indigo-300" />
                            </div>
                            <div class="text-left">
                                <h3 class="font-bold text-white">Acesso Staff</h3>
                                <p class="text-xs text-gray-400">Operadores e Admin</p>
                            </div>
                        </div>
                        <ArrowRightIcon class="w-5 h-5 text-gray-500 group-hover:text-white transition-colors" />
                    </div>
                </router-link>

                <!-- Use Card/Check Balance -->
                <router-link to="/check-balance" class="group relative">
                    <div
                        class="absolute inset-0 bg-purple-500 rounded-2xl blur opacity-10 group-hover:opacity-30 transition-opacity duration-500">
                    </div>
                    <div
                        class="relative glass-card p-6 flex items-center justify-between hover:-translate-y-1 transition-transform duration-300">
                        <div class="flex items-center gap-4">
                            <div
                                class="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center border border-white/10">
                                <QrCodeIcon class="w-6 h-6 text-purple-300" />
                            </div>
                            <div class="text-left">
                                <h3 class="font-bold text-white">Consultar Saldo</h3>
                                <p class="text-xs text-gray-400">Área Pública</p>
                            </div>
                        </div>
                        <ArrowRightIcon class="w-5 h-5 text-gray-500 group-hover:text-white transition-colors" />
                    </div>
                </router-link>

                <!-- Virtual Card -->
                <router-link to="/virtual-card" class="group relative">
                    <div
                        class="absolute inset-0 bg-emerald-500 rounded-2xl blur opacity-10 group-hover:opacity-30 transition-opacity duration-500">
                    </div>
                    <div
                        class="relative glass-card p-6 flex items-center justify-between hover:-translate-y-1 transition-transform duration-300">
                        <div class="flex items-center gap-4">
                            <div
                                class="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center border border-white/10">
                                <CreditCardIcon class="w-6 h-6 text-emerald-300" />
                            </div>
                            <div class="text-left">
                                <h3 class="font-bold text-white">Cartão Virtual</h3>
                                <p class="text-xs text-gray-400">Visualizar e Imprimir</p>
                            </div>
                        </div>
                        <ArrowRightIcon class="w-5 h-5 text-gray-500 group-hover:text-white transition-colors" />
                    </div>
                </router-link>

            </div>
        </div>

        <!-- Footer Stats -->
        <!-- <div class="absolute bottom-16 left-0 right-0 text-center">
            <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">
                System Status: <span class="text-emerald-400">Online</span> • v1.0.5
            </p>
        </div> -->

    </div>
</template>

<script setup>
import { UserGroupIcon, QrCodeIcon, ArrowRightIcon, CreditCardIcon } from '@heroicons/vue/24/outline'
</script>
