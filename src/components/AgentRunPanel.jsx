import { useEffect, useState } from 'react';
import RunHeader from './RunHeader';
import TaskList from './TaskList';
import FinalOutput from './FinalOutput';
import EmptyState from './EmptyState';

const createTaskRecord = (taskId, overrides = {}) => ({
  task_id: taskId,
  label: '',
  agent: '',
  spawned_by: null,
  parallel_group: null,
  depends_on: [],
  status: 'spawned',
  tool_calls: [],
  outputs: [],
  status_history: [],
  ...overrides
});

export default function AgentRunPanel({ eventStream, fixtureLabel }) {
  const [runData, setRunData] = useState(null);
  const [tasks, setTasks] = useState({});
  const [thoughts, setThoughts] = useState([]);
  const [finalOutput, setFinalOutput] = useState(null);
  const [runStatus, setRunStatus] = useState('idle');
  const [startTime, setStartTime] = useState(null);

  useEffect(() => {
    if (!eventStream) return undefined;

    const handleMessage = (event) => {
      const data = JSON.parse(event.data);

      switch (data.type) {
        case 'run_started':
          setRunData({
            run_id: data.run_id,
            query: data.query,
            timestamp: data.timestamp
          });
          setRunStatus('running');
          setStartTime(Date.now());
          setTasks({});
          setThoughts([]);
          setFinalOutput(null);
          break;

        case 'agent_thought':
          setThoughts((previousThoughts) => [
            ...previousThoughts,
            {
              task_id: data.task_id,
              thought: data.thought,
              timestamp: data.timestamp
            }
          ]);
          break;

        case 'task_spawned':
          setTasks((previousTasks) => {
            const existingTask = previousTasks[data.task_id] ?? createTaskRecord(data.task_id);

            return {
              ...previousTasks,
              [data.task_id]: {
                ...existingTask,
                label: data.label,
                agent: data.agent,
                spawned_by: data.spawned_by,
                parallel_group: data.parallel_group,
                depends_on: data.depends_on,
                status: 'spawned',
                timestamp: data.timestamp,
                status_history:
                  existingTask.status_history.length > 0
                    ? existingTask.status_history
                    : [
                        {
                          status: 'spawned',
                          timestamp: data.timestamp,
                          reason: null,
                          message: null,
                          error: null
                        }
                      ]
              }
            };
          });
          break;

        case 'task_update':
          setTasks((previousTasks) => {
            const task = previousTasks[data.task_id] ?? createTaskRecord(data.task_id);

            return {
              ...previousTasks,
              [data.task_id]: {
                ...task,
                status: data.status,
                error: data.error ?? null,
                reason: data.reason ?? null,
                message: data.message ?? null,
                updated_at: data.timestamp,
                status_history: [
                  ...task.status_history,
                  {
                    status: data.status,
                    error: data.error ?? null,
                    reason: data.reason ?? null,
                    message: data.message ?? null,
                    timestamp: data.timestamp
                  }
                ]
              }
            };
          });
          break;

        case 'tool_call':
          setTasks((previousTasks) => {
            const task = previousTasks[data.task_id] ?? createTaskRecord(data.task_id);

            return {
              ...previousTasks,
              [data.task_id]: {
                ...task,
                tool_calls: [
                  ...(task.tool_calls || []),
                  {
                    tool: data.tool,
                    input_summary: data.input_summary,
                    timestamp: data.timestamp,
                    result: null
                  }
                ]
              }
            };
          });
          break;

        case 'tool_result':
          setTasks((previousTasks) => {
            const task = previousTasks[data.task_id] ?? createTaskRecord(data.task_id);
            const updatedToolCalls = [...(task.tool_calls || [])];
            const lastCallIndex = updatedToolCalls.length - 1;

            if (lastCallIndex >= 0) {
              updatedToolCalls[lastCallIndex] = {
                ...updatedToolCalls[lastCallIndex],
                result: data.output_summary,
                result_timestamp: data.timestamp
              };
            }

            return {
              ...previousTasks,
              [data.task_id]: {
                ...task,
                tool_calls: updatedToolCalls
              }
            };
          });
          break;

        case 'partial_output':
          setTasks((previousTasks) => {
            const task = previousTasks[data.task_id] ?? createTaskRecord(data.task_id);

            return {
              ...previousTasks,
              [data.task_id]: {
                ...task,
                outputs: [
                  ...(task.outputs || []),
                  {
                    content: data.content,
                    is_final: data.is_final,
                    quality_score: data.quality_score,
                    timestamp: data.timestamp
                  }
                ]
              }
            };
          });
          break;

        case 'run_complete':
          setRunStatus('complete');
          setFinalOutput({
            summary: data.output.summary,
            citations: data.output.citations,
            duration_ms: data.duration_ms,
            task_count: data.task_count
          });
          break;

        case 'run_error':
          setRunStatus('failed');
          setFinalOutput({
            error: data.message,
            timestamp: data.timestamp
          });
          break;

        default:
          break;
      }
    };

    eventStream.addEventListener('message', handleMessage);

    return () => {
      eventStream.removeEventListener('message', handleMessage);
    };
  }, [eventStream]);

  if (!runData && runStatus === 'idle') {
    return (
      <main className="panel-shell">
        <EmptyState fixtureLabel={fixtureLabel} />
      </main>
    );
  }

  const taskCount = Object.keys(tasks).length;

  return (
    <main className="panel-shell">
      <div className="panel-stack">
        <RunHeader
          query={runData?.query}
          status={runStatus}
          startTime={startTime}
          taskCount={taskCount}
          thoughtCount={thoughts.length}
        />

        {finalOutput && runStatus === 'complete' && <FinalOutput output={finalOutput} />}

        {finalOutput?.error && runStatus === 'failed' && (
          <section className="alert-card alert-card--error">
            <div className="alert-card__header">
              <svg className="status-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <div>
                <h3 className="alert-card__title">Run failed</h3>
                <p className="alert-card__text">{finalOutput.error}</p>
              </div>
            </div>
          </section>
        )}

        <TaskList tasks={tasks} thoughts={thoughts} runStatus={runStatus} />
      </div>
    </main>
  );
}
