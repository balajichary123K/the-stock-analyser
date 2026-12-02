import apiClient from '../config/apiClient';
import sampleReports from '../mocks/sampleReports.json';

const USE_MOCK = import.meta.env.VITE_USE_MOCK_DATA !== 'false';

const PIPELINE_STEPS = [
  { id: 1, label: 'Fetching previous 5 quarterly reports & company filings...' },
  { id: 2, label: 'Scanning latest market news via News API...' },
  { id: 3, label: 'Indexing documents into Vector DB & running RAG analysis...' },
  { id: 4, label: 'Generating visual report & Buy Viability Score...' },
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Triggers a 1-minute RAG stock analysis report.
 * @param {string} query - Stock ticker or company name (e.g., "TCS", "RELIANCE")
 * @param {File[]} uploadedFiles - Optional user-uploaded PDFs to include in RAG context
 * @param {Function} onStepProgress - Callback receiving (currentStepIndex, stepObject)
 */
export async function analyzeStock(query, uploadedFiles = [], onStepProgress = () => {}) {
  const normalizedTicker = query.trim().toUpperCase();

  if (!USE_MOCK) {
    // TODO: Connect live Python RAG Backend
    // Supports multipart/form-data when extra PDF filings are attached
    const formData = new FormData();
    formData.append('ticker', normalizedTicker);
    uploadedFiles.forEach((file) => {
      formData.append('custom_documents', file);
    });

    onStepProgress(0, PIPELINE_STEPS[0]);
    const response = await apiClient.post('/analyze', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response;
  }

  // --- MOCK SIMULATION MODE (Simulates ~1.6s RAG Pipeline across 4 stages) ---
  for (let i = 0; i < PIPELINE_STEPS.length; i++) {
    onStepProgress(i, PIPELINE_STEPS[i]);
    await sleep(400);
  }

  const matchedReport =
    sampleReports[normalizedTicker] || buildFallbackReport(normalizedTicker);

  // If the user attached custom PDFs in mock mode, inject them into indexed_sources
  const reportClone = JSON.parse(JSON.stringify(matchedReport));
  if (uploadedFiles.length > 0) {
    uploadedFiles.forEach((file, idx) => {
      reportClone.indexed_sources.unshift({
        doc_id: `custom-${idx + 1}`,
        title: file.name,
        doc_type: 'User Uploaded PDF',
        quarter: 'Custom Context',
        published_date: new Date().toISOString().split('T')[0],
        url: '#',
      });
    });
    reportClone.verdict.summary_bullets[0] = `Incorporated ${uploadedFiles.length} custom uploaded document(s) alongside 5 historical quarters.`;
  }

  return reportClone;
}

/**
 * Fetch cached report directly by ticker without re-running RAG ingestion.
 */
export async function getReportByTicker(ticker) {
  if (!USE_MOCK) {
    // TODO: Connect live RAG Backend GET endpoint
    return apiClient.get(`/report/${ticker.toUpperCase()}`);
  }
  return sampleReports[ticker.toUpperCase()] || null;
}

/**
 * Poll async job status if backend transitions to Celery/Redis background workers.
 */
export async function checkAnalysisStatus(jobId) {
  if (!USE_MOCK) {
    // TODO: Connect live RAG Backend polling endpoint
    return apiClient.get(`/jobs/${jobId}`);
  }
  return { job_id: jobId, status: 'COMPLETED', progress: 100 };
}

export function getPipelineSteps() {
  return PIPELINE_STEPS;
}

function buildFallbackReport(ticker) {
  const base = JSON.parse(JSON.stringify(sampleReports.TCS));
  base.meta.ticker = ticker;
  base.meta.company_name = `${ticker} Corp (Simulated Demo)`;
  base.verdict.score = 62;
  base.verdict.label = 'Hold / Watch';
  base.verdict.summary_bullets = [
    `Revenue trajectory for ${ticker} remains steady over the past 5 quarters, though margin expansion slowed in the latest quarter.`,
    'Recent news coverage is balanced between product expansion announcements and broader sector headwinds.',
    'Wait for next quarter earnings confirmation before increasing position size.',
  ];
  return base;
}