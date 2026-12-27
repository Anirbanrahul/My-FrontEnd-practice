// 45 Top Frontend Engineering Scenarios, React Hooks Deep Dive, Advanced React & Architecture Questions

export const SENIOR_PERFORMANCE_SCENARIO_QUESTIONS = [
  {
    id: 'sr-perf-1',
    section: 'performance',
    number: 101,
    question: 'How would you optimize a React application rendering 100k+ items in a list?',
    answer: `Rendering 100k+ DOM nodes simultaneously crashes or freezes the browser due to massive layout/paint overhead.

### Key Optimization Strategies:
1. **List Virtualization (Windowing)**: Render only the visible viewport items (+ small overscan buffer) using \`react-window\` or \`@tanstack/react-virtual\`.
2. **Memoize Row Components**: Wrap list items in \`React.memo\` and pass stable callbacks (\`useCallback\`) so scrolling or parent updates don't re-render visible rows.
3. **Pagination / Infinite Scroll**: Fetch and mount chunks (e.g., 50 items per page) rather than all 100k at once.
4. **Defer Filtering/Sorting**: Use \`useDeferredValue\` or \`useTransition\` so typing in a search box stays 60 FPS while filtering runs in the background.

\`\`\`jsx
import { useVirtualizer } from '@tanstack/react-virtual';
import { useRef } from 'react';

function VirtualList({ items }) {
  const parentRef = useRef(null);
  const virtualizer = useVirtualizer({
    count: items.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 40,
  });

  return (
    <div ref={parentRef} style={{ height: 400, overflow: 'auto' }}>
      <div style={{ height: virtualizer.getTotalSize(), position: 'relative' }}>
        {virtualizer.getVirtualItems().map((vItem) => (
          <div
            key={vItem.key}
            style={{ position: 'absolute', top: 0, transform: \`translateY(\${vItem.start}px)\` }}
          >
            {items[vItem.index].name}
          </div>
        ))}
      </div>
    </div>
  );
}
\`\`\`

👉 Interview Tip: Emphasize that virtualization keeps DOM node count constant (~15-30 nodes) regardless of whether the dataset has 1,000 or 1,000,000 items.`
  },
  {
    id: 'sr-perf-2',
    section: 'performance',
    number: 102,
    question: 'What strategies would you use to improve page load time for a global audience?',
    answer: `Improving load time globally requires minimizing network round-trips, payload sizes, and time-to-first-byte (TTFB) across regions.

### Key Strategies:
1. **Global CDN & Edge Caching**: Serve static assets (JS, CSS, images) and edge-cached SSR HTML from PoPs closest to users (Cloudflare, CloudFront, Vercel Edge).
2. **Code Splitting & Tree Shaking**: Split routes with \`React.lazy\` + \`Suspense\` so users download only what the current page needs.
3. **Asset Optimization**: Use Brotli/Gzip compression, AVIF/WebP responsive images (\`srcset\`), and subsetted \`woff2\` fonts with \`font-display: swap\`.
4. **Preconnect & Resource Hints**: Warm up critical origins early and inline critical above-the-fold CSS.

\`\`\`html
<!-- Warm up CDN & API origins early -->
<link rel="preconnect" href="https://cdn.example.com" crossorigin />
<link rel="preload" as="image" href="/hero.avif" fetchpriority="high" />
\`\`\`

👉 Interview Tip: Tie each strategy to Core Web Vitals—CDN/SSR improves **LCP/TTFB**, code splitting improves **INP**, and explicit image dimensions prevent **CLS**.`
  },
  {
    id: 'sr-perf-3',
    section: 'performance',
    number: 103,
    question: 'You notice a memory leak in a production SPA—how do you identify and fix it?',
    answer: `Memory leaks in SPAs occur when unmounted components or closed views still retain references in memory, preventing Garbage Collection.

### How to Identify:
1. **Chrome DevTools -> Performance Monitor**: Watch JS Heap Size & DOM Node count over repeated navigation; a sawtooth that climbs and never drops signals a leak.
2. **Memory Tab -> Heap Snapshots**: Take Snapshot 1 -> navigate/interact -> return -> force GC -> take Snapshot 2 -> compare **Detached HTMLDivElement** or retained closures.

### Common Causes & Fixes:
- **Uncleared Timers / Intervals**: Always \`clearInterval\` / \`clearTimeout\` in \`useEffect\` cleanup.
- **Global Event Listeners**: Remove \`window\`/\`document\` listeners on unmount.
- **Pending Fetch / Subscriptions**: Use \`AbortController\` or unsubscribe from WebSockets/observables.

\`\`\`jsx
useEffect(() => {
  const controller = new AbortController();
  const onResize = () => setWidth(window.innerWidth);
  window.addEventListener('resize', onResize);
  fetch('/api/stats', { signal: controller.signal }).then(/* ... */);

  return () => {
    window.removeEventListener('resize', onResize);
    controller.abort();
  };
}, []);
\`\`\``
  },
  {
    id: 'sr-perf-4',
    section: 'performance',
    number: 104,
    question: 'A component breaks when upgrading a library version—how do you manage dependencies?',
    answer: `Upgrading dependencies safely requires isolation, deterministic lockfiles, and automated regression checks.

### Best Practices:
1. **Lockfiles & SemVer Discipline**: Commit \`package-lock.json\` / \`pnpm-lock.yaml\` so CI and team members install identical versions. Inspect \`CHANGELOG\` / migration guides for breaking major changes.
2. **Wrapper / Adapter Pattern**: Wrap third-party UI/utility libraries in internal adapter components so breaking API changes only require updating one file.
3. **Resolutions / Overrides & Patching**: Use \`overrides\` (npm) or \`patch-package\` for urgent transitive dependency fixes.
4. **Automated Visual & Integration Tests**: Run Playwright/RTL tests and Renovate/Dependabot PRs in isolation before merging.

\`\`\`json
// package.json — pin/override a broken transitive dependency
{
  "overrides": {
    "some-ui-lib": "2.4.1"
  }
}
\`\`\``
  },
  {
    id: 'sr-perf-5',
    section: 'performance',
    number: 105,
    question: 'How would you debug a performance bottleneck in a React app using DevTools?',
    answer: `Use both the **React DevTools Profiler** and **Chrome Performance** tab to separate React render bottlenecks from browser layout/scripting bottlenecks.

### Step-by-Step Workflow:
1. **React DevTools -> Profiler**:
   - Enable *"Record why each component rendered while profiling"*.
   - Look at the **Flamegraph** (tall/yellow-red bars = slow renders) and **Ranked** view.
   - Check if wasted re-renders are caused by unstable object/function props or broad Context updates.
2. **Chrome DevTools -> Performance Tab**:
   - Record during the slow interaction (with 4x CPU throttling).
   - Inspect **Long Tasks** (>50ms) on the Main thread: distinguish Scripting (JS), Layout/Reflow (forced synchronous layout), and Paint.

\`\`\`jsx
// Quick programmatic timing around a heavy subtree
import { Profiler } from 'react';

<Profiler
  id="DataGrid"
  onRender={(id, phase, actualDuration) => {
    if (actualDuration > 16) console.warn(\`\${id} (\${phase}): \${actualDuration.toFixed(1)}ms\`);
  }}
>
  <DataGrid rows={rows} />
</Profiler>
\`\`\``
  },
  {
    id: 'sr-perf-6',
    section: 'performance',
    number: 106,
    question: 'You need to migrate a legacy frontend codebase to a modern framework—what’s your plan?',
    answer: `Avoid a risky "big-bang rewrite." Use an **incremental Strangler Fig** migration so you keep shipping features safely.

### Migration Plan:
1. **Audit & Boundaries**: Map routes, shared auth/state, and high-churn pages.
2. **Coexistence Shell**: Route new features to the modern app (via reverse proxy, Module Federation, or mounting React roots inside legacy containers).
3. **Shared Design System & State Bridge**: Standardize CSS tokens/components and sync auth/session across old and new shells.
4. **Route-by-Route Migration + Feature Flags**: Migrate one vertical slice at a time, backed by E2E tests (Playwright) to verify parity, then delete legacy code.

\`\`\`jsx
// Mounting a modern React widget inside a legacy DOM container
import { createRoot } from 'react-dom/client';
import ModernCheckout from './ModernCheckout';

export function mountCheckout(containerEl, props) {
  const root = createRoot(containerEl);
  root.render(<ModernCheckout {...props} />);
  return () => root.unmount(); // Clean teardown when legacy route leaves
}
\`\`\``
  },
  {
    id: 'sr-perf-7',
    section: 'performance',
    number: 107,
    question: 'How do you ensure secure handling of sensitive user data on the client side?',
    answer: `Never trust the client to store secrets; minimize what touches browser memory and defend against XSS/CSRF.

### Key Security Controls:
1. **Token Storage**: Store session tokens in **\`HttpOnly; Secure; SameSite=Strict\` cookies** instead of \`localStorage\` (which any XSS script can read).
2. **XSS Prevention**: Rely on React's default escaping, sanitize any HTML via **DOMPurify**, and enforce a strict **Content Security Policy (CSP)**.
3. **Data Minimization & Cleanup**: Avoid caching PII/payment data in Redux/localStorage; clear sensitive state on logout.
4. **Transport & Headers**: Enforce HTTPS/HSTS and CSRF tokens for state-changing requests.

\`\`\`jsx
import DOMPurify from 'dompurify';

function SafeHtml({ rawHtml }) {
  const clean = DOMPurify.sanitize(rawHtml);
  return <div dangerouslySetInnerHTML={{ __html: clean }} />;
}
\`\`\``
  },
  {
    id: 'sr-perf-8',
    section: 'performance',
    number: 108,
    question: 'Users report intermittent UI glitches in different browsers—how would you troubleshoot?',
    answer: `Cross-browser glitches usually stem from CSS engine differences, missing polyfills, font/viewport quirks, or race conditions.

### Troubleshooting Process:
1. **Reproduce & Isolate**: Capture browser/OS version, viewport size, and console/network logs (via Sentry/BrowserStack).
2. **Check CSS & Layout Compatibility**: Verify Flexbox/Grid gaps, \`100dvh\` vs \`100vh\` on mobile Safari, and \`transform\`/\`z-index\` stacking contexts.
3. **Check JS Feature Support**: Run **Browserslist + Autoprefixer + Babel/Core-js** so modern APIs (\`structuredClone\`, \`Intl\`, \`ResizeObserver\`) work on older engines.
4. **Eliminate Race Conditions**: Ensure async state updates and animations don't depend on network timing.

\`\`\`css
/* Avoid mobile Safari 100vh address-bar clipping */
.full-screen {
  min-height: 100vh;
  min-height: 100dvh;
}
\`\`\``
  },
  {
    id: 'sr-perf-9',
    section: 'performance',
    number: 109,
    question: 'A critical UI feature is failing during peak traffic—how do you mitigate the issue?',
    answer: `During peak load, the frontend must protect both the user experience and struggling backend services.

### Mitigation Playbook:
1. **Graceful Degradation & Error Boundaries**: Wrap non-critical widgets in Error Boundaries with fallback UIs so one failing widget doesn't crash the whole page.
2. **Client-Side Caching & Stale-While-Revalidate**: Serve cached responses (React Query / Service Worker) when APIs slow down.
3. **Retry with Exponential Backoff + Jitter**: Prevent thundering-herd retries against overloaded APIs.
4. **Feature Flags / Kill Switches**: Instantly disable heavy or failing non-essential features without redeploying.

\`\`\`jsx
// Exponential backoff + jitter for resilient API calls
async function fetchWithBackoff(url, retries = 3, base = 300) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url);
      if (res.ok) return res.json();
    } catch {}
    const jitter = Math.random() * 100;
    await new Promise((r) => setTimeout(r, base * 2 ** i + jitter));
  }
  throw new Error('Service temporarily unavailable');
}
\`\`\``
  },
  {
    id: 'sr-perf-10',
    section: 'performance',
    number: 110,
    question: 'How do you manage state in a complex app to avoid unnecessary re-renders?',
    answer: `Keep state as **local** as possible, split **server state** from **UI state**, and subscribe granularly.

### Architecture Rules:
1. **Colocate State**: Keep form inputs, modals, and hover state inside the component that owns them instead of global stores.
2. **Server State via React Query / RTK Query**: Offload caching, deduplication, and background refetching.
3. **Atomic Selectors & Split Contexts**: In Zustand/Redux, select only primitive slices; in Context, split \`StateContext\` and \`DispatchContext\`.
4. **Derived State During Render**: Compute totals/filters directly during render (or \`useMemo\` if expensive) instead of syncing via \`useEffect\`.

\`\`\`jsx
// Granular selector in Zustand — only re-renders when userName changes
const userName = useStore((state) => state.user.name);
\`\`\``
  },
  {
    id: 'sr-perf-11',
    section: 'performance',
    number: 111,
    question: 'How would you implement a robust frontend monitoring and logging system?',
    answer: `A production monitoring system combines **error tracking**, **Real User Monitoring (RUM)**, and **structured breadcrumbs**.

### Core Layers:
1. **Global Error Capture**: Attach React Error Boundaries, \`window.onerror\`, and \`unhandledrejection\` handlers (e.g., Sentry/Datadog RUM) with **source maps** uploaded in CI.
2. **Core Web Vitals (RUM)**: Report \`LCP\`, \`INP\`, \`CLS\`, and \`TTFB\` using the \`web-vitals\` library.
3. **Context & PII Scrubbing**: Attach release version, route, and user session ID—while stripping passwords/tokens/emails before sending.

\`\`\`jsx
import { onLCP, onINP, onCLS } from 'web-vitals';

function sendToAnalytics({ name, value, id }) {
  navigator.sendBeacon('/api/rum', JSON.stringify({ metric: name, value, id }));
}

onLCP(sendToAnalytics);
onINP(sendToAnalytics);
onCLS(sendToAnalytics);
\`\`\``
  },
  {
    id: 'sr-perf-12',
    section: 'performance',
    number: 112,
    question: 'You need to render a large dataset without blocking the main thread—how do you approach it?',
    answer: `Keep frame times under **16ms** (60 FPS) by offloading heavy computation and chunking UI work.

### Approaches:
1. **Web Workers**: Move heavy parsing, sorting, CSV/JSON transforms, or search indexing off the main thread.
2. **Time-Slicing / Chunked Rendering**: Process data in small batches using \`requestIdleCallback\` or \`setTimeout\` / \`scheduler.yield()\`.
3. **React Concurrent Transitions**: Wrap state updates for large filtered views in \`startTransition\` so user input stays responsive.
4. **Virtualization / Canvas**: Render only visible rows, or use \`<canvas>\` / WebGL for 100k+ chart points.

\`\`\`jsx
const [isPending, startTransition] = useTransition();

const handleFilter = (query) => {
  setInput(query); // Urgent: updates input immediately
  startTransition(() => {
    setFilteredRows(heavyFilter(allRows, query)); // Non-urgent: interruptible
  });
};
\`\`\``
  },
  {
    id: 'sr-perf-13',
    section: 'performance',
    number: 113,
    question: 'How would you implement A/B testing without affecting current users?',
    answer: `A/B tests must be **deterministic**, **flicker-free**, and **isolated** behind clean feature flags.

### Implementation Strategy:
1. **Deterministic Bucketing**: Hash \`userId + experimentId\` (or edge cookie) so a user always sees the same variant across reloads.
2. **Zero-Flicker Assignment**: Resolve the variant at the Edge/SSR or before first paint rather than swapping UI after mount.
3. **Lazy-Load Variant Code**: Dynamically import heavy experimental components so control-group users don't pay extra bundle cost.
4. **Telemetry & Rollback**: Track exposure + conversion events and keep an instant kill switch.

\`\`\`jsx
const VariantB = lazy(() => import('./CheckoutVariantB'));

function CheckoutPage({ variant }) {
  return variant === 'B' ? (
    <Suspense fallback={<CheckoutSkeleton />}>
      <VariantB />
    </Suspense>
  ) : (
    <CheckoutControl />
  );
}
\`\`\``
  },
  {
    id: 'sr-perf-14',
    section: 'performance',
    number: 114,
    question: 'A CSS animation is janky on mobile devices—how do you identify and fix the issue?',
    answer: `Janky animations happen when properties trigger **Layout (Reflow)** or **Paint** on every frame instead of running on the **GPU Compositor**.

### How to Identify:
- Open **Chrome DevTools -> Performance** (with 4x CPU throttle) and **Rendering -> Paint Flashing / Layout Shift Regions**.
- Look for purple **Layout** and green **Paint** bars inside animation frames.

### How to Fix:
1. **Animate Only Compositor Properties**: Use \`transform\` (\`translate\`, \`scale\`, \`rotate\`) and \`opacity\` instead of \`top\`, \`left\`, \`width\`, \`height\`, or \`margin\`.
2. **Promote Sparingly with \`will-change\`**: Hint \`will-change: transform\` only on actively animating elements to avoid excessive GPU memory usage.
3. **Respect Reduced Motion**: Support \`@media (prefers-reduced-motion: reduce)\`.

\`\`\`css
/* Janky: triggers Layout + Paint */
/* .drawer { left: -300px; transition: left 0.3s; } */

/* Smooth 60fps: GPU Compositor only */
.drawer {
  transform: translateX(-100%);
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}
.drawer.open {
  transform: translateX(0);
}
\`\`\``
  },
  {
    id: 'sr-perf-15',
    section: 'performance',
    number: 115,
    question: 'How do you handle real-time updates in a React application efficiently?',
    answer: `High-frequency real-time streams (chat, stock tickers, live dashboards) can overwhelm React if every message triggers a full re-render.

### Best Practices:
1. **Choose the Right Transport**: Use **WebSockets** for bidirectional updates, **Server-Sent Events (SSE)** for server-to-client streams, or smart polling with backoff.
2. **Batch / Throttle Incoming Updates**: Buffer messages over 100–250ms (or \`requestAnimationFrame\`) before calling \`setState\`.
3. **Centralize Connection in a Custom Hook / Store**: Maintain one socket instance with reconnect/heartbeat logic and clean up on unmount.
4. **Update Only Affected Slices**: Store entities by ID (normalized map) or update React Query cache directly via \`queryClient.setQueryData\`.

\`\`\`jsx
useEffect(() => {
  const ws = new WebSocket('wss://api.example.com/stream');
  const buffer = [];
  const timer = setInterval(() => {
    if (buffer.length) {
      setMessages((prev) => [...prev, ...buffer.splice(0)]);
    }
  }, 200); // Batch updates every 200ms

  ws.onmessage = (e) => buffer.push(JSON.parse(e.data));
  return () => { clearInterval(timer); ws.close(); };
}, []);
\`\`\``
  }
];

