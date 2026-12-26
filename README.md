# Prompt Engineering & Testing Toolkit

![Prompt Engineering & Testing Toolkit Preview](./assets/preview.svg)

> **AI Engineering (MINOR PROJECT 03)** · Part of the [BHOWMAVERSE](https://github.com/bhowmay-tech/bhowmaverse) Project Ecosystem by **Gagan Sai Sarva Bhowma**.

## Problem Statement

Prompt iterations are often ad-hoc and unmeasured, making it difficult to compare clarity, constraints, and token cost.

## Solution

Compiles {{variable}} templates, estimates token counts and API cost, scores prompts across 5 quality dimensions (role, task clarity, constraints, output format, examples), and compares variants side by side.

## Key Features

- Dynamic {{variable}} interpolation & validation
- Token estimator & approximate cost breakdown
- 5-axis deterministic prompt quality rubric (0-100)
- Side-by-side Variant A vs Variant B comparison
- Actionable improvement checklist

## Architecture

```mermaid
flowchart LR
  UI["Interactive Web UI (HTML/CSS/JS)"] --> API["Node.js REST API (server.mjs)"]
  API --> ENGINE["Core Engine (src/engine.mjs)"]
  ENGINE --> DEMO["Deterministic Local Demo / Algorithmic Mode"]
  ENGINE -. Optional env key .-> EXT["External AI API (Optional)"]
```

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for module responsibilities and extension points.

## Tech Stack

- **Node.js**
- **Prompt Evaluation**
- **Template Engine**
- **REST API**
- **HTML/CSS/JS**

## Getting Started

### Prerequisites
- Node.js **18+** (zero external npm install required — runs natively using Node built-ins)

### Installation & Run

```bash
git clone https://github.com/bhowmay-tech/prompt-engineering-toolkit.git
cd prompt-engineering-toolkit
cp .env.example .env   # optional — demo/algorithmic mode works out of the box
npm start
```

Open **http://localhost:4103** in your browser.

### Run Automated Tests

```bash
npm test
```

## Environment Variables (Optional)

| Variable | Description | Default |
|---|---|---|
| `PORT` | HTTP server port | `4103` |
| `AI_API_KEY` | Optional external AI API key for enhanced synthesis | _(not set — local engine active)_ |

> Never commit `.env` files or API keys.

## License

MIT License — see [LICENSE](./LICENSE).
