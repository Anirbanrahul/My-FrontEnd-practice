import React, { useState } from 'react';
import VsCodeCodeBlock from '../../components/VsCodeCodeBlock';

const JsCodeView = ({ problem }) => {
  const [copied, setCopied] = useState(false);

  if (!problem) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(problem.jsCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="dsa-code-container">
      <div className="dsa-code-header">
        <span>💻 Optimal JavaScript Solution</span>
        <button className="dsa-copy-btn" onClick={handleCopy}>
          {copied ? '✓ Copied!' : '📋 Copy Code'}
        </button>
      </div>

      <VsCodeCodeBlock code={problem.jsCode} maxHeight="520px" />

      <div className="dsa-complexity-footer">
        <div><strong>Time:</strong> {problem.timeComplexity}</div>
        <div><strong>Space:</strong> {problem.spaceComplexity}</div>
      </div>
    </div>
  );
};

export default JsCodeView;
