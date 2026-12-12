import React, { useState } from 'react';
import VsCodeCodeBlock from '../components/VsCodeCodeBlock';

const CodeViewer = ({ item }) => {
  if (!item || !item.files || item.files.length === 0) {
    return <div className="code-viewer-empty">Select a component to inspect its code.</div>;
  }

  const [activeFileIndex, setActiveFileIndex] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [copied, setCopied] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);

  const activeFile = item.files[activeFileIndex] || item.files[0];
  const rawCode = activeFile.code || '';

  const copyToClipboard = () => {
    navigator.clipboard.writeText(rawCode).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(err => console.error('Failed to copy code: ', err));
  };

  return (
    <div className="code-viewer-card">
      {/* Code Header Bar */}
      <div className="code-viewer-header">
        <div className="code-file-tabs">
          {item.files.map((file, index) => (
            <button
              key={file.name}
              className={`file-tab-btn ${index === activeFileIndex ? 'active' : ''}`}
              onClick={() => setActiveFileIndex(index)}
            >
              📄 {file.name}
            </button>
          ))}
        </div>

        <div className="code-viewer-actions">
          <input
            type="text"
            className="code-search-input"
            placeholder="🔍 Search lines in code..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <button className="copy-code-btn" onClick={copyToClipboard}>
            {copied ? '✓ Copied!' : '📋 Copy Code'}
          </button>

          <button className="expand-code-btn" onClick={() => setIsExpanded(!isExpanded)}>
            {isExpanded ? '▲ Collapse' : '▼ Expand'}
          </button>
        </div>
      </div>

      {/* Code Content Area */}
      {isExpanded && (
        <div className="code-viewer-body" style={{ padding: 0 }}>
          <VsCodeCodeBlock code={rawCode} searchTerm={searchTerm} maxHeight="550px" />
        </div>
      )}

      {/* Technical Highlights / Interview Takeaways */}
      {item.interviewNotes && item.interviewNotes.length > 0 && (
        <div className="interview-notes-box">
          <div className="notes-header">
            <span>💡 Technical Interview Takeaways & Key Concepts</span>
          </div>
          <ul className="notes-list">
            {item.interviewNotes.map((note, idx) => (
              <li key={idx}>🔹 {note}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default CodeViewer;
