<template>
    <div class="space-y-6">
        <!-- Search & Upload Header -->
        <SearchHeader :initial-ticker="activeTicker" :loading="isLoading" @analyze="runStockAnalysis" />

        <!-- Error Banner -->
        <div v-if="errorMessage"
            class="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium">
            {{ errorMessage }}
        </div>

        <!-- Step-by-Step Progress Tracker -->
        <AnalysisProgress v-if="isLoading" :steps="pipelineSteps" :current-step="currentStepIndex" />

        <!-- 3-Tier Visual Report Dashboard -->
        <template v-else-if="report">
            <!-- TIER 1: Instant Verdict Hero Card -->
            <ViabilityGaugeCard :meta="report.meta" :verdict="report.verdict" />

            <!-- TIER 2: 2-Column Visual Financial & Score Breakdown -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <QuarterlyPerformanceChart :financials="report.quarterly_financials" :currency="report.meta.currency" />
                <ScoreBreakdownChart :breakdown="report.score_breakdown" />
            </div>

            <!-- TIER 3: News Sentiment & RAG Source Transparency -->
            <NewsAndSourcesTier :sentiment="report.news_sentiment" :sources="report.indexed_sources" />
        </template>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { analyzeStock, getPipelineSteps } from '../services/stockAnalysisService';
import SearchHeader from '../components/SearchHeader.vue';
import AnalysisProgress from '../components/AnalysisProgress.vue';
import ViabilityGaugeCard from '../components/ViabilityGaugeCard.vue';
import QuarterlyPerformanceChart from '../components/QuarterlyPerformanceChart.vue';
import ScoreBreakdownChart from '../components/ScoreBreakdownChart.vue';
import NewsAndSourcesTier from '../components/NewsAndSourcesTier.vue';

const route = useRoute();
const router = useRouter();

const activeTicker = ref(route.params.ticker || 'TCS');
const isLoading = ref(false);
const currentStepIndex = ref(0);
const pipelineSteps = getPipelineSteps();
const report = ref(null);
const errorMessage = ref('');

async function runStockAnalysis({ ticker, files = [] }) {
    isLoading.value = true;
    errorMessage.value = '';
    currentStepIndex.value = 0;
    activeTicker.value = ticker.toUpperCase();

    try {
        const data = await analyzeStock(ticker, files, (stepIdx) => {
            currentStepIndex.value = stepIdx;
        });
        report.value = data;
        router.replace({ name: 'report', params: { ticker: activeTicker.value } });
    } catch (err) {
        errorMessage.value = err.message;
    } finally {
        isLoading.value = false;
    }
}

onMounted(() => {
    // Automatically load initial stock report on first visit for instant 1-minute value
    runStockAnalysis({ ticker: activeTicker.value, files: [] });
});
</script>