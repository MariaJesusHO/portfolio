import type { Metadata } from "next";
import Link from "next/link";
import { getProject } from "@/lib/projects";
import { ProjectHero, ProjectBody } from "@/components/project";
import { Section, StatCards } from "@/components/case-study";
import { DataTable, Callout, KeyList } from "@/components/article";
import { AnimatedFigure } from "@/components/AnimatedFigure";

const project = getProject("rl-delivery-optimisation")!;

export const metadata: Metadata = {
  title: project.title,
  description: project.shortDescription,
};

const sections = [
  { id: "replay", label: "Two cities, one observation" },
  { id: "mdp", label: "Formalising the task" },
  { id: "results", label: "Across ten seeds" },
  { id: "limits", label: "Limits" },
  { id: "contributions", label: "Team and individual work" },
  { id: "full-article", label: "Full investigation" },
];

const code =
  "rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[13px] text-[var(--ink)]";

export default function GridRiderPage() {
  const meta: [string, string][] = [
    ["Year", "2026"],
    ["Context", "Academic, with individual follow-up"],
    ["Collaboration", "Team of five"],
    ["Individual follow-up", "Aliasing study, article, notebook, replay"],
    ["Methods", "Value iteration · Q-learning"],
    ["Stack", "Python · NumPy · Matplotlib"],
    ["Programme", "Introduction to Reinforcement Learning"],
    ["Institution", "UPC International Winter School"],
  ];

  return (
    <>
      <ProjectHero project={project} meta={meta} />

      <ProjectBody nav={sections}>
        <p className="text-[1.1875rem] leading-relaxed text-[var(--ink)]">
          Two couriers pick up a parcel at the same bakery. In one city the
          customer lives one block east; in the other, one block west. A
          courier that sees only its position and whether it carries a parcel
          faces the same decision in both cities, yet the best move changes.
          That is <strong>state aliasing</strong>. GridRider measures what it
          costs in a 3×3 delivery world using tabular Q-learning.
        </p>

        <AnimatedFigure
          src="/images/projects/gridrider/replay.gif"
          poster="/images/projects/gridrider/replay-poster.png"
          width={900}
          height={590}
          alt="Pixel-art replay of two delivery ducks on the same 3×3 city. The compact-state agent, which sees only its position and phase, takes a long detour; the full-state agent, which also sees both addresses, delivers in two steps."
          caption={
            <>
              Two recorded examples from seed 0: compact state (left) and full
              state (right). The replay runs offline and does not train a
              model.{" "}
              <a
                href="/demos/gridrider-replay.html"
                target="_blank"
                rel="noopener noreferrer"
                className="prose-link"
              >
                Open the interactive replay
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </>
          }
        />

        <StatCards
          items={[
            {
              value: "+4.74",
              label: "Mean return gained by adding both addresses (10 seeds)",
            },
            {
              value: "18 → 806",
              label: "Mean visited state keys, compact vs full state",
            },
            {
              value: "28.21",
              label: "Mean optimal undiscounted return across the 56 layouts",
            },
          ]}
        />

        {/* 1 */}
        <Section id="replay" title="Two cities, one observation">
          <p className="leading-relaxed text-[var(--muted)]">
            At pickup, the compact observation is{" "}
            <code className={code}>(2, 1, delivery)</code> in both examples. A
            deterministic policy that uses only that observation must choose the
            same move in both cities, so no amount of extra training can
            resolve the ambiguity. The full observation distinguishes the two
            destinations, so the policy can turn either way.
          </p>
          <DataTable
            numeric
            caption="The two recorded routes shown in the replay (seed 0)."
            head={["Example", "Compact state", "Full state"]}
            rows={[
              ["City A · east", "14 steps · +18", "2 steps · +30"],
              ["City B · west", "8 steps · +24", "2 steps · +30"],
            ]}
          />
        </Section>

        {/* 2 */}
        <Section id="mdp" title="Formalising the task as an MDP">
          <p className="leading-relaxed text-[var(--muted)]">
            The delivery task is a deterministic MDP on a 3×3 grid with two
            stages: reach the pickup, then reach the drop-off. Entering the
            obstacle costs a penalty rather than blocking movement, the
            difference between a closed road and a slow one.
          </p>
          <DataTable
            caption="The delivery task as an MDP."
            head={["Element", "Definition"]}
            rows={[
              ["State (compact)", "s = (row, col, phase), phase ∈ {0, 1}. For a 3×3 grid, |S| = 18."],
              ["Actions", "Four one-cell moves {up, down, left, right}."],
              ["Transition", "Deterministic: T(s, a, s′) = 1 for the resulting state."],
              ["Reward", "−1 per step · −5 for the obstacle tile · +10 pickup · +20 delivery."],
              ["Terminal", "Reaching the delivery point in phase 1 ends the episode."],
            ]}
          />
          <p className="leading-relaxed text-[var(--muted)]">
            Value iteration, which has access to the full model, converged in
            nine sweeps to an optimal value of <strong>25.01</strong> at the
            start state for one fixed layout. That gave a verifiable reference
            before Q-learning, where pickup and delivery points are resampled
            every episode.
          </p>
        </Section>

        {/* 3 */}
        <Section id="results" title="What changed across ten seeds?">
          <p className="leading-relaxed text-[var(--muted)]">
            Both agents completed 100% of deliveries during training. The
            difference appeared in the return earned along the way.
          </p>
          <DataTable
            numeric
            caption="Undiscounted return averaged over the final 100 of 3,000 episodes per run, then summarised across 10 seeds."
            head={["Observation", "Mean return ± SD", "Mean visited keys"]}
            rows={[
              ["Compact · row, column, phase", "22.85 ± 0.36", "18"],
              ["Full · plus both addresses", "27.59 ± 0.12", "806"],
            ]}
          />
          <Callout label="Diagnosis">
            <p>
              The pickup and delivery points were resampled each episode but
              were <em>not</em> part of the compact state, so different cities
              collapsed into identical states. A control experiment with fixed
              targets showed that the learning rate made almost no difference
              once the targets stopped moving: the plateau came from the
              representation, not from a hyperparameter.
            </p>
          </Callout>
        </Section>

        {/* 4 */}
        <Section id="limits" title="Limits of the comparison">
          <p className="leading-relaxed text-[var(--muted)]">
            The replay illustrates two routes, while the table summarises
            training runs; neither measures performance on a real delivery
            network. Both examples use the original layout, where the starting
            square and the obstacle coincide. Moving the obstacle off the
            starting square reduces the layout count from 56 to 42; the
            notebook examines that change with planning only, and comparing
            both learned policies on the revised layout remains an open
            experiment.
          </p>
          <p className="leading-relaxed text-[var(--muted)]">
            The English notebook passed <strong>20 of 20</strong> numerical
            checks against the values recorded in the study (Python 3.13,
            NumPy 2.5, Matplotlib 3.11).
          </p>
        </Section>

        {/* 5 */}
        <Section id="contributions" title="Team and individual work">
          <p className="leading-relaxed text-[var(--muted)]">
            GridRider grew out of a team project (“The Delivery Guys”, five
            members) in the reinforcement learning course taught by Valdinei
            Freire of Universidade de São Paulo at the UPC International Winter
            School. USP issued the course certificate.
          </p>
          <h3 className="eyebrow">Team project</h3>
          <KeyList
            items={[
              {
                term: "Environment and algorithms.",
                detail:
                  "Built the initial delivery environment and explored policy evaluation, value iteration and Q-learning.",
              },
              {
                term: "First experiments.",
                detail:
                  "Tested hyperparameters and experimented with adding the pickup and delivery coordinates to the state.",
              },
            ]}
          />
          <h3 className="eyebrow">My individual follow-up, after the course (not part of the team submission)</h3>
          <KeyList
            items={[
              {
                term: "State-aliasing investigation.",
                detail:
                  "Revisited the implementation in response to instructor feedback, diagnosed state aliasing and compared both representations across ten seeds.",
              },
              {
                term: "Research article.",
                detail: "Wrote the research article independently.",
              },
              {
                term: "Notebook and replay.",
                detail:
                  "Prepared the English notebook, which reproduces the values recorded in the study (20 of 20 checks), and developed the pixel-art interactive replay with AI assistance.",
              },
            ]}
          />
        </Section>

        {/* 6 */}
        <Section id="full-article" title="Full investigation">
          <p className="leading-relaxed text-[var(--muted)]">
            The article covers the control experiment, the decomposition of the
            performance gap, the sensitivity to α and γ and what the result
            means for larger grids. Figures for the optimal policy, the learning
            curves and the α sweep are in the companion article.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/research/reinforcement-learning-state-aliasing"
              className="btn btn-primary"
            >
              Read: When RL Stops Improving →
            </Link>
            <a
              href="/docs/reinforcement-learning-state-aliasing.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              Download PDF ↗
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href="https://github.com/MariaJesusHO/gridrider"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              Code &amp; notebook on GitHub ↗
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </Section>
      </ProjectBody>
    </>
  );
}
