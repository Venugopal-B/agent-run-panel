# Quick Start Guide

## Get Running in 2 Minutes

### Step 1: Extract the Archive

```bash
tar -xzf agent-run-panel.tar.gz
cd agent-run-panel
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Run Development Server

```bash
npm run dev
```

The app will open at `http://localhost:5173`

### Step 4: Test the Interface

1. Click **"Start Run"** button (Success Run is selected by default)
2. Watch the agent orchestration unfold over ~21 seconds
3. See:
   - Sequential task (Apple fetch)
   - Parallel group (3 peer companies)
   - Retry sequence on t_004
   - Smart cancellation when sufficient data obtained
   - Final synthesis with citations

4. Try the Error Run:
   - Select "Error Run" from dropdown
   - Click "Start Run"
   - Watch partial execution ending in coordinator error

### Step 5: Explore Features

- **Toggle coordinator thoughts**: Click "Show coordinator thoughts" in task list
- **Expand task details**: Click "Show details" on any task to see:
  - Tool calls and results
  - Agent thoughts (task-specific)
  - Intermediate outputs
- **Dark mode**: Automatically follows your system preference

## Deploy to Web (Optional)

### Fastest Method: Netlify Drop

```bash
npm run build
```

If PowerShell blocks `npm`, use:

```bash
npm.cmd run build
```

If Vite config loading is restricted in your environment, use:

```bash
npm.cmd run build:native
```

Then drag the `dist` folder to: https://app.netlify.com/drop

Your site will be live instantly with a public URL.

See `DEPLOYMENT.md` for the full deployment and sharing flow.

## File Structure Overview

```
src/
├── components/
│   ├── AgentRunPanel.jsx    # Main container
│   ├── RunHeader.jsx         # Query + status
│   ├── TaskList.jsx          # Task grouping logic
│   ├── TaskItem.jsx          # Individual task display
│   ├── FinalOutput.jsx       # Synthesis results
│   └── EmptyState.jsx        # Idle state
├── mock/
│   ├── MockEventStream.js    # Event emitter with timing
│   └── fixtures/
│       ├── run_success.json  # Complete run
│       └── run_error.json    # Failed run
└── App.jsx                   # Root with controls
```

## Key Documentation

- **README.md**: Full project documentation
- **DECISIONS.md**: Design decisions for 5 ambiguous requirements
- **DEPLOYMENT.md**: Hosting options and instructions
- **SUBMISSION_NOTE.md**: Required submission paragraph

## Troubleshooting

**Port 5173 already in use?**
```bash
# Kill existing process
lsof -ti:5173 | xargs kill -9

# Or use different port
npm run dev -- --port 3000
```

**Build fails?**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

**Dark mode not working?**

Dark mode follows system preference. On macOS/Linux:
- macOS: System Preferences → General → Appearance
- Linux: Depends on desktop environment

To force dark mode, modify `tailwind.config.js`:
```javascript
darkMode: 'class', // instead of 'media'
```

Then add `class="dark"` to `<html>` tag in `index.html`.

## What to Look For

### Parallel Task Visualization
Tasks `t_002`, `t_003`, `t_004` spawn together with a blue left border and "Parallel execution group" label.

### Retry Sequence
Task `t_004` goes through: running → failed → running → cancelled. The cancelled state shows in amber with "Skipped (sufficient data)" label.

### Progressive Disclosure
- Coordinator thoughts: Hidden by default, toggle to show
- Task details: Collapsed by default, expand per task
- Intermediate outputs: Nested in details section

### Final Output Emphasis
The green gradient card with synthesis results is the visual focal point when run completes.

## Next Steps

1. Review design decisions in `DECISIONS.md`
2. Read full documentation in `README.md`
3. Deploy to web using `DEPLOYMENT.md`
4. Submit with `SUBMISSION_NOTE.md`

## Questions?

Check the main README.md for:
- Known gaps and future work
- Technology stack details
- Browser compatibility
- Feature descriptions
