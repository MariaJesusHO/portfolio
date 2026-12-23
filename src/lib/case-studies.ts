/**
 * An image supplied separately (e.g. a Figma export). Rendered by
 * <OptionalFigure>: if neither `src` nor `fallback` exists in public/, nothing
 * is shown. Width and height are read from the file at build time.
 */
export type CaseFigure = {
  /** Public path of the expected export, e.g. /images/facilita/form-builder.webp */
  src: string;
  alt: string;
  caption: string;
  /** Existing image shown until the export is added (optional). */
  fallback?: string;
  /** "mobile" figures render narrower and sit beside a desktop figure. */
  frame?: "desktop" | "mobile";
};

export type CaseStudy = {
  slug: string;
  title: string;
  tagline: string;
  period: string;
  role: string;
  tags: string[];
  links?: { label: string; href: string }[];
  confidentialityNote?: string;
  /** Images supplied separately, keyed by file name; see CaseFigure. */
  figures?: Record<string, CaseFigure>;
  /** Unfinished case study: kept in the registry but hidden from every public listing and route. */
  wip?: boolean;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "facilita-peru",
    title: "Facilita Perú",
    tagline:
      "The Peruvian State's shared platform for digital requests: public entities digitise their services on it, and citizens complete them online.",
    period: "2021–2023",
    role: "Senior UI Designer (Freelance); UX research led by Sergio Mitsunaga",
    tags: ["Civic tech", "Service design", "GovTech"],
    links: [
      { label: "About Facilita (gob.pe)", href: "https://www.gob.pe/55008-que-es-facilita-peru" },
      { label: "Official user guide", href: "https://guias.servicios.gob.pe/facilita" },
    ],
    confidentialityNote:
      "Screens are from the original Figma designs (2021–2023) and may differ from the platform as deployed. Names and data in them are sample data; account details and the sender names in the document list have been removed. Platform figures are official public data, not results of my work.",
    // Figma exports in public/images/facilita/ (WebP, original resolution).
    // Each renders in the section noted once its file exists.
    figures: {
      // Form creation and configuration
      "form-builder": {
        src: "/images/facilita/form-builder.webp",
        alt: "“Crear un formulario”, step 3 of 4: three question cards with question type, labels, a required toggle and notes on contact-code and ID-number validation",
        caption: "Form creation, step 3 of 4: each question has a type, labels and a required setting, with built-in validation for contact details and ID numbers.",
      },
      // Internal document management
      "document-management": {
        src: "/images/facilita/document-management.webp",
        alt: "“Gestión de documentos internos”: a list of internal memos tagged Urgente, Atender or Conocimiento, with filters by status, importance, document type, number and date",
        caption: "Internal document management: memos between areas, filtered by status and importance.",
      },
      // Request inbox ("Yan Romero" is a sample name in the design)
      "request-inbox": {
        src: "/images/facilita/request-inbox.webp",
        alt: "“Bandeja de atención”: the services assigned to a public servant, each with counts of new, open and urgent items",
        caption: "Request inbox: every service assigned to a person, with what is new, open or urgent.",
        frame: "desktop",
      },
      "request-inbox-mobile": {
        src: "/images/facilita/request-inbox-mobile.webp",
        alt: "The request inbox on a mobile screen",
        caption: "The inbox on mobile.",
        frame: "mobile",
      },
      // Multi-step procedures
      "procedure-builder": {
        src: "/images/facilita/procedure-builder.webp",
        alt: "“Creador de gestión de trámite”, step 3 of 4: one column per user type (Ciudadano, FRAI, Revisor área poseedora), each listing its tasks with a link to define connections and rules",
        caption: "Procedure builder: one column per user type, listing the tasks each can perform.",
      },
      "procedure-rules": {
        src: "/images/facilita/procedure-rules.webp",
        alt: "“Definir conexiones y reglas” dialog: who sends and who receives the procedure, the status on sending and on receiving, the tasks enabled next, a time limit and additional rules",
        caption: "Connections and rules for one task: who receives it, the resulting statuses, what comes next and the time limit.",
      },
      // Citizen-facing forms and payments
      "citizen-form": {
        src: "/images/facilita/citizen-form.webp",
        alt: "Citizen form “Solicitud de acceso a la información pública”, step 2 of 3: request details, file upload, area and delivery method",
        caption: "A published citizen form, step 2 of 3: a request for access to public information, with its fee shown throughout.",
      },
      "citizen-payment": {
        src: "/images/facilita/citizen-payment.webp",
        alt: "Step 3 of 3, “Realiza el pago”: payment by bank transfer, PagoEfectivo (wallets, online banking, agents) or Págalo.pe (cards, Multired agents)",
        caption: "Payment, step 3 of 3: bank transfer, PagoEfectivo or Págalo.pe, each with the channels it covers.",
        frame: "desktop",
      },
      "citizen-payment-mobile": {
        src: "/images/facilita/citizen-payment-mobile.webp",
        alt: "The payment step on a mobile screen, with the three payment options stacked",
        caption: "The same step on mobile.",
        frame: "mobile",
      },
      // Statistics and reporting
      "statistics-dashboard": {
        src: "/images/facilita/statistics-dashboard.webp",
        alt: "“Estadísticas”: totals for entities, users, forms, quick queries, templates and procedures, filtered by entity type and location, with a monthly chart and Excel export",
        caption: "Statistics: activity filtered by entity type and location, with a monthly view and Excel export. The figures in the design are sample values.",
      },
      // Help centre
      "help-centre": {
        src: "/images/facilita/help-centre.webp",
        alt: "“Crear artículo de tutorial”, step 1 of 2: choosing a help-centre category and writing a section with a rich-text editor",
        caption: "Help centre: tutorial articles are written in sections, by category, then previewed and published.",
      },
    },
  },
  {
    slug: "ar-intelligence-platform",
    title: "AR Intelligence Platform",
    tagline:
      "A human-centered accounts-receivable operations platform for B2B perishable-goods trade finance.",
    period: "2025–2026",
    role: "UX Engineer — research, design system, and React implementation",
    tags: ["Fintech", "Design systems", "React/TypeScript"],
    wip: true,
    links: [
      {
        label: "GitHub repository",
        href: "https://github.com/MariaJesusHO/ar-intelligence-platform",
      },
    ],
    confidentialityNote:
      "Personas and artefacts are synthesised composites; client details altered under confidentiality agreement.",
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}

/** Finished case studies, for public listings. */
export function getPublishedCaseStudies(): CaseStudy[] {
  return caseStudies.filter((cs) => !cs.wip);
}
