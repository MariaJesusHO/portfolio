export type ProjectCategory =
  | "Machine Learning"
  | "Deep Learning"
  | "Reinforcement Learning"
  | "Data Science & Analytics"
  | "Agentic AI"
  | "Software Engineering"
  | "Human-Computer Interaction";

export type ProjectContext = "academic" | "independent" | "professional";
export type ProjectStatus = "draft" | "published";

export type Project = {
  id: string;
  slug: string;
  /** Full title, used on the detail page and in metadata. */
  title: string;
  /** Full summary, used on the detail page and in metadata. */
  shortDescription: string;
  /** Shorter title for project cards; defaults to `title`. */
  cardTitle?: string;
  /** One-sentence summary for project cards; defaults to `shortDescription`. */
  cardSummary?: string;
  year: string;
  categories: ProjectCategory[];
  tags: string[];
  context: ProjectContext;
  collaboration: "individual" | "group";
  /**
   * Individual work done after a group project (e.g. a solo write-up).
   * Short label, shown alongside the collaboration metadata. Only for
   * group projects; keeps group work and individual follow-up distinct.
   */
  individualFollowUp?: string;
  myRole?: string;
  /** "draft" projects are excluded from all public routes, catalogues and sitemaps. */
  status: ProjectStatus;
  featured?: boolean;
  displayOrder?: number;
  technologies?: string[];
  methodologies?: string[];
  /**
   * Editorial card illustration (not a chart). Usually left unset: a file
   * at public/images/covers/<slug>.webp (16:9, e.g. 1600×900, key content
   * away from the edges) is picked up at build time by withCover() in
   * lib/covers.ts. Cards without a cover render no image slot.
   */
  coverImage?: string;
  /** Alt text for the cover; omit when the illustration is decorative. */
  coverAlt?: string;
  links?: {
    repository?: string;
    notebook?: string;
    report?: string;
    demo?: string;
    /** Button labels; default to "Live demo" and "Notebook". */
    demoLabel?: string;
    notebookLabel?: string;
  };
  institution?: string;
  programme?: string;
  /** Slugs of related research articles in /research. */
  relatedResearch?: string[];
  acknowledgements?: string;
  confidentialityNote?: string;
};