export const SENIOR_REACT_DEEP_DIVE_QUESTIONS = [
  // React Hooks Deep Dive (10)
  {
    id: 'sr-react-1',
    section: 'react-js',
    number: 101,
    question: 'Difference between useEffect and useLayoutEffect?',
    answer: `Both run side effects after React updates the DOM, but they differ in **timing**:

- **\`useEffect\`**: Runs **asynchronously after** the browser paints the screen. Non-blocking; use for 95% of side effects (API calls, subscriptions, logging).
- **\`useLayoutEffect\`**: Runs **synchronously after** DOM mutations but **before** the browser paints. Use when measuring DOM layout (\`getBoundingClientRect\`) or mutating scroll/styles to prevent visual flicker.

\`\`\`jsx
useLayoutEffect(() => {
  // Measure before paint so tooltip never flickers at (0, 0)
  const { height } = boxRef.current.getBoundingClientRect();
  setTooltipTop(height + 8);
}, []);
\`\`\``
  },
  {
    id: 'sr-react-2',
    section: 'react-js',
    number: 102,
    question: 'What’s the purpose of the callback format in setState()?',
    answer: `Passing an **updater function** \`setCount(prev => prev + 1)\` guarantees you read the **latest pending state**, even when multiple updates are batched in the same render cycle.

### Why Direct Value Fails in Batching:
- Calling \`setCount(count + 1)\` three times in one handler reads the same stale \`count\` closure and increments by only \`1\`.
- Using \`setCount(prev => prev + 1)\` queues each updater sequentially, incrementing by \`3\`.

\`\`\`jsx
const handleTripleIncrement = () => {
  setCount((prev) => prev + 1);
  setCount((prev) => prev + 1);
  setCount((prev) => prev + 1); // Safely increments by 3
};
\`\`\``
  },
  {
    id: 'sr-react-3',
    section: 'react-js',
    number: 103,
    question: 'How does the dependency array in useEffect affect behavior?',
    answer: `The dependency array tells React **when** to re-run the effect (compared via \`Object.is\`):

1. **Omitted (\`useEffect(fn)\`)**: Runs after **every** render.
2. **Empty (\`useEffect(fn, [])\`)**: Runs **once** on mount (and cleanup on unmount).
3. **With Dependencies (\`useEffect(fn, [a, b])\`)**: Runs on mount and whenever \`a\` or \`b\` changes (running previous cleanup first).

\`\`\`jsx
useEffect(() => {
  const id = setInterval(() => console.log(query), 1000);
  return () => clearInterval(id); // Cleanup runs before next effect or unmount
}, [query]);
\`\`\``
  },
  {
    id: 'sr-react-4',
    section: 'react-js',
    number: 104,
    question: 'When should you use useRef?',
    answer: `\`useRef\` returns a mutable \`{ current }\` object that **persists across renders** without triggering a re-render when mutated.

### Two Primary Use Cases:
1. **Accessing DOM Elements**: Focusing inputs, scrolling, or measuring element dimensions.
2. **Storing Mutable Instance Values**: Timer IDs, previous state values, WebSocket instances, or render counts.

\`\`\`jsx
function FocusInput() {
  const inputRef = useRef(null);
  return (
    <>
      <input ref={inputRef} />
      <button onClick={() => inputRef.current?.focus()}>Focus</button>
    </>
  );
}
\`\`\``
  },
  {
    id: 'sr-react-5',
    section: 'react-js',
    number: 105,
    question: 'When should you use useCallback?',
    answer: `\`useCallback(fn, deps)\` memoizes a **function reference** across renders so it doesn't get recreated on every render.

### When It Helps:
- Passing callbacks to **\`React.memo\` child components** (prevents breaking memoization).
- Using a function inside a **\`useEffect\` dependency array**.
- Avoid overusing it on simple inline handlers where children aren't memoized.

\`\`\`jsx
const handleDelete = useCallback((id) => {
  setItems((prev) => prev.filter((item) => item.id !== id));
}, []); // Stable reference for MemoizedRow
\`\`\``
  },
  {
    id: 'sr-react-6',
    section: 'react-js',
    number: 106,
    question: 'When should you use useMemo?',
    answer: `\`useMemo(() => compute(), deps)\` caches the **return value** of an expensive calculation between renders until its dependencies change.

### When to Use:
1. **Expensive Computations**: Filtering/sorting large arrays or complex data transformations.
2. **Referential Equality**: Stabilizing an object or array passed to \`React.memo\` children or \`useEffect\` dependencies.

\`\`\`jsx
const visibleUsers = useMemo(
  () => users.filter((u) => u.name.toLowerCase().includes(search.toLowerCase())),
  [users, search]
);
\`\`\``
  },
  {
    id: 'sr-react-7',
    section: 'react-js',
    number: 107,
    question: 'When should you use useReducer?',
    answer: `\`useReducer\` is preferred over \`useState\` when state logic is **complex**, involves **multiple sub-values**, or when the next state depends on the previous state through named actions.

### Benefits:
- Centralizes state transitions in a pure, testable \`reducer(state, action)\` function.
- Dispatch function has a stable identity (great for passing down via Context).

\`\`\`jsx
const reducer = (state, action) => {
  switch (action.type) {
    case 'ADD': return { ...state, count: state.count + 1 };
    case 'RESET': return { count: 0 };
    default: return state;
  }
};
const [state, dispatch] = useReducer(reducer, { count: 0 });
\`\`\``
  },
  {
    id: 'sr-react-8',
    section: 'react-js',
    number: 108,
    question: 'When should you use useId?',
    answer: `\`useId()\` (React 18+) generates a **unique, stable ID** that matches across both Server-Side Rendering (SSR) and Client hydration.

### Use Cases:
- Linking accessibility attributes like \`<label htmlFor={id}>\` and \`<input id={id} />\` or \`aria-describedby\`.
- **Do NOT** use \`useId()\` for list \`key\` props (keys should come from your data).

\`\`\`jsx
function EmailField() {
  const id = useId();
  return (
    <>
      <label htmlFor={id}>Email</label>
      <input id={id} type="email" />
    </>
  );
}
\`\`\``
  },
  {
    id: 'sr-react-9',
    section: 'react-js',
    number: 109,
    question: 'What does re-rendering mean in React?',
    answer: `**Re-rendering** means React calls your component function again to compute a new Virtual DOM tree and diff it against the previous one—it does **not** mean the entire real DOM is destroyed or repainted.

### What Triggers a Re-render:
1. Component's own state changes (\`useState\` / \`useReducer\`).
2. Parent component re-renders (unless child is wrapped in \`React.memo\` with unchanged props).
3. Subscribed Context value changes.

\`\`\`jsx
// Only the updated text node in the real DOM is patched during Commit phase
<span>Count: {count}</span>
\`\`\``
  },
  {
    id: 'sr-react-10',
    section: 'react-js',
    number: 110,
    question: 'What are React Fragments used for?',
    answer: `**Fragments** (\`<>\` or \`<React.Fragment>\`) let you group multiple sibling elements without adding an extra wrapper \`<div>\` to the real DOM.

### Why They Matter:
- Preserves valid HTML semantics (e.g., \`<td>\` inside \`<tr>\`, Flex/Grid direct children).
- Use explicit \`<React.Fragment key={id}>\` when mapping lists that need a \`key\`.

\`\`\`jsx
function Columns() {
  return (
    <>
      <td>Name</td>
      <td>Role</td>
    </>
  );
}
\`\`\``
  },

  // Advanced React Concepts (10)
  {
    id: 'sr-react-11',
    section: 'react-js',
    number: 111,
    question: 'What is forwardRef() used for?',
    answer: `\`forwardRef\` allows a parent component to pass a \`ref\` directly down to a child component's underlying DOM node (e.g., a custom \`<Input />\` or \`<Button />\`).

*(Note: In React 19, \`ref\` can be passed as a regular prop directly without needing \`forwardRef\`.)*

\`\`\`jsx
const CustomInput = forwardRef((props, ref) => (
  <input ref={ref} className="styled-input" {...props} />
));

// Parent can now call inputRef.current.focus()
<CustomInput ref={inputRef} placeholder="Search..." />
\`\`\``
  },
  {
    id: 'sr-react-12',
    section: 'react-js',
    number: 112,
    question: 'How do you reset a component’s state?',
    answer: `There are two clean ways to reset component state in React:

1. **Change the \`key\` prop**: When a component's \`key\` changes, React unmounts the old instance and mounts a brand-new one with fresh initial state.
2. **Explicit Reset Handler**: Reset state variables (or dispatch a \`RESET\` action) inside an event handler.

\`\`\`jsx
// Changing userId unmounts old ProfileEditor and resets all internal state
<ProfileEditor key={selectedUserId} userId={selectedUserId} />
\`\`\``
  },
  {
    id: 'sr-react-13',
    section: 'react-js',
    number: 113,
    question: 'Why does React recommend against mutating state?',
    answer: `React compares state by **reference** (\`Object.is(prev, next)\`). If you mutate an array or object in place, the reference stays identical—so React thinks nothing changed and **skips re-rendering**.

### Benefits of Immutable Updates:
- Reliable change detection & \`React.memo\` / \`useEffect\` comparisons.
- Enables time-travel debugging, undo/redo, and safe Concurrent rendering.

\`\`\`jsx
// Bad: mutates existing array -> same reference
// items.push(newItem); setItems(items);

// Good: creates a new array reference
setItems((prev) => [...prev, newItem]);
\`\`\``
  },
  {
    id: 'sr-react-14',
    section: 'react-js',
    number: 114,
    question: 'What are error boundaries?',
    answer: `**Error Boundaries** are React components that catch JavaScript errors anywhere in their child component tree during rendering, lifecycle methods, or constructors, and render a **fallback UI** instead of crashing the whole app.

### Important Caveat:
- Error Boundaries do **not** catch errors inside event handlers (\`try/catch\`), async callbacks, or SSR.

\`\`\`jsx
class ErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error, info) { logErrorToService(error, info); }
  render() {
    return this.state.hasError ? <h2>Something went wrong.</h2> : this.props.children;
  }
}
\`\`\``
  },
  {
    id: 'sr-react-15',
    section: 'react-js',
    number: 115,
    question: 'How do you test React applications?',
    answer: `Follow the **Testing Trophy** approach—prioritizing integration tests that mimic real user behavior over brittle implementation-detail tests.

### Testing Layers:
1. **Unit Tests (Vitest / Jest)**: Pure utility functions, reducers, and custom hooks.
2. **Component & Integration Tests (React Testing Library)**: Query by accessible roles/text (\`getByRole\`), simulate user clicks/typing (\`userEvent\`), and mock APIs with **MSW (Mock Service Worker)**.
3. **End-to-End Tests (Playwright / Cypress)**: Critical user flows (login, checkout) in a real browser.

\`\`\`jsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

test('increments counter on click', async () => {
  render(<Counter />);
  await userEvent.click(screen.getByRole('button', { name: /increment/i }));
  expect(screen.getByText(/count: 1/i)).toBeInTheDocument();
});
\`\`\``
  },
  {
    id: 'sr-react-16',
    section: 'react-js',
    number: 116,
    question: 'What is React hydration?',
    answer: `**Hydration** is the process where React attaches event listeners and internal Fiber state to static HTML already rendered by the server (SSR/SSG) without recreating the DOM nodes.

### Key Points:
- Uses \`hydrateRoot(domNode, <App />)\` in React 18+.
- Server HTML and initial client render **must match**; mismatches cause hydration warnings (e.g., rendering \`Date.now()\` or \`window.innerWidth\` directly during initial render).

\`\`\`jsx
import { hydrateRoot } from 'react-dom/client';
hydrateRoot(document.getElementById('root'), <App />);
\`\`\``
  },
  {
    id: 'sr-react-17',
    section: 'react-js',
    number: 117,
    question: 'What are React Portals used for?',
    answer: `\`createPortal(children, domNode)\` renders a component's children into a **different DOM node** outside the parent hierarchy (e.g., \`document.body\`), while preserving React's event bubbling and Context!

### Common Use Cases:
- Modals, dialogs, tooltips, dropdown menus, and toast notifications that must escape parent \`overflow: hidden\` or \`z-index\` stacking contexts.

\`\`\`jsx
import { createPortal } from 'react-dom';

function Modal({ children }) {
  return createPortal(<div className="modal-backdrop">{children}</div>, document.body);
}
\`\`\``
  },
  {
    id: 'sr-react-18',
    section: 'react-js',
    number: 118,
    question: 'How do you debug React apps effectively?',
    answer: `Combine **React DevTools**, **browser breakpoints**, and **strict development checks**:

1. **React DevTools Components Tab**: Inspect live props, state, hooks, and source location; highlight updates when components render.
2. **React DevTools Profiler**: Identify wasted re-renders and slow commits.
3. **Chrome DevTools**: Use conditional breakpoints, Network tab (API payloads/status), and \`why-did-you-render\` in tricky re-render bugs.

\`\`\`jsx
// Quick custom hook to log which prop/state changed between renders
function useWhyChanged(name, value) {
  const prev = useRef(value);
  useEffect(() => {
    if (prev.current !== value) console.log(name, 'changed:', prev.current, '->', value);
    prev.current = value;
  });
}
\`\`\``
  },
  {
    id: 'sr-react-19',
    section: 'react-js',
    number: 119,
    question: 'What is React Strict Mode and why use it?',
    answer: `\`<React.StrictMode>\` is a **development-only** wrapper that helps catch subtle bugs early (it has zero impact in production).

### What It Checks in Development:
1. **Double-invokes pure functions & state updaters** to expose impure side effects during render.
2. **Double-runs \`useEffect\` (\`mount -> cleanup -> mount\`)** to verify you properly clean up timers, listeners, and subscriptions.
3. **Warns about deprecated APIs** (legacy string refs, \`findDOMNode\`).

\`\`\`jsx
<StrictMode>
  <App />
</StrictMode>
\`\`\``
  },
  {
    id: 'sr-react-20',
    section: 'react-js',
    number: 120,
    question: 'How do you localize React applications?',
    answer: `**Internationalization (i18n)** adapts text, dates, numbers, and layout direction (LTR/RTL) for different locales.

### Standard Approach:
1. **Translation Library**: Use \`react-i18next\` or \`react-intl\` with lazy-loaded JSON locale bundles so users only download their active language.
2. **Native \`Intl\` API**: Format currencies, dates, and plurals accurately via \`Intl.NumberFormat\` and \`Intl.DateTimeFormat\`.
3. **RTL Support**: Use CSS logical properties (\`margin-inline-start\` instead of \`margin-left\`) and \`dir="rtl"\`.

\`\`\`jsx
const formattedPrice = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
}).format(1499); // "₹1,499.00"
\`\`\``
  },

  // React Architecture & Optimization (10)
  {
    id: 'sr-react-21',
    section: 'react-js',
    number: 121,
    question: 'What is code splitting in React?',
    answer: `**Code splitting** breaks a large JavaScript bundle into smaller chunks loaded **on demand**, reducing initial download and parse time.

### How It Works:
- Use dynamic \`import()\` wrapped in \`React.lazy()\` + \`<Suspense fallback={...}>\`—typically at route boundaries or heavy modals/charts.

\`\`\`jsx
const AdminDashboard = React.lazy(() => import('./AdminDashboard'));

function App() {
  return (
    <Suspense fallback={<Spinner />}>
      <AdminDashboard />
    </Suspense>
  );
}
\`\`\``
  },
  {
    id: 'sr-react-22',
    section: 'react-js',
    number: 122,
    question: 'How do you optimize React Context to reduce re-renders?',
    answer: `Whenever a Context \`value\` changes, **every** consumer calling \`useContext\` re-renders.

### Optimization Techniques:
1. **Memoize the Provider Value** with \`useMemo\` so parent re-renders don't create a new object reference.
2. **Split State & Dispatch Contexts**: Components that only trigger actions don't re-render when state changes.
3. **Split by Domain / Frequency**: Separate fast-changing state (mouse/timer) from slow-changing state (theme/auth).

\`\`\`jsx
const value = useMemo(() => ({ user, setUser }), [user]);
return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
\`\`\``
  },
  {
    id: 'sr-react-23',
    section: 'react-js',
    number: 123,
    question: 'What are higher-order components (HOCs)?',
    answer: `A **Higher-Order Component (HOC)** is a pattern where a function takes a component and returns a **new enhanced component** with injected props or behavior (e.g., auth guards, logging).

*(Note: Custom Hooks have largely replaced HOCs for sharing stateful logic, though HOCs still appear in legacy codebases and libraries.)*

\`\`\`jsx
const withAuth = (WrappedComponent) => (props) => {
  const { isLoggedIn } = useAuth();
  return isLoggedIn ? <WrappedComponent {...props} /> : <Navigate to="/login" />;
};
\`\`\``
  },
  {
    id: 'sr-react-24',
    section: 'react-js',
    number: 124,
    question: 'What is the Flux pattern and its benefits?',
    answer: `**Flux** is an architectural pattern created by Meta for **unidirectional data flow**, inspiring Redux and \`useReducer\`.

### Data Flow Cycle:
\`Action -> Dispatcher -> Store -> View (UI)\` (and user interactions in the View dispatch new Actions).

### Benefits:
- **Predictability**: No circular two-way bindings; every state change is traceable to an explicit action.
- **Easier Debugging**: Central stores make logging, testing, and time-travel debugging straightforward.`
  },
  {
    id: 'sr-react-25',
    section: 'react-js',
    number: 125,
    question: 'Explain one-way data flow in React and its advantages.',
    answer: `In React, data flows **top-down** from parent components to child components via **read-only \`props\`**, while child components communicate upward by invoking callback functions passed from the parent.

### Advantages:
1. **Easier Debugging**: When data is wrong, you trace upward to the single owner of that state.
2. **Predictable UI**: Children cannot secretly mutate parent state.
3. **Better Performance**: Makes memoization (\`React.memo\`) and Virtual DOM diffing reliable.

\`\`\`jsx
<ChildInput value={name} onChange={(next) => setName(next)} />
\`\`\``
  },
  {
    id: 'sr-react-26',
    section: 'react-js',
    number: 126,
    question: 'How do you handle asynchronous data loading in React?',
    answer: `Handle async loading by managing **loading, error, and data** states cleanly and cancelling stale requests on unmount.

### Modern Options:
1. **TanStack Query / RTK Query (Recommended)**: Handles caching, retries, deduplication, and background refetching out of the box.
2. **\`useEffect\` + \`AbortController\`**: For simple cases without a data-fetching library.

\`\`\`jsx
const { data, isLoading, error } = useQuery({
  queryKey: ['users'],
  queryFn: () => fetch('/api/users').then((r) => r.json()),
});
\`\`\``
  },
  {
    id: 'sr-react-27',
    section: 'react-js',
    number: 127,
    question: 'Explain server-side rendering (SSR) and its benefits.',
    answer: `**SSR** renders React components into **HTML on the server for each request**, sends that HTML to the browser for an instant first paint, and then **hydrates** it with JavaScript on the client.

### Benefits:
1. **Faster First Contentful Paint (FCP / LCP)**: Users see real content immediately instead of a blank \`<div id="root"></div>\`.
2. **Better SEO**: Search engines and social crawlers receive full HTML metadata and content.
3. **Fresh Per-Request Data**: Ideal for personalized dashboards or live e-commerce pricing.`
  },
  {
    id: 'sr-react-28',
    section: 'react-js',
    number: 128,
    question: 'Explain static site generation (SSG) and its benefits.',
    answer: `**SSG** pre-renders React pages into static HTML, CSS, and JS files **at build time** (e.g., Next.js \`generateStaticParams\` / Astro), then serves them directly from a CDN.

### Benefits:
1. **Ultra-Fast TTFB**: Zero server computation per request; served straight from CDN edge nodes.
2. **High Reliability & Low Cost**: No runtime server bottlenecks under traffic spikes.
3. **Great SEO**: Full pre-rendered HTML ready for crawlers (ideal for blogs, docs, and marketing pages).`
  },
  {
    id: 'sr-react-29',
    section: 'react-js',
    number: 129,
    question: 'What is the difference between presentational and container components?',
    answer: `This pattern separates **UI rendering** from **data/business logic**:

- **Presentational (Dumb) Components**: Focus purely on *how things look*; receive data and callbacks via \`props\`, hold minimal local UI state, and are highly reusable.
- **Container (Smart) Components**: Focus on *how things work*; fetch data, connect to stores/hooks, and pass props down to presentational components.

*(In modern React, Custom Hooks often replace Container components by encapsulating logic directly.)*

\`\`\`jsx
// Presentational
const UserCard = ({ name, onSelect }) => <button onClick={onSelect}>{name}</button>;

// Container / Hook-powered
function UserContainer({ id }) {
  const { user, selectUser } = useUser(id);
  return <UserCard name={user.name} onSelect={selectUser} />;
}
\`\`\``
  },
  {
    id: 'sr-react-30',
    section: 'react-js',
    number: 130,
    question: 'What are common pitfalls in data fetching with React?',
    answer: `1. **Race Conditions**: Rapidly changing a filter/ID causes an older, slower request to overwrite a newer response -> **Fix**: Use \`AbortController\` or an \`ignore\` flag in \`useEffect\` cleanup.
2. **Request Waterfalls**: Parent fetches, waits, then child mounts and fetches -> **Fix**: Fetch in parallel (\`Promise.all\`) or hoist queries.
3. **Missing Error / Loading States**: Leaving users with a blank screen or unhandled promise rejections.
4. **Infinite Loops**: Creating a new object/function in \`useEffect\` dependencies or updating state unconditionally inside \`useEffect\`.

\`\`\`jsx
useEffect(() => {
  const controller = new AbortController();
  fetch(\`/api/items/\${id}\`, { signal: controller.signal })
    .then((r) => r.json())
    .then(setItem)
    .catch((err) => { if (err.name !== 'AbortError') setError(err); });
  return () => controller.abort(); // Prevents race conditions!
}, [id]);
\`\`\``
  }
];
