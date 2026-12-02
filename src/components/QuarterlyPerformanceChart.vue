<template>
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between">
        <div>
            <div class="flex items-center justify-between mb-1">
                <h3 class="text-base font-bold text-slate-900">5-Quarter Financial Trend</h3>
                <span class="text-xs font-medium text-slate-400">Values in {{ currency }}</span>
            </div>
            <p class="text-xs text-slate-500 mb-4">
                Revenue vs. Net Profit & Operating Margin (%) across the last 5 quarters
            </p>
        </div>

        <apexchart type="line" height="290" :options="chartOptions" :series="series" />
    </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
    financials: { type: Array, required: true },
    currency: { type: String, default: 'INR Cr' },
});

const series = computed(() => [
    {
        name: 'Revenue',
        type: 'column',
        data: props.financials.map((q) => q.revenue),
    },
    {
        name: 'Net Profit',
        type: 'column',
        data: props.financials.map((q) => q.net_profit),
    },
    {
        name: 'Operating Margin (%)',
        type: 'line',
        data: props.financials.map((q) => q.operating_margin),
    },
]);

const chartOptions = computed(() => ({
    chart: {
        toolbar: { show: false },
        fontFamily: 'inherit',
    },
    stroke: {
        width: [0, 0, 3],
        curve: 'smooth',
    },
    plotOptions: {
        bar: {
            borderRadius: 4,
            columnWidth: '52%',
        },
    },
    colors: ['#6366f1', '#10b981', '#f59e0b'],
    dataLabels: { enabled: false },
    xaxis: {
        categories: props.financials.map((q) => q.quarter),
        axisBorder: { show: false },
    },
    yaxis: [
        {
            title: { text: props.currency, style: { fontSize: '11px', color: '#64748b' } },
            labels: {
                formatter: (val) => `${(val / 1000).toFixed(0)}k`,
            },
        },
        {
            opposite: true,
            title: { text: 'Margin %', style: { fontSize: '11px', color: '#f59e0b' } },
            min: 0,
            max: 40,
            labels: {
                formatter: (val) => `${val.toFixed(0)}%`,
            },
        },
    ],
    legend: {
        position: 'top',
        horizontalAlign: 'left',
    },
    grid: {
        borderColor: '#f1f5f9',
    },
}));
</script>