import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { callOpenAI } from './openai.js';
import {
  LEGITIMACY_CHECK_PROMPT,
  EVIDENCE_CHECKLIST_PROMPT,
  DISPUTE_LETTER_PROMPT,
  STATUS_EXPLANATION_PROMPT,
  ESCALATION_GUIDE_PROMPT,
} from './prompts.js';
import { MOCK_CHALLANS, MOCK_DISPUTE_STATUSES } from './mockData.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// ---------- Mock Data Endpoints ----------

// GET /api/challan/:id — Look up a challan by ID
app.get('/api/challan/:id', (req, res) => {
  const challanId = req.params.id.toUpperCase().replace(/\s/g, '');
  const challan = MOCK_CHALLANS[challanId];
  if (!challan) {
    return res.status(404).json({ error: 'Challan not found. Try one of the demo challans: TS09EF1234, MH12AB5678, DL4CAF9012' });
  }
  res.json(challan);
});

// GET /api/dispute-status/:trackingId — Look up a dispute status
app.get('/api/dispute-status/:trackingId', (req, res) => {
  const trackingId = req.params.trackingId.toUpperCase().replace(/\s/g, '');
  const status = MOCK_DISPUTE_STATUSES[trackingId];
  if (!status) {
    return res.status(404).json({ error: 'Tracking ID not found. Try: DSP-2026-84213, DSP-2026-55102, DSP-2026-33089, DSP-2026-10045' });
  }
  res.json(status);
});

// ---------- AI-Powered Endpoints ----------

// POST /api/legitimacy-check — Analyze dispute legitimacy
app.post('/api/legitimacy-check', async (req, res) => {
  try {
    const { challan, disputeReason, followUpAnswers, language } = req.body;

    const langInstruction = language === 'hi'
      ? '\n\nIMPORTANT: Respond entirely in Hindi (Devanagari script). Use simple, everyday Hindi.'
      : '';

    const userMessage = `
CHALLAN DETAILS:
- Challan ID: ${challan.challanId}
- Vehicle: ${challan.vehicleNumber} (${challan.vehicleType})
- Violation: ${challan.violation}
- Location: ${challan.location}
- Date/Time: ${challan.dateTime}
- Fine: ₹${challan.fineAmount}
- Issuing Authority: ${challan.issuingAuthority}

DISPUTE REASON: ${disputeReason}

CITIZEN'S ANSWERS TO FOLLOW-UP QUESTIONS:
${JSON.stringify(followUpAnswers, null, 2)}
${langInstruction}`;

    const result = await callOpenAI(LEGITIMACY_CHECK_PROMPT, userMessage);
    res.json(result);
  } catch (error) {
    console.error('Legitimacy check error:', error);
    res.status(500).json({ error: error.message });
  }
});

// POST /api/evidence-checklist — Generate evidence checklist
app.post('/api/evidence-checklist', async (req, res) => {
  try {
    const { challan, disputeReason, followUpAnswers, verdict, language } = req.body;

    const langInstruction = language === 'hi'
      ? '\n\nIMPORTANT: Respond entirely in Hindi (Devanagari script). Use simple, everyday Hindi.'
      : '';

    const userMessage = `
CHALLAN DETAILS:
- Challan ID: ${challan.challanId}
- Vehicle: ${challan.vehicleNumber}
- Violation: ${challan.violation}
- Location: ${challan.location}
- Date/Time: ${challan.dateTime}

DISPUTE REASON: ${disputeReason}

CITIZEN'S SITUATION:
${JSON.stringify(followUpAnswers, null, 2)}

LEGITIMACY ASSESSMENT: ${verdict?.verdict || 'Not available'}
${langInstruction}`;

    const result = await callOpenAI(EVIDENCE_CHECKLIST_PROMPT, userMessage);
    res.json(result);
  } catch (error) {
    console.error('Evidence checklist error:', error);
    res.status(500).json({ error: error.message });
  }
});

