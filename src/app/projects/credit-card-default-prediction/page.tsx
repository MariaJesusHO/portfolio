import type { Metadata } from "next";
import Link from "next/link";
import { getProject } from "@/lib/projects";
import { ProjectHero, ProjectBody } from "@/components/project";
import { Section, Lead, P, StatCards, Figure } from "@/components/case-study";
import { DataTable, Callout, KeyList } from "@/components/article";

const project = getProject("credit-card-default-prediction")!;

export const metadata: Metadata = {
  title: project.title,
  description: project.shortDescription,
};

const nav = [
  { id: "context", label: "Context" },
  { id: "dataset", label: "Dataset" },
  { id: "approach", label: "Approach" },
  { id: "results", label: "Predictive results" },
  { id: "thresholds", label: "Decision thresholds" },
  { id: "segmentation", label: "Risk segmentation" },
  { id: "contributions", label: "Team and individual work" },
  { id: "limits", label: "Reproducibility & limits" },
];

export default function CreditCardPage() {
  const meta: [string, string][] = [
    ["Year", "2026"],
    ["Context", "Academic, with individual follow-up"],
    ["Collaboration", "Research team of four"],
    ["Individual follow-up", "Reproducibility audit"],
    ["Course", "Data Analytics and Predictive Systems"],
    ["Institution", "Universidad Peruana de Ciencias Aplicadas (UPC)"],
    ["Stack", "Python · scikit-learn · TensorFlow"],
  ];

  return (
    <>
      <ProjectHero project={project} meta={meta} />

      <ProjectBody nav={nav}>
        <p className="text-[1.1875rem] leading-relaxed text-[var(--ink)]">
          How many people who would repay their debt get flagged as high risk?
          This study compared tree ensembles and neural networks for predicting
          credit card default, then looked at the decision that matters in
          practice: where to set the threshold between catching defaults and
          raising false alarms.
        </p>

        <StatCards
          items={[
            {
              value: "0.778",
              label: "Test ROC-AUC of Gradient Boosting, the preferred model",
            },
            {
              value: "−64%",
              label: "False alarms with a precision-oriented threshold vs the balanced-F1 one",
            },
            {
              value: "60.0%",
              label: "Default rate of the recurrent late-payer segment, about 2.7× the overall rate",
            },
          ]}
        />

        <Section id="context" tag="Background" title="Context">
          <P>
            A bank that misses likely defaulters absorbs non-performing loans;
            one that flags too many customers loses revenue and trust. The two
            errors have different costs, so the useful question is not only
            which model ranks risk best, but how its scores become decisions.
          </P>
          <P>
            The study was inspired by Bhandary and Ghosh (2025) and extends that
            reference work with class-imbalance handling, decision-threshold
            selection, behavioural feature engineering, customer segmentation
            and statistical model comparison.
          </P>
        </Section>

        <Section id="dataset" tag="Data" title="Dataset">
          <Lead>
            The UCI Default of Credit Card Clients dataset: payment history,
            bill and payment amounts, credit limits and demographics for credit
            card holders in Taiwan, April–September 2005.
          </Lead>
          <StatCards
            items={[
              { value: "29,601", label: "clients after cleaning (from 30,000)" },
              { value: "23", label: "predictor variables" },
              { value: "≈ 22.3%", label: "default rate after cleaning" },
            ]}
          />
          <P>
            With roughly one client in five defaulting, a model that predicts
            “no default” for everyone looks accurate while being useless.
            Evaluation therefore relied on ROC-AUC, average precision (AP) and
            F1 for the default class rather than on accuracy.
          </P>
        </Section>

        <Section id="approach" tag="Methodology" title="Approach">
          <P>
            All main experiments shared one evaluation framework: a stratified
            80/20 train–test split, five-fold stratified cross-validation for
            model selection, class weighting for the imbalance,
            hyperparameter optimisation, decision thresholds chosen from
            out-of-fold predictions, a single evaluation on the held-out test
            set, paired bootstrap comparisons and a robustness check across ten
            additional partitions.
          </P>
          <KeyList
            items={[
              {
                term: "Supervised learning.",
                detail:
                  "A dummy baseline, a decision tree, Random Forest and Gradient Boosting.",
              },
              {
                term: "Deep learning.",
                detail:
                  "A multilayer perceptron, plus LSTM and GRU networks that read six months of financial history in order, combined with static customer attributes.",
              },
              {
                term: "Unsupervised segmentation.",
                detail:
                  "K-Means, Gaussian mixture models and an autoencoder followed by K-Means, on engineered behavioural features (credit utilisation, payment ratios, repayment delays and changes in repayment behaviour). PCA was used for comparison and visualisation.",
              },
            ]}
          />
        </Section>

        <Section id="results" tag="Findings" title="Predictive results">
          <DataTable
            numeric
            caption="Held-out test set, locally reproduced results."
            head={["Model", "ROC-AUC", "Average precision", "F1"]}
            rows={[
              ["Decision Tree", "0.756", "0.515", "0.534"],
              ["Random Forest", "0.780", "0.551", "0.535"],
              ["Gradient Boosting", "0.778", "0.559", "0.540"],
              ["MLP", "0.773", "0.543", "0.538"],
              ["LSTM", "0.777", "0.557", "0.546"],
              ["GRU", "0.780", "0.553", "0.543"],
            ]}
          />
          <Callout label="Key finding">
            <p>
              Random Forest and GRU reached the highest ROC-AUC, but paired
              bootstrap comparisons showed no statistically significant ROC-AUC
              improvement for any neural architecture over Gradient Boosting.
              Gradient Boosting remained the preferred model for its
              competitive performance, lower computational cost and relative
              interpretability.
            </p>
          </Callout>
          <Figure
            src="/images/projects/credit-card-default-prediction/roc-pr-curves.png"
            width={1390}
            height={544}
            alt="ROC curves (left) and precision–recall curves (right) for the decision tree, Random Forest and Gradient Boosting on the test set. The ensembles overlap closely: ROC-AUC 0.780 and 0.778 versus 0.756 for the tree; average precision 0.551 and 0.559 versus 0.515."
            caption="ROC and precision–recall curves for the supervised models on the test set. The dashed lines are a random classifier (AUC 0.5; precision 0.223)."
          />
          <P>
            Across all three tree-based models, the most recent repayment
            status (September, PAY_SEP) was by far the most important variable.
          </P>
          <Figure
            src="/images/projects/credit-card-default-prediction/feature-importance.png"
            width={890}
            height={590}
            alt="Horizontal bar chart of the ten most important variables for the decision tree, Random Forest and Gradient Boosting. PAY_SEP dominates every model, with relative importance of about 0.73, 0.20 and 0.61; payment amounts, earlier repayment statuses, credit limit and the September bill follow far behind."
            caption="Top ten variables by relative importance in each tree-based model."
          />
        </Section>

        <Section id="thresholds" tag="Decisions" title="Decision thresholds">
          <P>
            Changing the threshold of the same Gradient Boosting model changed
            operational outcomes far more than switching between models with
            similar scores.
          </P>
          <DataTable
            numeric
            caption="Gradient Boosting on the test set at three thresholds."
            head={["Scenario", "Threshold", "Defaults detected", "False alarms"]}
            rows={[
              ["Fewer false alarms", "0.72", "540", "264"],
              ["Balanced F1", "0.55", "759", "733"],
              ["Higher default detection", "0.40", "998", "1,672"],
            ]}
          />
          <P>
            Compared with the balanced scenario, the precision-oriented
            threshold cut false alarms by about 64%, at the cost of detecting
            fewer defaults. Which trade-off is right depends on the relative
            cost of each error, which is a business decision, not a modelling
            one.
          </P>
        </Section>

        <Section id="segmentation" tag="Unsupervised" title="Risk segmentation">
          <P>
            K-Means on six engineered behavioural features, fitted without the
            default labels, found three customer profiles with very different
            default rates.
          </P>
          <DataTable
            numeric
            caption="K-Means segments and their default rate on the training set."
            head={["Segment", "Share of portfolio", "Default rate"]}
            rows={[
              ["Recurrent late payers", "12%", "60.0%"],
              ["Revolving credit users", "52%", "17.1%"],
              ["Low-usage or inactive customers", "35%", "16.9%"],
            ]}
          />
          <Figure
            src="/images/projects/credit-card-default-prediction/kmeans-segments-pca.png"
            width={1390}
            height={450}
            alt="Left: bar chart of default rate by K-Means segment against the 22.3% average: 16.9% for low usage or inactive, 17.1% for revolvers and 60.0% for recurrent arrears. Right: a two-component PCA projection of the training clients coloured by segment, with centroids marked."
            caption="Default rate by K-Means segment (left) and the segments projected onto two principal components (right). In the notebook, recurrent late payers are labelled “recurrent arrears”."
          />
          <P>
            A Gaussian mixture model with additional temporal features also
            identified a segment showing signs of repayment recovery. Prediction
            says who is likely to default; segmentation describes groups that
            may call for different actions.
          </P>
        </Section>

        <Section id="contributions" title="Team and individual work">
          <P>
            A collaborative study by Maria Jesus Huaccha, Maribel Alejandra
            Pilquinao Manquel, Nilsa Milvia Garrido Diaz and Bryan Jesus Corpus
            Huamani. The final notebooks consolidate the team&apos;s
            experiments.
          </P>
          <h3 className="eyebrow">My contributions to the team study</h3>
          <KeyList
            items={[
              {
                term: "Data.",
                detail:
                  "Exploratory analysis, preprocessing and class-imbalance assessment.",
              },
              {
                term: "Models.",
                detail:
                  "Decision tree, Random Forest and Gradient Boosting experiments; K-Means and autoencoder-based segmentation; MLP architectures.",
              },
              {
                term: "Methodology and analysis.",
                detail:
                  "Reviewed training and validation procedures, potential data leakage and consistency across comparisons; analysed thresholds and the detection–false-alarm trade-off.",
              },
              {
                term: "Integration.",
                detail:
                  "Consolidated the group's implementations into the two final notebooks.",
              },
            ]}
          />
          <h3 className="eyebrow">My individual follow-up</h3>
          <KeyList
            items={[
              {
                term: "Reproducibility.",
                detail:
                  "Reconstructed the Python environment, re-ran and translated both notebooks into English and documented the differences from the original results in a reproducibility audit.",
              },
            ]}
          />
        </Section>

        <Section id="limits" title="Reproducibility & limits">
          <P>
            Both notebooks were re-run in a reconstructed environment (Python
            3.13, TensorFlow 2.21) and broadly support the original findings;
            the original implementation is preserved under the{" "}
            <code>v1.0-academic</code> tag. Computational reproduction is not
            independent replication or statistical equivalence.
          </P>
          <P>
            The data describes one Taiwanese bank in 2005 and has not been
            validated externally. Probability calibration, fairness and input
            validation would need further work before any operational use. This
            is academic research, not a production credit-decision system.
          </P>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/research/credit-card-default-prediction"
              className="btn btn-primary"
            >
              Read the full investigation →
            </Link>
            <a
              href="https://github.com/MariaJesusHO/credit-card-default-prediction/blob/main/docs/reproducibility-audit.md"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              Reproducibility audit ↗
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </Section>
      </ProjectBody>
    </>
  );
}
