import type { Metadata } from "next";
import Link from "next/link";
import { getResearch } from "@/lib/research";
import { CaseBody, Section, StatCards, Figure, P } from "@/components/case-study";
import { ArticleHero, Callout, DataTable } from "@/components/article";

const piece = getResearch("credit-card-default-prediction")!;

export const metadata: Metadata = {
  title: piece.title,
  description: piece.summary,
};

const sections = [
  { id: "question", label: "The question" },
  { id: "design", label: "Experimental design" },
  { id: "neural", label: "Do neural networks help?" },
  { id: "robustness", label: "Robustness" },
  { id: "temporal", label: "Temporal check" },
  { id: "reproducibility", label: "Reproducibility audit" },
  { id: "discussion", label: "Discussion" },
];

export default function Page() {
  return (
    <>
      <ArticleHero
        piece={piece}
        meta={[
          ["Dataset", "UCI Default of Credit Card Clients"],
          ["Stack", "Python · scikit-learn · TensorFlow · pandas"],
          ["Team", "Four-person academic research team"],
        ]}
        links={[
          {
            label: "Notebooks on GitHub",
            href: "https://github.com/MariaJesusHO/credit-card-default-prediction",
          },
          {
            label: "Reproducibility audit",
            href: "https://github.com/MariaJesusHO/credit-card-default-prediction/blob/main/docs/reproducibility-audit.md",
          },
        ]}
      />

      <CaseBody nav={sections}>
        <p className="text-[1.1875rem] leading-relaxed text-[var(--ink)]">
          Recurrent networks can read six months of repayment history in order.
          Does that make them better at predicting credit card default than a
          well-tuned tree ensemble? In this study the answer was no, and the
          decision threshold mattered more than the choice between
          similarly scoring models. The project summary, segmentation results
          and contributions are on the{" "}
          <Link href="/projects/credit-card-default-prediction" className="prose-link">
            project page
          </Link>
          .
        </p>

        <StatCards
          items={[
            { value: "6", label: "predictive models compared on one held-out test set" },
            { value: "0 / 3", label: "neural networks with a significant ROC-AUC gain over Gradient Boosting" },
            { value: "10", label: "extra train–test partitions for the robustness check" },
          ]}
        />

        <Section id="question" title="The question">
          <P>
            Default prediction is an imbalanced problem with asymmetric costs:
            a missed default becomes a non-performing loan, a false alarm turns
            away a customer who would have paid. We asked three things: whether
            deep architectures outperform tree-based models, how much the
            decision threshold changes the balance between detection and false
            alarms, and whether unsupervised segments carry risk signal without
            using the labels.
          </P>
        </Section>

        <Section id="design" title="Experimental design">
          <P>
            The 30,000 records were cleaned to 29,601 (about 22.3% defaults)
            and split 80/20 with stratification, giving 23,680 training and
            5,921 test clients. Supervised models were tuned with five-fold
            stratified cross-validation and class weighting. Thresholds were
            selected from out-of-fold predictions, and each model was
            evaluated once on the test set.
          </P>
          <Figure
            src="/images/projects/credit-card-default-prediction/metric-comparison.png"
            width={1190}
            height={490}
            alt="Grouped bar chart comparing the decision tree, Random Forest and Gradient Boosting on precision, recall, F1, G-mean and ROC-AUC on the test set. The three models are within about 0.03 of each other on every metric; ROC-AUC is 0.76, 0.78 and 0.78."
            caption="Test-set metrics for the supervised models at their selected thresholds."
          />
        </Section>

        <Section id="neural" title="Do neural networks help?">
          <P>
            The MLP, LSTM and GRU were compared with Gradient Boosting using
            paired bootstrap resampling of the same test set.
          </P>
          <DataTable
            numeric
            caption="Difference from Gradient Boosting (neural − GB), paired bootstrap, 95% confidence interval."
            head={["Model", "Metric", "Difference", "95% CI"]}
            rows={[
              ["MLP", "ROC-AUC", "−0.0050", "−0.0113 to 0.0010"],
              ["MLP", "AP", "−0.0153", "−0.0303 to −0.0008"],
              ["LSTM", "ROC-AUC", "−0.0006", "−0.0066 to 0.0052"],
              ["LSTM", "AP", "−0.0015", "−0.0138 to 0.0120"],
              ["GRU", "ROC-AUC", "0.0027", "−0.0029 to 0.0080"],
              ["GRU", "AP", "−0.0052", "−0.0173 to 0.0074"],
            ]}
          />
          <Callout>
            <p>
              No neural architecture showed a significant ROC-AUC improvement.
              The MLP&apos;s average precision was significantly lower; the
              other differences were inconclusive. Inconclusive is not the same
              as equivalent.
            </p>
          </Callout>
        </Section>

        <Section id="robustness" title="Robustness across partitions">
          <P>
            To check that the ranking was not an artefact of one split, the
            models were retrained on ten additional train–test partitions.
            Gradient Boosting averaged a ROC-AUC of 0.782 ± 0.005, the GRU
            0.782 ± 0.004, the LSTM 0.781 ± 0.005 and the MLP 0.775 ± 0.005.
          </P>
          <Figure
            src="/images/projects/credit-card-default-prediction/robustness-10-splits.png"
            width={1590}
            height={370}
            alt="Three strip plots of ROC-AUC, F1 and average precision for Gradient Boosting, MLP, LSTM and GRU across ten splits. Gradient Boosting, LSTM and GRU overlap; the MLP sits slightly lower on ROC-AUC and average precision."
            caption="ROC-AUC, F1 and average precision across ten additional partitions. Neural thresholds were kept fixed, and overlapping partitions are not independent external validation."
          />
        </Section>

        <Section id="temporal" title="An exploratory temporal check">
          <P>
            As a first look at temporal transfer, models trained on an earlier
            window predicted September repayment delays. Gradient Boosting
            reached a ROC-AUC of 0.885 against 0.892 in the same-window
            reference, and the MLP 0.874 against 0.873. For clients who were
            current in August and developed a new delay, ROC-AUC fell to 0.760
            and 0.732, with average precision of about 0.12.
          </P>
          <P>
            This experiment predicts repayment delays, not the original default
            target, so it is exploratory rather than external validation.
          </P>
        </Section>

        <Section id="reproducibility" title="Reproducibility audit">
          <P>
            The original experiments ran in Google Colab. After the course, the
            environment was reconstructed locally (Python 3.13, TensorFlow
            2.21) and both notebooks were re-run and translated into English.
            Dataset checkpoints matched exactly, and the decision tree and
            Gradient Boosting matched the reported values to the original
            three-decimal precision.
          </P>
          <DataTable
            numeric
            caption="Selected test ROC-AUC values: original academic run vs local reproduction."
            head={["Model", "Original", "Local"]}
            rows={[
              ["Decision Tree", "0.756", "0.7563"],
              ["Random Forest", "0.775", "0.7804"],
              ["Gradient Boosting", "0.778", "0.7778"],
              ["MLP", "0.774", "0.773"],
              ["LSTM", "0.777", "0.777"],
              ["GRU", "0.779", "0.780"],
            ]}
          />
          <P>
            Random Forest showed the largest difference, and exact partition
            identity has yet to be verified. The local results broadly support
            the original findings; independent replication and a full
            methodological audit remain pending.
          </P>
        </Section>

        <Section id="discussion" title="Discussion">
          <P>
            Extra architectural complexity did not buy measurable predictive
            performance here, while it did add training cost and reduce
            interpretability. Among models with similar scores, the operational
            outcome was driven by the threshold: the same Gradient Boosting
            model detected between 540 and 998 defaults depending on where the
            cut-off was set.
          </P>
          <P>
            Model selection should weigh statistical evidence, computational
            cost and the consequences of each type of error, and thresholds
            need monitoring and recalibration when the population changes.
            Calibration and fairness were outside the scope of this study and
            would come before any real deployment.
          </P>
        </Section>
      </CaseBody>
    </>
  );
}
