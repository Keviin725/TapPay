<template>
  <div class="min-h-screen w-full flex bg-zinc-950 text-zinc-50 font-sans overflow-hidden">
    <!-- Left Side - Visual & Branding (Hidden on mobile) -->
    <div class="hidden lg:flex lg:w-1/2 relative bg-zinc-900 items-center justify-center overflow-hidden">
      <!-- Animated Background -->
      <div class="absolute inset-0 z-0">
        <div class="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_0%_0%,rgba(79,70,229,0.15),transparent_50%)]"></div>
        <div class="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_100%_100%,rgba(236,72,153,0.15),transparent_50%)]"></div>
        <!-- Grid Pattern -->
        <div class="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] opacity-20"></div>
      </div>

      <!-- Content -->
      <div class="relative z-10 max-w-lg px-12 text-center">
        <div class="mb-8 flex justify-center">
           <div class="w-24 h-24 rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600 p-0.5 shadow-2xl shadow-indigo-500/30 rotate-3 hover:rotate-6 transition-transform duration-500">
              <div class="w-full h-full bg-zinc-950 rounded-[22px] flex items-center justify-center overflow-hidden relative">
                  <div class="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-transparent"></div>
                  <img :src="logo" alt="TapPay" class="w-16 h-16 object-contain relative z-10 filter brightness-0 invert drop-shadow-[0_0_15px_rgba(99,102,241,0.5)]" />
              </div>
           </div>
        </div>
        <h1 class="text-5xl font-black tracking-tight mb-6 bg-gradient-to-r from-white via-indigo-200 to-indigo-400 bg-clip-text text-transparent">
          TapPay
        </h1>
        <p class="text-xl text-zinc-400 font-light leading-relaxed">
          A solução completa para <strong class="text-indigo-400 font-semibold">gestão de consumo</strong> em grandes eventos.
        </p>
        
        <!-- Stats/Features Pills -->
        <div class="mt-12 flex flex-wrap justify-center gap-3">
            <div class="px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm text-xs font-medium text-zinc-300 flex items-center gap-2">
                <div class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                Tempo Real
            </div>
            <div class="px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm text-xs font-medium text-zinc-300">
                Controle Total
            </div>
            <div class="px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm text-xs font-medium text-zinc-300">
                Alta Performance
            </div>
        </div>
      </div>
    </div>

    <!-- Right Side - Login Form -->
    <div class="w-full lg:w-1/2 flex items-center justify-center p-6 relative">
        <!-- Mobile Background Elements -->
        <div class="absolute inset-0 lg:hidden z-0 pointer-events-none">
            <div class="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
            <div class="absolute bottom-0 left-0 w-64 h-64 bg-violet-600/10 rounded-full blur-3xl"></div>
        </div>

        <div class="w-full max-w-md relative z-10">
            <!-- Back Button (Top) -->
            <div class="mb-8">
                <router-link to="/" class="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors font-medium">
                    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path d="M10 19l-7-7m0 0l7-7m-7 7h18" stroke-width="2" />
                    </svg>
                    Voltar ao início
                </router-link>
            </div>

            <!-- Mobile Logo (Visible only on small screens) -->
            <div class="lg:hidden flex flex-col items-center mb-10">
                <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-0.5 shadow-lg mb-4">
                    <div class="w-full h-full bg-zinc-950 rounded-[14px] flex items-center justify-center">
                        <img :src="logo" alt="TapPay" class="w-10 h-10 object-contain filter brightness-0 invert" />
                    </div>
                </div>
                <h2 class="text-2xl font-bold text-white">TapPay</h2>
            </div>

            <div class="mb-10">
                <h2 class="text-3xl font-bold text-white tracking-tight">Bem-vindo de volta</h2>
                <p class="text-zinc-500 mt-2">Acesse o painel para gerenciar o evento.</p>
            </div>

            <form @submit.prevent="handleLogin" class="space-y-6">
                <!-- Email Field -->
                <div class="space-y-2">
                    <label for="email" class="block text-xs font-bold text-zinc-400 uppercase tracking-wider">
                        Email
                    </label>
                    <div class="relative group">
                        <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <svg class="w-5 h-5 text-zinc-500 group-focus-within:text-indigo-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke-width="1.5" />
                            </svg>
                        </div>
                        <input 
                            id="email" 
                            v-model="email" 
                            type="email" 
                            placeholder="seu.email@empresa.com"
                            required
                            class="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500/50 focus:bg-zinc-900 focus:ring-2 focus:ring-indigo-500/20 transition-all duration-200"
                        />
                    </div>
                </div>

                <!-- Password Field -->
                <div class="space-y-2">
                    <div class="flex items-center justify-between">
                        <label for="password" class="block text-xs font-bold text-zinc-400 uppercase tracking-wider">
                            Palavra-passe
                        </label>
                        <button type="button" @click="showPassword = !showPassword" class="text-xs text-indigo-400 hover:text-indigo-300 transition-colors font-medium">
                            {{ showPassword ? 'Ocultar' : 'Mostrar' }}
                        </button>
                    </div>
                    <div class="relative group">
                        <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <svg class="w-5 h-5 text-zinc-500 group-focus-within:text-indigo-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" stroke-width="1.5" />
                            </svg>
                        </div>
                        <input 
                            id="password" 
                            v-model="password" 
                            :type="showPassword ? 'text' : 'password'"
                            placeholder="••••••••"
                            required
                            class="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500/50 focus:bg-zinc-900 focus:ring-2 focus:ring-indigo-500/20 transition-all duration-200"
                        />
                    </div>
                </div>

                <!-- Error Message -->
                <transition name="slide-down">
                    <div v-if="error" class="bg-red-500/10 border border-red-500/20 rounded-xl p-4 flex items-start gap-3 animate-shake">
                        <svg class="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke-width="2" />
                        </svg>
                        <p class="text-sm text-red-400 font-medium" role="alert">{{ error }}</p>
                    </div>
                </transition>

                <!-- Login Button -->
                <button
                    type="submit"
                    :disabled="loading"
                    class="w-full bg-white text-black hover:bg-zinc-100 disabled:opacity-50 disabled:cursor-not-allowed font-bold py-3.5 rounded-xl transition-all duration-200 transform active:scale-[0.98]"
                >
                    <span v-if="!loading" class="flex items-center justify-center">Entrar no Sistema</span>
                    <span v-else class="flex items-center justify-center gap-2">
                        <svg class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Acessando...
                    </span>
                </button>
            </form>

            <!-- Credentials Help Box -->
            <div class="mt-10 pt-8 border-t border-zinc-800/50">
                <h4 class="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-4">Acesso Rápido (Demo)</h4>
                <div class="grid grid-cols-2 gap-3">
                    <button @click="fillCredentials('admin')" class="text-left p-3 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-indigo-500/30 hover:bg-zinc-900 transition-all group">
                        <p class="text-[10px] font-bold text-indigo-400 uppercase tracking-wider mb-1 group-hover:text-indigo-300">Administrador</p>
                        <p class="text-xs text-zinc-300 font-mono truncate">admin@tappay.com</p>
                    </button>
                    <button @click="fillCredentials('operator')" class="text-left p-3 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-indigo-500/30 hover:bg-zinc-900 transition-all group">
                        <p class="text-[10px] font-bold text-emerald-400 uppercase tracking-wider mb-1 group-hover:text-emerald-300">Operador</p>
                        <p class="text-xs text-zinc-300 font-mono truncate">joao@tappay.com</p>
                    </button>
                </div>
            </div>
        </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuth } from '../composables/useAuth'
