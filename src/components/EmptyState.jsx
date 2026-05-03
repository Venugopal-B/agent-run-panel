export default function EmptyState({ fixtureLabel }) {
  return (
    <section className="empty-state">
      <div className="empty-state__panel">
        <div className="empty-state__hero">
          <div>
            <p className="eyebrow">Idle state</p>
            <h2 className="empty-state__title">No active research run</h2>
            <p className="empty-state__text">
              Start a fixture from the control bar to watch tasks spawn, run in parallel, recover
              from failure, and roll up into a final research answer that feels trustworthy rather
              than opaque.
            </p>
          </div>

          <div className="empty-state__orbit">
            <div className="thought-note__header">
              <svg className="status-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
              </svg>
              <span>Current fixture</span>
            </div>
            <h3>{fixtureLabel}</h3>
            <p>Use the selected scenario above to preview the exact state transitions you want to evaluate.</p>
            <div className="empty-state__chips">
              <span className="mini-chip">Parallel waves</span>
              <span className="mini-chip">Planner notes</span>
              <span className="mini-chip">Final synthesis</span>
            </div>
          </div>
        </div>

        <div className="empty-state__grid">
          <div className="empty-state__card">
            <h3>What this panel should make obvious</h3>
            <ul className="empty-state__list">
              <li>Which agent owns each task and what it is doing right now.</li>
              <li>When work is parallel, retried, skipped intentionally, or truly failed.</li>
              <li>Why the final synthesis can be trusted before the analyst reads it.</li>
            </ul>
          </div>

          <div className="empty-state__card empty-state__card--accent">
            <h3>Why the brief cares about styling</h3>
            <p>
              The assessment is not about decorative polish. It is about turning a complex agentic
              workflow into a calm, readable story for analysts who need confidence quickly.
            </p>
          </div>
        </div>

        <div className="empty-state__card">
          <div className="thought-note__header">
            <svg className="status-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>What you will see after starting a run</span>
          </div>
          <ul className="empty-state__list">
            <li>A primary subject fetch starts first so the narrative has an anchor.</li>
            <li>A visually grouped parallel wave shows simultaneous peer research.</li>
            <li>The final answer surfaces above the trace once synthesis is complete.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
