import { Fragment, useState } from 'react';

function getStatusMeta(status, reason) {
  if (status === 'cancelled' && reason === 'sufficient_data') {
    return {
      label: 'Skipped',
      note: 'Coordinator had enough peer data',
      tone: 'skipped',
      icon: (
        <svg className="status-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      )
    };
  }

  const statusConfig = {
    spawned: {
      label: 'Queued',
      note: 'Waiting to start',
      tone: 'queued',
      icon: (
        <svg className="status-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    running: {
      label: 'Running',
      note: 'Actively gathering evidence',
      tone: 'running',
      icon: (
        <svg className="status-icon spin" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      )
    },
    complete: {
      label: 'Complete',
      note: 'Task contributed final evidence',
      tone: 'complete',
      icon: (
        <svg className="status-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      )
    },
    failed: {
      label: 'Failed',
      note: 'Needs attention or recovery',
      tone: 'failed',
      icon: (
        <svg className="status-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    cancelled: {
      label: 'Cancelled',
      note: 'Stopped before completion',
      tone: 'queued',
      icon: (
        <svg className="status-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
        </svg>
      )
    }
  };

  return statusConfig[status] || statusConfig.spawned;
}

export default function TaskItem({ task, thoughts }) {
  const [showDetails, setShowDetails] = useState(false);

  const taskThoughts = thoughts.filter((thought) => thought.task_id === task.task_id);
  const finalOutput = task.outputs?.find((output) => output.is_final);
  const intermediateOutputs = task.outputs?.filter((output) => !output.is_final) || [];
  const statusHistory = task.status_history || [];
  const retryCount = Math.max(
    0,
    statusHistory.filter((entry) => entry.status === 'running').length - 1
  );
  const latestFailure = [...statusHistory]
    .reverse()
    .find((entry) => entry.status === 'failed' && entry.error);
  const recoveredAfterFailure =
    statusHistory.some((entry) => entry.status === 'failed') && task.status !== 'failed';
  const config = getStatusMeta(task.status, task.reason);
  const detailSectionsCount =
    (task.tool_calls?.length || 0) +
    taskThoughts.length +
    intermediateOutputs.length +
    (statusHistory.length > 1 ? 1 : 0);

  return (
    <article className={`task-card task-card--${config.tone}`}>
      <div className="task-card__surface">
        <div className="task-card__header">
          <div className="task-card__main">
            <div className="task-card__topline">
              <span className="data-chip data-chip--mono">{task.task_id}</span>
              <span className="data-chip">{task.agent}</span>
              {task.depends_on && task.depends_on.length > 0 && (
                <span className="task-chip">Depends on {task.depends_on.join(', ')}</span>
              )}
            </div>
            <h3 className="task-card__title">{task.label}</h3>

            {recoveredAfterFailure && latestFailure && (
              <p className="task-card__recovery">
                Recovered after {retryCount} {retryCount === 1 ? 'retry' : 'retries'}.
                Latest issue: {latestFailure.error}
              </p>
            )}
          </div>

          <div className={`status-pill status-pill--${config.tone}`}>
            <span>{config.icon}</span>
            <div className="status-pill__copy">
              <span className="status-pill__label">{config.label}</span>
              <span className="status-pill__note">{config.note}</span>
            </div>
          </div>
        </div>

        {task.status === 'failed' && task.error && (
          <div className="task-card__message task-card__message--failed">
            <p>{task.error}</p>
          </div>
        )}

        {task.status === 'cancelled' && task.message && (
          <div className="task-card__message task-card__message--skipped">
            <p>{task.message}</p>
          </div>
        )}

        {finalOutput && (
          <div className="output-card">
            <div className="output-card__header">
              <p className="detail-label">Final output</p>
              {finalOutput.quality_score !== null && finalOutput.quality_score !== undefined && (
                <span className="output-card__quality">
                  Quality: {(finalOutput.quality_score * 100).toFixed(0)}%
                </span>
              )}
            </div>
            <p className="output-card__text">{finalOutput.content}</p>
          </div>
        )}

        {detailSectionsCount > 0 && (
          <button onClick={() => setShowDetails(!showDetails)} className="ghost-button">
            <svg className="status-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            {showDetails ? 'Hide' : 'Show'} task details
          </button>
        )}

        {showDetails && (
          <div className="task-card__details">
            {statusHistory.length > 1 && (
              <div className="detail-block">
                <p className="detail-label">Lifecycle</p>
                <div className="lifecycle">
                  {statusHistory.map((entry, idx) => {
                    const entryMeta = getStatusMeta(entry.status, entry.reason);

                    return (
                      <Fragment key={`${entry.status}-${entry.timestamp}-${idx}`}>
                        <span className={`lifecycle__step lifecycle__step--${entryMeta.tone}`}>
                          {entryMeta.label}
                        </span>
                        {idx < statusHistory.length - 1 && (
                          <span className="lifecycle__arrow" aria-hidden="true">
                            {'->'}
                          </span>
                        )}
                      </Fragment>
                    );
                  })}
                </div>
              </div>
            )}

            {taskThoughts.map((thought, idx) => (
              <div key={idx} className="detail-block detail-block--thought">
                <p className="detail-label">Agent thought</p>
                <p className="detail-block__text">{thought.thought}</p>
              </div>
            ))}

            {intermediateOutputs.map((output, idx) => (
              <div key={idx} className="detail-block detail-block--output">
                <p className="detail-label">Intermediate output</p>
                <p className="detail-block__text">{output.content}</p>
              </div>
            ))}

            {task.tool_calls?.length > 0 && (
              <div className="activity-list">
                {task.tool_calls.map((call, idx) => (
                  <div key={idx} className="activity-card">
                    <div className="activity-card__header">
                      <svg className="status-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>{call.tool}</span>
                    </div>
                    <p className="activity-card__text">{call.input_summary}</p>
                    {call.result && (
                      <p className="activity-card__text activity-card__result">Result: {call.result}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
