import { useEffect, useRef, useState } from "react";

const STAGES = ["Ticket", "Plan", "Code", "Review", "Merge"];
const AGENT_DELAY_MS = 1500;

type Step = {
  stage: number;
  title: string;
  copy: string;
  /** Button label. Steps without one are agent work and advance on a timer. */
  action?: string;
};

// A scripted, fictional ticket. Nothing here talks to a real service.
const STEPS: Step[] = [
  {
    stage: 0,
    title: "LB-42 · Filter my reading list",
    copy: "As a reader, I want to hide finished books so I can pick my next read without scrolling through books I’ve read.",
    action: "Start demo →",
  },
  {
    stage: 1,
    title: "Planning agent · Reading the ticket",
    copy: "Checking the book list, existing filters and how each book stores its reading status.",
  },
  {
    stage: 1,
    title: "Your decision · Approve the plan?",
    copy: "Add an “Unread only” switch. Keep it off by default, preserve the current sort order and show a clear message if no books match.",
    action: "Approve plan →",
  },
  {
    stage: 2,
    title: "Coding agent · Implementing the filter",
    copy: "Adding the switch to the toolbar and applying the unread filter to the sorted list.",
  },
  {
    stage: 3,
    title: "Review agent · Checking the change",
    copy: "Testing the default view, the order of unread books and the empty list.",
  },
  {
    stage: 3,
    title: "Your decision · Merge the PR?",
    copy: "3 checks passed. The switch starts off, unread books stay in order, and the empty view says “You’ve read everything” with a way to clear the filter.",
    action: "Approve & merge →",
  },
  {
    stage: 4,
    title: "✓ Merged · LB-42",
    copy: "The simulated PR is merged. You approved the approach before the code was written and checked the result before it shipped. No external services were contacted.",
    action: "Replay demo ↻",
  },
];
const LAST = STEPS.length - 1;

export function PipelineDemo() {
  const [current, setCurrent] = useState(0);
  const goRef = useRef<HTMLButtonElement>(null);
  const step = STEPS[current];
  const working = !step.action;
  const merged = current === LAST;

  // Only agent steps get a timer, so both approvals wait indefinitely.
  useEffect(() => {
    if (!working) return;
    const timer = setTimeout(() => setCurrent(current + 1), AGENT_DELAY_MS);
    return () => clearTimeout(timer);
  }, [current, working]);

  function advance() {
    if (!working) setCurrent(merged ? 0 : current + 1);
  }

  function restart() {
    setCurrent(0);
    // Restart is about to disappear; don't leave keyboard focus behind on it.
    goRef.current?.focus();
  }

  return (
    <div className="demo" role="group" aria-label="Pipeline simulation">
      <div className="row">
        <small>Pipeline simulation</small>
        <small>Fictional ticket</small>
      </div>
      <ol className="steps">
        {STAGES.map((name, i) => {
          const past = i < step.stage || merged;
          const now = !past && i === step.stage;
          return (
            <li
              key={name}
              className={past ? "past" : now ? "now" : undefined}
              aria-current={now ? "step" : undefined}
            >
              {name}
              {past && <span className="sr-only"> (done)</span>}
            </li>
          );
        })}
      </ol>
      <div className="stage" aria-live="polite" aria-atomic="true">
        <strong>{step.title}</strong>
        <p>{step.copy}</p>
      </div>
      <div className="row controls">
        {current > 0 && !merged && (
          <button type="button" onClick={restart}>
            Restart
          </button>
        )}
        {/* aria-disabled, not disabled: a disabled button drops keyboard focus. */}
        <button
          ref={goRef}
          type="button"
          className="go"
          aria-disabled={working}
          onClick={advance}
          onKeyDown={(e) => {
            // A held Enter key must not approve a decision as it appears.
            if (e.repeat && e.key === "Enter") e.preventDefault();
          }}
        >
          {step.action ?? "Agent working…"}
        </button>
      </div>
      <noscript>
        <style>{".controls{display:none!important}"}</style>
        <p>
          The interactive demo needs JavaScript. In it, agents plan, code and
          review this ticket, and you approve the plan and the merge.
        </p>
      </noscript>
    </div>
  );
}
