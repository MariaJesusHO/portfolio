import type { Metadata } from "next";
import { getProject } from "@/lib/projects";
import { ProjectHero, ProjectBody } from "@/components/project";
import { Section } from "@/components/case-study";
import { Callout, KeyList } from "@/components/article";
import { UxFlowDiagram } from "@/components/UxFlowDiagram";

const project = getProject("multi-agent-ux-flow")!;

export const metadata: Metadata = {
  title: project.title,
  description: project.shortDescription,
};

const sections = [
  { id: "problem", label: "Why it exists" },
  { id: "architecture", label: "Architecture" },
  { id: "rules", label: "Governance & quality" },
  { id: "applied", label: "Applied example" },
  { id: "distinction", label: "What this is — and isn't" },
  { id: "contributions", label: "My contributions" },
];

const code =
  "rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[13px] text-[var(--ink)]";

export default function MultiAgentUXFlowPage() {
  const meta: [string, string][] = [
    ["Year", "2026"],
    ["Context", "Independent"],
    ["Collaboration", "Individual"],
    ["Runs in", "Claude Code"],
    ["Built with", "Agent and skill specifications · Bash setup scripts"],
    ["Targets", "React / TypeScript repositories"],
  ];

  return (
    <>
      <ProjectHero project={project} meta={meta} />

      <ProjectBody nav={sections}>
        <p className="text-[1.1875rem] leading-relaxed text-[var(--ink)]">
          I built a workflow that helps AI agents turn product requirements and
          design references into React interfaces. It brings a UX
          designer&apos;s habits into the loop: understand the context first,
          reuse before creating, check accessibility, and document every
          decision.
        </p>

        {/* 1 */}
        <Section id="problem" title="Why it exists">
          <p className="leading-relaxed text-[var(--muted)]">
            AI coding tools generate UI quickly, but without product context,
            component governance, accessibility checks and delivery rules they
            tend to duplicate components, drift from the design system and
            produce code that needs a second pass. UX Engineering Flow adds
            that missing human-centred layer. It is not tied to one product:
            the agents, skills and templates install into any React/TypeScript
            repository, configured per project in{" "}
            <code className={code}>.agent/component-inventory.json</code>.
          </p>
          <p className="leading-relaxed text-[var(--muted)]">
            Any input is a valid start: a Jira ticket, a Figma file, a Drive
            document, a typed idea or a spoken explanation. With no context at
            all, the first agent asks five focused discovery questions instead
            of requiring formal documentation.
          </p>
        </Section>

        {/* 2 */}
        <Section id="architecture" title="Architecture">
          <p className="leading-relaxed text-[var(--muted)]">
            An orchestrator agent runs an eleven-step pipeline (steps 0–10)
            through five specialised agents and three reusable skills. Each
            stage hands a written artefact to the next.
          </p>
          <UxFlowDiagram />
        </Section>

        {/* 3 */}
        <Section id="rules" title="Governance and quality">
          <KeyList
            items={[
              {
                term: "Reuse before creating.",
                detail:
                  "Agent 2 searches design-system primitives, then shared components, then feature components. New components default to the feature folder and are promoted to shared only when two or more features use them, they hold no business logic and their props are generic.",
              },
              {
                term: "No hard-coded design values.",
                detail:
                  "Spacing, colour, typography, radius and elevation must come from the project's tokens.",
              },
              {
                term: "Quality checks.",
                detail:
                  "Agent 4 runs accessibility (keyboard, focus, semantics, labels, contrast, ARIA, motion, touch targets), visual, code-quality and documentation checklists, including build, lint and TypeScript.",
              },
              {
                term: "Bounded review loop.",
                detail:
                  "A BLOCKED verdict sends the work back to implementation. After three blocked cycles the orchestrator escalates to the user instead of looping.",
              },
              {
                term: "Human checkpoints.",
                detail:
                  "The orchestrator pauses for the user after the component strategy and after implementation. Both gates are advisory and can be skipped in fast-iteration mode.",
              },
              {
                term: "Ratchet principle.",
                detail:
                  "When the pipeline catches a real defect, it fixes it and adds a guardrail so the same class of defect is caught next time. The pipeline only gets stricter.",
              },
            ]}
          />
        </Section>

        {/* 4 */}
        <Section id="applied" title="Applied example">
          <p className="leading-relaxed text-[var(--muted)]">
            The repository documents the flow applied end to end: an analytics
            tab for an accounts-receivable module in a fintech portfolio
            prototype, starting from a rough spoken idea with no ticket and no
            Figma file, through discovery questions, a Context Brief and
            component decisions, to delivery. A second worked example walks a
            filter bar from idea to pull request.
          </p>
        </Section>

        {/* 5 */}
        <Section id="distinction" title="What this is — and isn&apos;t">
          <Callout label="Important distinction">
            <p>
              This project <strong>orchestrates</strong> a pre-trained language
              model through agent and skill specifications. It does not
              train, fine-tune or evaluate machine learning models. The
              engineering work is in the workflow design, the agent
              responsibilities and handoff artefacts, and the governance and
              quality rules.
            </p>
          </Callout>
        </Section>

        {/* 6 */}
        <Section id="contributions" title="My contributions">
          <KeyList
            items={[
              {
                term: "Workflow design.",
                detail:
                  "Defined the pipeline steps, the agent boundaries, the handoff artefacts and the checkpoints.",
              },
              {
                term: "Agents and skills.",
                detail:
                  "Wrote the orchestrator, the five agent specifications and the three skills, including scope, outputs and error handling.",
              },
              {
                term: "Templates and setup.",
                detail:
                  "Created the pre-implementation gate, QA templates and the setup scripts that install the flow into a target repository.",
              },
              {
                term: "Documentation.",
                detail:
                  "Wrote the README, the master contract, the component decision log template and the worked examples.",
              },
            ]}
          />
        </Section>
      </ProjectBody>
    </>
  );
}
