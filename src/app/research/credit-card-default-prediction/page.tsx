import type { Metadata } from "next";
import { getResearch } from "@/lib/research";
import { CaseBody, Section, StatCards, ImagePlaceholder, P } from "@/components/case-study";
import { ArticleHero, Callout } from "@/components/article";

const piece = getResearch("credit-card-default-prediction")!;

export const metadata: Metadata = {
  title: piece.title,
  description: piece.summary,
};

const sections = [
  { id: "problem", label: "The problem" },
  { id: "dataset", label: "Dataset" },
  { id: "models", label: "Models compared" },
  { id: "results", label: "Results" },
  { id: "segmentation", label: "Risk segmentation" },
  { id: "discussion", label: "Discussion" },
];

export default function Page() {
  return (
    <>
      <ArticleHero
        piece={piece}
        meta={[
          ["Dataset", "UCI Default of Credit Card Clients"],
          ["Stack", "Python · scikit-learn · NumPy · pandas · Matplotlib"],
          ["Paradigms", "Supervised · Unsupervised · Neural networks"],
        ]}
      />

      <CaseBody nav={sections}>
        <p className="text-[1.1875rem] leading-relaxed text-[var(--ink)]">
          Credit default prediction sits at the intersection of machine
          learning and financial risk management. This investigation compares
          three modelling paradigms on the UCI benchmark dataset — logistic
          regression, decision trees and a neural network for supervised
          classification, and k-means clustering for unsupervised risk
          segmentation — with the goal of understanding what each approach
          reveals and what it trades away.
        </p>

        <StatCards
          items={[
            { value: "30,000", label: "credit card client records (Taiwan, 2005)" },
            { value: "22.1%", label: "positive class — clients who defaulted next month" },
            { value: "23", label: "features covering payment history, bill and payment amounts" },
          ]}
        />

        <Section id="problem" title="The problem">
          <P>
            A bank classifying every customer as low-risk achieves 78% accuracy
            on this dataset — and misses every defaulter. Standard accuracy is
            the wrong metric. The cost of a false negative (missed default) and
            a false positive (rejected creditworthy customer) are asymmetric:
            one becomes a non-performing loan, the other loses revenue and
            damages the relationship.
          </P>
          <P>
            The right question is not which model is most accurate, but which
            model minimises the cost of its errors given the operational
            context. This required evaluating models on F1 score and ROC-AUC
            alongside accuracy, with specific attention to recall on the
            minority (defaulter) class.
          </P>
          <Callout>
            A naive baseline predicting no default achieves 78% accuracy. Any
            model that does not substantially outperform this on the positive
            class is not useful — regardless of its headline accuracy number.
          </Callout>
        </Section>

        <Section id="dataset" title="Dataset">
          <P>
            The UCI Default of Credit Card Clients dataset was collected in
            Taiwan in 2005 and has become a standard benchmark for credit risk
            research. Each record captures 23 features:
          </P>
          <ul className="space-y-2 text-[var(--muted)]">
            {[
              ["Payment status (PAY_0 to PAY_6)", "Payment status for the previous 6 months — the strongest predictors."],
              ["Bill amounts (BILL_AMT1–6)", "Statement balance for the previous 6 months."],
              ["Previous payments (PAY_AMT1–6)", "Amount paid in the previous 6 months."],
              ["Demographics", "Credit limit, gender, education, marital status, age."],
            ].map(([term, desc]) => (
              <li key={term} className="flex gap-3 leading-relaxed">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                <span>
                  <strong>{term}</strong> — {desc}
                </span>
              </li>
            ))}
          </ul>
          <P>
            Before modelling, numerical features were standardised (zero mean,
            unit variance) and categorical variables were verified as ordinal
            or one-hot encoded where appropriate. The class imbalance (22% / 78%)
            was left in place rather than resampled, so that model performance
            on the natural distribution could be measured directly.
          </P>
          <ImagePlaceholder label="Feature distribution grid — payment status histograms and bill/payment amount distributions" />
        </Section>

        <Section id="models" title="Models compared">
          <P>
            Three supervised classifiers were trained and evaluated under
            identical preprocessing and cross-validation conditions, so that
            differences in performance reflect model capacity and inductive bias
            rather than data handling.
          </P>
          <div className="space-y-6">
            <div>
              <p className="font-medium text-[var(--ink)]">Logistic regression</p>
              <P>
                The interpretable baseline. Coefficients directly quantify each
                feature&apos;s contribution to default probability — a property
                that matters in a regulated domain where decisions must be
                explainable. Payment history in recent months emerged as the
                dominant predictor.
              </P>
            </div>
            <div>
              <p className="font-medium text-[var(--ink)]">Decision tree</p>
              <P>
                Explores non-linear decision boundaries and produces a
                human-readable decision structure. Useful for identifying
                threshold effects in payment behaviour — for example, the point
                at which a payment delay pattern transitions from moderate to
                high risk.
              </P>
            </div>
            <div>
              <p className="font-medium text-[var(--ink)]">Multi-layer perceptron (MLP)</p>
              <P>
                A neural network with hidden layers, trained to capture
                non-linear interactions that the simpler models cannot represent.
                The core question was whether increased capacity improved recall
                on the positive class — and at what cost in interpretability.
              </P>
            </div>
          </div>
          <ImagePlaceholder label="Pipeline diagram — data preprocessing, train/validation split, model training, evaluation" />
        </Section>

        <Section id="results" title="Results">
          <P>
            Results are summarised qualitatively below; full metrics and
            confusion matrices are available in the notebooks (to be published
            on GitHub).
          </P>
          <P>
            Logistic regression was competitive with the more complex models
            on F1 score for the positive class, while remaining fully
            interpretable. The MLP achieved higher recall at the cost of
            additional false positives — a trade-off that may be desirable
            depending on the operational cost structure. The decision tree was
            more sensitive to depth hyperparameters and showed greater variance
            across folds.
          </P>
          <Callout>
            Payment history in the most recent three months (PAY_0, PAY_2,
            PAY_3) consistently emerged as the most informative features across
            all three classifiers.
          </Callout>
          <ImagePlaceholder label="ROC curves for all three classifiers on the same axes — with AUC annotations" />
        </Section>

        <Section id="segmentation" title="Risk segmentation">
          <P>
            Independent of the supervised task, k-means clustering (k = 3) was
            applied to identify natural customer segments by payment behaviour,
            without using the default label during training.
          </P>
          <P>
            The resulting clusters aligned with interpretable risk profiles:
          </P>
          <ul className="space-y-3 text-[var(--muted)]">
            {[
              ["Low-risk segment", "Consistent on-time payments, low revolving balances. Default rate well below dataset average."],
              ["Moderate-risk segment", "Irregular payment patterns, some months delayed. Default rate near the dataset average — this is the actionable group for early intervention."],
              ["High-risk segment", "Persistent multi-month payment delays. Default rate substantially above average."],
            ].map(([label, desc]) => (
              <li key={label} className="flex gap-3 leading-relaxed">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                <span>
                  <strong>{label}</strong> — {desc}
                </span>
              </li>
            ))}
          </ul>
          <P>
            The moderate-risk cluster is the most strategically interesting:
            these are customers whose trajectory is not yet determined. A timely
            restructuring offer or payment reminder has a realistic chance of
            changing the outcome. Classification identifies who will default;
            segmentation identifies who you might still reach.
          </P>
          <ImagePlaceholder label="Cluster profiles — radar chart or heatmap of average feature values per cluster" />
        </Section>

        <Section id="discussion" title="Discussion">
          <P>
            The clearest finding from this investigation is that model selection
            in a high-stakes domain is not purely a performance question — it is
            a deployment question. Logistic regression produces coefficients that
            regulators and credit officers can audit. A neural network is a black
            box that may outperform it on a held-out set while being unusable in
            a jurisdiction that requires explainable credit decisions (such as
            under the EU&apos;s GDPR right to explanation).
          </P>
          <P>
            The class imbalance also revealed a gap between aggregate metrics and
            operational usefulness. Any reported accuracy above 78% must be
            interrogated: how much of that is simply predicting the majority class?
            In credit risk, optimising for precision-recall on the minority class
            is more aligned with the actual business objective than optimising
            for overall accuracy.
          </P>
          <P>
            The unsupervised segmentation exercise reinforced a broader point:
            the labels we train on constrain what we can see. A model trained
            to predict a binary outcome produces a risk score, not an
            understanding of the population. Combining supervised prediction
            with unsupervised structure discovery surfaces insights that neither
            approach produces alone.
          </P>
        </Section>
      </CaseBody>
    </>
  );
}
