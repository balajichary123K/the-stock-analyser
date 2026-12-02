<template>
  <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 max-w-2xl mx-auto">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-sm font-semibold text-slate-800">Running 1-Minute RAG Pipeline...</h2>
      <span class="text-xs font-medium text-indigo-600">
        Step {{ Math.min(currentStep + 1, steps.length) }} of {{ steps.length }}
      </span>
    </div>

    <div class="space-y-3">
      <div v-for="(step, index) in steps" :key="step.id" class="flex items-center gap-3 text-sm">
        <div class="w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs font-bold transition-colors"
          :class="stepBadgeClass(index)">
          <Check v-if="index < currentStep" class="w-3.5 h-3.5" />
          <Loader2 v-else-if="index === currentStep" class="w-3.5 h-3.5 animate-spin" />
          <span v-else>{{ index + 1 }}</span>
        </div>

        <span :class="index <= currentStep ? 'text-slate-800 font-medium' : 'text-slate-400'
          ">
          {{ step.label }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Check, Loader2 } from '@lucide/vue';

const props = defineProps({
  steps: { type: Array, required: true },
  currentStep: { type: Number, default: 0 },
});

function stepBadgeClass(index) {
  if (index < props.currentStep) return 'bg-emerald-100 text-emerald-700';
  if (index === props.currentStep) return 'bg-indigo-600 text-white';
  return 'bg-slate-100 text-slate-400';
}
</script>