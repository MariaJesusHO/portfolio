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
  title: string;
  shortDescription: string;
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
  coverImage?: string;
  links?: {
    repository?: string;
    notebook?: string;
    report?: string;
    demo?: string;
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

  {
    id: "credit-card-default-prediction",
    slug: "credit-card-default-prediction",
    title: "Credit Card Default Prediction & Risk Segmentation",
    shortDescription:
      "Comparing supervised classifiers, k-means clustering and neural networks for credit default prediction and customer risk segmentation on the UCI Default of Credit Card Clients dataset.",
    year: "2026",
    categories: ["Machine Learning", "Data Science & Analytics"],
    tags: [
      "Credit scoring",
      "Classification",
      "Clustering",
      "Neural networks",
      "scikit-learn",
      "Python",
    ],
    context: "academic",
    collaboration: "group",
    myRole: "Group academic project — data preparation, model implementation, evaluation and report were carried out as a team.",
    status: "published",
    featured: true,
    displayOrder: 1,
    technologies: ["Python", "scikit-learn", "NumPy", "pandas", "Matplotlib"],
    methodologies: [
      "Exploratory data analysis",
      "Supervised classification",
      "Unsupervised clustering",
      "Neural networks",
      "Model evaluation & comparison",
    ],
    institution: "Universidad Peruana de Ciencias Aplicadas (UPC)",
    relatedResearch: ["credit-card-default-prediction"],
  },

  {
    id: "rl-delivery-optimisation",
    slug: "rl-delivery-optimisation",
    title: "Reinforcement Learning for Delivery Route Optimisation",
    shortDescription:
      "A sequential delivery task modelled as a Markov Decision Process, exploring policy evaluation, value iteration, Q-learning and state representation through controlled experimentation.",
    year: "2026",
    categories: ["Reinforcement Learning"],
    tags: ["Q-learning", "MDPs", "Value iteration", "State aliasing", "Python"],
    context: "academic",
    collaboration: "group",
    individualFollowUp: "Individual research article",
    myRole:
      "Group academic project. Individual follow-up: the research article write-up.",
    status: "published",
    featured: true,
    displayOrder: 2,
    technologies: ["Python"],
    methodologies: ["Value iteration", "Q-learning", "Control experiment design"],
    links: {
      report: "/docs/reinforcement-learning-state-aliasing.pdf",
    },
    institution: "Universidad Peruana de Ciencias Aplicadas (UPC)",
    programme:
      "Introduction to Reinforcement Learning · International Winter School · July 2026",
    relatedResearch: ["reinforcement-learning-state-aliasing"],
  },

  {
    id: "oxford-data-science",
    slug: "oxford-data-science",
    title: "Exploratory Data Analysis & Supervised Classification",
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
    featured: true,
    displayOrder: 3,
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
      "Group project with Dante Hernandez Castellanos and Omar Burgos Osorio.",
  },

  {
    id: "multi-agent-ux-flow",
    slug: "multi-agent-ux-flow",
    title: "Multi-Agent UX Engineering Flow",
    shortDescription:
      "An LLM-assisted engineering workflow coordinating specialised agents for component generation, validation and human oversight — applied to a React/TypeScript design system.",
    year: "2026",
    categories: ["Agentic AI", "Software Engineering"],
    tags: [
      "LLM orchestration",
      "Multi-agent workflows",
      "Claude Code",
      "React",
      "TypeScript",
    ],
    context: "independent",
    collaboration: "individual",
    myRole:
      "Designed and implemented the workflow architecture, agent specifications and validation pipeline.",
    status: "published",
    featured: false,
    displayOrder: 4,
    technologies: ["Python", "TypeScript", "React", "Claude Code"],
    methodologies: ["Multi-agent orchestration", "Human-in-the-loop validation"],
    links: {
      repository: "https://github.com/MariaJesusHO/ai-ux-engineering",
    },
  },

  {
    id: "refood",
    slug: "refood",
    title: "ReFood Perú",
    shortDescription:
      "A food-rescue platform connecting Lima's surplus meals with nearby consumers, designed to change behaviour on both sides of a two-sided marketplace.",
    year: "2026",
    categories: ["Software Engineering", "Human-Computer Interaction"],
    tags: [
      "Service design",
      "Behaviour-change design",
      "Two-sided platform",
      "React",
      "Full-stack prototype",
    ],
    context: "academic",
    collaboration: "group",
    myRole:
      "UX Engineer — research, design system and full-stack prototype implementation.",
    status: "published",
    featured: false,
    displayOrder: 5,
    technologies: ["React", "TypeScript"],
    methodologies: [
      "User research",
      "Service design",
      "Usability heuristics evaluation",
    ],
    links: {
      repository: "https://github.com/MariaJesusHO/ReFood",
      demo: "https://re-food-brown.vercel.app",
    },
    institution: "Universidad Peruana de Ciencias Aplicadas (UPC)",
    programme: "Diseño y Tecnologías UX · Systems Engineering · 2026",
    confidentialityNote:
      "Academic prototype developed for Diseño y Tecnologías UX, Systems Engineering, UPC, 2026-1. No real transactions; all backend data is simulated.",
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
