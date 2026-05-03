# Agent Run Panel - JcurveIQ Frontend Engineer Assessment

A real-time UI for monitoring AI research agent orchestration, built for JcurveIQ's multi-agent research pipeline.

> **Live Demo:** Replace with your deployed URL before sharing  
> **GitHub Repository:** Replace with your public repo URL  
> **Submitted by:** Replace with your name  
> **Email:** Replace with your email

---

## 📋 Table of Contents

- [Overview](#overview)
- [Quick Start](#quick-start)
- [Live Deployment](#live-deployment)
- [Features](#features)
- [Design Decisions](#design-decisions)
- [Tradeoffs & What I'd Change](#tradeoffs--what-id-change)
- [Technical Stack](#technical-stack)
- [AI Assistance Disclosure](#ai-assistance-disclosure)
- [Submission Requirements](#submission-requirements)

---

## Overview

This project implements an **Agent Run Panel** that visualizes JcurveIQ's multi-agent research orchestration in real-time. Users can watch as a coordinator agent breaks down research queries, spawns specialized agents in parallel, handles failures/retries, and synthesizes final outputs with citations.

**Key Capabilities:**
- Real-time task execution monitoring
- Parallel task visualization
- Intelligent retry and cancellation handling
- Progressive disclosure of agent reasoning
- Citation-backed final outputs

---

## Quick Start

### Local Development

```bash
# 1. Clone the repository
git clone [your-repo-url]
cd agent-run-panel

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Visit `http://localhost:5173`

### Testing the Interface

1. Click **"Start Run"** button (Success Run selected by default)
2. Watch the ~21-second agent orchestration unfold
3. Try both fixtures:
   - **Success Run**: Complete execution with parallel tasks, retry, smart cancellation
   - **Error Run**: Partial execution ending in coordinator failure

---

## Live Deployment

### Recommended Submission Setup

For this assessment, the cleanest sharing setup is:

1. Push the code to GitHub
2. Deploy the app on Netlify
3. Add both links at the top of this README

### Netlify

```bash
npm install
npm run build
```

If your local Windows environment blocks the normal build path, use:

```bash
npm.cmd run build:native
```

Then either:

1. Drag the `dist` folder to `https://app.netlify.com/drop`, or
2. Import the GitHub repo into Netlify for automatic deploys

### Vercel

Push to GitHub, import the repo into Vercel, and deploy with the detected Vite settings.

### More Hosting Notes

See [DEPLOYMENT.md](./DEPLOYMENT.md) for:

- GitHub + Netlify step-by-step setup
- Vercel setup
- GitHub Pages notes
- Sharing checklist
- Windows/PowerShell build workarounds

---

## Features

### ✅ Core Requirements (All Implemented)

1. **Run Header**
   - Original query display
   - Live status indicator (running/complete/failed)
   - Elapsed time counter

2. **Task List**
   - Task label, agent, and status
   - Tool calls with input/output summaries
   - Progressive outputs (intermediate + final)
   - Quality scores on final outputs

3. **Parallel Task Grouping**
   - Visual distinction with blue left border
   - "Parallel execution group (N tasks)" label
   - Maintains chronological flow in vertical layout

4. **Task Dependencies**
   - Displayed as metadata: "depends on: t_001, t_002, t_003"
   - Execution order visible through chronological display
   - No graph visualization (explained in DECISIONS.md)

5. **Partial Outputs**
   - Intermediate outputs in collapsible details section
   - Final outputs prominently displayed in main view
   - All intermediates preserved for transparency

6. **Agent Thoughts**
   - On-demand toggle for coordinator thoughts
   - Task-specific thoughts in expandable details
   - Balances transparency with clean interface

7. **Cancelled with sufficient_data**
   - Amber styling (positive/neutral framing)
   - Label: "Skipped (sufficient data)"
   - Explanatory message visible
   - Distinct from error states

8. **Failure & Retry**
   - Demonstrates t_004: running → failed → running → cancelled
   - Error messages shown inline
   - Visual distinction between permanent failure and recovery

9. **Final Output**
   - Prominent green gradient card
   - Summary, citations, task count, duration
   - Clear visual hierarchy as "the answer"

10. **Empty State**
    - Helpful guidance when no run is active
    - Explains what users will see

### 🎨 Additional Polish

- Dark mode support (follows system preference)
- Responsive layout
- Smooth status transitions
- Accessible color contrast
- Loading states with realistic timing

---

## Design Decisions

See [`DECISIONS.md`](./DECISIONS.md) for detailed explanations. Summary:

### 1. Agent Thoughts: On-Demand Toggle
**Why:** Financial analysts want results, not debug logs. Hidden by default keeps interface clean, but easily accessible builds trust without clutter.

### 2. Parallel Layout: Vertical with Visual Grouping
**Why:** Blue left border + label shows simultaneity without breaking timeline flow. Scalable and mobile-friendly.

### 3. Partial Outputs: Progressive Disclosure
**Why:** Intermediates in collapsible details, finals prominent. Preserves transparency without overwhelming main view.

### 4. Cancelled (sufficient_data): Positive Framing
**Why:** This is intelligent optimization, not failure. Amber color, "Skipped" label, forward arrow icon, and explanatory message convey smart decision-making.

### 5. Dependencies: Metadata Text
**Why:** Simple "depends on" text sufficient for transparency. Chronological display shows execution order without graph complexity.

---

## Tradeoffs & What I'd Change

### Hardest Challenge: Retry → Cancel Transition Legibility

The most difficult aspect was making the state sequence `running → failed → running → cancelled (sufficient_data)` feel like intelligent optimization rather than cascading failures.

**The Problem:**  
Visually, this looks like "tried, broke, tried again, gave up" — which reads as failure. But semantically, it's "hit rate limit, retried, then coordinator realized it had enough data from other tasks and made a smart decision to stop."

**My Solution:**
- Amber styling (warm, not alarming)
- Label: "Skipped (sufficient data)" not "Cancelled"
- Prominent message: "3 of 4 peers fetched. Coordinator proceeding with available data."
- Forward arrow icon (→) suggesting progress, not blockage

**What I'd Change in the Event Schema:**

Add a `display_status` field alongside `status`:

```json
{
  "status": "cancelled",
  "display_status": "skipped_sufficient_data",
  "reason": "sufficient_data"
}
```

**Why:** The current `status` field conflates system lifecycle with UI presentation. `cancelled` can mean:
- User-initiated stop (negative)
- Timeout/error (negative)
- Intelligent early termination (positive)
- Dependency became irrelevant (neutral)

A backend-provided `display_status` makes intent explicit, ensures consistent UX across implementations, and reduces frontend complexity.

### Other Tradeoffs

**What I Built:**
- Vertical task list (scales infinitely, works on mobile)
- On-demand thoughts (clean default, accessible for power users)
- Single-column layout (simple, fast to build)

**What I'd Add with More Time:**
- Timeline visualization (Gantt chart showing parallel execution)
- Auto-scroll to new tasks with lock/unlock toggle
- Search/filter by task status or agent type
- Export run summary to JSON/PDF
- Virtualized task list for 50+ task runs
- Collapsible completed sections
- Mobile-specific layout optimizations
- Full accessibility audit (ARIA labels, keyboard nav)

---

## Technical Stack

- **React 18** - Functional components with hooks
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **No UI libraries** - Custom components per requirements (no shadcn, MUI, Ant Design)

**Key Techniques:**
- State management with `useState`, `useEffect`, `useRef`
- Event-driven architecture (mock event stream)
- Progressive disclosure patterns
- Semantic status handling
- Realistic timing simulation

---

## AI Assistance Disclosure

**AI Tools Used:** Claude (Anthropic)

**How AI Was Used:**
- Initial project scaffolding and boilerplate setup
- Component structure and React hooks implementation
- Tailwind CSS styling and responsive design
- Mock event stream timing logic
- Fixture data generation following specification
- Documentation writing and refinement

**My Original Contributions:**
- All design decisions for the 5 ambiguous requirements
- UX/UI reasoning for status states and visual hierarchy
- Information architecture (what to show, hide, or disclose progressively)
- Tradeoff analysis and schema improvement recommendations
- Parallel task grouping visualization approach
- Final output presentation strategy

**Development Approach:**
I used AI as a coding accelerator to implement the design vision I defined. All product decisions, UX reasoning, and architectural choices are my own. The AI helped me write cleaner React code faster and catch edge cases in state management, but didn't make the core design decisions documented in DECISIONS.md.

---

## Submission Requirements

### ✅ Checklist

- [x] React + Tailwind CSS + Vite stack
- [x] No pre-built UI libraries
- [x] Mock event stream with realistic timing
- [x] Success fixture (complete run)
- [x] Error fixture (partial run with failure)
- [x] All 10 core features implemented
- [x] DECISIONS.md with 5 design rationales
- [x] README with deployment instructions
- [x] AI assistance disclosed
- [x] Tradeoffs paragraph included

### 📧 Submission Email Template

**To:** hello@jcurveiq.com, ns114046@gmail.com  
**Subject:** Frontend Developer Screening – [Your Name]

**Email Body:**

```
Hi JcurveIQ Team,

Please find my submission for the Frontend Engineer take-home assessment:

GitHub Repository: [your-repo-url]
Live Demo: [your-deployed-url]

Tradeoffs Made:
The hardest challenge was making the retry→cancel transition legible without creating alarm. The state sequence running→failed→running→cancelled looks like cascading failures, but with reason: "sufficient_data" it's actually intelligent optimization. I used amber styling, "Skipped" labeling, and explanatory messaging to convey this was a smart coordinator decision, not an error.

I'd change the event schema to add a display_status field alongside status to separate system lifecycle from UI presentation, making backend intent explicit and ensuring consistent UX.

AI Assistance:
I used Claude (Anthropic) for code implementation and documentation. All design decisions, UX reasoning, and product choices are my own original work.

Resume: [Attached]
Prior React Projects: [List 1-2 with links]

Best regards,
[Your Name]
[Your Email]
[Your Phone]
```

---

## Project Structure

```
src/
├── components/
│   ├── AgentRunPanel.jsx    # Main container component
│   ├── RunHeader.jsx         # Query and status display
│   ├── TaskList.jsx          # Task grouping and layout
│   ├── TaskItem.jsx          # Individual task rendering
│   ├── FinalOutput.jsx       # Synthesis results display
│   └── EmptyState.jsx        # Idle state UI
├── mock/
│   ├── MockEventStream.js    # Event emitter with timing
│   └── fixtures/
│       ├── run_success.json  # Complete run fixture
│       └── run_error.json    # Failed run fixture
├── App.jsx                   # Root component with controls
├── index.css                 # Tailwind directives
└── main.jsx                  # React entry point
```

---

## Fixture Details

### Success Fixture (`run_success.json`)
- **Events:** 50+
- **Duration:** ~21 seconds
- **Demonstrates:**
  - Sequential task (Apple data fetch)
  - Parallel group (3 peer companies)
  - Retry sequence (t_004: failed → retry → cancelled)
  - Smart cancellation with sufficient_data
  - Synthesis with dependencies
  - Complete output with citations

### Error Fixture (`run_error.json`)
- **Events:** 15
- **Duration:** ~12 seconds
- **Demonstrates:**
  - Partial execution
  - Tasks in various states (complete, running, never started)
  - Run error during active tasks
  - Error message handling

---

## Browser Support

Tested and verified in:
- Chrome/Edge 120+
- Firefox 120+
- Safari 17+

---

## License

MIT

---

## Contact

For questions about this submission:
- **Email:** [Your Email]
- **GitHub:** [Your GitHub Profile]
- **LinkedIn:** [Your LinkedIn]

---

**Built for JcurveIQ Frontend Engineer Assessment**  
**Submission Date:** [Today's Date]  
**Time Invested:** ~7 hours focused work
