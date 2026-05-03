# Agent Run Panel - JcurveIQ Frontend Engineer Assessment

A real-time UI for monitoring AI research agent orchestration, built for JcurveIQ's multi-agent research pipeline.

> **Live Demo:** https://agentrunpanel.netlify.app/  
> **GitHub Repository:** https://github.com/Venugopal-B/agent-run-panel.git  
> **Submitted by:** Venugopal B  
> **Email:** venugopalb771@gmail.com

---

## Overview

This project implements an **Agent Run Panel** that visualizes a live multi-agent research workflow. Users can watch a coordinator break a query into tasks, launch agents in parallel, recover from failures, and produce a final synthesized output with citations.

### Core behaviors covered

- Live run header with query, status, and elapsed time
- Task list with agent ownership, status, tool activity, and outputs
- Parallel task grouping
- Dependency-aware task ordering
- Intermediate outputs and final outputs
- Planner and task thoughts
- `cancelled` with `reason: "sufficient_data"` shown as a positive or neutral outcome
- Retry visibility for failed -> running transitions
- Prominent final synthesis card
- Empty state when no run is active

---

## Tech Stack

- React
- Vite
- Tailwind available in the repo, with custom app styling on top
- No prebuilt UI component libraries

---

## Run Locally

```bash
git clone https://github.com/Venugopal-B/agent-run-panel.git
cd agent-run-panel
npm install
npm run dev
```

Open `http://localhost:5173`.

If PowerShell blocks `npm`, use:

```bash
npm.cmd run dev
```

---

## Fixtures

### Success run

Demonstrates:

- Sequential Apple filing fetch
- Parallel peer research wave
- Retry on `t_004`
- Smart cancellation with `sufficient_data`
- Final synthesis with citations

### Error run

Demonstrates:

- Partial execution
- In-flight tasks
- Top-level coordinator failure
- Partial results still visible in the UI

---

## Deployment

### Recommended

Use **GitHub + Netlify** for the cleanest submission flow.

1. Push the repo to GitHub
2. Import the repo into Netlify
3. Deploy with the existing `netlify.toml`
4. Share both the live URL and the repo URL

### Local production build

```bash
npm run build
```

If your environment blocks the standard Vite config loader:

```bash
npm.cmd run build:native
```

### Fastest share path

```bash
npm run build
```

Then drag the `dist` folder to:

`https://app.netlify.com/drop`

More deployment notes are in [DEPLOYMENT.md](./DEPLOYMENT.md).

---

## Project Files

- [DECISIONS.md](./DECISIONS.md): reasoning for the five intentionally ambiguous requirements
- [DEPLOYMENT.md](./DEPLOYMENT.md): deployment and sharing flow
- [SUBMISSION_NOTE.md](./SUBMISSION_NOTE.md): short submission note for the email
- [QUICKSTART.md](./QUICKSTART.md): fast local setup

---

## Design Decisions Summary

### Agent thoughts

Shown on demand so analysts can stay focused on outcomes while still having access to reasoning when needed.

### Parallel layout

Parallel tasks stay in a vertical timeline but are visually grouped so simultaneity is obvious without making the layout harder to scan.

### Partial outputs

Intermediate outputs are preserved behind expandable details, while final outputs are surfaced prominently.

### Cancelled with sufficient data

This is treated as an intelligent optimization, not a failure. The UI uses softer styling and explanatory messaging to avoid creating unnecessary alarm.

### Dependencies

Dependencies are shown as metadata instead of a graph to preserve readability and keep the focus on execution flow.

---

## Tradeoff Note

The hardest part of the state design was making the retry-to-cancel sequence feel like smart coordination rather than a broken workflow. The UI handles this by preserving status history, clearly separating failure from recovery, and framing `sufficient_data` cancellation as a deliberate decision.

If I could change the event schema, I would add a `display_status` field alongside `status` so the frontend would not have to infer presentation intent from `reason`.

---

## AI Assistance Disclosure

AI was used as an implementation accelerator for scaffolding, code iteration, and documentation support. Product decisions, UX tradeoffs, and the final behavior of the panel were directed intentionally rather than delegated blindly.

---

## Browser Support

Tested for current modern browsers:

- Chrome / Edge
- Firefox
- Safari

---

## Submission

For the assessment, the intended review flow is:

1. Open the live app
2. Run the success fixture
3. Run the error fixture
4. Read [DECISIONS.md](./DECISIONS.md)
5. Review the source on GitHub

---

**Built for JcurveIQ Frontend Engineer Assessment**  
**Time Invested:** ~7 hours focused work
