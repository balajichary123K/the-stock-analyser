<template>
  <section class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
    <div class="max-w-2xl mx-auto text-center">
      <h1 class="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
        Understand Any Stock in 60 Seconds
      </h1>
      <p class="mt-2 text-sm text-slate-500">
        AI synthesis of the last 5 quarterly filings, corporate disclosures, and real-time market news.
      </p>

      <!-- Single Search Input -->
      <form @submit.prevent="handleSubmit" class="mt-6 flex flex-col sm:flex-row gap-2.5">
        <div class="relative flex-1">
          <Search class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input v-model="tickerInput" type="text"
            placeholder="Enter Stock Name or Ticker (e.g., TCS, RELIANCE, INFY)..."
            class="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            :disabled="loading" />
        </div>
        <button type="submit" :disabled="loading || !tickerInput.trim()"
          class="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-semibold text-sm transition cursor-pointer flex items-center justify-center gap-2 shrink-0">
          <Sparkles class="w-4 h-4" />
          <span>{{ loading ? 'Analyzing...' : 'Analyze Stock' }}</span>
        </button>
      </form>

      <!-- Quick-Pick Sample Chips -->
      <div class="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
        <span class="text-slate-400 font-medium">Instant Demo:</span>
        <button v-for="sample in sampleTickers" :key="sample.ticker" type="button" :disabled="loading"
          @click="selectSample(sample.ticker)"
          class="px-3 py-1 rounded-full border border-slate-200 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-700 text-slate-700 font-medium transition cursor-pointer">
          {{ sample.ticker }} · <span class="text-slate-400">{{ sample.tag }}</span>
        </button>
      </div>

      <!-- Optional Collapsible PDF Dropzone -->
      <div class="mt-5 pt-4 border-t border-slate-100">
        <button type="button" @click="showUpload = !showUpload"
          class="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-indigo-600 transition cursor-pointer">
          <Paperclip class="w-3.5 h-3.5" />
          <span>{{ showUpload ? 'Hide Custom PDF Upload' : 'Attach Custom Company PDF / Report (Optional)' }}</span>
        </button>

        <div v-if="showUpload" class="mt-3">
          <label
            class="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 hover:border-indigo-400 rounded-xl p-4 bg-slate-50/70 cursor-pointer transition">
            <UploadCloud class="w-5 h-5 text-indigo-500 mb-1" />
            <span class="text-xs font-medium text-slate-700">
              Click to attach earnings PDFs, broker notes, or annual reports
            </span>
            <span class="text-[11px] text-slate-400 mt-0.5">PDF files up to 25MB (Passed to RAG Vector DB)</span>
            <input type="file" accept=".pdf" multiple class="hidden" @change="handleFileChange" />
          </label>

          <!-- Attached File Badges -->
          <div v-if="attachedFiles.length" class="mt-2.5 flex flex-wrap justify-center gap-2">
            <span v-for="(file, idx) in attachedFiles" :key="file.name"
              class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-medium">
              <FileText class="w-3.5 h-3.5" />
              {{ file.name }}
              <button type="button" @click="removeFile(idx)" class="hover:text-rose-600 cursor-pointer">
                <X class="w-3.5 h-3.5" />
              </button>
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, watch } from 'vue';
import { Search, Sparkles, Paperclip, UploadCloud, FileText, X } from '@lucide/vue';

const props = defineProps({
  initialTicker: { type: String, default: 'TCS' },
  loading: { type: Boolean, default: false },
});

const emit = defineEmits(['analyze']);

const tickerInput = ref(props.initialTicker);
const showUpload = ref(false);
const attachedFiles = ref([]);

const sampleTickers = [
  { ticker: 'TCS', tag: 'Strong Buy (81%)' },
  { ticker: 'RELIANCE', tag: 'Hold (66%)' },
  { ticker: 'INFY', tag: 'High Risk (38%)' },
];

watch(
  () => props.initialTicker,
  (val) => {
    if (val) tickerInput.value = val;
  }
);

function selectSample(ticker) {
  tickerInput.value = ticker;
  handleSubmit();
}

function handleFileChange(event) {
  const files = Array.from(event.target.files || []);
  attachedFiles.value.push(...files);
  event.target.value = '';
}

function removeFile(index) {
  attachedFiles.value.splice(index, 1);
}

function handleSubmit() {
  if (!tickerInput.value.trim()) return;
  emit('analyze', {
    ticker: tickerInput.value.trim(),
    files: attachedFiles.value,
  });
}
</script>