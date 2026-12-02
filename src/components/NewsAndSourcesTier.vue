<template>
    <section class="space-y-6">
        <!-- News Sentiment & Headlines Card -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                    <h3 class="text-base font-bold text-slate-900">Market News & Filing Sentiment</h3>
                    <p class="text-xs text-slate-500">
                        Automated NLP polarity scan across recent news & exchange announcements
                    </p>
                </div>

                <div class="flex items-center gap-3 text-xs font-semibold">
                    <span class="text-emerald-600">Positive {{ sentiment.positive_pct }}%</span>
                    <span class="text-slate-500">Neutral {{ sentiment.neutral_pct }}%</span>
                    <span class="text-rose-600">Negative {{ sentiment.negative_pct }}%</span>
                </div>
            </div>

            <!-- Horizontal Sentiment Split Bar -->
            <div class="w-full h-3 rounded-full overflow-hidden flex bg-slate-100 mb-6">
                <div class="bg-emerald-500 transition-all" :style="{ width: `${sentiment.positive_pct}%` }"
                    title="Positive Coverage"></div>
                <div class="bg-slate-400 transition-all" :style="{ width: `${sentiment.neutral_pct}%` }"
                    title="Neutral Coverage"></div>
                <div class="bg-rose-500 transition-all" :style="{ width: `${sentiment.negative_pct}%` }"
                    title="Negative Coverage"></div>
            </div>

            <!-- 4 Concise News Cards -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <a v-for="article in sentiment.articles" :key="article.id" :href="article.url" target="_blank"
                    rel="noopener noreferrer"
                    class="p-4 rounded-xl border border-slate-200 hover:border-indigo-300 hover:bg-slate-50/70 transition flex flex-col justify-between gap-2.5">
                    <p class="text-sm font-medium text-slate-800 leading-snug">
                        {{ article.headline }}
                    </p>
                    <div class="flex items-center justify-between text-xs">
                        <span class="text-slate-400">{{ article.source }} · {{ article.published_date }}</span>
                        <span class="px-2 py-0.5 rounded-full font-semibold" :class="sentimentBadge(article.sentiment)">
                            {{ article.sentiment }}
                        </span>
                    </div>
                </a>
            </div>
        </div>

        <!-- RAG Source Transparency Drawer -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <div class="flex items-center justify-between mb-4">
                <div>
                    <h3 class="text-base font-bold text-slate-900">RAG Grounding Sources</h3>
                    <p class="text-xs text-slate-500">
                        Exact quarterly reports, filings, and uploaded PDFs retrieved by the AI pipeline
                    </p>
                </div>
                <span class="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-semibold">
                    {{ sources.length }} Documents Indexed
                </span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                <a v-for="doc in sources" :key="doc.doc_id" :href="doc.url"
                    class="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 hover:border-indigo-300 transition bg-slate-50/50">
                    <FileText class="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                    <div class="min-w-0 flex-1">
                        <p class="text-xs font-semibold text-slate-800 truncate" :title="doc.title">
                            {{ doc.title }}
                        </p>
                        <div class="mt-1 flex items-center gap-2 text-[11px] text-slate-500">
                            <span class="px-1.5 py-0.5 rounded bg-white border border-slate-200 font-medium">
                                {{ doc.quarter }}
                            </span>
                            <span>{{ doc.published_date }}</span>
                        </div>
                    </div>
                </a>
            </div>
        </div>
    </section>
</template>

<script setup>
import { FileText } from '@lucide/vue';

defineProps({
    sentiment: { type: Object, required: true },
    sources: { type: Array, required: true },
});

function sentimentBadge(tag) {
    if (tag === 'Positive') return 'bg-emerald-100 text-emerald-700';
    if (tag === 'Negative') return 'bg-rose-100 text-rose-700';
    return 'bg-slate-200 text-slate-700';
}
</script>