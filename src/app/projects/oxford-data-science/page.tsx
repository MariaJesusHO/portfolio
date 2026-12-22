import type { Metadata } from "next";
import Link from "next/link";
import { getProject } from "@/lib/projects";
import { ProjectHero, ProjectBody } from "@/components/project";
import { Section, StatCards } from "@/components/case-study";
import { DataTable, Callout } from "@/components/article";

const project = getProject("oxford-data-science")!;

export const metadata: Metadata = {
  title: project.title,
  description: project.shortDescription,
};

const sections = [
  { id: "overview", label: "Overview" },
  { id: "visualisation", label: "Part 1 — Visualisation" },
  { id: "classification", label: "Part 2 — Classification" },
  { id: "discussion", label: "Discussion" },
  { id: "full-article", label: "Full investigation" },
];

export default function OxfordDataSciencePage() {
  const meta: [string, string][] = [
    ["Year", "August 2026"],
    ["Context", "Academic"],
    ["Collaboration", "Group project"],
    ["Programme", "Data Science with Python"],
    ["Institution", "Oxford International Study Abroad Programme"],
    ["Grade", "A+ Outstanding"],
    ["Stack", "Python · NumPy · scikit-learn"],
  ];

  return (
    <>
      <ProjectHero project={project} meta={meta} />

      <ProjectBody nav={sections}>
        <p className="text-[1.1875rem] leading-relaxed text-[var(--ink)]">
          The final assignment for the Data Analysis module of the Oxford
          International Study Abroad Programme (Data Science with Python, August
          2026): two self-contained studies using real datasets. Part 1
          visualised the Linnerud exercise/physiology dataset. Part 2 compared
          supervised classifiers on the Wine dataset, with feature scaling and
          cross-validation. A group project with Dante Hernández Castellanos and
          Omar Burgos Osorio.
        </p>

        <StatCards
          items={[
            {
              value: "100%",
              label: "Test accuracy of the scaled Ridge classifier (Wine dataset)",
            },
            {
              value: "98.32%",
              label: "Best mean 5-fold CV accuracy — Logistic Regression",
            },
            {
              value: "0.87",
              label: "Strongest correlation found: Weight ↔ Waist (Linnerud)",
            },
          ]}
        />

        {/* 1 */}
        <Section id="overview" title="Overview">
          <p className="leading-relaxed text-[var(--muted)]">
            This was the final project for the Data Analysis module at the
            Oxford International Study Abroad Programme (hosted at St
            Antony&apos;s College, 2–15 August 2026). The two exercises share a
            methodological approach: let the data structure the conclusions, and
            be explicit about what a small sample can and cannot support.
          </p>
          <p className="leading-relaxed text-[var(--muted)]">
            Part 1 uses NumPy and Matplotlib on the{" "}
            <strong>Linnerud</strong> dataset (20 observations, 6 variables).
            Part 2 uses scikit-learn on the <strong>Wine</strong> dataset (178
            samples, 3 cultivars, 13 chemical features).
          </p>
        </Section>

        {/* 2 */}
        <Section id="visualisation" tag="Part 1" title="Visualising the Linnerud dataset">
          <p className="leading-relaxed text-[var(--muted)]">
            The combined array is (20, 6). Variables sit on very different
            scales — Situps, Jumps and Weight have far larger ranges than Chins,
            Waist and Pulse — which is exactly why scaling matters before any
            magnitude-sensitive comparison. With only 20 observations, even the
            histogram shape is sensitive to bin count.
          </p>
          <DataTable
            numeric
            caption="Selected correlations across the six variables."
            head={["Variable pair", "Correlation r", "Reading"]}
            rows={[
              ["Weight ↔ Waist", "0.87", "Strongest overall relationship"],
              ["Situps ↔ Waist", "−0.65", "Clearest exercise ↔ physiology trend"],
              ["Situps ↔ Pulse", "0.23", "Weak"],
              ["Jumps ↔ Waist", "−0.19", "Weak"],
              ["Jumps ↔ Pulse", "0.03", "Essentially no linear relationship"],
            ]}
          />
        </Section>

        {/* 3 */}
        <Section id="classification" tag="Part 2" title="Classifying the Wine dataset">
          <p className="leading-relaxed text-[var(--muted)]">
            The dataset was split 142 / 36 with stratification to preserve the
            three-class distribution. A Ridge classifier on raw features scored
            97.22%; adding a{" "}
            <code className="rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[13px] text-[var(--ink)]">
              StandardScaler
            </code>{" "}
            pipeline raised that to <strong>100%</strong>, because
            Ridge&apos;s regularisation penalises coefficient size — features on
            larger scales otherwise dominate.
          </p>
          <DataTable
            numeric
            caption="Mean five-fold cross-validation accuracy of the three classifiers."
            head={["Model", "Mean CV accuracy", "Std. dev (between folds)"]}
            rows={[
              ["Logistic Regression", "98.32%", "0.0137"],
              ["Ridge Classifier", "97.75%", "0.0113"],
              ["K-Nearest Neighbours", "94.94%", "0.0379"],
            ]}
          />
          <Callout label="Model selection">
            <p>
              Logistic Regression was selected on its highest mean CV accuracy.
              The scaled Ridge reaching 100% on the test set did not override
              this — with 36 test samples, one observation is worth 2.8
              percentage points, so a one-sample difference sits inside the
              noise. The five-fold estimate is the more reliable basis for
              choosing.
            </p>
          </Callout>
        </Section>

        {/* 4 */}
        <Section id="discussion" title="Discussion">
          <p className="leading-relaxed text-[var(--muted)]">
            Taken together, the two exercises are really about the same
            discipline: matching the strength of a claim to the evidence behind
            it. The Linnerud study is a lesson in restraint under a small sample
            (N = 20). The Wine study is the counterpoint — with well-separated
            classes and informative features, even simple linear classifiers
            reach excellent accuracy, provided preprocessing, evaluation and
            metrics are done correctly.
          </p>
        </Section>

        {/* 5 */}
        <Section id="full-article" title="Full investigation">
          <p className="leading-relaxed text-[var(--muted)]">
            The companion research article covers the correlation analysis,
            model comparison and discussion. The original group report, with
            every figure and the full code, is available as a PDF.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/research/oxford-data-science-final"
              className="btn btn-primary"
            >
              Read the full investigation →
            </Link>
            <a
              href="/docs/oxford-data-science-final.pdf"
              className="btn btn-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Original report (PDF)
            </a>
          </div>
        </Section>
      </ProjectBody>
    </>
  );
}
