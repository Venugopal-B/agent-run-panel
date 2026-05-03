import { useEffect, useRef, useState } from 'react';
import AgentRunPanel from './components/AgentRunPanel';
import { MockEventStream } from './mock/MockEventStream';
import successFixture from './mock/fixtures/run_success.json';
import errorFixture from './mock/fixtures/run_error.json';

function App() {
  const [currentFixture, setCurrentFixture] = useState('success');
  const [eventStream, setEventStream] = useState(null);
  const streamRef = useRef(null);
  const fixtureConfig = {
    success: {
      title: 'Success run',
      description:
        'Sequential filing fetch, a parallel peer wave, a retry, and a final synthesis with citations.'
    },
    error: {
      title: 'Coordinator failure',
      description:
        'Partial task progress followed by a top-level run error so analysts can inspect incomplete work safely.'
    }
  };

  const startRun = (fixtureName) => {
    if (streamRef.current) {
      streamRef.current.stop();
    }

    const stream = new MockEventStream();
    streamRef.current = stream;
    setEventStream(stream);

    const fixture = fixtureName === 'success' ? successFixture : errorFixture;
    setTimeout(() => {
      stream.start(fixture);
    }, 100);
  };

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.close();
      }
    };
  }, []);

  const activeFixture = fixtureConfig[currentFixture];

  return (
    <div className="app-shell">
      <header className="command-bar">
        <div className="command-bar__panel">
          <div className="command-bar__inner">
            <div>
              <p className="eyebrow">JcurveIQ Frontend Assessment</p>
              <div className="command-bar__heading">
                <h1 className="command-bar__title">Agent Run Panel</h1>
                <span className="scenario-pill">Mock live stream</span>
              </div>
              <p className="command-bar__subtitle">
                Make coordinator planning, parallel research, recoverable failures, and final
                synthesis readable to a non-technical analyst in real time.
              </p>
            </div>

            <div className="command-bar__controls">
              <label className="control-group">
                <span className="control-label">Fixture</span>
                <select
                  value={currentFixture}
                  onChange={(event) => setCurrentFixture(event.target.value)}
                  className="fixture-select"
                >
                  <option value="success">Success run</option>
                  <option value="error">Error run</option>
                </select>
              </label>

              <button onClick={() => startRun(currentFixture)} className="run-button">
                <svg className="status-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Start run
              </button>
            </div>
          </div>

          <div className="command-bar__meta">
            <div className="meta-card">
              <span className="meta-card__label">Selected fixture</span>
              <strong>{activeFixture.title}</strong>
            </div>
            <div className="meta-card">
              <span className="meta-card__label">What it demonstrates</span>
              <p>{activeFixture.description}</p>
            </div>
            <div className="meta-card">
              <span className="meta-card__label">Assessment focus</span>
              <p>Trustworthy state transitions, clear hierarchy, and legible parallel work.</p>
            </div>
          </div>
        </div>
      </header>

      <AgentRunPanel eventStream={eventStream} fixtureLabel={activeFixture.title} />
    </div>
  );
}

export default App;
