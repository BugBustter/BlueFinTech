import { createFileRoute } from "@tanstack/react-router";
import { ProgramExplorer } from "@/components/site/ProgramExplorer";
import { CtaSection, FaqSection } from "@/components/site/Sections";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Courses & Training Programs — BlueFinTech" },
      {
        name: "description",
        content:
          "Explore 14 BlueFinTech training programs across programming, web development, data & AI, design, marketing, HR and cybersecurity.",
      },
      { property: "og:title", content: "Courses & Training Programs — BlueFinTech" },
      {
        property: "og:description",
        content: "Filter by category, level, mode and duration to find your program.",
      },
    ],
  }),
  component: CoursesPage,
});

function CoursesPage() {
  return (
    <>
      <PageHero
        eyebrow="Courses"
        title="Training programs built around real work"
        subtitle="Each course pairs structured lessons with weekly project submissions reviewed by a mentor."
      />
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <ProgramExplorer />
      </section>
      <FaqSection />
      <CtaSection />
    </>
  );
}