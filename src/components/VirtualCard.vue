<template>
    <div v-if="card" class="virtual-card-container" :class="{ 'flipped': isFlipped }" @click="toggleFlip">
        <!-- Card Front -->
        <div class="virtual-card front" :class="getCardGradient(card.type)">
            <!-- Holographic Overlay -->
            <div class="holographic-overlay"></div>

            <!-- Card Content -->
            <div class="relative z-10 h-full flex flex-col justify-between p-6">

                <!-- Header -->
                <div class="flex justify-between items-center">
                    <div>
                        <p class="text-2xl font-bold text-white tracking-tight">TapPay</p>
                        <p class="text-[10px] uppercase tracking-[0.2em] text-white/70">EventOS</p>
                    </div>

                    <!-- Logo -->
                    <img src="@/assets/tappay_logo_sem_fundo.png" alt="TapPay" class="w-16 h-16 drop-shadow-lg" />
                </div>

                <!-- Chip -->
                <div class="w-14 h-11 rounded-md bg-gradient-to-br from-yellow-200 to-yellow-400 shadow-lg">
                    <div class="w-full h-full p-1.5">
                        <div class="w-full h-full bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-sm"></div>
                    </div>
                </div>

                <!-- Card Number -->
                <div>
                    <p class="text-3xl font-mono font-bold text-white tracking-[0.3em]">
                        {{ formatCardNumber(card.code) }}
                    </p>
                </div>

                <!-- Footer -->
                <div class="flex justify-between items-end">
                    <div>
                        <p class="text-[9px] uppercase tracking-widest text-white/60 mb-1">Tipo</p>
                        <p class="text-sm font-bold uppercase text-white">{{ card.type }}</p>
                    </div>

                    <div class="text-right">
                        <p class="text-[9px] uppercase tracking-widest text-white/60 mb-1">Saldo</p>
                        <p class="text-xl font-bold font-mono text-white">{{ formatCurrency(card.balance) }}</p>
                    </div>
                </div>
            </div>

            <!-- Shine Effect -->
            <div class="shine-effect"></div>
        </div>

        <!-- Card Back -->
        <div class="virtual-card back bg-gradient-to-br from-gray-100 to-gray-200">
            <!-- Magnetic Stripe -->
            <div class="w-full h-14 bg-black mt-8"></div>

            <div class="p-2 flex items-center justify-between">

                <!-- QR Code -->
                <div class="bg-white rounded-lg p-2 shadow-md">
                    <div class="w-32 h-32 bg-black rounded grid grid-cols-8 gap-0.5 p-1.5">
                        <div v-for="i in 64" :key="i" :class="getQRPattern(i)" class="rounded-[1px]"></div>
                    </div>
                </div>

                <!-- Contact Info -->
                <div class="flex-1 pl-10">
                    <div>
                        <p class="text-lg font-bold text-gray-900 mb-1">TapPay EventOS</p>

                    </div>

                    <div class=" text-sm text-gray-700">
                        <p class="flex items-center gap-2">
                            <span class="text-gray-500">�</span>
                            <span>suporte@tappay.mz</span>
                        </p>
                        <p class="flex items-center gap-2">
                            <span class="text-gray-500">📞</span>
                            <span>+258 84 123 4567</span>
                        </p>
                        <p class="flex items-center gap-2">
                            <span class="text-gray-500">🌐</span>
                            <span>www.tappay.mz</span>
                        </p>
                    </div>

                    <div class="pt-2 border-t border-gray-300">
                        <p class="text-[10px] text-gray-500 uppercase tracking-widest">
                            Cartão de Consumo • {{ card.code }}
                        </p>
                    </div>
                </div>

            </div>
        </div>
    </div>
    <div v-else
        class="virtual-card-container flex items-center justify-center bg-gray-800/20 rounded-2xl border-2 border-dashed border-gray-600">
        <p class="text-gray-500 text-sm">Selecione um cartão</p>
    </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
    card: {
        type: Object,
        default: null
    },
    interactive: {
        type: Boolean,
        default: true
    }
})

const isFlipped = ref(false)

const toggleFlip = () => {
    if (props.interactive && props.card) {
        isFlipped.value = !isFlipped.value
    }
}

const getCardGradient = (type) => {
    const t = type?.toLowerCase() || ''
    if (t.includes('ouro') || t.includes('gold')) {
        return 'bg-gradient-to-br from-yellow-600 via-yellow-500 to-orange-500'
    }
    if (t.includes('prata') || t.includes('silver')) {
        return 'bg-gradient-to-br from-slate-500 via-gray-400 to-zinc-500'
    }
    if (t.includes('bronze')) {
        return 'bg-gradient-to-br from-orange-800 via-amber-700 to-orange-900'
    }
    return 'bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700'
}

const formatCurrency = (val) => {
    return new Intl.NumberFormat('pt-MZ', {
        style: 'currency',
        currency: 'MZN'
    }).format(val).replace('MZN', 'MT').replace(',00', '')
}

const formatCardNumber = (code) => {
    if (!code) return '•••• ••••'
    // Simple format: CARD 001
    return code.replace(/(.{4})/g, '$1 ').trim()
}

// Generate pseudo-random QR pattern based on card code
const getQRPattern = (index) => {
    if (!props.card?.code) return 'bg-transparent'
    const seed = props.card.code.charCodeAt(index % props.card.code.length)
    return (seed + index) % 3 === 0 ? 'bg-white' : 'bg-transparent'
}
</script>

<style scoped>
.virtual-card-container {
    width: 420px;
    height: 265px;
    perspective: 1000px;
    cursor: pointer;
    position: relative;
}

.virtual-card {
    width: 100%;
    height: 100%;
    position: absolute;
    border-radius: 16px;
    backface-visibility: hidden;
    transition: transform 0.8s cubic-bezier(0.4, 0.0, 0.2, 1);
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
    overflow: hidden;
}

.virtual-card.front {
    transform: rotateY(0deg);
}

.virtual-card.back {
    transform: rotateY(180deg);
}

.flipped .virtual-card.front {
    transform: rotateY(-180deg);
}

.flipped .virtual-card.back {
    transform: rotateY(0deg);
}

/* Holographic Effect */
.holographic-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0.1) 50%,
            rgba(255, 255, 255, 0) 100%);
    background-size: 200% 200%;
    animation: holographic 4s ease-in-out infinite;
    pointer-events: none;
}

@keyframes holographic {

    0%,
    100% {
        background-position: 0% 50%;
    }

    50% {
        background-position: 100% 50%;
    }
}

/* Shine Effect */
.shine-effect {
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: linear-gradient(to bottom right,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0.15) 50%,
            rgba(255, 255, 255, 0) 100%);
    transform: rotate(45deg);
    transition: transform 0.6s ease;
    pointer-events: none;
}

.virtual-card:hover .shine-effect {
    transform: rotate(45deg) translate(50%, 50%);
}

/* Responsive */
@media (max-width: 640px) {
    .virtual-card-container {
        width: 100%;
        max-width: 380px;
        height: 240px;
    }
}
</style>
