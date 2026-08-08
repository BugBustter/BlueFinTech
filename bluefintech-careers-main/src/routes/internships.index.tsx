import { createFileRoute } from "@tanstack/react-router";
import { ProgramExplorer } from "@/components/site/ProgramExplorer";
import { CtaSection } from "@/components/site/Sections";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/internships/")({
  head: () => ({
    meta: [
      { title: "Open Internships — BlueFinTech" },
      {
        name: "description",
        content:
          "Browse open BlueFinTech internships with durations and skills required. Apply online in minutes.",
      },
      { property: "og:title", content: "Open Internships — BlueFinTech" },
      {
        property: "og:description",
        content: "Live internship openings across development, data, AI, design and security.",
      },
    ],
  }),
  component: InternshipsPage,
});

function InternshipsPage() {
  return (
    <>
      <PageHero
        eyebrow="Internships"
        title="Open internship programs"
        subtitle="Every listing below is a live cohort. Check the duration and skills, then apply in five short steps."
      />
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <ProgramExplorer variant="internship" />
      </section>
      <CtaSection />
    </>
  );
}