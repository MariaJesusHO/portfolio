import type { Metadata } from "next";
import { getProject } from "@/lib/projects";
import { ProjectHero, ProjectBody } from "@/components/project";
import { Section } from "@/components/case-study";
import { Callout, KeyList } from "@/components/article";

const project = getProject("multi-agent-ux-flow")!;

export const metadata: Metadata = {
  title: project.title,
  description: project.shortDescription,
};

const sections = [
  { id: "overview", label: "Overview" },
  { id: "architecture", label: "Workflow architecture" },
  { id: "distinction", label: "What this is — and isn't" },
  { id: "contributions", label: "My contributions" },
];

export default function MultiAgentUXFlowPage() {
  const meta: [string, string][] = [
    ["Year", "2026"],
    ["Context", "Independent"],
    ["Collaboration", "Individual"],
    ["Stack", "Python · TypeScript · React · Claude Code"],
  ];

  return (
    <>
      <ProjectHero project={project} meta={meta} />

      <ProjectBody nav={sections}>
        <p className="text-xl leading-relaxed text-[var(--ink)]">
          An LLM-assisted engineering workflow that coordinates specialised
          agents to generate, validate and integrate React/TypeScript UI
          components — with explicit human review gates at critical decision
          points. This is not a machine learning project; it is a workflow
          engineering project that uses language models as orchestrated tools.
        </p>

        {/* 1 */}
        <Section id="overview" title="Overview">
          <p className="leading-relaxed text-[var(--muted)]">
            The workflow was developed to address a specific problem in
            AI-assisted UI engineering: generating components quickly is easy;
            generating components that are consistent, accessible and
            human-reviewed is not. The pipeline coordinates multiple specialised
            agents with clearly defined scopes, connecting their outputs through
            structured handoffs and validation steps.
          </p>
          <p className="leading-relaxed text-[var(--muted)]">
            The repository{" "}
            <a
              href="https://github.com/MariaJesusHO/ai-ux-engineering"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--accent)] underline hover:no-underline"
            >
              ai-ux-engineering ↗
            </a>{" "}
            contains the agent specifications, workflow diagrams, component
            governance rules and documentation.
          </p>
        </Section>

        {/* 2 */}
        <Section id="architecture" title="Workflow architecture">
          <p className="leading-relaxed text-[var(--muted)]">
            The pipeline has four stages:
          </p>
          <KeyList
            items={[
              {
                term: "Context intake.",
                detail:
                  "A structured briefing stage that captures component requirements, design tokens, accessibility constraints and reuse candidates before any generation begins. This prevents the most common failure mode: an agent that generates plausible-looking output for the wrong problem.",
              },
              {
                term: "Component generation.",
                detail:
                  "A generation agent produces a React/TypeScript component against the brief, using existing design tokens and established patterns from the codebase rather than inventing new styling.",
              },
              {
                term: "Validation.",
                detail:
                  "An independent validation agent checks the output against: type correctness, accessibility requirements (ARIA labels, keyboard navigation), design system consistency and test coverage. Failures are returned as structured diffs, not prose.",
              },
              {
                term: "Human review gate.",
                detail:
                  "No component enters the codebase without explicit human review. The human gate is not an optional step — it is a structural constraint of the pipeline, not a fallback for when agents disagree.",
              },
            ]}
          />
        </Section>

        {/* 3 */}
        <Section id="distinction" title="What this is — and isn&apos;t">
          <Callout label="Important distinction">
            <p>
              This project involves <strong>orchestrating</strong> language
              models as tools within a workflow. It does not involve training,
              fine-tuning or evaluating machine learning models. The agents
              called in this pipeline are pre-trained LLMs accessed through an
              API — not models I trained. The engineering work here is in the
              workflow design, agent specification, handoff protocols and
              validation logic.
            </p>
          </Callout>
          <p className="leading-relaxed text-[var(--muted)]">
            This distinction matters because agentic AI and machine learning
            engineering are different disciplines. This project demonstrates the
            former — the design of multi-agent systems — rather than the latter.
          </p>
        </Section>

        {/* 4 */}
        <Section id="contributions" title="My contributions">
          <KeyList
            items={[
              {
                term: "Workflow design.",
                detail:
                  "Defined the stage boundaries, agent responsibilities, handoff contracts and human review requirements for the pipeline.",
              },
              {
                term: "Agent specifications.",
                detail:
                  "Wrote structured specifications for each agent, including scope constraints, output format requirements and failure modes.",
              },
              {
                term: "Validation logic.",
                detail:
                  "Designed the validation stage to return structured, actionable diffs rather than unstructured error messages, enabling downstream agents to act on the output.",
              },
              {
                term: "Documentation.",
                detail:
                  "Wrote the workflow documentation, pipeline diagrams and governance rules in the repository.",
              },
            ]}
          />
        </Section>
      </ProjectBody>
    </>
  );
}
