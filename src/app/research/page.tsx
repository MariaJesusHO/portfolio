import type { Metadata } from "next";
import { research } from "@/lib/research";
import { PageHeader } from "@/components/ui/layout";
import { ArticleList } from "@/components/entries";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Technical articles and applied studies on reinforcement learning, machine learning, data science and intelligent systems.",
};

export default function ResearchPage() {
  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="Working through hard problems, in writing."
        description="Technical articles and applied studies — reinforcement learning, data science and the engineering of intelligent systems."
      />
      <div className="container-page pb-16">
        <ArticleList items={research} showTags headingLevel="h2" />
      </div>
    </>
  );
}
