import type { Metadata } from "next";
import Link from "next/link";
import { getProject } from "@/lib/projects";
import { ProjectHero, ProjectBody } from "@/components/project";
import { Section, StatCards } from "@/components/case-study";
import { DataTable, Callout, KeyList } from "@/components/article";

const project = getProject("rl-delivery-optimisation")!;

export const metadata: Metadata = {
  title: project.title,
  description: project.shortDescription,
};

const sections = [
  { id: "overview", label: "Overview" },
  { id: "mdp", label: "Formalising the task" },
  { id: "finding", label: "The key finding" },
  { id: "contributions", label: "Contributions" },
  { id: "full-article", label: "Full investigation" },
];

export default function RLDeliveryPage() {
  const meta: [string, string][] = [
    ["Year", "2026"],
    ["Context", "Academic"],
    ["Collaboration", "Group project"],
    ["Individual follow-up", "Research article write-up"],
    ["Methods", "Value iteration · Q-learning"],
    ["Stack", "Python"],
    ["Programme", "Introduction to Reinforcement Learning"],
    ["Institution", "UPC International Winter School"],
  ];

  return (
    <>
      <ProjectHero project={project} meta={meta} />

      <ProjectBody nav={sections}>
        <p className="text-[1.1875rem] leading-relaxed text-[var(--ink)]">
          A bicycle courier on a city grid. Two stages: reach the pickup, then
          reach the drop-off. No prior knowledge of the rules. The agent learned
          the task — and then stopped improving. The interesting part was not
          building the agent. It was working out{" "}
          <em>why the learning curve went flat</em>, and discovering that the
          answer was not a hyperparameter at all.
        </p>

        <StatCards
          items={[
            {
              value: "≈ 22.85",
              label: "Return the agent plateaued at (of a 28.21 ceiling)",
            },
            {
              value: "5.36",
              label: "Points below the correct benchmark — not the ≈2.5 it first appeared",
            },
            {
              value: "8 / 56",
              label: "Layouts the compact policy solved optimally",
            },
          ]}
        />

        {/* 1 */}
        <Section id="overview" title="Overview">
          <p className="leading-relaxed text-[var(--muted)]">
            This project was completed during the{" "}
            <strong>Introduction to Reinforcement Learning</strong> module of
            the UPC International Winter School (July 2026), instructed by
            Prof. Valdinei Freire da Silva of the University of São Paulo. It
            models a sequential delivery problem as a Markov Decision Process
            and investigates why a Q-learning agent, despite completing every
            episode, could not reach the optimal return.
          </p>
          <p className="leading-relaxed text-[var(--muted)]">
            The investigation combined policy evaluation, value iteration and
            Q-learning, with a control experiment that isolated the true cause
            of the performance gap: state aliasing caused by an incomplete state
            representation.
          </p>
        </Section>

        {/* 2 */}
        <Section id="mdp" title="Formalising the task as an MDP">
          <p className="leading-relaxed text-[var(--muted)]">
            The delivery task was formalised as a deterministic MDP on a 3×3
            grid. The state is a triple{" "}
            <code className="rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[13px] text-[var(--ink)]">
              (row, col, phase)
            </code>{" "}
            where phase switches from 0 to 1 upon reaching the pickup point.
            Actions are four-directional moves; entering an obstacle tile incurs
            a cost penalty rather than blocking movement — a modelling decision
            that reflects the difference between a closed road and a slow one.
          </p>
          <DataTable
            caption="The delivery task as an MDP."
            head={["Element", "Definition"]}
            rows={[
              ["State", "s = (row, col, phase), phase ∈ {0, 1}. For a 3×3 grid, |S| = 18."],
              ["Actions", "Four one-cell moves {up, down, left, right}."],
              ["Transition", "Deterministic: T(s, a, s′) = 1 for the resulting state."],
              ["Reward", "−1 per step · −5 for the obstacle tile · +10 pickup · +20 delivery."],
              ["Terminal", "Reaching the delivery point in phase 1 ends the episode."],
            ]}
          />
          <p className="leading-relaxed text-[var(--muted)]">
            Value iteration — which has access to the full model — converged in
            nine sweeps to an optimal value of <strong>25.01</strong> at the
            start state, providing a verifiable reference before Q-learning
            began.
          </p>
        </Section>

        {/* 3 */}
        <Section id="finding" title="The key finding: state aliasing">
          <p className="leading-relaxed text-[var(--muted)]">
            Q-learning was trained for 3,000 episodes with randomised pickup
            and delivery targets each episode. The agent completed 100% of
            episodes but plateaued at a mean return of <strong>22.85</strong> —
            5.36 points below the ceiling of 28.21.
          </p>
          <Callout label="Diagnosis">
            <p>
              The pickup and delivery locations were resampled each episode but
              were <em>not</em> part of the state representation. The agent
              observed only{" "}
              <code className="rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[13px] text-[var(--ink)]">
                (row, col, phase)
              </code>
              — so genuinely different environments collapsed into identical
              states. This is <strong>state aliasing</strong>: the agent was
              forced to learn one policy for situations requiring different
              decisions.
            </p>
          </Callout>
          <p className="leading-relaxed text-[var(--muted)]">
            A control experiment — the same training with <em>fixed</em> targets
            — separated the effect of the learning rate from the effect of the
            representation. When targets were fixed, α made almost no
            difference. When targets were random, only small α values worked.
            This showed the problem was not the learning rate — it was the
            representation.
          </p>
          <DataTable
            numeric
            caption="Effect of adding target coordinates to the state. Ten seeds, 3,000 episodes."
            head={["State representation", "Visited states", "Avg. return (final 100 eps.)"]}
            rows={[
              ["(row, col, phase)", "18", "22.85 ± 0.36"],
              ["+ P1 and D1 coordinates", "≈ 806", "27.59 ± 0.12"],
              [<em key="ceil">Ceiling — mean optimal undiscounted return</em>, "—", "28.21"],
            ]}
          />
        </Section>

        {/* 4 */}
        <Section id="contributions" title="Contributions">
          <p className="leading-relaxed text-[var(--muted)]">
            The modelling and experiments below were carried out as a group
            project. My individual follow-up was the research article that
            documents the investigation.
          </p>
          <KeyList
            items={[
              {
                term: "MDP formalisation.",
                detail:
                  "Defined the full MDP (state space, action set, transition function, reward structure) and verified the optimal value by hand before running any algorithm.",
              },
              {
                term: "Reference benchmark.",
                detail:
                  "Implemented value iteration to establish an optimal reference before Q-learning, clarifying that the Q-learning gap was not a training artefact.",
              },
              {
                term: "Control experiment design.",
                detail:
                  "Designed the fixed-vs-randomised control condition that separated representation failure from hyperparameter sensitivity.",
              },
              {
                term: "Diagnosis and extended state.",
                detail:
                  "Identified state aliasing as the structural cause and verified the fix by extending the state to include target coordinates, raising return from 22.85 to 27.59.",
              },
            ]}
          />
        </Section>

        {/* 5 */}
        <Section id="full-article" title="Full investigation">
          <p className="leading-relaxed text-[var(--muted)]">
            The complete write-up — including all experimental tables, the
            full control experiment, discussion of scaling implications and the
            original PDF report — is in the companion research article.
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
              Download PDF report ↗
            </a>
          </div>
        </Section>
      </ProjectBody>
    </>
  );
}
