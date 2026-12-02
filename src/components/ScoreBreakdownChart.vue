<template>
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between">
        <div>
            <div class="flex items-center justify-between mb-1">
                <h3 class="text-base font-bold text-slate-900">Viability Score Pillars</h3>
                <span class="text-xs font-medium text-slate-400">Weighted RAG Factors</span>
            </div>
            <p class="text-xs text-slate-500 mb-4">
                Sub-scores (0–100) driving the overall Buy Viability verdict
            </p>
        </div>

        <div class="space-y-4 my-auto">
            <div v-for="item in breakdown" :key="item.factor" class="space-y-1.5">
                <div class="flex items-center justify-between text-xs">
                    <span class="font-semibold text-slate-700">
                        {{ item.factor }}
                        <span class="text-slate-400 font-normal">({{ item.weight }})</span>
                    </span>
                    <span class="font-bold text-slate-900">{{ item.score }}/100</span>
                </div>
                <div class="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div class="h-full rounded-full transition-all duration-500" :class="barColor(item.score)"
                        :style="{ width: `${item.score}%` }"></div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
defineProps({
    breakdown: { type: Array, required: true },
});

function barColor(score) {
    if (score >= 70) return 'bg-emerald-500';
    if (score >= 45) return 'bg-amber-500';
    return 'bg-rose-500';
}
</script>