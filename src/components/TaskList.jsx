import { useMemo, useState } from 'react';
import TaskItem from './TaskItem';

export default function TaskList({ tasks, thoughts, runStatus }) {
  const [showThoughts, setShowThoughts] = useState(false);

  const taskGroups = useMemo(() => {
    const taskArray = Object.values(tasks).sort(
      (firstTask, secondTask) => (firstTask.timestamp || 0) - (secondTask.timestamp || 0)
    );
    const groups = [];
    const processed = new Set();

    taskArray.forEach((task) => {
      if (processed.has(task.task_id)) return;

      if (task.parallel_group) {
        const groupTasks = taskArray.filter(
          (candidateTask) =>
            candidateTask.parallel_group === task.parallel_group &&
            !processed.has(candidateTask.task_id)
        );

        groupTasks.forEach((groupTask) => processed.add(groupTask.task_id));

        groups.push({
          type: 'parallel',
          group_id: task.parallel_group,
          tasks: groupTasks
        });
      } else {
        processed.add(task.task_id);
        groups.push({
          type: 'single',
          task
        });
      }
    });

    return groups;
  }, [tasks]);

  const sharedThoughts = thoughts.filter(
    (thought) => thought.task_id === 'coordinator' || thought.task_id === null
  );

  const runStateMeta = {
    running: { label: 'Live trace', tone: 'running' },
    complete: { label: 'Run complete', tone: 'complete' },
    failed: { label: 'Run failed', tone: 'failed' },
    idle: { label: 'Idle', tone: 'queued' }
  };

  const activeRunState = runStateMeta[runStatus] || runStateMeta.running;

  if (taskGroups.length === 0 && sharedThoughts.length === 0) {
    return null;
  }

  return (
    <section className="section-card">
      <div className="section-card__header">
        <div>
          <p className="eyebrow">Execution trace</p>
          <h2 className="section-card__title">Agent activity</h2>
          <p className="section-card__subtitle">
            Follow task creation, tool work, retries, and the evidence that feeds the final answer.
          </p>
        </div>

        <div className="section-card__actions">
          <span className={`tone-badge tone-badge--${activeRunState.tone}`}>
            {activeRunState.label}
          </span>

          {sharedThoughts.length > 0 && (
            <button
              onClick={() => setShowThoughts(!showThoughts)}
              className="ghost-button"
              aria-pressed={showThoughts}
            >
              <svg className="status-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              {showThoughts ? 'Hide' : 'Show'} planner notes
            </button>
          )}
        </div>
      </div>

      {showThoughts && sharedThoughts.length > 0 && (
        <div className="thought-stream">
          {sharedThoughts.map((thought, idx) => (
            <div key={idx} className="thought-note">
              <div className="thought-note__header">
                <svg className="status-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                <span>{thought.task_id === null ? 'System note' : 'Coordinator note'}</span>
              </div>
              <p>{thought.thought}</p>
            </div>
          ))}
        </div>
      )}

      <div className="task-stack">
        {taskGroups.map((group, idx) => (
          <div key={idx}>
            {group.type === 'parallel' ? (
              <div className="parallel-group">
                <div className="parallel-group__label">
                  <span className="parallel-group__bar" aria-hidden="true" />
                  <div>
                    <p className="eyebrow">Parallel execution group</p>
                    <h3 className="parallel-group__title">
                      {group.tasks.length} tasks sharing the same research wave
                    </h3>
                    <p className="parallel-group__caption">
                      These tasks were launched together, so the UI keeps them visually connected
                      without breaking the vertical timeline.
                    </p>
                  </div>
                </div>
                <div className="parallel-group__tasks">
                  {group.tasks.map((task) => (
                    <TaskItem key={task.task_id} task={task} thoughts={thoughts} />
                  ))}
                </div>
              </div>
            ) : (
              <TaskItem task={group.task} thoughts={thoughts} />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
