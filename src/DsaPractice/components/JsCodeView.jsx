import React, { useState } from 'react';
import VsCodeCodeBlock from '../../components/VsCodeCodeBlock';

const JsCodeView = ({ problem }) => {
  const [copiedIndex, setCopiedIndex] = useState(null);

  if (!problem) return null;

  const solutions = [
    {
      title: '💻 Solution 1: Optimal ES6+',
      code: problem.jsCode,
      timeComplexity: problem.timeComplexity,
      spaceComplexity: problem.spaceComplexity
    },
    ...(problem.alternativeSolutions || [])
  ];

  const handleCopy = (code, idx) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="dsa-solutions-stack">
      {solutions.map((sol, idx) => (
        <div key={idx} className="dsa-code-container">
          <div className="dsa-code-header">
            <span>{sol.title}</span>
            <button className="dsa-copy-btn" onClick={() => handleCopy(sol.code, idx)}>
              {copiedIndex === idx ? '✓ Copied!' : '📋 Copy Code'}
            </button>
          </div>

          <VsCodeCodeBlock code={sol.code} maxHeight="520px" />

          <div className="dsa-complexity-footer">
            <div><strong>Time:</strong> {sol.timeComplexity}</div>
            <div><strong>Space:</strong> {sol.spaceComplexity}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default JsCodeView;
