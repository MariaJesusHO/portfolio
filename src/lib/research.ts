export type ResearchPiece = {
  slug: string;
  title: string;
  summary: string;
  date: string; // ISO date, e.g. "2026-03-01"
  kind: "Research article" | "Academic investigation" | "Essay";
  readingTime?: string;
  tags: string[];
  authors?: string[];
  institution?: string;
  /** External link (PDF, repo) shown as a secondary action on the card. */
  href?: string;
};

// Ordered newest-first. Each internal piece has a page under /research/<slug>.
export const research: ResearchPiece[] = [
  {
    slug: "credit-card-default-prediction",
    title: "Credit Card Default Prediction & Risk Segmentation",
    summary:
      "Do recurrent neural networks beat tree ensembles at predicting credit card default? Paired bootstrap tests said no; the decision threshold changed outcomes far more than the choice of model. Includes behavioural segmentation and a reproducibility audit.",
    date: "2026-11-01",
    kind: "Academic investigation",
    readingTime: "10 min read",
    institution: "Universidad Peruana de Ciencias Aplicadas (UPC)",
    tags: ["Machine learning", "Deep learning", "Credit risk", "Reproducibility", "Python"],
  },
  {
    slug: "reinforcement-learning-state-aliasing",
    title: "When Reinforcement Learning Stops Improving",
    summary:
      "Diagnosing state aliasing in a simple Q-learning delivery agent — why a learning curve plateaued at a return of ≈23, and how a control experiment (not another hyperparameter sweep) found the real cause.",
    date: "2026-08-01",
    kind: "Research article",
    readingTime: "12 min read",
    tags: ["Reinforcement learning", "Q-learning", "MDPs", "Experiment design"],
  },
  {
    slug: "oxford-data-science-final",
    title: "Data Analysis: Visualisation & Classification",
    summary:
      "A two-part applied data-science study: exploratory visualisation of the Linnerud dataset, and a classification comparison (Ridge, Logistic Regression, KNN) on the Wine dataset — with feature scaling and cross-validation.",
    date: "2026-08-15",
    kind: "Academic investigation",
    readingTime: "9 min read",
    institution: "Oxford International Study Abroad Programme",
    authors: [
      "Dante Hernández Castellanos",
      "Maria Jesus Huaccha",
      "Omar Burgos Osorio",
    ],
    tags: ["Data visualisation", "Classification", "scikit-learn", "Python"],
  },
];

export function getResearch(slug: string): ResearchPiece | undefined {
  return research.find((r) => r.slug === slug);
}
