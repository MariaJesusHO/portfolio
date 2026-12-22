/**
 * Functional view of Facilita Perú: who uses it and what passes between
 * them. Drawn from the platform's own modules and screens, not from its
 * internal architecture. Inline SVG so it follows the light/dark tokens;
 * vertical so it stays legible from mobile up.
 */

const X = 10;
const W = 340;
const CX = X + W / 2;
const PAD = 14;
const GAP = 10;
const CHIP_W = (W - PAD * 2 - GAP) / 2;
const CHIP_H = 38;

const ENTITY = { y: 8, h: 66 };
const PLATFORM = { y: 118, h: 252 };
const CITIZEN = { y: 414, h: 66 };
const CHIPS_Y = PLATFORM.y + 58;

const modules = [
  "Forms & templates",
  "Requests & documents",
  "Service configuration",
  "Users & permissions",
  "Queries & payments",
  "Statistics & reports",
];

function Down({ y1, y2, label }: { y1: number; y2: number; label: string }) {
  return (
    <>
      <line
        x1={CX}
        y1={y1}
        x2={CX}
        y2={y2 - 2}
        stroke="var(--accent)"
        strokeWidth={1.5}
        markerEnd="url(#facilita-arrow)"
      />
      <text x={CX + 12} y={(y1 + y2) / 2 + 4} fontSize={12} fontWeight={500} fill="var(--ink)">
        {label}
      </text>
    </>
  );
}

/** Return path on the right-hand side, from a lower box up to a higher one. */
function Up({ from, to, label }: { from: number; to: number; label: string }) {
  const lx = X + W + 34;
  return (
    <>
      <path
        d={`M${X + W} ${from} H${lx} V${to} H${X + W + 2}`}
        fill="none"
        stroke="var(--accent)"
        strokeWidth={1.5}
        strokeDasharray="5 4"
        markerEnd="url(#facilita-arrow)"
      />
      <text
        x={lx + 14}
        y={(from + to) / 2}
        fontSize={12}
        fill="var(--accent-strong)"
        textAnchor="middle"
        transform={`rotate(-90 ${lx + 14} ${(from + to) / 2})`}
      >
        {label}
      </text>
    </>
  );
}

function Actor({ y, h, title, line }: { y: number; h: number; title: string; line: string }) {
  return (
    <g>
      <rect x={X} y={y} width={W} height={h} rx={10} fill="var(--card)" stroke="var(--line-strong)" />
      <text x={X + 16} y={y + 27} fontSize={15} fontWeight={600} fill="var(--title)">
        {title}
      </text>
      <text x={X + 16} y={y + 48} fontSize={12} fill="var(--muted)">
        {line}
      </text>
    </g>
  );
}

export function FacilitaEcosystemDiagram() {
  const helpY = CHIPS_Y + 3 * (CHIP_H + GAP);
  return (
    <figure className="min-w-0">
      <div className="rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-6">
        <svg
          viewBox="0 0 430 490"
          className="mx-auto h-auto w-full max-w-[520px]"
          role="img"
          aria-labelledby="facilita-title facilita-desc"
        >
          <title id="facilita-title">How Facilita Perú connects public entities and citizens</title>
          <desc id="facilita-desc">
            Public servants in each public entity, with their own roles and
            permissions, use the shared Facilita platform to configure and
            publish services. The platform groups forms and templates, requests
            and documents, service configuration, users and permissions, quick
            queries and payments, and statistics and reports, supported by a
            help centre with tutorials. Citizens use the published forms and
            services on desktop or mobile; their requests and documents return
            to the platform, which routes them to the entity&apos;s inbox along
            with statistics.
          </desc>
          <defs>
            <marker
              id="facilita-arrow"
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

          <Actor
            {...ENTITY}
            title="Public entities"
            line="Public servants, each with a role and permissions"
          />
          <Down y1={ENTITY.y + ENTITY.h} y2={PLATFORM.y} label="configure and publish" />

          {/* Platform */}
          <rect
            x={X}
            y={PLATFORM.y}
            width={W}
            height={PLATFORM.h}
            rx={12}
            fill="var(--accent-soft)"
            stroke="var(--accent)"
          />
          <text x={X + PAD} y={PLATFORM.y + 27} fontSize={15} fontWeight={600} fill="var(--title)">
            Facilita Perú
          </text>
          <text x={X + PAD} y={PLATFORM.y + 45} fontSize={12} fill="var(--muted)">
            One shared platform, used by many public entities
          </text>
          {modules.map((m, i) => {
            const cx = X + PAD + (i % 2) * (CHIP_W + GAP);
            const cy = CHIPS_Y + Math.floor(i / 2) * (CHIP_H + GAP);
            return (
              <g key={m}>
                <rect x={cx} y={cy} width={CHIP_W} height={CHIP_H} rx={8} fill="var(--card)" stroke="var(--line-strong)" />
                <text x={cx + 10} y={cy + CHIP_H / 2 + 4} fontSize={12} fontWeight={500} fill="var(--ink)">
                  {m}
                </text>
              </g>
            );
          })}
          <rect
            x={X + PAD}
            y={helpY}
            width={W - PAD * 2}
            height={30}
            rx={8}
            fill="none"
            stroke="var(--line-strong)"
            strokeDasharray="4 4"
          />
          <text x={X + PAD + 10} y={helpY + 19} fontSize={12} fill="var(--muted)">
            Help centre and tutorials, alongside every module
          </text>

          <Down y1={PLATFORM.y + PLATFORM.h} y2={CITIZEN.y} label="published forms and services" />
          <Actor
            {...CITIZEN}
            title="Citizens"
            line="Submit requests online, on desktop or mobile"
          />

          <Up from={CITIZEN.y + CITIZEN.h / 2} to={PLATFORM.y + PLATFORM.h - 40} label="requests" />
          <Up from={PLATFORM.y + 40} to={ENTITY.y + ENTITY.h / 2} label="inbox" />
        </svg>
      </div>
      <figcaption className="t-meta mt-2">
        A functional view, not the system architecture. Entities configure and
        publish services on one shared platform; citizens complete them online,
        and their requests return to each entity&apos;s inbox. Dashed lines show
        what flows back.
      </figcaption>
    </figure>
  );
}