export const projects: Project[] = [
  // ── Published ────────────────────────────────────────────────────────────
  // Source of truth for numbers: the linked repositories and documents. Do not
  // add figures here that are not in those sources.

  {
    id: "rl-delivery-optimisation",
    // Slug kept from the original page so existing links keep working.
    slug: "rl-delivery-optimisation",
    title: "GridRider: State Aliasing in a Q-Learning Delivery Agent",
    cardTitle: "GridRider",
    cardSummary:
      "How much does a delivery agent need to know? A study of state aliasing in tabular Q-learning, measured across ten seeds.",
    shortDescription:
      "How much does a delivery agent need to know? A tabular Q-learning courier on a 3×3 grid: across ten seeds, adding both addresses to the state raised mean return from 22.85 to 27.59.",
    year: "2026",
    categories: ["Reinforcement Learning"],
    tags: ["Q-learning", "MDPs", "Value iteration", "State aliasing", "Python"],
    context: "academic",
    collaboration: "group",
    individualFollowUp:
      "State-aliasing research, article, reproducible notebook and replay",
    myRole:
      "Team project at the UPC Winter School. Individually, after the course: the state-aliasing investigation, the multi-seed comparison, the research article, the English notebook and the interactive replay (built with AI assistance).",
    status: "published",
    featured: true,
    displayOrder: 1,
    technologies: ["Python", "NumPy", "Matplotlib", "Jupyter"],
    methodologies: [
      "Policy evaluation",
      "Value iteration",
      "Q-learning",
      "Control experiment design",
      "Multi-seed evaluation",
    ],
    links: {
      repository: "https://github.com/MariaJesusHO/gridrider",
      notebook:
        "https://github.com/MariaJesusHO/gridrider/blob/main/notebooks/gridrider.ipynb",
      report: "/docs/reinforcement-learning-state-aliasing.pdf",
      demo: "/demos/gridrider-replay.html",
      demoLabel: "Interactive replay",
    },
    institution: "Universidad Peruana de Ciencias Aplicadas (UPC)",
    programme:
      "Introduction to Reinforcement Learning · International Winter School · July 2026",
    relatedResearch: ["reinforcement-learning-state-aliasing"],
  },

  {
    id: "credit-card-default-prediction",
    slug: "credit-card-default-prediction",
    title: "Credit Card Default Prediction & Risk Segmentation",
    cardTitle: "Credit Card Default Prediction",
    cardSummary:
      "Tree ensembles versus neural networks for credit risk, and how the decision threshold trades missed defaults against false alarms.",
    shortDescription:
      "Tree ensembles versus MLP, LSTM and GRU networks on 30,000 UCI credit card clients, with behavioural segmentation and decision-threshold analysis. No neural model significantly outperformed Gradient Boosting.",
    year: "2026",
    categories: ["Machine Learning", "Deep Learning"],
    tags: [
      "Credit risk",
      "Gradient Boosting",
      "LSTM / GRU",
      "Clustering",
      "Reproducibility",
      "Python",
    ],
    context: "academic",
    collaboration: "group",
    individualFollowUp: "Environment reconstruction and reproducibility audit",
    myRole:
      "Four-person research team. My work: EDA and preprocessing, tree-based models, K-Means and autoencoder segmentation, MLP experiments, methodology review, threshold analysis and consolidating the final notebooks; later, the reproducibility audit and documentation.",
    status: "published",
    featured: true,
    displayOrder: 2,
    technologies: [
      "Python",
      "scikit-learn",
      "TensorFlow / Keras",
      "pandas",
      "NumPy",
      "Matplotlib",
    ],
    methodologies: [
      "Stratified cross-validation",
      "Class weighting",
      "Out-of-fold threshold selection",
      "Paired bootstrap comparison",
      "Unsupervised segmentation",
      "Reproducibility audit",
    ],
    links: {
      repository:
        "https://github.com/MariaJesusHO/credit-card-default-prediction",
      notebook:
        "https://github.com/MariaJesusHO/credit-card-default-prediction/tree/main/notebooks",
      notebookLabel: "Notebooks",
    },
    institution: "Universidad Peruana de Ciencias Aplicadas (UPC)",
    programme: "Data Analytics and Predictive Systems · Systems Engineering · 2026",
    relatedResearch: ["credit-card-default-prediction"],
  },

  {
    id: "multi-agent-ux-flow",
    // Slug kept from the original page so existing links keep working.
    slug: "multi-agent-ux-flow",
    title: "UX Engineering Flow",
    cardSummary:
      "A multi-agent workflow that turns product context into accessible, reviewed React interfaces.",
    shortDescription:
      "A reusable multi-agent workflow for Claude Code that turns product context (tickets, designs, a text idea or an audio explanation) into reviewed React/TypeScript UI through five agents, three skills and an accessibility QA loop.",
    year: "2026",
    categories: ["Agentic AI", "Software Engineering"],
    tags: [
      "Multi-agent workflows",
      "Claude Code",
      "Accessibility QA",
      "Design systems",
      "React",
    ],
    context: "independent",
    collaboration: "individual",
    myRole:
      "Designed the workflow and wrote the agent specifications, skills, templates and documentation.",
    status: "published",
    featured: true,
    displayOrder: 3,
    technologies: ["Claude Code", "Agent & skill specs (Markdown)", "Bash", "React", "TypeScript"],
    methodologies: [
      "Multi-agent orchestration",
      "Component governance",
      "Accessibility review",
      "Human checkpoints",
    ],
    links: {
      repository: "https://github.com/MariaJesusHO/ai-ux-engineering",
    },
  },

  {
    id: "oxford-data-science",
    slug: "oxford-data-science",
    title: "Exploratory Data Analysis & Supervised Classification",
    cardTitle: "Data Analysis & Classification",
    cardSummary:
      "Visualising the Linnerud dataset and comparing classifiers on the Wine dataset, with scaling and cross-validation.",
    shortDescription:
      "Oxford group project exploring the Linnerud and Wine datasets through statistical analysis and visualisation, then comparing supervised classifiers with feature scaling and cross-validation.",
    year: "2026",
    categories: ["Data Science & Analytics", "Machine Learning"],
    tags: [
      "EDA",
      "Classification",
      "scikit-learn",
      "Python",
      "NumPy",
      "Matplotlib",
    ],
    context: "academic",
    collaboration: "group",
    myRole: "Co-author. Data analysis, visualisation pipeline and report writing.",
    status: "published",
    featured: false,
    displayOrder: 4,
    technologies: ["Python", "NumPy", "pandas", "Matplotlib", "scikit-learn"],
    methodologies: [
      "Exploratory data analysis",
      "Feature scaling",
      "Stratified cross-validation",
      "Ridge Classifier",
      "Logistic Regression",
      "K-Nearest Neighbours",
    ],
    institution: "Oxford International Study Abroad Programme",
    programme:
      "Data Science with Python · St Antony's College, Oxford · August 2026",
    relatedResearch: ["oxford-data-science-final"],
    acknowledgements:
      "Group project with Dante Hernández Castellanos and Omar Burgos Osorio.",
  },

  {
    id: "refood",
    slug: "refood",
    title: "ReFood Perú",
    cardSummary:
      "A two-sided food-rescue prototype for Lima, designed around trust and behaviour change. Data and AI features are simulated.",
    shortDescription:
      "A food-rescue platform prototype connecting Lima's surplus meals with nearby consumers: a mobile PWA and a business portal, designed to change behaviour on both sides of a two-sided marketplace.",
    year: "2026",
    categories: ["Software Engineering", "Human-Computer Interaction"],
    tags: [
      "Service design",
      "Behaviour-change design",
      "Two-sided platform",
      "React",
      "Front-end prototype",
    ],
    context: "academic",
    collaboration: "individual",
    myRole:
      "UX Engineer — research, design system and front-end prototype implementation.",
    status: "published",
    featured: false,
    displayOrder: 5,
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Zustand", "Leaflet"],
    methodologies: [
      "User research",
      "Service design",
      "Usability heuristics evaluation",
    ],
    links: {
      repository: "https://github.com/MariaJesusHO/refood",
      demo: "https://re-food-brown.vercel.app",
    },
    institution: "Universidad Peruana de Ciencias Aplicadas (UPC)",
    programme: "Diseño y Tecnologías UX · Systems Engineering · 2026",
    confidentialityNote:
      "Academic prototype developed for Diseño y Tecnologías UX, Systems Engineering, UPC, 2026-1. There is no backend and no real transactions: all data is simulated, and the demand forecasts and the Refi assistant are rule-based simulations, not trained AI models. The published React prototype was developed individually for a group course. A later collaborative full-stack implementation (Angular and AWS) is summarised on this page but not published.",
  },

  // ── Draft — not shown publicly ────────────────────────────────────────────
  // To publish: set status: "published" and add a dedicated page under
  // src/app/projects/<slug>/page.tsx.

  {
    id: "talk2go",
    slug: "talk2go",
    title: "Talk2Go — AI-Powered Conversational Assistant",
    shortDescription:
      "Academic group project developing an AI-powered conversational assistant, explored during the International Academic Mission at Universidad de los Andes.",
    year: "2025",
    categories: ["Software Engineering", "Agentic AI"],
    tags: [
      "Conversational AI",
      "ML Canvas",
      "Model Cards",
      "Software architecture",
    ],
    context: "academic",
    collaboration: "group",
    status: "draft",
    institution: "Universidad de los Andes",
    programme:
      "Artificial Intelligence and Software Development · International Academic Mission · August 2025",
  },

  {
    id: "demand-estimation",
    slug: "demand-estimation",
    title: "Demand Estimation & Food Waste Analysis",
    shortDescription:
      "Academic Python and SQLite project exploring product demand estimation, historical error evaluation and potential food waste reduction.",
    year: "2026",
    categories: ["Data Science & Analytics"],
    tags: ["Demand forecasting", "SQLite", "Python", "Food waste"],
    context: "academic",
    collaboration: "individual",
    status: "draft",
    technologies: ["Python", "SQLite", "pandas"],
    institution: "Universidad Peruana de Ciencias Aplicadas (UPC)",
  },

  // ── Future entries — not yet started ────────────────────────────────────

  {
    id: "custom-ai-agents",
    slug: "custom-ai-agents",
    title: "Custom AI Agents",
    shortDescription:
      "A growing collection of purpose-built AI agents for research synthesis, design-system tasks and engineering automation.",
    year: "2026",
    categories: ["Agentic AI"],
    tags: ["LLM agents", "Prompt design", "Automation"],
    context: "independent",
    collaboration: "individual",
    status: "draft",
    links: {
      repository: "https://github.com/MariaJesusHO",
    },
  },

  {
    id: "ai-engineering-fundamentals",
    slug: "ai-engineering-fundamentals",
    title: "AI Engineering Fundamentals",
    shortDescription:
      "Independent implementations exploring foundational concepts in machine learning, neural networks and AI systems engineering.",
    year: "2026",
    categories: ["Machine Learning", "Deep Learning"],
    tags: ["Implementations", "Fundamentals", "Python"],
    context: "independent",
    collaboration: "individual",
    status: "draft",
  },

  {
    id: "undergraduate-thesis",
    slug: "undergraduate-thesis",
    title: "Undergraduate Thesis",
    shortDescription: "Bachelor's thesis in progress. Topic to be confirmed.",
    year: "2027–2028",
    categories: ["Machine Learning"],
    tags: ["Thesis", "Research"],
    context: "academic",
    collaboration: "individual",
    status: "draft",
    institution: "Universidad Peruana de Ciencias Aplicadas (UPC)",
    programme: "Systems Engineering",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getPublishedProjects(): Project[] {
  return projects
    .filter((p) => p.status === "published")
    .sort((a, b) => (a.displayOrder ?? 999) - (b.displayOrder ?? 999));
}

export function getFeaturedProjects(): Project[] {
  return getPublishedProjects().filter((p) => p.featured);
}
