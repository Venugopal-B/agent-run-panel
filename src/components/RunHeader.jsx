import { useEffect, useState } from 'react';

export default function RunHeader({ query, status, startTime, taskCount, thoughtCount }) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (status !== 'running' || !startTime) return undefined;

    const interval = setInterval(() => {
      setNow(Date.now());
    }, 100);

    return () => clearInterval(interval);
  }, [status, startTime]);

  const elapsed = status === 'running' && startTime ? now - startTime : 0;

  const formatElapsed = (ms) => {
    const seconds = Math.floor(ms / 1000);
    const deciseconds = Math.floor((ms % 1000) / 100);
    return `${seconds}.${deciseconds}s`;
  };

  const statusConfig = {
    running: {
      label: 'Running',
      tone: 'running',
      detail: 'Live coordinator trace',
      icon: (
        <svg className="status-icon spin" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      )
    },
    complete: {
      label: 'Complete',
      tone: 'complete',
      detail: 'Final synthesis is ready',
      icon: (
        <svg className="status-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      )
    },
    failed: {
      label: 'Failed',
      tone: 'failed',
      detail: 'Partial results remain visible',
      icon: (
        <svg className="status-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      )
    }
  };

  const config = statusConfig[status] || statusConfig.running;

  return (
    <section className="hero-card">
      <div>
        <p className="eyebrow">Research query</p>
        <h2 className="hero-card__query">{query}</h2>
        <p className="hero-card__support">
          A live panel for analysts to follow coordinator planning, tool execution, parallel
          evidence gathering, and synthesis without reading raw logs.
        </p>

        <div className="hero-card__metrics">
          <div className="metric-chip">
            <span className="metric-chip__label">Tasks observed</span>
            <strong className="metric-chip__value">{taskCount}</strong>
          </div>

          <div className="metric-chip">
            <span className="metric-chip__label">Thoughts captured</span>
            <strong className="metric-chip__value">{thoughtCount}</strong>
          </div>

          <div className="metric-chip">
            <span className="metric-chip__label">Interaction model</span>
            <strong className="metric-chip__value">Mock event stream</strong>
          </div>
        </div>
      </div>

      <aside className={`status-panel status-panel--${config.tone}`}>
        <span className="status-panel__label">Run status</span>
        <div className={`status-pill status-pill--${config.tone}`}>
          <span>{config.icon}</span>
          <div className="status-pill__copy">
            <span className="status-pill__label">{config.label}</span>
            <span className="status-pill__note">{config.detail}</span>
          </div>
        </div>

        <div className="status-panel__stat">
          <span className="status-panel__label">Elapsed</span>
          <span className="status-panel__value">
            {status === 'running' ? formatElapsed(elapsed) : 'Run settled'}
          </span>
        </div>
      </aside>
    </section>
  );
}
