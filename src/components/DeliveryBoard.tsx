import { useEffect, useRef, useState } from "react";
import "./DeliveryBoard.css";

const lanes = ["Ready to work", "Drafting", "Draft to review", "In progress", "PR review"];
const owners = ["Human", "Agent", "Human", "Agent or human", "Human"];
const tickets = [
  { id: "BIL-12", name: "CSV export", brief: "Add a CSV export to the invoice list so customers can reconcile invoices in a spreadsheet. Include the invoice number, customer name, date and total in each row." },
  { id: "BIL-13", name: "Due dates", brief: "Show the due date next to the invoice date in the billing table. Customers should be able to see which payments are coming up without opening each invoice." },
];
type Phase = "ready" | "drafting" | "draft" | "coding" | "repair" | "review";
type Ticket = { human: boolean; phase: Phase };
const initial: Ticket = { human: false, phase: "ready" };
const lane: Record<Phase, number> = {
  ready: 0, drafting: 1, draft: 2, coding: 3, repair: 3, review: 4,
};

function DraftBrief({ index, job }: { index: number; job: Ticket }) {
  const csv = index === 0;
  const brief = (
    <div className="draft-brief">
      <p><b>What</b> {csv
        ? "Export invoice numbers, customers, dates and totals to CSV."
        : "Show each invoice’s due date beside its issue date."}</p>
      <p><b>Why</b> {csv
        ? "Customers reconcile invoices in a spreadsheet."
        : "Customers need to spot upcoming payments without opening each invoice."}</p>
      <p><b>Where</b> {csv
        ? "Billing → Invoices, in the table toolbar."
        : "Billing → Invoices, in the date columns."}</p>
      <p><b>Assumptions made</b> {describe(index, { ...job, phase: "draft" })[1]}</p>
    </div>
  );
  return job.phase === "draft" ? brief : <details><summary>View drafted brief</summary>{brief}</details>;
}

function describe(index: number, ticket: Ticket) {
  const { phase } = ticket;
  const csv = index === 0;
  switch (phase) {
    case "ready":
      return ticket.human ? ["Assign to yourself", "Move the ticket to In progress to start work without an agent."] : ["Assign to agent", "Move the ticket to Drafting to have the agent prepare a brief for you to review."];
    case "drafting":
      return ["Drafter working", "Reading the ticket and checking the invoice table and its tests."];
    case "draft":
      if (!csv) return ["Review the draft", "Use the existing date format. If an invoice has no due date, show “No due date”."];
      return ["Review the assumption", "Export every invoice matching the filter, including rows on other pages. Ignore the checkboxes."];
    case "coding":
      if (ticket.human) return ["Your implementation", csv ? "You implemented export for the checked invoices. Move your PR to review when ready." : "You added a due date column and a fallback for invoices without a date. Send your PR for review."];
      return ["Implementer working", csv ? "Adding the CSV action and testing the export scope in the draft." : "Adding a column and running the repository checks."];
    case "repair":
      return ["Check failed · Repairing", "The date formatter crashes on an empty value. The agent is adding the missing fallback and rerunning the tests."];
    case "review":
      if (ticket.human) return ["PR ready · GitHub checks passed", csv ? "A teammate verified that only the two checked invoices are exported." : "A teammate verified that missing dates show “No due date”."];
      if (!csv) return ["PR ready · GitHub checks passed", "The second run passed. An invoice without a date now shows “No due date”. The PR includes a regression test for that case."];
      return ["PR ready · GitHub checks passed", "With 24 matching invoices and 2 selected, the downloaded CSV contains 24 invoices. The tests verify the filter across pages."];

  }
}

function AutomaticStep({ phase, advance }: { phase: Phase; advance: () => void }) {
  const callback = useRef(advance);
  useEffect(() => { callback.current = advance; }, [advance]);
  useEffect(() => {
    const timer = window.setTimeout(() => callback.current(), phase === "repair" ? 3200 : 1900);
    return () => window.clearTimeout(timer);
  }, [phase]);
  return null;
}

function nextPhase(phase: Phase, index: number): Phase | undefined {
  if (phase === "drafting") return "draft";
  if (phase === "coding" && index === 1) return "repair";
  if (["coding", "repair"].includes(phase)) return "review";
}

