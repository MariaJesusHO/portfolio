/**
 * Pipeline of the UX Engineering Flow, drawn from the repository's own
 * documentation (agents/ux-engineering-flow-agent.md: pipeline overview,
 * agent-to-skill mapping, approval gates and QA verdict routing). Inline SVG
 * so it follows the site's light/dark tokens.
 */

type Stage = {
  y: number;
  h: number;
  title: string;
  lines: string[];
};

const X = 10;
const W = 340;
const CX = X + W / 2;

const stages: Stage[] = [
  {
    y: 112,
    h: 60,
    title: "Agent 1 · Context Intake",
    lines: ["Steps 0–3 · skill: ux-context-intake"],
  },
  {
    y: 228,
    h: 60,
    title: "Agent 2 · Component Reuse",
    lines: ["Steps 4–6 · skill: react-component-governance"],
  },
  {
    y: 352,
    h: 60,
    title: "Agent 3 · UX/UI Implementation",
    lines: ["Step 7 · writes the React/TypeScript code"],
  },
  {
    y: 476,
    h: 76,
    title: "Agent 4 · QA & Accessibility",
    lines: [
      "Steps 8–9 · skill: ux-engineering-qa",
      "Accessibility, visual, code and docs checks",
    ],
  },
  {
    y: 600,
    h: 60,
    title: "Agent 5 · Git Delivery",
    lines: ["Step 10 · branch, commit, pull request"],
  },
];

/** Labels on the arrows between consecutive stages. */
const handoffs: string[][] = [
  ["Context Brief"],
  ["Component Governance Report", "Gate 1 · advisory user check"],
  ["Implementation Report", "Gate 2 · advisory user check"],
  ["APPROVE / APPROVE WITH NOTES"],
];

function Arrow({ y1, y2 }: { y1: number; y2: number }) {
  return (
    <line
      x1={CX}
      y1={y1}
      x2={CX}
      y2={y2 - 2}
      stroke="var(--accent)"
      strokeWidth={1.5}
      markerEnd="url(#uxflow-arrow)"
    />
  );
}

export function UxFlowDiagram() {
  const qa = stages[3];
  const impl = stages[2];
  const loopX = X + W + 45;
  const loopFrom = qa.y + qa.h / 2;
  const loopTo = impl.y + impl.h / 2;
  const last = stages[stages.length - 1];
  const endY = last.y + last.h + 32;

  return (
    <figure className="min-w-0">
      <div className="rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-6">
        <svg
          viewBox="0 0 430 740"
          className="mx-auto h-auto w-full max-w-[520px]"
          role="img"
          aria-labelledby="uxflow-title uxflow-desc"
        >
          <title id="uxflow-title">UX Engineering Flow pipeline</title>
          <desc id="uxflow-desc">
            Any context source is turned into a Context Brief by Agent 1
            (steps 0 to 3). Agent 2 inspects the repository and decides what to
            reuse or create (steps 4 to 6), followed by an advisory user check.
            Agent 3 implements the UI (step 7), followed by a second advisory
            user check. Agent 4 runs accessibility, visual, code and
            documentation checks (steps 8 and 9): a BLOCKED verdict returns the
            work to step 7, for at most three review cycles before escalating to
            the user; an approval passes it to Agent 5, which commits or opens a
            pull request (step 10) and writes a Delivery Report.
          </desc>
          <defs>
            <marker
              id="uxflow-arrow"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0 0 L10 5 L0 10 z" fill="var(--accent)" />
            </marker>
          </defs>

          {/* Inputs */}
          <rect
            x={X}
            y={8}
            width={W}
            height={72}
            rx={10}
            fill="var(--card)"
            stroke="var(--line-strong)"
            strokeDasharray="4 4"
          />
          <text x={X + 16} y={32} fontSize={15} fontWeight={600} fill="var(--title)">
            Any context is a valid start
          </text>
          <text x={X + 16} y={52} fontSize={12} fill="var(--muted)">
            Jira · Figma · Drive · GitHub · a text idea
          </text>
          <text x={X + 16} y={69} fontSize={12} fill="var(--muted)">
            an audio explanation · mixed sources · none
          </text>
          <Arrow y1={80} y2={stages[0].y} />

          {/* Agents */}
          {stages.map((s, i) => (
            <g key={s.title}>
              <rect
                x={X}
                y={s.y}
                width={W}
                height={s.h}
                rx={10}
                fill="var(--card)"
                stroke="var(--line-strong)"
              />
              <text
                x={X + 16}
                y={s.y + 25}
                fontSize={15}
                fontWeight={600}
                fill="var(--title)"
              >
                {s.title}
              </text>
              {s.lines.map((line, j) => (
                <text
                  key={line}
                  x={X + 16}
                  y={s.y + 45 + j * 17}
                  fontSize={12}
                  fill="var(--muted)"
                >
                  {line}
                </text>
              ))}
              {i < stages.length - 1 && (
                <>
                  <Arrow y1={s.y + s.h} y2={stages[i + 1].y} />
                  {handoffs[i].map((label, j) => (
                    <text
                      key={label}
                      x={CX + 12}
                      y={s.y + s.h + 22 + j * 16}
                      fontSize={12}
                      fontWeight={j === 0 ? 500 : 400}
                      fill={j === 0 ? "var(--ink)" : "var(--accent-strong)"}
                    >
                      {label}
                    </text>
                  ))}
                </>
              )}
            </g>
          ))}

          {/* QA verdict BLOCKED → back to implementation */}
          <path
            d={`M${X + W} ${loopFrom} H${loopX} V${loopTo} H${X + W + 2}`}
            fill="none"
            stroke="var(--accent)"
            strokeWidth={1.5}
            strokeDasharray="5 4"
            markerEnd="url(#uxflow-arrow)"
          />
          <text
            x={loopX + 14}
            y={(loopFrom + loopTo) / 2}
            fontSize={12}
            fontWeight={600}
            fill="var(--accent-strong)"
            textAnchor="middle"
            transform={`rotate(-90 ${loopX + 14} ${(loopFrom + loopTo) / 2})`}
          >
            BLOCKED · max 3 cycles
          </text>

          {/* Output */}
          <Arrow y1={last.y + last.h} y2={endY} />
          <rect
            x={X}
            y={endY}
            width={W}
            height={40}
            rx={20}
            fill="var(--accent-soft)"
            stroke="var(--accent)"
          />
          <text
            x={CX}
            y={endY + 25}
            fontSize={13}
            fontWeight={600}
            fill="var(--accent-strong)"
            textAnchor="middle"
          >
            Commit or pull request + Delivery Report
          </text>
        </svg>
      </div>
      <figcaption className="t-meta mt-2">
        The pipeline as specified in the repository. The orchestrator
        (ux-engineering-flow-agent) routes every step; both user checks are
        advisory and can be skipped in fast-iteration mode. After three blocked
        QA cycles the orchestrator escalates to the user.
      </figcaption>
    </figure>
  );
}
