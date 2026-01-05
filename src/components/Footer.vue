<template>
    <footer class="relative w-full bg-gradient-to-b from-zinc-50 to-zinc-100 border-t border-zinc-200/50 py-32 px-8 lg:px-12 overflow-hidden">
        <!-- BACKGROUND ELEMENTS -->
        <div class="absolute inset-0 bg-gradient-to-r from-indigo-50/20 via-transparent to-purple-50/20"></div>
        <div class="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-indigo-200/10 to-purple-200/10 rounded-full blur-2xl animate-float-slow"></div>
        <div class="absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-r from-purple-200/10 to-pink-200/10 rounded-full blur-2xl animate-float-slow-delayed"></div>

        <div class="relative z-10 max-w-7xl mx-auto">

            <!-- MAIN LOGO AND BRAND -->
            <div class="flex flex-col items-center mb-20">
                <div class="flex items-center gap-6 mb-8 group">
                    <div class="relative">
                        <div class="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div class="relative w-16 h-16 bg-gradient-to-br from-zinc-900 to-zinc-800 rounded-2xl flex items-center justify-center shadow-lg shadow-zinc-900/20 group-hover:shadow-xl group-hover:shadow-zinc-900/30 transition-all duration-300 group-hover:scale-105">
                            <svg class="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5"
                                    d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                    </div>
                    <span class="text-4xl font-black tracking-tighter bg-gradient-to-r from-zinc-900 to-zinc-600 bg-clip-text text-transparent">TapPay</span>
                </div>
                <p class="text-lg text-zinc-600 font-light text-center max-w-md leading-relaxed">
                    Protocolo de pagamentos offline para eventos. Simplicidade na ponta, infraestrutura robusta na base.
                </p>
            </div>

            <!-- ENHANCED NAVIGATION -->
            <nav class="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
                <div>
                    <h3 class="text-sm font-bold uppercase tracking-widest text-zinc-900 mb-6">Produto</h3>
                    <ul class="space-y-4">
                        <li><a href="#features" class="text-zinc-600 hover:text-zinc-900 font-medium transition-colors">Funcionalidades</a></li>
                        <li><a href="#workflow" class="text-zinc-600 hover:text-zinc-900 font-medium transition-colors">Operação</a></li>
                        <li><router-link to="/login" class="text-zinc-600 hover:text-zinc-900 font-medium transition-colors">Acesso</router-link></li>
                    </ul>
                </div>
                <div>
                    <h3 class="text-sm font-bold uppercase tracking-widest text-zinc-900 mb-6">Recursos</h3>
                    <ul class="space-y-4">
                        <li><a href="#" class="text-zinc-600 hover:text-zinc-900 font-medium transition-colors">Segurança</a></li>
                        <li><a href="#" class="text-zinc-600 hover:text-zinc-900 font-medium transition-colors">Open Source</a></li>
                        <li><a href="#" class="text-zinc-600 hover:text-zinc-900 font-medium transition-colors">Documentação</a></li>
                    </ul>
                </div>
                <div>
                    <h3 class="text-sm font-bold uppercase tracking-widest text-zinc-900 mb-6">Suporte</h3>
                    <ul class="space-y-4">
                        <li><a href="#" class="text-zinc-600 hover:text-zinc-900 font-medium transition-colors">Centro de Ajuda</a></li>
                        <li><a href="#" class="text-zinc-600 hover:text-zinc-900 font-medium transition-colors">Contato</a></li>
                        <li><a href="#" class="text-zinc-600 hover:text-zinc-900 font-medium transition-colors">Status</a></li>
                    </ul>
                </div>
                <div>
                    <h3 class="text-sm font-bold uppercase tracking-widest text-zinc-900 mb-6">Empresa</h3>
                    <ul class="space-y-4">
                        <li><a href="#" class="text-zinc-600 hover:text-zinc-900 font-medium transition-colors">Sobre</a></li>
                        <li><a href="#" class="text-zinc-600 hover:text-zinc-900 font-medium transition-colors">Blog</a></li>
                        <li><a href="#" class="text-zinc-600 hover:text-zinc-900 font-medium transition-colors">Carreiras</a></li>
                    </ul>
                </div>
            </nav>

            <!-- SOCIAL LINKS -->
            <div class="flex justify-center gap-6 mb-16">
                <a href="#" class="group w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg shadow-zinc-200/20 hover:shadow-xl hover:shadow-zinc-200/30 transition-all duration-300 hover:-translate-y-1">
                    <svg class="w-5 h-5 text-zinc-600 group-hover:text-zinc-900 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                    </svg>
                </a>
                <a href="#" class="group w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg shadow-zinc-200/20 hover:shadow-xl hover:shadow-zinc-200/30 transition-all duration-300 hover:-translate-y-1">
                    <svg class="w-5 h-5 text-zinc-600 group-hover:text-zinc-900 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                </a>
                <a href="#" class="group w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg shadow-zinc-200/20 hover:shadow-xl hover:shadow-zinc-200/30 transition-all duration-300 hover:-translate-y-1">
                    <svg class="w-5 h-5 text-zinc-600 group-hover:text-zinc-900 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.75.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.747-1.378 0 0-.599 2.282-.744 2.84-.282 1.084-1.064 2.456-1.549 3.235C9.584 23.815 10.77 24.001 12.017 24.001c6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001 12.017.001z"/>
                    </svg>
                </a>
                <a href="#" class="group w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg shadow-zinc-200/20 hover:shadow-xl hover:shadow-zinc-200/30 transition-all duration-300 hover:-translate-y-1">
                    <svg class="w-5 h-5 text-zinc-600 group-hover:text-zinc-900 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987s11.987-5.367 11.987-11.987C24.004 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-2.448-2.075 0-2.581 2.27-4.349 5.131-4.349 2.861 0 4.349 1.768 4.349 4.349 0 1.585-1.151 2.075-2.448 2.075-1.918 0-2.866-.684-3.531-1.915-.664 1.231-1.612 1.915-3.53 1.915zm6.269-6.666c-.901 0-1.631-.73-1.631-1.631s.73-1.631 1.631-1.631 1.631.73 1.631 1.631-.73 1.631-1.631 1.631z"/>
                    </svg>
                </a>
            </div>

            <!-- DIVIDER -->
            <div class="w-full h-px bg-gradient-to-r from-transparent via-zinc-300 to-transparent mb-12"></div>

            <!-- BOTTOM SECTION -->
            <div class="w-full flex flex-col md:flex-row justify-between items-center gap-6">
                <div class="flex flex-col sm:flex-row items-center gap-6 text-zinc-500">
                    <p class="text-xs font-bold uppercase tracking-widest">© 2025 TapPay Protocol Lab. Built on L2 Sync.</p>
                    <div class="hidden sm:block w-px h-4 bg-zinc-300"></div>
                    <p class="text-xs font-medium">Feito com ❤️ para eventos incríveis</p>
                </div>

                <div class="flex items-center gap-8">
                    <div class="flex items-center gap-3">
                        <div class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                        <span class="text-xs font-bold uppercase tracking-widest text-zinc-600">Status: Online</span>
                    </div>
                    <div class="w-px h-4 bg-zinc-300"></div>
                    <div class="flex items-center gap-3">
                        <svg class="w-4 h-4 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                        </svg>
                        <span class="text-xs font-bold uppercase tracking-widest text-zinc-600">v2.4.0-Stable</span>
                    </div>
                </div>
            </div>

        </div>
    </footer>
</template>

<style scoped>
@keyframes float-slow {
    0%, 100% {
        transform: translateY(0px) rotate(0deg);
    }
    50% {
        transform: translateY(-10px) rotate(2deg);
    }
}

@keyframes float-slow-delayed {
    0%, 100% {
        transform: translateY(0px) rotate(0deg);
    }
    50% {
        transform: translateY(-8px) rotate(-1deg);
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
