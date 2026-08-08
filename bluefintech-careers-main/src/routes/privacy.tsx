import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — BlueFinTech" },
      {
        name: "description",
        content:
          "How BlueFinTech collects, uses and protects the personal information students share when applying for internships.",
      },
      { property: "og:title", content: "Privacy Policy — BlueFinTech" },
      { property: "og:description", content: "How we handle your application data." },
    ],
  }),
  component: PrivacyPage,
});

const sections = [
  ["Information we collect", "We collect the details you submit in an application: name, contact details, education history, resume and profile links."],
  ["How we use it", "Your information is used only to evaluate your application, run the program you enrol in, and issue your certificate."],
  ["Sharing", "We never sell your data. Resumes are shared with hiring partners only when you explicitly opt in to placement support."],
  ["Retention", "Application records are retained for 24 months, after which they are deleted or anonymised."],
  ["Your rights", "You can request a copy, correction or deletion of your data at any time by emailing careers@bluefintech.in."],
];

function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" subtitle="Last updated 8 August 2026." />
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