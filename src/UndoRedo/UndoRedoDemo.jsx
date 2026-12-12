import { useState } from 'react';
import InterviewTips from '../components/InterviewTips';

// Undo / Redo using React State (History Array + Index Pointer)
const UndoRedoDemo = () => {
  const [history, setHistory] = useState([0]);
  const [index, setIndex] = useState(0);

  const current = history[index];
  const canUndo = index > 0;
  const canRedo = index < history.length - 1;

  // Push new value and discard any stale redo branch
  const updateValue = (nextVal) => {
    const nextHistory = history.slice(0, index + 1);
    setHistory([...nextHistory, nextVal]);
    setIndex(nextHistory.length);
  };

  const undo = () => canUndo && setIndex((i) => i - 1);
  const redo = () => canRedo && setIndex((i) => i + 1);
  const reset = () => {
    setHistory([0]);
    setIndex(0);
  };

  return (
    <div className="demo-card">
      <h2 className="demo-title">React Undo / Redo State</h2>
      <p className="demo-description">
        Minimal interview-ready Undo/Redo pattern using a history array and an index pointer.
      </p>

      {/* Current Value Display */}
      <div style={{
        fontSize: '2.5rem',
        fontWeight: 'bold',
        textAlign: 'center',
        padding: '1.25rem',
        borderRadius: '8px',
        background: 'var(--bg-primary)',
        border: '1px solid var(--border)',
        color: 'var(--accent)',
        marginBottom: '1rem'
      }}>
        {current}
      </div>

      {/* Value Mutator Buttons */}
      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginBottom: '1rem' }}>
        <button className="btn btn-secondary" onClick={() => updateValue(current - 1)}>-1</button>
        <button className="btn" onClick={() => updateValue(current + 1)}>+1</button>
        <button className="btn" onClick={() => updateValue(current + 5)}>+5</button>
      </div>

      {/* Undo / Redo / Reset Controls */}
      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginBottom: '1.25rem' }}>
        <button className="btn btn-secondary" onClick={undo} disabled={!canUndo}>
          ↶ Undo
        </button>
        <button className="btn btn-secondary" onClick={redo} disabled={!canRedo}>
          ↷ Redo
        </button>
        <button className="btn btn-danger" onClick={reset}>
          Reset
        </button>
      </div>

      {/* Clickable History Stack */}
      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        {history.map((val, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`btn ${i === index ? '' : 'btn-secondary'}`}
            style={{ padding: '0.25rem 0.6rem', fontSize: '0.8rem', opacity: i > index ? 0.5 : 1 }}
          >
            {val}
          </button>
        ))}
      </div>

      <InterviewTips
        concepts={[
          'Two states: history array (snapshots) + index pointer',
          'Derived flags: canUndo = index > 0, canRedo = index < history.length - 1',
          'Branching rule: history.slice(0, index + 1) discards future redo states on new edits'
        ]}
        edgeCases={[
          'Disabling Undo at index 0 and Redo at history.length - 1',
          'Resetting both history and index together'
        ]}
      />
    </div>
  );
};

export default UndoRedoDemo;
