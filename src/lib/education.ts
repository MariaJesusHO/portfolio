/** Single source for education entries, shared by Home (compact) and About (detailed). */
export type EducationEntry = {
  programme: string;
  institution: string;
  /** Short date for the compact list. */
  period: string;
  /** Full date range for the detailed list. */
  periodDetailed: string;
  /** One-line summary for the compact list. */
  summary: string;
  /** Fuller description for the detailed list. */
  detail: string;
  award?: string;
};

export const education: EducationEntry[] = [
  {
    programme: "Systems Engineering — Bachelor's degree in progress",
    institution: "Universidad Peruana de Ciencias Aplicadas (UPC)",
    period: "Expected 2028",
    periodDetailed: "Expected 2028",
    summary:
      "Data Structures & Algorithms, Calculus, Discrete Mathematics, Applied Statistics, Software Architecture",
    detail:
      "Data Structures & Algorithms, Calculus, Discrete Mathematics, Computational Mathematics, Applied Statistics, Software Architecture, Database Systems.",
  },
  {
    programme: "Data Science with Python",
    institution: "Oxford International Study Abroad Programme",
    period: "Aug 2026",
    periodDetailed: "2–15 Aug 2026",
    summary: "St Antony's College, Oxford · A+ (Outstanding) · 6 ECTS",
    detail:
      "Hosted at St Antony's College, Oxford, United Kingdom. Final grade: A+ (Outstanding). 6 ECTS, 150 study hours.",
    award: "Academic Excellence Scholarship 2026",
  },
  {
    programme: "Introduction to Reinforcement Learning",
    institution: "UPC International Winter School",
    period: "Jul 2026",
    periodDetailed: "20–24 Jul 2026",
    summary:
      "Instructor: Prof. Valdinei Freire da Silva, University of São Paulo (USP)",
    detail:
      "Instructor: Prof. Valdinei Freire da Silva, University of São Paulo (USP), Brazil. Held at UPC, Lima.",
  },
  {
    programme: "Artificial Intelligence and Software Development",
    institution: "Universidad de los Andes",
    period: "Aug 2025",
    periodDetailed: "4–8 Aug 2025",
    summary: "International Academic Mission · Bogotá, Colombia · 30 study hours",
    detail: "International Academic Mission · Bogotá, Colombia · 30 study hours.",
  },
];
