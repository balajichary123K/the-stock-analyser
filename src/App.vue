<template>
    <div class="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <!-- Minimalist Top Brand Bar -->
        <header class="bg-white border-b border-slate-200 sticky top-0 z-30">
            <div class="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
                <router-link to="/" class="flex items-center gap-2.5">
                    <div
                        class="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-sm">
                        SA
                    </div>
                    <span class="font-bold text-lg tracking-tight text-slate-900">The Stock Analyser</span>
                    <span
                        class="hidden sm:inline-block text-xs font-medium px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                        1-Min RAG Verdict
                    </span>
                </router-link>

                <div class="flex items-center gap-3 text-xs text-slate-500">
                    <span class="inline-flex items-center gap-1.5">
                        <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
                        {{ isMock ? 'Demo Mode (Mock RAG)' : 'Live RAG Connected' }}
                    </span>
                </div>
            </div>
        </header>

        <!-- Main Content -->
        <main class="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8">
            <router-view />
        </main>
    </div>
</template>

<script setup>
const isMock = import.meta.env.VITE_USE_MOCK_DATA !== 'false';
</script>