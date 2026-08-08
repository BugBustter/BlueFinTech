import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — BlueFinTech" },
      {
        name: "description",
        content:
          "The terms that apply to BlueFinTech internship applications, program participation, certificates and conduct.",
      },
      { property: "og:title", content: "Terms & Conditions — BlueFinTech" },
      { property: "og:description", content: "Terms for applying to and joining our programs." },
    ],
  }),
  component: TermsPage,
});

const sections = [
  ["Eligibility", "Programs are open to students, freshers and career switchers who can commit the stated weekly hours."],
  ["Applications", "Information you submit must be accurate. Misrepresentation may result in withdrawal of an offer."],
  ["Participation", "Certificates are issued only on completion of the required assignments and the capstone project."],
  ["Conduct", "Harassment, plagiarism or sharing program material outside your cohort may lead to removal without refund."],
  ["Changes", "We may update program content, schedules or these terms; material changes are communicated by email."],
];

function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms & Conditions" subtitle="Last updated 8 August 2026." />
      <section className="mx-auto max-w-3xl space-y-8 px-4 py-14 sm:px-6">
        {sections.map(([h, p]) => (
          <div key={h}>
            <h2 className="text-lg font-semibold">{h}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p}</p>
          </div>
        ))}
      </section>
    </>
  );
}