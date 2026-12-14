import type { Metadata } from "next";
import { getPublishedCaseStudies } from "@/lib/case-studies";
import { PageHeader } from "@/components/ui/layout";
import { CaseStudyList } from "@/components/entries";

export const metadata: Metadata = {
  title: "Professional Work",
  description:
    "Professional UX and product design case studies across civic tech, fintech, and enterprise systems.",
};

export default function CaseStudiesIndex() {
  return (
    <>
      <PageHeader
        eyebrow="Professional Work"
        title="Professional case studies"
        description="Over eight years in product and UX design — research, design systems and shipped implementation across civic tech, fintech and enterprise systems."
      />
      <div className="container-page pb-16">
        <CaseStudyList items={getPublishedCaseStudies()} headingLevel="h2" />
      </div>
    </>
  );
}
