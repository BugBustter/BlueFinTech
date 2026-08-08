import { createFileRoute } from "@tanstack/react-router";
import { ApplicationForm } from "@/components/site/ApplicationForm";
import { PageHero } from "@/components/site/PageHero";

type ApplySearch = { program?: string | undefined };

export const Route = createFileRoute("/apply")({
  validateSearch: (search: Record<string, unknown>): ApplySearch => ({
    program: typeof search["program"] === "string" ? search["program"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Apply for an Internship — BlueFinTech" },
      {
        name: "description",
        content:
          "Apply to a BlueFinTech internship in five short steps: personal details, education, program choice, resume and submit.",
      },
      { property: "og:title", content: "Apply for an Internship — BlueFinTech" },
      { property: "og:description", content: "A five-step application that takes a few minutes." },
    ],
  }),
  component: ApplyPage,
});

function ApplyPage() {
  const { program } = Route.useSearch();
  return (
    <>
      <PageHero
        eyebrow="Application"
        title="Apply for Your Internship in Minutes"
        subtitle="Five short steps, essential information only, and an instant confirmation with your application ID."
      />
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <ApplicationForm preselect={program} />
      </section>
    </>
  );
}