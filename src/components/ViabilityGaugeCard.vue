<template>
    <section class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
        <!-- Company Header Strip -->
        <div class="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
                <div class="flex items-center gap-2.5">
                    <h2 class="text-xl sm:text-2xl font-bold text-slate-900">{{ meta.company_name }}</h2>
                    <span class="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 font-mono text-xs font-semibold">
                        {{ meta.exchange }}: {{ meta.ticker }}
                    </span>
                </div>
                <p class="text-xs text-slate-500 mt-1">
                    {{ meta.sector }} · Reference Price: <strong class="text-slate-700">₹{{
                        meta.current_price.toLocaleString() }}</strong>
                </p>
            </div>

            <span class="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide"
                :class="verdictTheme.badge">
                {{ verdict.label }}
            </span>
        </div>

        <!-- Tier 1 Core: Gauge + 3-Bullet Plain-English Summary -->
        <div class="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <!-- Semicircular Buy Viability Gauge -->
            <div
                class="lg:col-span-5 flex flex-col items-center justify-center bg-slate-50/80 rounded-xl p-4 border border-slate-100">
                <apexchart type="radialBar" height="240" :options="chartOptions" :series="[verdict.score]" />
                <p class="text-xs text-slate-500 -mt-3 text-center">
                    Buy Viability Score (0–44% Risk · 45–69% Hold · 70–100% Buy)
                </p>
            </div>

            <!-- 3-Bullet Plain-English Takeaway -->
            <div class="lg:col-span-7">
                <h3 class="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Why This Score? (60-Second Takeaway)
                </h3>
                <ul class="space-y-3.5">
                    <li v-for="(bullet, idx) in verdict.summary_bullets" :key="idx"
                        class="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                        <span
                            class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5"
                            :class="verdictTheme.bulletIcon">
                            {{ idx + 1 }}
                        </span>
                        <p class="text-sm text-slate-700 leading-relaxed">{{ bullet }}</p>
                    </li>
                </ul>
            </div>
        </div>
    </section>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
    meta: { type: Object, required: true },
    verdict: { type: Object, required: true },
});

const verdictTheme = computed(() => {
    const s = props.verdict.score;
    if (s >= 70) {
        return {
            color: '#10b981', // Emerald-500
            badge: 'bg-emerald-100 text-emerald-800 border border-emerald-200',
            bulletIcon: 'bg-emerald-100 text-emerald-700',
        };
    }
    if (s >= 45) {
        return {
            color: '#f59e0b', // Amber-500
            badge: 'bg-amber-100 text-amber-800 border border-amber-200',
            bulletIcon: 'bg-amber-100 text-amber-700',
        };
    }
    return {
        color: '#ef4444', // Red-500
        badge: 'bg-rose-100 text-rose-800 border border-rose-200',
        bulletIcon: 'bg-rose-100 text-rose-700',
    };
});

const chartOptions = computed(() => ({
    chart: {
        type: 'radialBar',
        sparkline: { enabled: true },
    },
    plotOptions: {
        radialBar: {
            startAngle: -90,
            endAngle: 90,
            hollow: { size: '64%' },
            track: {
                background: '#e2e8f0',
                strokeWidth: '100%',
            },
            dataLabels: {
                name: {
                    show: true,
                    offsetY: -8,
                    fontSize: '12px',
                    color: '#64748b',
                    fontWeight: 600,
                },
                value: {
                    offsetY: -38,
                    fontSize: '32px',
                    fontWeight: 800,
                    color: '#0f172a',
                    formatter: (val) => `${val}%`,
                },
            },
        },
    },
    fill: {
        colors: [verdictTheme.value.color],
    },
    labels: ['VIABILITY'],
}));
</script>