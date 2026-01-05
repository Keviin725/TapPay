<template>
    <header class="fixed top-0 left-0 right-0 z-50 h-20 transition-all duration-300"
        :class="scrolled ? 'bg-zinc-950/80 backdrop-blur-md border-b border-white/5' : 'bg-transparent'">
        <div class="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">

            <!-- Brand Logo -->
            <router-link to="/" class="flex items-center gap-3 group">
                <div class="relative w-10 h-10 flex items-center justify-center">
                    <!-- Neon Glow Background -->
                    <div
                        class="absolute inset-0 bg-indigo-500 rounded-xl blur-lg opacity-40 group-hover:opacity-60 transition-opacity">
                    </div>

                    <!-- Logo Image -->
                    <img src="@/assets/tappay_logo_sem_fundo.png" alt="TapPay"
                        class="relative z-10 w-full h-full rounded-xl object-cover shadow-lg border border-white/10" />
                </div>

                <div class="flex flex-col">
                    <span class="text-xl font-bold tracking-tight text-white leading-none">TapPay</span>
                    <span
                        class="text-[9px] font-bold uppercase tracking-[0.2em] text-indigo-400 leading-none group-hover:text-indigo-300 transition-colors">EventOS</span>
                </div>
            </router-link>

            <!-- Desktop Navigation -->
            <nav class="hidden md:flex items-center gap-1">

                <!-- Public Links -->
                <template v-if="!user">
                    <router-link to="/check-balance"
                        class="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors relative group">
                        Consultar Saldo
                        <span
                            class="absolute bottom-0 left-1/2 w-0 h-0.5 bg-indigo-500 group-hover:w-1/2 group-hover:left-1/4 transition-all duration-300"></span>
                    </router-link>

                    <div class="h-4 w-px bg-white/10 mx-2"></div>

                    <router-link to="/login"
                        class="ml-2 px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-sm font-bold text-white transition-all hover:scale-105 active:scale-95">
                        Acesso Staff
                    </router-link>
                </template>

                <!-- Authenticated Links -->
                <template v-else>
                    <div class="flex items-center gap-4 mr-4 px-4 py-1.5 rounded-full bg-white/5 border border-white/5">
                        <div
                            class="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] animate-pulse">
                        </div>
                        <span class="text-xs font-medium text-gray-300">
                            {{ userRole === 'admin' ? 'Admin' : 'Operador' }}
                        </span>
                    </div>

                    <BaseButton @click="handleLogout" variant="ghost" size="sm"
                        class="!text-gray-400 hover:!text-white hover:!bg-white/5">
                        Sair
                    </BaseButton>
                </template>

            </nav>

            <!-- Mobile Menu Button -->
            <button @click="mobileMenuOpen = !mobileMenuOpen" class="md:hidden p-2 text-gray-400 hover:text-white">
                <Bars3Icon v-if="!mobileMenuOpen" class="w-6 h-6" />
                <XMarkIcon v-else class="w-6 h-6" />
            </button>

        </div>

        <!-- Mobile Menu -->
        <transition name="fade">
            <div v-if="mobileMenuOpen"
                class="absolute top-20 left-0 right-0 bg-zinc-950/95 backdrop-blur-xl border-b border-white/10 p-4 flex flex-col gap-2 md:hidden">
                <template v-if="!user">
                    <router-link to="/check-balance" @click="mobileMenuOpen = false"
                        class="p-4 rounded-xl bg-white/5 text-white font-medium text-center">
                        Consultar Saldo
                    </router-link>
                    <router-link to="/login" @click="mobileMenuOpen = false"
                        class="p-4 rounded-xl bg-indigo-600/20 text-indigo-200 font-bold text-center border border-indigo-500/20">
                        Login
                    </router-link>
                </template>
                <template v-else>
                    <div class="p-4 text-center text-gray-400 text-sm">
                        Logado como <strong class="text-white">{{ user.email }}</strong>
                    </div>
                    <button @click="handleLogout"
                        class="p-4 rounded-xl bg-red-500/10 text-red-200 font-bold text-center border border-red-500/20">
                        Sair do Sistema
                    </button>
                </template>
            </div>
        </transition>
    </header>
    <div class="h-20"></div> <!-- Spacer -->
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { Bars3Icon, XMarkIcon } from '@heroicons/vue/24/outline'
import BaseButton from './ui/BaseButton.vue'
import { useAuth } from '../composables/useAuth'

const { user, userRole, logout } = useAuth()
const router = useRouter()

const mobileMenuOpen = ref(false)
const scrolled = ref(false)

const handleScroll = () => {
    scrolled.value = window.scrollY > 20
}

const handleLogout = () => {
    logout()
    router.push('/')
    mobileMenuOpen.value = false
}

onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.2s ease, transform 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
    transform: translateY(-10px);
}
</style>