// AI-Driven Frontend Development & LLM UI Interview Questions (2025-2026 Industry Trends)

export const AI_FRONTEND_QUESTIONS = [
  {
    id: 'ai-fe-1',
    section: 'ai-frontend',
    number: 1,
    question: 'An AI coding assistant generated a complex React hook or component for a real-time dashboard. How do you systematically review, test, and verify it before merging?',
    answer: `Modern frontend interviews treat AI output as a **junior developer's draft** that requires senior architectural verification across four dimensions:

### 1. Memory Leaks & Lifecycle Cleanup
- Verify every \`useEffect\` that registers WebSockets, \`setInterval\`, \`ResizeObserver\`, or \`window.addEventListener\` returns a cleanup function.
- Check for **stale closures** and missing/incorrect dependency arrays.

### 2. Async Race Conditions
- AI often omits \`AbortController\` or stale-request guards in \`fetch\` effects. Ensure out-of-order responses cannot overwrite newer state.

### 3. Security & XSS Guardrails
- Audit any use of \`dangerouslySetInnerHTML\`, dynamic \`href="javascript:..."\`, or unescaped markdown rendering (must be sanitized with **DOMPurify**).

### 4. Targeted Verification Tests
- Write unit/integration tests (React Testing Library + Vitest/Jest) covering edge cases the AI didn't test: empty states, network 429/500 errors, rapid user clicks, and unmount mid-request.

\`\`\`javascript
// ✅ Hardening AI-generated fetch hook with AbortController
useEffect(() => {
  const controller = new AbortController();
  async function load() {
    try {
      const res = await fetch(\`/api/metrics?q=\${query}\`, { signal: controller.signal });
      const data = await res.json();
      setMetrics(data);
    } catch (err) {
      if (err.name !== 'AbortError') setError(err);
    }
  }
  load();
  return () => controller.abort();
}, [query]);
\`\`\`

👉 Interview Tip: Emphasize that **code reading, debugging, and edge-case verification** are now higher-leverage skills than typing boilerplate.`
  },
  {
    id: 'ai-fe-2',
    section: 'ai-frontend',
    number: 2,
    question: 'How do you structure prompts and context when using AI to build a complex UI feature (e.g., a virtualized data grid) so it produces clean architecture instead of a monolithic file?',
    answer: `Prompting for production frontend code requires **architectural decomposition** before generation:

### Step-by-Step AI-Driven Decomposition:
1. **Define Data Contracts First**: Provide exact TypeScript interfaces / prop shapes and state ownership boundaries before asking for JSX.
2. **Enforce Component Boundaries**: Explicitly separate **Container / State Hook** (\`useDataGrid\`), **Header / Filter Controls**, and **Virtualized Row Renderer**.
3. **Constrain Styling & Tokens**: Specify your design system tokens, CSS variables, or Tailwind utility conventions upfront so the AI doesn't invent hardcoded hex colors.
4. **Incremental Generation**: Build and verify the hook/state logic first, then generate the presentational UI, then add keyboard/a11y support.

\`\`\`typescript
// Step 1: Give the AI the contract upfront
export interface GridColumn<T> {
  key: keyof T;
  header: string;
  width: number;
  sortable?: boolean;
}

export interface UseDataGridResult<T> {
  visibleRows: T[];
  sortKey: keyof T | null;
  toggleSort: (key: keyof T) => void;
}
\`\`\`

👉 Interview Tip: Mention **repository context files** (rules/instructions, existing hooks, and design tokens) so AI tools reuse existing project utilities instead of duplicating logic.`
  },
  {
    id: 'ai-fe-3',
    section: 'ai-frontend',
    number: 3,
    question: 'An AI assistant wrote an animated component using width/height/margin transitions and placed all multi-step form state in a top-level Context. What performance issues does this cause and how do you fix them?',
    answer: `AI assistants frequently optimize for "working quickly" rather than **browser rendering performance** and **React render isolation**:

### Issue 1: Layout Thrashing from Animating Layout Properties
- Animating \`width\`, \`height\`, \`top\`, \`left\`, or \`margin\` triggers **Layout (Reflow) + Paint** on every frame on the CPU main thread, causing jank.
- **Fix**: Refactor animations to use **\`transform\`** (\`scale\`, \`translate3d\`) and **\`opacity\`**, which run on the **GPU Compositor thread**.

### Issue 2: Context Re-render Storms
- Storing rapidly changing form/input state in a single high-level React Context causes **every consumer** in the tree to re-render on every keystroke.
- **Fix**:
  - Colocate local state inside the step component, or
  - Split Context into **StateContext** and **DispatchContext**, or
  - Use a selector-based store (e.g., **Zustand**) so components subscribe only to the exact slice they read.

\`\`\`css
/* ❌ AI-generated (Triggers Reflow every frame) */
.drawer { transition: width 0.3s ease; }

/* ✅ Compositor-only (60/120 FPS) */
.drawer {
  transform: translateX(-100%);
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  will-change: transform;
}
.drawer.open { transform: translateX(0); }
\`\`\``
  },
  {
    id: 'ai-fe-4',
    section: 'ai-frontend',
    number: 4,
    question: 'AI tools often output non-semantic HTML (like <div onClick={...}>). How do you audit and remediate AI-generated UI for Accessibility (a11y)?',
    answer: `AI models frequently under-index on keyboard and screen-reader semantics unless explicitly constrained. Your a11y audit checklist should cover:

1. **Semantic Element Replacement**: Replace \`<div onClick>\` and \`<span onClick>\` with native \`<button type="button">\` or \`<a href>\` so keyboard \`Enter\`/\`Space\`, focusability, and screen-reader roles work natively.
2. **ARIA & Landmarks**: Verify \`role="dialog"\`, \`aria-modal="true"\`, \`aria-expanded\`, \`aria-controls\`, and \`aria-live="polite"\` for dynamic AI status updates.
3. **Focus Management**: Ensure modals/drawers trap focus while open and **restore focus** to the trigger element on close.
4. **Color Contrast & Automated Checks**: Run **axe-core / Lighthouse** and ESLint \`eslint-plugin-jsx-a11y\` in CI to catch missing \`alt\` text, unlabelled inputs, and low-contrast palettes.

\`\`\`jsx
// ❌ Common AI output
<div className="close-btn" onClick={onClose}>✕</div>

// ✅ Accessible remediation
<button
  type="button"
  className="close-btn"
  onClick={onClose}
  aria-label="Close dialog"
>
  <span aria-hidden="true">✕</span>
</button>
\`\`\``
  },
  {
    id: 'ai-fe-5',
    section: 'ai-frontend',
    number: 5,
    question: 'How do you detect and handle AI hallucinations, deprecated APIs, or mixed framework patterns (e.g., React 18 vs 19 or Next.js Pages vs App Router)?',
    answer: `LLMs are trained on snapshots of public code and often blend incompatible versions (e.g., importing \`useFormState\` from \`react-dom\` instead of \`useActionState\` from \`react\`, or using \`forwardRef\` where React 19 uses \`ref\` as a prop).

### Detection & Prevention Workflow:
1. **Strict TypeScript & ESLint**: Enable \`strict: true\`, \`eslint-plugin-react-hooks\`, and framework-specific rules so hallucinated props/APIs fail immediately at compile time.
2. **Lockfile & Version Pinning**: Check \`package.json\` versions and verify against official release docs before accepting unfamiliar APIs.
3. **Pin Target Versions in Prompts**: Explicitly state *"React 19, Vite, no external UI libraries"* in your prompt or project rules file.
4. **Never Trust Unverified Package Names**: Verify npm package names exist before installing (defends against **slopsquatting** supply-chain attacks).

👉 Interview Tip: Mentioning **slopsquatting** (malicious packages registered under names that LLMs commonly hallucinate) is a strong senior-level security signal.`
  },
  {
    id: 'ai-fe-6',
    section: 'ai-frontend',
    number: 6,
    question: 'When multiple teams use different AI coding tools to generate UI modules or micro-frontends, how do you prevent design system drift and CSS conflicts?',
    answer: `When teams generate UI rapidly with AI, inconsistent spacing, hardcoded colors, and colliding class names can quickly fragment the UX.

### Architectural Guardrails:
1. **Single Source of Truth Design Tokens**: Publish CSS custom properties (\`--color-bg-card\`, \`--space-4\`) or a shared Tailwind preset package.
2. **Scoped Styling**: Enforce **CSS Modules**, **Shadow DOM**, or unique micro-frontend class prefixes to eliminate global cascade collisions.
3. **Automated CI/CD Checks**:
   - **Stylelint / ESLint rules** forbidding raw hex colors or arbitrary pixel values outside tokens.
   - **Visual Regression Testing** (Chromatic / Playwright screenshots) on PRs.
   - **Shared Component Library** (Storybook + documented props) referenced in AI context rules so assistants compose existing primitives instead of re-inventing buttons and modals.`
  },
  {
    id: 'ai-fe-7',
    section: 'ai-frontend',
    number: 7,
    question: 'How do you consume and parse an LLM token stream in the browser? Compare ReadableStream (Fetch), Server-Sent Events (SSE), and WebSockets.',
    answer: `AI chat UIs display tokens progressively as the model generates them rather than waiting 10+ seconds for a full JSON response.

| Protocol | Direction | Best Use Case | Key Pros / Cons |
| :--- | :--- | :--- | :--- |
| **Fetch + \`ReadableStream\` (SSE/NDJSON)** | Unidirectional (Server $\\to$ Client per request) | Standard LLM chat completions | Supports \`POST\` body, custom auth headers, \`AbortController\`; simple HTTP |
| **Native \`EventSource\` (SSE)** | Unidirectional | Live notifications, status feeds | Auto-reconnects, but **GET-only** and no custom \`Authorization\` headers |
| **WebSockets** | Full-Duplex Bidirectional | Voice/realtime multimodal agents, collaborative cursors | Low overhead for two-way frames, but requires stateful server & manual reconnect |

### Browser \`ReadableStream\` + \`TextDecoder\` Pattern:
\`\`\`javascript
async function streamChatResponse(prompt, onToken, signal) {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt }),
    signal,
  });

  if (!response.ok || !response.body) throw new Error('Stream failed');

  const reader = response.body.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    // { stream: true } preserves multi-byte UTF-8 characters split across chunks!
    const chunk = decoder.decode(value, { stream: true });
    onToken(chunk);
  }
}
\`\`\`

👉 Interview Tip: Always pass \`{ stream: true }\` to \`decoder.decode()\` so multi-byte characters (like emojis or non-ASCII scripts) split across TCP packets don't corrupt into replacement characters (\`\`).`
  },
  {
    id: 'ai-fe-8',
    section: 'ai-frontend',
    number: 8,
    question: 'How do you prevent UI freezing and jank when an LLM streams hundreds of tokens per second into a React chat UI?',
    answer: `Calling \`setState\` on every single incoming network chunk (often 50–150+ chunks/sec) forces React to reconcile the entire message tree and re-parse Markdown on every token, dropping frames.

### High-Performance Streaming Architecture:
1. **Buffer in a \`useRef\` + Flush via \`requestAnimationFrame\` (or 30–50ms interval)**:
   - Append incoming chunks to \`bufferRef.current\`.
   - Schedule a single \`requestAnimationFrame\` flush to commit accumulated text to React state at most once per display frame (~16ms) or every ~50ms.
2. **Memoize Historical Messages**:
   - Wrap completed message bubbles in \`React.memo\` so only the **active streaming message** re-renders while tokens arrive.
3. **Virtualize Long Conversations**:
   - Use \`@tanstack/react-virtual\` or windowing for long sessions with 100+ messages so off-screen DOM nodes are unmounted.

\`\`\`javascript
// Batched token flushing pattern
const bufferRef = useRef('');
const rafScheduledRef = useRef(false);

const onTokenChunk = (chunk) => {
  bufferRef.current += chunk;
  if (!rafScheduledRef.current) {
    rafScheduledRef.current = true;
    requestAnimationFrame(() => {
      const textToFlush = bufferRef.current;
      bufferRef.current = '';
      rafScheduledRef.current = false;
      setStreamingText((prev) => prev + textToFlush);
    });
  }
};
\`\`\``
  },
  {
    id: 'ai-fe-9',
    section: 'ai-frontend',
    number: 9,
    question: 'How do you handle streaming Markdown, syntax highlighting, and unclosed code blocks mid-stream without layout flickering?',
    answer: `Mid-stream, an LLM frequently sends an opening code fence (\`\`\`jsx) without the closing \`\`\`, or a partial Markdown table, causing naive parsers to flash raw text or break layout.

### Solutions:
1. **Graceful Fence Auto-Closing**:
   - Before passing the streaming string to the Markdown parser, count \`\`\` occurrences; if odd, temporarily append a closing \`\`\` for rendering so the code block stays styled as it streams.
2. **Block-Level Memoization**:
   - Split completed paragraphs/code blocks from the currently streaming tail block. Only re-parse the tail block on new tokens.
3. **Offload Heavy Syntax Highlighting to a Web Worker**:
   - Running Prism/Shiki/Highlight.js synchronously on large code blocks blocks the main thread. Run highlighting in a **Web Worker** or defer highlighting until the code fence closes.
4. **Sanitization**:
   - Always sanitize rendered HTML (or use a safe AST-based renderer like \`react-markdown\` without raw HTML plugins) to prevent **Prompt Injection $\\to$ XSS** attacks.`
  },
  {
    id: 'ai-fe-10',
    section: 'ai-frontend',
    number: 10,
    question: 'Design the React state schema for an AI chat app that supports message branching (editing a prompt & regenerating) and Optimistic UI with rate-limit rollback.',
    answer: `A flat \`messages[]\` array breaks down as soon as users edit an earlier prompt or click "Regenerate" to compare alternative AI responses.

### 1. Tree / Graph State Schema (Normalized Map)
Store messages in a normalized \`Record<string, MessageNode>\` dictionary with \`parentId\`, \`childrenIds\`, and a \`currentLeafId\` pointer:
\`\`\`javascript
const chatState = {
  nodesById: {
    'm1': { id: 'm1', role: 'user', text: 'Explain closures', parentId: null, childrenIds: ['m2', 'm3'] },
    'm2': { id: 'm2', role: 'assistant', text: 'Draft 1...', parentId: 'm1', childrenIds: [] },
    'm3': { id: 'm3', role: 'assistant', text: 'Draft 2...', parentId: 'm1', childrenIds: [] },
  },
  currentLeafId: 'm3', // Walk parentId pointers upward to derive active thread!
};
\`\`\`
- Switching branches ("< 2 / 2 >") simply updates \`currentLeafId\` without losing alternative generations.

### 2. Optimistic UI & Rollback
- Immediately insert the user's message with \`status: 'pending'\` and a placeholder assistant node.
- If the API returns **429 Too Many Requests** or a **Safety/Guardrail rejection**, mark the node \`status: 'error'\` with a **"Retry"** action (preserving the user's typed prompt so they never lose input).`
  },
  {
    id: 'ai-fe-11',
    section: 'ai-frontend',
    number: 11,
    question: 'How do you implement "Stop Generating" (AbortController) and Smart Auto-Scroll in an AI chat interface?',
    answer: `### 1. Cancelling Active Streams with \`AbortController\`
Store the active \`AbortController\` in a \`useRef\`. Clicking **Stop Generating** calls \`controller.abort()\`, immediately closing the network stream and keeping whatever partial tokens were already rendered.

\`\`\`javascript
const abortRef = useRef(null);

const startGeneration = async (prompt) => {
  abortRef.current?.abort(); // Cancel any previous in-flight stream
  const controller = new AbortController();
  abortRef.current = controller;
  await streamChatResponse(prompt, onToken, controller.signal);
};

const stopGeneration = () => {
  abortRef.current?.abort();
  setIsStreaming(false);
};
\`\`\`

### 2. Smart Auto-Scroll (Never Hijack User Scroll)
If the user scrolls up to read an earlier message while the AI is still streaming, forcing \`scrollToBottom()\` on every token is terrible UX.
- Track an \`isNearBottomRef\` flag in an \`onScroll\` listener:
  \`const isNearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 80;\`
- Only auto-scroll on new tokens when \`isNearBottomRef.current === true\`.
- Show a floating **"↓ Jump to latest"** button when \`isNearBottom\` is false.`
  },
  {
    id: 'ai-fe-12',
    section: 'ai-frontend',
    number: 12,
    question: 'How do you build Agentic AI UX: streaming Tool Calls / Thought Steps, RAG Inline Citations, and Prompt Template Editors with {{variable}} pills?',
    answer: `Modern AI frontends go beyond plain chat bubbles to expose **reasoning traces, grounded sources, and structured prompt inputs**:

### 1. Streaming Tool Calls & Agent Steps
- Parse structured SSE event types (\`event: tool_start\`, \`event: tool_result\`) or XML/JSON delimiters in the stream.
- Render them in a **collapsible "Thinking / Tool Steps" accordion** showing live status (*Searching docs...* $\\to$ *Done*) so the final answer stays uncluttered.

### 2. RAG (Retrieval-Augmented Generation) Inline Citations
- Parse citation markers like \`[1]\`, \`[2]\` in the streamed response and map them to a \`sources\` metadata array returned by the API.
- Render clickable superscript pills that open a **hover popover or side drawer** highlighting the exact source chunk and URL.

### 3. Prompt Template Editors & Auto-Resize Textareas
- Extract \`{{\\w+}}\` variables via regex (\`/\\{\\{(\\w+)\\}\\}/g\`) to dynamically generate form inputs below the editor, and render inline **token pills/chips** in a preview or rich editor.
- Auto-resize the prompt \`<textarea>\` cleanly on input without layout jank:
\`\`\`javascript
const handleInput = (e) => {
  const el = e.target;
  el.style.height = 'auto'; // Reset to measure true scrollHeight
  el.style.height = Math.min(el.scrollHeight, 220) + 'px';
  setPrompt(el.value);
};
\`\`\``
  }
];