// POST /api/dispute-letter — Generate dispute letter
app.post('/api/dispute-letter', async (req, res) => {
  try {
    const { challan, disputeReason, followUpAnswers, verdict, checklist, language } = req.body;

    const langInstruction = language === 'hi'
      ? '\n\nIMPORTANT: Write the entire letter in Hindi (Devanagari script). Use formal but simple Hindi.'
      : '';

    const userMessage = `
CHALLAN DETAILS:
- Challan ID: ${challan.challanId}
- Vehicle: ${challan.vehicleNumber} (${challan.vehicleType})
- Owner: ${challan.ownerName}
- Violation: ${challan.violation}
- Location: ${challan.location}
- Date/Time: ${challan.dateTime}
- Fine: ₹${challan.fineAmount}
- Issuing Authority: ${challan.issuingAuthority}

DISPUTE REASON: ${disputeReason}

CITIZEN'S EVIDENCE & SITUATION:
${JSON.stringify(followUpAnswers, null, 2)}

LEGITIMACY ASSESSMENT: ${verdict?.verdict} — ${verdict?.explanation}

DOCUMENTS BEING ATTACHED:
${checklist?.map(item => `- ${item.documentName}`).join('\n') || 'None specified'}
${langInstruction}`;

    const result = await callOpenAI(DISPUTE_LETTER_PROMPT, userMessage);
    res.json(result);
  } catch (error) {
    console.error('Dispute letter error:', error);
    res.status(500).json({ error: error.message });
  }
});

// POST /api/status-explain — Translate status to plain language
app.post('/api/status-explain', async (req, res) => {
  try {
    const { rawStatus, daysSinceFiled, expectedResponseDays, language } = req.body;

    const langInstruction = language === 'hi'
      ? '\n\nIMPORTANT: Respond entirely in Hindi (Devanagari script). Use simple, everyday Hindi.'
      : '';

    const userMessage = `
RAW BUREAUCRATIC STATUS: ${rawStatus}

DAYS SINCE DISPUTE FILED: ${daysSinceFiled}
EXPECTED RESPONSE TIME: ${expectedResponseDays} days
IS OVERDUE: ${daysSinceFiled > expectedResponseDays ? 'Yes' : 'No'}
${langInstruction}`;

    const result = await callOpenAI(STATUS_EXPLANATION_PROMPT, userMessage);
    res.json(result);
  } catch (error) {
    console.error('Status explanation error:', error);
    res.status(500).json({ error: error.message });
  }
});

// POST /api/escalation-guide — Generate escalation steps
app.post('/api/escalation-guide', async (req, res) => {
  try {
    const { challan, disputeStatus, language } = req.body;

    const langInstruction = language === 'hi'
      ? '\n\nIMPORTANT: Respond entirely in Hindi (Devanagari script). Use simple, everyday Hindi.'
      : '';

    const userMessage = `
DISPUTE CONTEXT:
- Challan ID: ${challan?.challanId || 'Unknown'}
- Violation: ${challan?.violation || 'Unknown'}
- Issuing Authority: ${challan?.issuingAuthority || 'Unknown'}
- Days since dispute filed: ${disputeStatus?.daysSinceFiled || 18}
- Expected response time: ${disputeStatus?.expectedResponseDays || 15} days
- Current raw status: ${disputeStatus?.rawBureaucraticStatus || 'NO_RESPONSE'}
- State: ${challan?.location?.includes('Delhi') ? 'Delhi' : challan?.location?.includes('Mumbai') || challan?.location?.includes('Pune') ? 'Maharashtra' : challan?.location?.includes('Hyderabad') ? 'Telangana' : 'Unknown'}
${langInstruction}`;

    const result = await callOpenAI(ESCALATION_GUIDE_PROMPT, userMessage);
    res.json(result);
  } catch (error) {
    console.error('Escalation guide error:', error);
    res.status(500).json({ error: error.message });
  }
});

// ---------- Root & Static File Handling ----------
app.use(express.static(path.join(__dirname, '..', 'dist')));

app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) {
    return next();
  }
  const indexPath = path.join(__dirname, '..', 'dist', 'index.html');
  res.sendFile(indexPath, (err) => {
    if (err) {
      // If dist/index.html doesn't exist or isn't built yet, redirect to Vite dev server
      res.redirect('http://localhost:5174');
    }
  });
});

app.listen(PORT, () => {
  console.log(`\n🚦 ChallanCheck API Server running on http://localhost:${PORT}`);
  console.log(`   OpenAI Key: ${process.env.OPENAI_API_KEY ? '✅ Configured' : '❌ Missing — set OPENAI_API_KEY in .env'}`);
  console.log(`   Mode: ${process.env.NODE_ENV || 'development'}\n`);
});