import BaseButton from '../components/ui/BaseButton.vue'
import logo from '../assets/tappay_logo_sem_fundo.png'

const router = useRouter()
const route = useRoute()
const { login } = useAuth()

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)
const showPassword = ref(false)

const roleParam = computed(() => route.query.role || 'operator')

const handleLogin = async () => {
    error.value = ''
    loading.value = true
    try {
        const result = await login(email.value, password.value)
        if (result.success) {
            router.push(result.role === 'admin' ? '/admin' : '/operator')
        } else {
            error.value = result.error || 'Credenciais inválidas'
        }
    } catch (err) {
        error.value = 'Houve um erro técnico. Tente novamente.'
    } finally {
        loading.value = false
    }
}

const fillCredentials = (role) => {
    if (role === 'admin') {
        email.value = 'admin@tappay.com'
        password.value = 'Admin123!'
    } else {
        email.value = 'joao@tappay.com'
        password.value = 'Operator123!'
    }
}

onMounted(() => {
    // Auto-fill based on URL param if present, otherwise default to operator
    if (roleParam.value === 'admin') {
        fillCredentials('admin')
    } else {
        fillCredentials('operator')
    }
})
</script>

<style scoped>
@keyframes shake {
    0%, 100% { transform: translateX(0); }
    10%, 30%, 50%, 70%, 90% { transform: translateX(-4px); }
    20%, 40%, 60%, 80% { transform: translateX(4px); }
}

.animate-shake {
    animation: shake 0.5s ease-in-out;
}

.slide-down-enter-active {
    transition: all 0.3s ease;
}

.slide-down-enter-from {
    opacity: 0;
    transform: translateY(-10px);
}

.slide-down-leave-active {
    transition: all 0.2s ease;
}

.slide-down-leave-to {
    opacity: 0;
    transform: translateY(-10px);
}
</style>
