import type { Metadata } from "next";
import { getProject } from "@/lib/projects";
import { ProjectHero, ProjectBody } from "@/components/project";
import {
  Section,
  Lead,
  P,
  Insight,
  StatCards,
  ImagePlaceholder,
} from "@/components/case-study";

const project = getProject("credit-card-default-prediction")!;

export const metadata: Metadata = {
  title: project.title,
  description: project.shortDescription,
};

const nav = [
  { id: "context", label: "Context" },
  { id: "dataset", label: "Dataset" },
  { id: "approach", label: "Approach" },
  { id: "results", label: "Results" },
  { id: "reflections", label: "What I learned" },
];

export default function CreditCardPage() {
  const meta: [string, string][] = [
    ["Year", "2026"],
    ["Context", "Academic"],
    ["Collaboration", "Group project"],
    ["Scope", "Data preparation, model implementation, evaluation, report"],
    ["Institution", "Universidad Peruana de Ciencias Aplicadas (UPC)"],
  ];

  return (
    <>
      <ProjectHero project={project} meta={meta} />

      <div className="container-page pt-8 empty:hidden">
        <ImagePlaceholder
          label="Model comparison chart — accuracy / F1 / AUC across logistic regression, decision tree, neural network and k-means"
          ratio="16 / 7"
        />
      </div>

      <ProjectBody nav={nav}>
        <Section id="context" tag="Background" title="Context">
          <P>
            Credit risk assessment is one of the highest-stakes applications of
            machine learning in finance. A bank that fails to identify likely
            defaulters absorbs non-performing loans; one that over-classifies
            customers as high-risk loses revenue and damages relationships. The
            cost of a false negative and a false positive are asymmetric, which
            makes this a richer problem than standard accuracy optimisation.
          </P>
          <P>
            This investigation was part of a machine learning course at UPC. The
            task was to compare multiple modelling paradigms on the same dataset
            and reason about the trade-offs — not just report the highest number.
          </P>
        </Section>

        <Section id="dataset" tag="Data" title="Dataset">
          <Lead>
            The UCI Default of Credit Card Clients dataset contains 30,000
            records of Taiwanese credit card holders, with 23 features covering
            payment history, bill amounts, previous payments and demographic
            attributes.
          </Lead>
          <StatCards
            items={[
              { value: "30,000", label: "credit card client records" },
              { value: "23", label: "features (payment history, bills, demographics)" },
              { value: "22.1%", label: "positive class — clients who defaulted" },
            ]}
          />
          <P>
            The class imbalance (22% positive) was a core challenge: a naive
            classifier predicting no default achieves 78% accuracy while being
            useless for the actual task. Evaluation therefore relied on F1 score
            and ROC-AUC alongside accuracy, and each model was assessed on its
            performance on the minority class specifically.
          </P>
          <ImagePlaceholder label="Class distribution and key feature distributions (histogram grid)" />
        </Section>

        <Section id="approach" tag="Methodology" title="Approach">
          <P>
            The investigation compared three modelling paradigms to understand
            what each reveals about the data and what it trades away:
          </P>
          <div className="space-y-8">
            <Insight title="Supervised classification" findings={["desk"]}>
              <P>
                Logistic regression served as the interpretable baseline —
                its coefficients directly quantify the contribution of each
                feature to default probability, which is valuable in a regulated
                domain. A decision tree was trained to explore non-linear
                boundaries and provide a human-readable decision structure.
                Both models were evaluated with stratified cross-validation to
                account for class imbalance.
              </P>
            </Insight>
            <Insight title="Neural network" findings={["desk"]}>
              <P>
                A multi-layer perceptron was implemented to explore whether
                added capacity improved recall on the positive class. The key
                question was not whether the neural network achieved a higher
                aggregate score, but whether it found patterns the linear and
                tree-based models missed — and at what cost in interpretability.
              </P>
            </Insight>
            <Insight title="Unsupervised clustering" findings={["desk"]}>
              <P>
                K-means clustering was applied independently of the default
                labels to identify natural customer segments by payment
                behaviour. The resulting clusters were then compared against the
                ground-truth labels to evaluate whether behavioural profiles
                align with default risk — producing a risk segmentation that
                could be useful for proactive intervention, not just reactive
                prediction.
              </P>
            </Insight>
          </div>
          <ImagePlaceholder label="Pipeline diagram — data preprocessing, model training, evaluation flow" />
        </Section>

        <Section id="results" tag="Findings" title="Results">
          <P>
            Full numerical results and visualisations are in the notebooks (to
            be published on GitHub). The qualitative findings are summarised
            below.
          </P>
          <div className="space-y-8">
            <Insight title="Logistic regression held up better than expected" findings={["desk"]}>
              <P>
                On F1 score for the positive class, logistic regression was
                competitive with the more complex models. Its coefficients
                identified payment history in the most recent months as the
                strongest predictor of default — a finding that aligns with
                domain knowledge and provides a basis for interpretable policy.
              </P>
            </Insight>
            <Insight title="Neural network improved recall, reduced precision" findings={["desk"]}>
              <P>
                The MLP captured more true positives (higher recall) but at the
                cost of additional false alarms. Whether that trade-off is
                acceptable depends on the cost structure — in a context where
                the cost of a missed default is higher than the cost of a
                rejected application, higher recall at lower precision is the
                right direction.
              </P>
            </Insight>
            <Insight title="Clusters revealed three behavioural profiles" findings={["desk"]}>
              <P>
                K-means (k = 3) identified a low-risk segment characterised by
                consistent on-time payments, a moderate-risk segment with
                irregular payment patterns, and a high-risk segment with
                persistent payment delays across multiple months. The high-risk
                cluster had a default rate substantially above the dataset
                average, confirming that unsupervised segmentation captures
                meaningful risk signal without labels.
              </P>
            </Insight>
          </div>
          <ImagePlaceholder label="ROC curves for all three classifiers on the same axes" />
        </Section>

        <Section id="reflections" title="What I learned">
          <P>
            The most important insight was that model selection in a high-stakes
            domain is not purely a performance question — it is also a
            deployment question. Logistic regression produces coefficients that
            regulators and credit officers can audit. A neural network is a
            black box that may outperform it on a held-out test set while being
            unusable in a jurisdiction that requires explainable credit
            decisions. Choosing the right model requires understanding the
            environment in which it will operate, not just the leaderboard it
            will top.
          </P>
          <P>
            The clustering exercise reinforced something that supervised metrics
            obscure: a model trained to predict a binary label is not the same
            as an understanding of the customer population. The three behavioural
            segments the unsupervised model found are actionable at different
            stages — the moderate-risk segment, for example, is the one where an
            early intervention (a payment reminder, a restructuring offer) is
            most likely to change the outcome. Classification tells you who
            defaults; segmentation tells you who you might still reach.
          </P>
        </Section>
      </ProjectBody>
    </>
  );
}
