/* eslint-disable react/prop-types */
import { useState, useMemo, useEffect } from 'react';
import './VsCodeCodeBlock.css';

const TOKEN_REGEX =
  /(\/\/.*$|\/\*[\s\S]*?\*\/)|('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`)|(<\/?[A-Za-z][A-Za-z0-9.]*|\/>)|\b(import|export|from|default|return|if|else|for|while|switch|case|break|continue|try|catch|finally|throw|async|await|yield)\b|\b(const|let|var|function|class|extends|new|this|super|typeof|instanceof|in|of|true|false|null|undefined|void|delete)\b|\b(\d+(?:\.\d+)?)\b|\b([A-Za-z_$][\w$]*)(?=\s*\()|\b([A-Za-z_$][\w$]*)\b|([{}()[\].,:;+\-*/=<>!&|?]+)/g;

function tokenizeLine(line) {
  if (!line) return ' ';
  const tokens = [];
  let lastIndex = 0;
  let match;
  TOKEN_REGEX.lastIndex = 0;

  while ((match = TOKEN_REGEX.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(line.slice(lastIndex, match.index));
    }

    const [
      full,
      comment,
      str,
      jsxTag,
      ctrlKw,
      storageKw,
      num,
      fnName,
      ident,
      punct,
    ] = match;

    let cls = '';
    if (comment) cls = 'vs-comment';
    else if (str) cls = 'vs-string';
    else if (jsxTag) {
      const tagName = jsxTag.replace(/^<\/?/, '');
      cls = /^[A-Z]/.test(tagName) ? 'vs-component' : 'vs-tag';
    } else if (ctrlKw) cls = 'vs-keyword-ctrl';
    else if (storageKw) cls = 'vs-keyword';
    else if (num) cls = 'vs-number';
    else if (fnName) cls = 'vs-function';
    else if (ident) cls = /^[A-Z]/.test(ident) ? 'vs-component' : 'vs-ident';
    else if (punct) cls = 'vs-punct';

    tokens.push(
      cls ? (
        <span key={`${match.index}-${full}`} className={cls}>
          {full}
        </span>
      ) : (
        full
      )
    );
    lastIndex = match.index + full.length;
  }

  if (lastIndex < line.length) {
    tokens.push(line.slice(lastIndex));
  }
  return tokens;
}

// Detect foldable { ... } and multi-line ( ... ) blocks while ignoring strings/comments
function computeFoldRanges(lines) {
  const ranges = {}
  const stack = [];
  let inBlockComment = false;

  lines.forEach((line, lineIdx) => {
    let quote = null;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      const next = line[i + 1];

      if (inBlockComment) {
        if (ch === '*' && next === '/') {
          inBlockComment = false;
          i++;
        }
        continue;
      }

      if (quote) {
        if (ch === '\\') {
          i++;
        } else if (ch === quote) {
          quote = null;
        }
        continue;
      }

      if (ch === '/' && next === '/') break;
      if (ch === '/' && next === '*') {
        inBlockComment = true;
        i++;
        continue;
      }

      if (ch === "'" || ch === '"' || ch === '`') {
        quote = ch;
        continue;
      }

      if (ch === '{' || ch === '(') {
        stack.push({ char: ch, lineIdx });
      } else if (ch === '}' || ch === ')') {
        const expected = ch === '}' ? '{' : '(';
        for (let s = stack.length - 1; s >= 0; s--) {
          if (stack[s].char === expected) {
            const open = stack.splice(s, 1)[0];
            if (lineIdx - open.lineIdx >= 2 && ranges[open.lineIdx] === undefined) {
              ranges[open.lineIdx] = lineIdx;
            }
            break;
          }
        }
      }
    }
  });

  return ranges;
}

function getVisibleLines(lineCount, foldedStarts, foldRanges) {
  const visible = [];
  for (let i = 0; i < lineCount; i++) {
    visible.push(i);
    if (foldedStarts[i] && foldRanges[i] !== undefined) {
      i = foldRanges[i] - 1;
    }
  }
  return visible;
}

function VsCodeCodeBlock({ code = '', searchTerm = '', maxHeight, showFoldToolbar = true }) {
  const lines = useMemo(() => (code || '').split('\n'), [code]);
  const foldRanges = useMemo(() => computeFoldRanges(lines), [lines]);
  const [foldedStarts, setFoldedStarts] = useState({});

  // Reset folded state when code changes
  useEffect(() => {
    setFoldedStarts({});
  }, [code]);

  const toggleFold = (lineIdx) => {
    setFoldedStarts((prev) => ({
      ...prev,
      [lineIdx]: !prev[lineIdx],
    }));
  }

  const foldAll = () => {
    const next = {}
    Object.keys(foldRanges).forEach((k) => {
      next[k] = true;
    });
    setFoldedStarts(next);
  }

  const unfoldAll = () => setFoldedStarts({});

  const hasFoldables = Object.keys(foldRanges).length > 0;
  const isAnyFolded = Object.values(foldedStarts).some(Boolean);

  const visibleLines = useMemo(
    () => getVisibleLines(lines.length, foldedStarts, foldRanges),
    [lines.length, foldedStarts, foldRanges]
  );

  return (
    <div className="vs-editor" style={maxHeight ? { maxHeight } : undefined}>
      {showFoldToolbar && hasFoldables && (
        <div className="vs-editor-toolbar">
          <button type="button" className="vs-fold-action-btn" onClick={foldAll}>
            ⊟ Fold Functions / Blocks
          </button>
          {isAnyFolded && (
            <button type="button" className="vs-fold-action-btn" onClick={unfoldAll}>
              ⊞ Unfold All
            </button>
          )}
        </div>
      )}

      <div className="vs-code-body">
        {visibleLines.map((lineIdx) => {
          const line = lines[lineIdx];
          const foldEnd = foldRanges[lineIdx];
          const isFoldable = foldEnd !== undefined;
          const isFolded = Boolean(foldedStarts[lineIdx]);
          const isMatch =
            searchTerm && line.toLowerCase().includes(searchTerm.toLowerCase());

          return (
            <div
              key={lineIdx}
              className={`vs-code-line ${isMatch ? 'vs-highlight-search' : ''}`}
            >
              <span className="vs-gutter">
                <span className="vs-line-num">{lineIdx + 1}</span>
                {isFoldable ? (
                  <button
                    type="button"
                    className="vs-fold-toggle"
                    onClick={() => toggleFold(lineIdx)}
                    title={isFolded ? 'Expand block' : 'Collapse block'}
                  >
                    {isFolded ? '›' : '⌄'}
                  </button>
                ) : (
                  <span className="vs-fold-spacer" />
                )}
              </span>

              <span className="vs-line-content">
                {tokenizeLine(line)}
                {isFolded && isFoldable && (
                  <button
                    type="button"
                    className="vs-fold-pill"
                    onClick={() => toggleFold(lineIdx)}
                    title="Click to expand"
                  >
                    ... {foldEnd - lineIdx} lines
                  </button>
                )}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default VsCodeCodeBlock;
