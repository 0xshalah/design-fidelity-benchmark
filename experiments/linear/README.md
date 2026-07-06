# Linear Experiment

Benchmark how faithfully an AI code generation tool reproduces Linear's design language.

## Folder Contents

| File / Directory | Purpose |
|---|---|
| `DESIGN.md` | Visual design specification for Linear's aesthetic. This is the variable being tested. |
| `MODEL.md` | Records the AI model, provider, version, and runtime parameters used. |
| `PROMPT.md` | Exact prompt payload sent to the AI. |
| `notes.md` | Observations and qualitative notes captured during the run. |
| `results.json` | Quantitative scores following the EVALUATION rubric. |
| `screenshots/` | Full-page reference and generated screenshots. |

## Prerequisites

- Node.js 20 LTS
- npm
- An AI code generation tool (e.g. Claude, ChatGPT, Copilot)
- A screenshot of [linear.app](https://linear.app) landing page for comparison

## How to Run

### 1. Prepare the design spec

Ensure `DESIGN.md` contains the Linear design specification. This file is the **only** variable that changes between experiments.

### 2. Build the prompt

Review `shared/PROMPT.md`. It contains the exact prompt to send to the AI. For this experiment, copy it into `PROMPT.md` with any experiment-specific context appended.

### 3. Generate

Send the prompt from `PROMPT.md` to your AI tool. It will generate a complete Next.js project.

### 4. Scaffold the project

```bash
npx create-next-app@latest . --typescript --tailwind --app --src-dir=false --import-alias="@/*"
npm install lucide-react framer-motion
```

Then copy or write the AI-generated files into the project.

### 5. Run the dev server

```bash
npm run dev
```

Open `http://localhost:3000` and verify the page.

### 6. Capture

Take a full-page screenshot and save it to `screenshots/`.

### 7. Score

Evaluate the result using the rubric in `shared/EVALUATION.md` or the detailed metrics in `shared/METRICS.md`. Record scores in `results.json` and notes in `notes.md`.

## Results

Scores are tallied in `results.json`. See `../../results/leaderboard.md` for the overall ranking across all experiments.
