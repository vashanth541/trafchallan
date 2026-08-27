# 🚦 ChallanCheck — AI-Powered Traffic Challan Dispute Assistant

> Hackathon Prototype for the **"Build What Moves India" OpenAI Challenge**.

ChallanCheck is a mobile-first web assistant designed for Indian citizens to easily evaluate, build, draft, track, and escalate traffic e-challan disputes with zero legal jargon or expensive third-party agents.

---

## 🌟 Key Features & Complete Citizen Journey (7 Screens)

1. **Screen 1: Demo Login** — Phone number input with mock OTP verification (`1234`).
2. **Screen 2: Challan Lookup** — Instant lookup for demo challans (`TS09EF1234`, `MH12AB5678`, `DL4CAF9012`) with violation details and camera evidence photos.
3. **Screen 3: AI Legitimacy Check (Feature #1)** — Identifies legal grounds for dispute using OpenAI `gpt-4o-mini`, providing a color-coded verdict (Strong/Moderate/Weak) and confidence rating.
4. **Screen 4: Personalized Evidence Checklist (Feature #2)** — Dynamically generates the required document checklist tailored to the exact situation (RC, photos, alibi receipts) with mock upload progression.
5. **Screen 5: AI-Drafted Dispute Letter (Feature #3)** — Drafts formal, plain-language dispute letters citing the Motor Vehicles Act, with instant English ↔ Hindi toggle and editable text area.
6. **Screen 6: Plain-Language Status Tracker (Feature #4)** — Decodes raw bureaucratic codes into plain English/Hindi with timeline status (`DSP-2026-84213`, `DSP-2026-55102`, `DSP-2026-33089`, `DSP-2026-10045`).
7. **Screen 7: Escalation Guide (Feature #5)** — Triggered automatically on overdue cases (>15 days without response) with actionable step-by-step guidance (Helpline, RTI Act 2005, Virtual Courts).

---

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, TailwindCSS v4
- **Backend**: Node.js, Express
- **AI**: OpenAI API (`gpt-4o-mini` with structured JSON mode)
- **i18n**: English & Hindi complete bilingual interface
- **Design**: Mobile-first, single column (max 480px), large tap targets (min 44px), low-bandwidth skeleton loaders

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v18+)
- (Optional) OpenAI API Key (app has realistic offline fallbacks if no key is provided)

### 2. Setup Environment
```bash
cp .env.example .env
# Open .env and add your OPENAI_API_KEY if desired
```

### 3. Install & Run
```bash
# Run both Backend API and Vite Frontend together:
npm run dev:all
```

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:3001`

---

## 🧪 Demo Data Cheat Sheet

| Feature | Demo Values |
|---|---|
| **Demo OTP** | `1234` |
| **Demo Challans** | `TS09EF1234` (Red Light, Hyderabad), `MH12AB5678` (Over Speeding, Mumbai-Pune), `DL4CAF9012` (No Helmet, Delhi) |
| **Demo Tracking IDs** | `DSP-2026-84213` (Fresh), `DSP-2026-55102` (Under Review), `DSP-2026-33089` (Forwarded to RTO), `DSP-2026-10045` (⚠️ Overdue / Triggers Escalation) |

---

## ⚖️ Disclaimer
*This application is a prototype developed for demonstration and hackathon evaluation. No actual government portals, RTO systems, SMS gateways, or personal data are utilized. All data displayed is simulated.*