export function DeliveryBoard() {
  const [jobs, setJobs] = useState([initial, initial]);
  const [active, setActive] = useState<number | null>(null);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const job = active === null ? null : jobs[active];

  function update(i: number, patch: Partial<Ticket>) {
    const restoreFocus = cards.current[i] === document.activeElement;
    if (restoreFocus) requestAnimationFrame(() => cards.current[i]?.focus({ preventScroll: true }));
    setJobs(prev => prev.map((t, n) => i === n ? { ...t, ...patch } : t));
  }

  function close() {
    setActive(null);
    if (active !== null) requestAnimationFrame(() => cards.current[active]?.focus({ preventScroll: true }));
  }

  function card(i: number) {
    const ticket = tickets[i];
    const { phase, human } = jobs[i];
    return (
      <button className="ticket" key={ticket.id} aria-haspopup="dialog"
        ref={el => { cards.current[i] = el; }} onClick={() => setActive(i)}>
        <span>{ticket.id}</span>
        <b>{ticket.name}</b>
        <span>{phase === "ready" ? "Unassigned" : human ? "You" : "Agent"}</span>
      </button>
    );
  }

  const allReady = jobs.every(t => t.phase === "ready");
  return (
    <div className="demo delivery" role="group" aria-label="Fictional invoice delivery board"
      onKeyDown={e => { if (e.repeat && (e.key === "Enter" || e.key === " ")) e.preventDefault(); }}>
      {jobs.map(({ phase, human }, i) => {
        const next = !human && nextPhase(phase, i);
        return next && <AutomaticStep key={i} phase={phase} advance={() => update(i, { phase: next })} />;
      })}
      <div inert={active !== null}>
        <div className="row">
          <small>Simulation · Billing</small>
          <button onClick={() => setJobs([initial, initial])}>Restart</button>
        </div>
        <div className="lanes">
          {lanes.map((label, n) => (
            <div className="lane" key={label}>
              <div><strong>{label}</strong><span>{owners[n]}</span></div>
              {jobs.map((t, i) => lane[t.phase] === n && card(i))}
            </div>
          ))}
        </div>
        <div className={allReady ? "summary" : "sr-only"} role="status">
          {jobs.map((t, i) => t.phase !== "ready" && <div key={i}>{tickets[i].id} · {describe(i, t)[0]}</div>)}
          {allReady && "Open a ticket in Ready to work to get started."}
        </div>
      </div>
      {job && active !== null && (
        <TicketDialog index={active} job={job} close={close} change={patch => update(active, patch)} />
      )}
      <noscript><style>{".delivery { display:none }"}</style></noscript>
    </div>
  );
}

function TicketDialog({ index, job, close, change }: {
  index: number; job: Ticket; close: () => void; change: (patch: Partial<Ticket>) => void;
}) {
  const ticket = tickets[index];
  const { phase } = job;
  const [target, setTarget] = useState<Phase>(phase);
  const [assignee, setAssignee] = useState(phase === "ready" ? "" : job.human ? "You" : "Agent");
  const human = assignee === "You";
  const [title, detail] = describe(index, { ...job, human });
  const dialog = useRef<HTMLDivElement>(null);
  useEffect(() => { dialog.current?.focus(); }, []);
  const next = phase === "ready" ? human ? "coding" : "drafting"
    : phase === "draft" ? "coding" : phase === "coding" && human ? "review"
    : null;

  return (
    <div className="ticket-overlay" onClick={e => { if (e.target === e.currentTarget) close(); }}>
      <div className="ticket-dialog" role="dialog" aria-label={ticket.name} ref={dialog} tabIndex={-1}
        onKeyDown={e => {
          if (e.key === "Escape") close();
          if (e.key !== "Tab") return;
          const controls = e.currentTarget.querySelectorAll<HTMLElement>("button:enabled, select:enabled");
          const first = controls[0];
          const last = controls[controls.length - 1];
          if (e.shiftKey && (e.target === first || e.target === e.currentTarget)) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && e.target === last) {
            e.preventDefault();
            first.focus();
          }
        }}>
        <div className="row">
          <small>{ticket.id}</small>
          <button aria-label="Close ticket" onClick={close}>×</button>
        </div>
        <div className="ticket-body">
          <div>
            <strong>{ticket.name}</strong>
            {human || phase === "ready" || phase === "drafting"
              ? <p>{ticket.brief}</p>
              : <DraftBrief index={index} job={job} />}
            <div role="status">
              {phase !== "ready" && phase !== "draft" && <div className="ticket-update">
                <b>{title}</b><p>{detail}</p>
              </div>}
            </div>
          </div>
          <div className="fields">
            <label>Assignee
              <select disabled={phase !== "ready"} value={assignee}
                onChange={e => { setAssignee(e.target.value); setTarget("ready"); }}>
                <option value="" aria-label="Unassigned" />
                <option>Agent</option><option>You</option>
              </select>
            </label>
            <label>Status
              <select disabled={!assignee || !next} value={target === next ? next : phase}
                onChange={e => setTarget(e.target.value as Phase)}>
                <option value={phase}>{lanes[lane[phase]]}</option>
                {assignee && next && <option value={next}>{lanes[lane[next]]}</option>}
              </select>
            </label>
          </div>
        </div>
        <div className="ticket-actions">
          {next ? <button className="go" disabled={!assignee || target !== next} onClick={() => {
            change({ phase: next, human });
            close();
          }}>Update status</button>
          : <button className="go" onClick={close}>Back to board</button>}
        </div>
        {phase === "review" && <div className="ticket-help">
          Review the PR in GitHub and verify that the change matches the ticket. Once the PR is merged, Jira automatically marks the ticket as <b>Done</b>.
        </div>}
        {next && <div className="ticket-help" role="status">
          <b>Simulation tip</b>
          {!assignee ? "Choose an assignee to get started." : target === next
            ? "Select Update status to move the ticket."
            : phase === "ready" ? detail : <>Set the status to <b>{lanes[lane[next]]}</b> to continue.</>}
        </div>}
      </div>
    </div>
  );
}
