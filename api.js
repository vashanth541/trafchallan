const API_BASE = import.meta.env.PROD ? '' : 'http://localhost:3001';

async function fetchAPI(endpoint, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000); // 30s timeout

  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Unknown error' }));
      throw new Error(error.error || `HTTP ${response.status}`);
    }

    return await response.json();
  } finally {
    clearTimeout(timeout);
  }
}

// Mock data endpoints
export async function lookupChallan(challanId) {
  return fetchAPI(`/api/challan/${encodeURIComponent(challanId)}`);
}

export async function lookupDisputeStatus(trackingId) {
  return fetchAPI(`/api/dispute-status/${encodeURIComponent(trackingId)}`);
}

// AI-powered endpoints
export async function checkLegitimacy(data) {
  return fetchAPI('/api/legitimacy-check', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function generateEvidenceChecklist(data) {
  return fetchAPI('/api/evidence-checklist', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function generateDisputeLetter(data) {
  return fetchAPI('/api/dispute-letter', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function explainStatus(data) {
  return fetchAPI('/api/status-explain', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function getEscalationGuide(data) {
  return fetchAPI('/api/escalation-guide', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}
