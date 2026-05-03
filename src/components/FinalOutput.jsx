export default function FinalOutput({ output }) {
  return (
    <section className="final-card">
      <div className="final-card__header">
        <span className="final-card__badge">
          <svg className="status-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          Final synthesis
        </span>

        <h2 className="final-card__title">Analysis complete</h2>
        <p className="final-card__subtitle">
          The coordinator has enough evidence to answer the query, so the synthesized output becomes
          the primary reading surface instead of another row in the task list.
        </p>
      </div>

      <div className="final-card__metrics">
        <div className="metric-chip">
          <span className="metric-chip__label">Tasks executed</span>
          <strong className="metric-chip__value">{output.task_count}</strong>
        </div>

        <div className="metric-chip">
          <span className="metric-chip__label">Run duration</span>
          <strong className="metric-chip__value">{(output.duration_ms / 1000).toFixed(1)}s</strong>
        </div>

        <div className="metric-chip">
          <span className="metric-chip__label">Citations used</span>
          <strong className="metric-chip__value">{output.citations?.length || 0}</strong>
        </div>
      </div>

      <div className="final-card__summary">
        <p>{output.summary}</p>
      </div>

      {output.citations && output.citations.length > 0 && (
        <div>
          <p className="detail-label">Sources referenced</p>
          <div className="citation-grid">
            {output.citations.map((citation, idx) => (
              <div key={idx} className="citation-card">
                <span className="citation-card__index">{idx + 1}</span>
                <div>
                  <p className="citation-card__title">{citation.title}</p>
                  <p className="citation-card__meta">
                    {citation.source}
                    {citation.page ? ` · p. ${citation.page}` : ''}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
