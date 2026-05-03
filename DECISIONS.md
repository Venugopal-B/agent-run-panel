# Design Decisions

This document explains the five intentionally under-specified design choices and the reasoning behind each implementation.

## 1. Agent Thoughts Display

**Decision:** Agent thoughts are shown on-demand via a toggle button, with coordinator thoughts displayed separately from task-specific thoughts.

**Reasoning:**
The primary user is a financial analyst who wants results, not a developer debugging the system. However, transparency builds trust in AI systems. The on-demand approach balances these needs:

- **Default hidden:** Keeps the interface clean and focused on execution progress and outputs
- **Easy access:** Single-click toggle makes thoughts available without cluttering the view
- **Contextual placement:** Coordinator thoughts appear at the top of the task list, while task-specific thoughts are nested within individual task details
- **Visual distinction:** Purple color coding and lightbulb icon make thoughts easily recognizable when shown

**What would make me reconsider:**
- User research showing analysts regularly need to verify reasoning before trusting outputs
- Patterns where certain thought content correlates with output quality issues
- Feedback that hidden-by-default creates an impression of opacity rather than cleanliness

## 2. Parallel Task Layout

**Decision:** Parallel tasks are grouped with a blue left border indicator, labeled "Parallel execution group (N tasks)", and displayed vertically with subtle visual grouping.

**Reasoning:**
Showing simultaneity in a vertical timeline presents an inherent visual tension. The solution chosen:

- **Visual grouping:** The left border and group label make parallelism immediately visible without requiring horizontal layout
- **Maintains chronological flow:** Events still read top-to-bottom, which matches how users expect to parse timelines
- **Scalability:** Works well for 2-10 parallel tasks without breaking layout
- **Clear semantics:** The label explicitly states "parallel execution" rather than leaving it implied

Alternative considered: Horizontal card layout for parallel groups. Rejected because it breaks the natural scroll flow and doesn't scale well on mobile or with many parallel tasks.

**What would make me reconsider:**
- More than 5-6 tasks in a parallel group (would need column layout or progressive disclosure)
- User testing showing confusion about what "parallel execution group" means
- Requests to see interleaved timing of parallel task events (would need timeline visualization)

## 3. Partial Outputs (`is_final: false`)

**Decision:** Intermediate outputs are shown in a collapsible "details" section, while final outputs are displayed prominently in the main task view.

**Reasoning:**
Partial outputs serve two purposes: showing progress and building trust. The implementation:

- **Progressive disclosure:** Keeps the main view focused on final results while making intermediate progress available
- **Visual distinction:** Blue background differentiates intermediate outputs from final (white background with quality score)
- **All intermediates preserved:** Users can see the evolution of agent thinking if they want to
- **Not distracting:** Intermediate outputs don't compete for attention with the final result

This approach assumes most users care about "did it work and what's the answer" more than "show me every intermediate step."

**What would make me reconsider:**
- Evidence that seeing intermediate outputs streaming live increases user confidence during long-running tasks
- Tasks where intermediate outputs are more meaningful than cumulative (e.g., streaming different data points vs. refining a single answer)
- Feedback that hiding intermediates makes the system feel unresponsive during long processing phases

## 4. Cancelled Status with `reason: "sufficient_data"`

**Decision:** This status is displayed with amber/yellow styling, labeled "Skipped (sufficient data)" with a forward arrow icon, and includes an explanatory message.

**Reasoning:**
This is explicitly NOT a failure—it's an intelligent optimization. The visual treatment communicates:

- **Positive/neutral framing:** Amber is warm but not alarming (vs. red/error treatment)
- **Clear labeling:** "Skipped" is more accurate than "cancelled" (which implies something went wrong)
- **Explanation visible:** The message "3 of 4 peer companies fetched. Coordinator proceeding with available data" provides context without requiring interaction
- **Distinct from failure:** Different color and icon from red/failed states

The goal is to convey "the system made a smart decision" rather than "something didn't complete."

**What would make me reconsider:**
- User feedback indicating confusion about whether the analysis is incomplete
- Cases where "sufficient data" decisions actually produce lower-quality outputs (would need to show this in the UI)
- Requests to see what would have been fetched by the cancelled task

## 5. Task Dependency Display

**Decision:** Dependencies are shown as small metadata text ("depends on: t_001, t_002") in the task header. The UI does not draw dependency graphs or visualize the resolution of dependencies.

**Reasoning:**
The synthesis task depending on `["t_001", "t_002", "t_003"]` (where `t_004` was cancelled) doesn't create confusion because:

- **Execution order is visible:** Tasks are displayed chronologically, so users see that the synthesis task spawned after its dependencies completed
- **Status is clear:** Each dependency's completion status is visible in the task list
- **Cancelled task not in list:** The coordinator already handled the cancellation by not including `t_004` in the depends_on array
- **Metadata over visualization:** Showing dependency IDs is sufficient for transparency without requiring graph rendering

This avoids the complexity of graph visualization while maintaining full transparency about execution dependencies.

**What would make me reconsider:**
- Complex multi-level dependency chains (5+ levels deep) where linear display becomes hard to follow
- User confusion about why a task started when it did
- Cases where failed/cancelled dependencies aren't properly excluded from the synthesis depends_on array
- Requests to understand critical path or what's blocking task execution
